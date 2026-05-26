import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Ensure Gemini API key is configured if requested
const apiKey = process.env.GEMINI_API_KEY;

// Create server-side Gemini client
const ai = new GoogleGenAI({
  apiKey: apiKey || "MOCK_KEY_IF_UNDEFINED",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const app = express();
app.use(express.json());

// 1. Health check endpoint
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // 2. AI Generator Schedule endpoint
  app.post("/api/generate-schedule", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(403).json({
          error: "GEMINI_API_KEY is not defined. Please set it in Settings > Secrets."
        });
      }

      const { goal, equipment, daysPerWeek, level } = req.body;

      if (!goal || !equipment || !daysPerWeek || !level) {
        return res.status(400).json({ error: "Missing required training preference parameters." });
      }

      console.log(`Generating fitness schedule for Goal: ${goal}, Equip: ${equipment}, Days: ${daysPerWeek}, Lvl: ${level}`);

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Buatkan rekomendasi jadwal latihan fitnes mingguan yang dipersonalisasi sesuai dengan preferensi berikut:
- Tujuan Kebugaran (Fitness Goal): ${goal} (misal: Bakar Lemak, Bentuk Otot, Peningkatan Kondisi Tubuh)
- Akses Peralatan (Equipment Access): ${equipment} (misal: Gym Lengkap, Hanya Dumbbell, Beban Tubuh Mandiri)
- Tingkat Pengalaman Olahraga: ${level} (misal: Pemula, Menengah, Mahir)
- Berapa Hari Latihan per Minggu: Jadwalkan tepat ${daysPerWeek} hari latihan yang logis (contoh: jika 3 hari pilih Senin, Rabu, Jumat; jika 4 hari pilih Senin, Selasa, Kamis, Jumat; jika 5 hari pilih Senin-Jumat; dll.). Jadwalkan hanya untuk hari latihan aktif saja, tidak perlu mencantumkan hari istirahat murni.

Berikan output berupa JSON Array latihan sesuai dengan tipe yang diminta di responseSchema. Buat nama latihan, deskripsi kelompok otot, durasi latihan, nama latihan/gerakan, instruksi repetisi, dan catatan tips dalam bahasa Indonesia yang sangat ramah, suportif, bersemangat, profesional, dan mudah dipahami oleh pejuang kebugaran tanah air.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            description: "Daftar program fitness harian sesuai training days",
            items: {
              type: Type.OBJECT,
              properties: {
                name: {
                  type: Type.STRING,
                  description: "Nama sesi latihan harian. Contoh: 'Sesi Pembakaran Dada & Bahu', 'Sesi Penguatan Kaki Hebat'"
                },
                day: {
                  type: Type.STRING,
                  description: "Hari latihan penuh dalam bahasa Indonesia. Harus salah satu dari: 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'"
                },
                muscleGroup: {
                  type: Type.STRING,
                  description: "Kelompok otot yang menjadi fokus hari ini. Contoh: 'Punggung & Bisep', 'Tubuh Bawah & Perut', 'Kardio & Ketahanan'"
                },
                duration: {
                  type: Type.INTEGER,
                  description: "Perkiraan durasi sesi dalam satuan menit, berkisar antara 30 hingga 75 menit."
                },
                notes: {
                  type: Type.STRING,
                  description: "Catatan penting, tips teknik/form gerakan, cara pemanasan, atau kalimat penyemangat hari tersebut."
                },
                exercises: {
                  type: Type.ARRAY,
                  description: "Urutan 4 sampai 6 gerakan latihan olahraga.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: {
                        type: Type.STRING,
                        description: "Nama gerakan latihan lengkap bahasa Indonesia populer. Contoh: 'Dumbbell Bicep Curl', 'Push Up', 'Bodyweight Squats'"
                      },
                      sets: {
                        type: Type.INTEGER,
                        description: "Jumlah set gerakan latihan, berkisar dari 3 sampai 4"
                      },
                      reps: {
                        type: Type.STRING,
                        description: "Anjuran repetisi sesi. Contoh: '10-12', '12', '45 detik', atau 'Sesuai limit'"
                      },
                      weight: {
                        type: Type.STRING,
                        description: "Saran beban mulai latihan. Contoh: 'Beban Tubuh', '5 kg', '10 kg', 'Menengah', atau 'Ringan'"
                      }
                    },
                    required: ["name", "sets", "reps", "weight"]
                  }
                }
              },
              required: ["name", "day", "muscleGroup", "duration", "notes", "exercises"]
            }
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No text response received from Gemini.");
      }

      // Safe JSON parse and send
      const data = JSON.parse(responseText.trim());
      res.json(data);
    } catch (error: any) {
      console.error("Error generating schedule with Gemini:", error);
      res.status(500).json({
        error: "Gagal membuat jadwal latihan AI. Pastikan API Key di Secrets sudah dikonfigurasi dengan benar.",
        details: error.message
      });
    }
  });

async function startServer() {
  const PORT = 3000;

  // 3. Vite middleware for frontend assets in Development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Only start listening if not running inside a serverless runner like Vercel
  if (!process.env.VERCEL) {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`[Fitness Server] running on http://0.0.0.0:${PORT} under NODE_ENV=${process.env.NODE_ENV}`);
    });
  }
}

startServer();

export default app;
