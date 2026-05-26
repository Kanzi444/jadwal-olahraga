import React, { useState } from 'react';
import { Workout, UserPreferences } from '../types';
import { Sparkles, Calendar, Dumbbell, Award, ArrowRight, Loader2, ArrowLeft, Check, Compass, HelpCircle } from 'lucide-react';

interface AIGeneratorProps {
  onApplySchedule: (generatedWorkouts: Workout[]) => void;
  onBack: () => void;
}

const goals = [
  { id: 'Bakar Lemak', label: 'Bakar Lemak', desc: 'Fokus defisit kalori, detoks, & pembakaran optimal' },
  { id: 'Bentuk Otot', label: 'Bentuk Otot (Muscle gain)', desc: 'Meningkatkan massa otot dengan fokus hipertrofi' },
  { id: 'Kekuatan', label: 'Kekuatan Mandiri', desc: 'Meningkatkan batas angkatan beban utama (Strength)' },
  { id: 'Stamina', label: 'Stamina & Kesehatan', desc: 'Melatih paruparu, jantung, dan ketahanan tubuh fungsional' },
  { id: 'Fleksibilitas', label: 'Fleksibilitas & Core', desc: 'Fokus mobilitas sendi, yoga, dan latihan otot inti (ABS)' }
];

const equipments = [
  { id: 'Gym Lengkap', label: 'Gym Lengkap', desc: 'Akses ke mesin kabel, smith machine, barbell, dsb' },
  { id: 'Dumbbell Berpasangan', label: 'Dumbbell Saja', desc: 'Hanya menggunakan dumbbell berpasangan & matras/bench' },
  { id: 'Beban Tubuh', label: 'Beban Tubuh (Kalistenik)', desc: 'Cocok untuk latihan di rumah tanpa bergantung pada alat luar' }
];

const levels = [
  { id: 'Pemula', label: 'Pemula (Beginner)', desc: 'Baru memulai atau kembali aktif berlatih' },
  { id: 'Menengah', label: 'Menengah (Intermediate)', desc: 'Sudah biasa melatih gerakan dasar secara rutin' },
  { id: 'Mahir', label: 'Mahir (Advanced)', desc: 'Siap menantang kondisi batas tubuh dengan volume tinggi' }
];

export const AIGenerator: React.FC<AIGeneratorProps> = ({ onApplySchedule, onBack }) => {
  const [goal, setGoal] = useState('Bentuk Otot');
  const [equipment, setEquipment] = useState('Gym Lengkap');
  const [level, setLevel] = useState('Menengah');
  const [daysPerWeek, setDaysPerWeek] = useState(3);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedWorkouts, setGeneratedWorkouts] = useState<Workout[] | null>(null);
  const [loadingTip, setLoadingTip] = useState('Mengumpulkan rekomendasi otot...');

  const tipsArray = [
    'Menganalisis stamina kardio yang ideal...',
    'Menyusun urutan gerakan pendorong/penarik terbaik...',
    'Meracik tips pemanasan dinamis...',
    'Mengalkulasi repetisi pemicu pertumbuhan protein otot...',
    'Menghitung rasio pemulihan sendi & tulang...',
    'Selesai memantapkan program latihan Indonesia Anda...'
  ];

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setGeneratedWorkouts(null);

    // Tip cycling animation interval
    let tipIndex = 0;
    const interval = setInterval(() => {
      tipIndex = (tipIndex + 1) % tipsArray.length;
      setLoadingTip(tipsArray[tipIndex]);
    }, 2200);

    try {
      const response = await fetch('/api/generate-schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal,
          equipment,
          daysPerWeek,
          level
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Terjadi kesalahan sistem saat menghubungi AI.');
      }

      // Format generated workouts to ensure valid local fields
      const formatted = (data as any[]).map((workout, idx) => ({
        id: `ai-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
        name: workout.name,
        day: workout.day,
        muscleGroup: workout.muscleGroup,
        duration: workout.duration || 45,
        isCompleted: false,
        notes: workout.notes,
        exercises: (workout.exercises || []).map((ex: any, eidx: number) => ({
          id: `ai-ex-${Date.now()}-${idx}-${eidx}`,
          name: ex.name,
          sets: Number(ex.sets) || 3,
          reps: ex.reps || "10-12",
          weight: ex.weight || "Beban Tubuh",
          isCompleted: false
        }))
      }));

      setGeneratedWorkouts(formatted);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Koneksi gagal. Silakan coba sesaat lagi.');
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!generatedWorkouts) return;
    onApplySchedule(generatedWorkouts);
  };

  return (
    <div className="space-y-8">
      
      {/* Header section with back option */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-4 border-zinc-850">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-lime-400 text-black border-2 border-black brutalist-shadow-lime">
            <Sparkles className="w-5 h-5 animate-pulse text-black" />
          </div>
          <div>
            <span className="text-xs font-black text-lime-400 uppercase tracking-widest font-mono">ASISTEN INTELEGENSIA BUATAN</span>
            <h2 className="text-2xl md:text-3xl font-black text-white font-display uppercase tracking-tighter mt-0.5">
              ROUTINE GENERATOR AI
            </h2>
            <p className="text-xs text-zinc-400 font-bold uppercase tracking-wide mt-1">
              Buatkan jadwal rutin olahraga spesifik bertenaga AI sesuai gaya latihan Anda
            </p>
          </div>
        </div>

        <button
          onClick={onBack}
          className="text-xs font-black uppercase tracking-widest text-zinc-300 hover:text-white transition bg-zinc-900 border-2 border-zinc-800 px-5 py-3 font-mono"
        >
          &larr; KEMBALI
        </button>
      </div>

      {loading ? (
        /* Loading Screen View */
        <div className="bg-zinc-900 border-4 border-zinc-800 p-12 text-center flex flex-col items-center justify-center space-y-6 min-h-[400px] brutalist-shadow">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-lime-950 border-t-lime-400 animate-spin flex items-center justify-center" />
          </div>
          <div className="space-y-3">
            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">Asisten AI Sedang Mengalkulasi...</h3>
            <p className="text-sm text-lime-400 font-mono tracking-widest font-black uppercase animate-pulse">
              [{loadingTip}]
            </p>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed pt-2 font-bold uppercase tracking-wider">
              Gemini sedang menghasilkan pola latihan biomekanik terbaik untuk mempercepat pencapaian tujuan kebugaran Anda.
            </p>
          </div>
        </div>
      ) : error ? (
        /* Error Screen View */
        <div className="bg-zinc-900 border-4 border-zinc-800 p-8 text-center space-y-4 brutalist-shadow">
          <div className="p-3 bg-red-950/40 text-red-500 rounded-none w-12 h-12 flex items-center justify-center mx-auto border-2 border-red-900">
            <HelpCircle className="w-6 h-6 stroke-[2.5px]" />
          </div>
          <div className="space-y-2">
            <p className="text-xl font-black text-white uppercase italic tracking-tight">Generasi AI Mengalami Kendala</p>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed uppercase tracking-wider font-bold">
              {error}
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={onBack}
              className="bg-zinc-800 hover:bg-zinc-750 text-white font-black px-6 py-3 border-2 border-zinc-700 text-xs uppercase tracking-widest transition rounded-none font-mono"
            >
              Batal
            </button>
            <button
              onClick={handleGenerate}
              className="bg-lime-400 hover:bg-lime-500 text-black font-black px-6 py-3 border-2 border-black text-xs uppercase tracking-widest transition rounded-none font-mono brutalist-shadow-lime"
            >
              Coba Ulang
            </button>
          </div>
        </div>
      ) : generatedWorkouts ? (
        /* Preview Section of Generated Program */
        <div className="space-y-8">
          <div className="bg-black border-4 border-zinc-800 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 brutalist-shadow-lime">
            <div>
              <div className="flex items-center gap-1.5 text-lime-400 text-xs font-black uppercase tracking-widest font-mono">
                <Check className="w-4 h-4 stroke-[3px]" /> HASIL JADWAL TERKALKULASI!
              </div>
              <h3 className="text-2xl font-black text-white font-display uppercase tracking-tight mt-1 leading-none italic">Jadwal AI Berhasil Dikompilasi</h3>
              <p className="text-xs text-zinc-400 mt-2 font-bold uppercase tracking-wider">
                Silakan tinjau jadwal di bawah. Program ini dirancang selama {daysPerWeek} hari aktif.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setGeneratedWorkouts(null)}
                className="bg-zinc-950 hover:bg-zinc-900 text-white border-2 border-zinc-700 px-5 py-3 text-xs font-black uppercase tracking-widest transition font-mono"
              >
                Gaya Preferensi
              </button>
              <button
                onClick={handleApply}
                className="bg-lime-400 hover:bg-lime-500 text-black border-2 border-black px-6 py-3 text-xs font-black uppercase tracking-widest transition font-mono brutalist-shadow"
              >
                Gunakan Jadwal Ini &rarr;
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {generatedWorkouts.map((workout, widx) => (
              <div 
                key={workout.id}
                className="bg-zinc-900 border-4 border-zinc-800 overflow-hidden p-6 space-y-4 brutalist-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-zinc-800">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="bg-white text-black border-2 border-black text-xs px-3 py-1 font-mono font-black uppercase tracking-widest">
                        HARI {workout.day}
                      </span>
                      <h4 className="text-xl md:text-2xl font-black italic text-white uppercase tracking-tight">{workout.name}</h4>
                    </div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest font-black font-mono">Fokus: <span className="text-lime-400">{workout.muscleGroup}</span> | Durasi: <span className="text-white">{workout.duration} Menit</span></p>
                  </div>
                  {workout.notes && (
                    <span className="text-xs text-zinc-400 italic max-w-sm text-right sm:block hidden font-medium">
                      &ldquo;{workout.notes}&rdquo;
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {workout.exercises.map((ex, eidx) => (
                    <div key={ex.id} className="bg-black border-2 border-zinc-800 p-4 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-zinc-500 block font-mono font-black uppercase">GERAKAN #0{eidx+1}</span>
                        <span className="text-sm font-black text-white block mt-1 uppercase tracking-wider">{ex.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="bg-zinc-950 text-white border border-zinc-800 px-3 py-1 text-xs font-black font-mono whitespace-nowrap block">
                          {ex.sets} SET &times; {ex.reps} REPS
                        </span>
                        <span className="block text-[10px] text-zinc-550 font-black uppercase tracking-wider font-mono mt-1.5">Beban: {ex.weight}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center py-6">
            <button
              onClick={handleApply}
              className="bg-lime-400 hover:bg-lime-500 text-black font-black px-10 py-4 border-2 border-black text-xs uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 duration-100 font-mono brutalist-shadow"
            >
              TERAPKAN JADWAL BARU INI KE AKUN SAYA
            </button>
          </div>

        </div>
      ) : (
        /* Configuration Preferences View */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Preference Selection Forms */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Goal Row options */}
            <div className="bg-zinc-900 border-4 border-zinc-800 p-6 space-y-4 brutalist-shadow">
              <h3 className="text-sm font-black text-white tracking-widest flex items-center gap-2 uppercase font-mono pb-2 border-b-2 border-zinc-800">
                <Compass className="w-5 h-5 text-lime-400" /> 1. APA TARGET KEBUGARAN ANDA?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {goals.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setGoal(item.id)}
                    className={`p-4 rounded-none border-2 text-left transition font-mono ${
                      goal === item.id 
                        ? 'bg-lime-400 border-black text-black brutalist-shadow' 
                        : 'bg-black border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <div className="font-black text-xs uppercase tracking-wider">{item.label}</div>
                    <div className={`text-[10px] leading-relaxed mt-1 font-sans font-bold ${
                      goal === item.id ? 'text-black opacity-80' : 'text-zinc-500'
                    }`}>{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Equipment Row options */}
            <div className="bg-zinc-900 border-4 border-zinc-800 p-6 space-y-4 brutalist-shadow">
              <h3 className="text-sm font-black text-white tracking-widest flex items-center gap-2 uppercase font-mono pb-2 border-b-2 border-zinc-800">
                <Dumbbell className="w-5 h-5 text-lime-400" /> 2. APA AKSES PERALATAN ANDA?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {equipments.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setEquipment(item.id)}
                    className={`p-4 rounded-none border-2 text-left transition flex flex-col justify-between font-mono ${
                      equipment === item.id 
                        ? 'bg-lime-400 border-black text-black brutalist-shadow' 
                        : 'bg-black border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <div className="font-black text-xs uppercase tracking-wider leading-snug">{item.label}</div>
                    <div className={`text-[10px] leading-relaxed mt-2 font-sans font-bold ${
                      equipment === item.id ? 'text-black opacity-80' : 'text-zinc-550'
                    }`}>{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Level options */}
            <div className="bg-zinc-900 border-4 border-zinc-800 p-6 space-y-4 brutalist-shadow">
              <h3 className="text-sm font-black text-white tracking-widest flex items-center gap-2 uppercase font-mono pb-2 border-b-2 border-zinc-800">
                <Award className="w-5 h-5 text-lime-400" /> 3. BERAPA JAUH PENGALAMAN GYM ANDA?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {levels.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setLevel(item.id)}
                    className={`p-4 rounded-none border-2 text-left transition flex flex-col justify-between font-mono ${
                      level === item.id 
                        ? 'bg-lime-400 border-black text-black brutalist-shadow' 
                        : 'bg-black border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <div className="font-black text-xs uppercase tracking-wider leading-snug">{item.label}</div>
                    <div className={`text-[10px] leading-relaxed mt-2 font-sans font-bold ${
                      level === item.id ? 'text-black opacity-80' : 'text-zinc-550'
                    }`}>{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Info Column (Days Per Week & CTA Action) */}
          <div className="bg-zinc-900 border-4 border-zinc-800 p-6 space-y-6 h-fit brutalist-shadow">
            <h3 className="text-sm font-black text-white tracking-widest flex items-center gap-2 uppercase font-mono pb-2 border-b-2 border-zinc-800">
              <Calendar className="w-5 h-5 text-lime-400" /> 4. FREKUENSI
            </h3>

            <div className="space-y-4 font-mono">
              <div>
                <label className="block text-xs text-zinc-300 font-extrabold uppercase tracking-wide mb-2">
                  DURASI PEKANAN: <span className="text-lime-400">{daysPerWeek} HARI / MINGGU</span>
                </label>
                
                <div className="flex gap-2 justify-between">
                  {[2, 3, 4, 5, 6].map((dayNum) => (
                    <button
                      key={dayNum}
                      onClick={() => setDaysPerWeek(dayNum)}
                      className={`flex-1 text-center py-3 border-2 text-sm font-black transition ${
                        daysPerWeek === dayNum
                          ? 'bg-lime-400 text-black border-black brutalist-shadow'
                          : 'bg-black border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      {dayNum}
                    </button>
                  ))}
                </div>
              </div>

              {/* Informational advice */}
              <div className="p-4 bg-black border-2 border-zinc-800 space-y-1">
                <span className="text-[10px] font-black text-lime-400 font-mono tracking-widest">SARAN COACH AI:</span>
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider leading-relaxed pt-1">
                  {daysPerWeek <= 3 
                    ? 'Bagus untuk pemula atau pemulihan ekstra. Setiap sesi memakai gabungan seluruh tubuh (Full-Body).' 
                    : daysPerWeek === 4 
                    ? 'Sangat ideal untuk pemisahan atas-bawah tubuh (Upper/Lower Split). Menawarkan keseimbangan otot & istirahat sempurna!' 
                    : 'Volume tinggi untuk memecah kelompok otot rinci (Push/Pull/Legs). Direkomendasikan untuk tingkat berpengalaman.'}
                </p>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              className="w-full bg-lime-400 hover:bg-lime-500 text-black font-black py-4 border-2 border-black text-xs uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 duration-100 flex items-center justify-center gap-2 font-mono brutalist-shadow-lime cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-black animate-spin" />
              <span>SUSUN JADWAL SEKARANG</span>
            </button>

            <p className="text-[9px] text-zinc-550 font-bold uppercase tracking-wider leading-relaxed text-center">
              Kami akan merumuskan program olahraga pribadi Anda menggunakan model Gemini terbaik. Proses membutuhkan waktu beberapa detik.
            </p>
          </div>

        </div>
      )}

    </div>
  );
};
