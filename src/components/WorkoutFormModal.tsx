import React, { useState } from 'react';
import { Workout } from '../types';
import { X, Save, Clock, Dumbbell, Tag, AlignLeft } from 'lucide-react';

interface WorkoutFormModalProps {
  day: Workout['day'];
  onClose: () => void;
  onSave: (workout: Omit<Workout, 'id' | 'exercises' | 'isCompleted'>) => void;
}

export const WorkoutFormModal: React.FC<WorkoutFormModalProps> = ({ day, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [selectedDay, setSelectedDay] = useState<Workout['day']>(day);
  const [muscleGroup, setMuscleGroup] = useState('Dada & Trisep');
  const [duration, setDuration] = useState(45);
  const [notes, setNotes] = useState('');

  const musclesOption = [
    'Dada & Trisep',
    'Punggung & Bisep',
    'Bahu & Lengan',
    'Kaki Utama (Legs)',
    'Tubuh Penuh (Full Body)',
    'Latihan Inti & Perut (Core & Abs)',
    'Kardio & Ketahanan (HIIT)',
    'Yoga, Peregangan & Kelenturan'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      day: selectedDay,
      muscleGroup,
      duration: duration || 30,
      notes: notes.trim() || undefined
    });
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
      
      <div 
        className="bg-zinc-900 border-4 border-zinc-800 rounded-none max-w-md w-full overflow-hidden brutalist-shadow relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header decoration */}
        <div className="flex justify-between items-center bg-black px-6 py-5 border-b-4 border-zinc-800">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-lime-400 stroke-[3px]" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">
              TAMBAH SESI LATIHAN MANUAL
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-zinc-800 border-2 border-transparent hover:border-zinc-700 text-zinc-400 hover:text-white transition font-mono"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-mono">
          
          {/* Workout Name */}
          <div className="space-y-1">
            <label className="text-zinc-300 font-black uppercase tracking-wider block">Nama Sesi Latihan</label>
            <input
              type="text"
              required
              placeholder="cth: Latihan Dada Pembakar Kalori, Sesi Abs Intens"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border-2 border-zinc-800 px-3 py-3 text-white text-xs focus:outline-none focus:border-lime-400 rounded-none font-medium placeholder-zinc-600"
            />
          </div>

          {/* Grid For Day & Duration */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-zinc-300 font-black uppercase tracking-wider block">Hari Latihan</label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value as Workout['day'])}
                className="w-full bg-black border-2 border-zinc-800 px-3 py-3 text-white text-xs focus:outline-none focus:border-lime-400 rounded-none font-bold"
              >
                {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-zinc-300 font-black uppercase tracking-wider block">Durasi (Menit)</label>
              <div className="relative flex items-center">
                <input
                  type="number"
                  min="5"
                  max="240"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full bg-black border-2 border-zinc-800 pl-3 pr-12 py-3 text-white text-xs focus:outline-none focus:border-lime-400 rounded-none font-bold"
                />
                <span className="absolute right-3 text-[10px] text-zinc-500 font-black uppercase font-mono">Min</span>
              </div>
            </div>
          </div>

          {/* Muscle Group dropdown */}
          <div className="space-y-1">
            <label className="text-zinc-300 font-black uppercase tracking-wider block">Fokus Kelompok Otot</label>
            <select
              value={muscleGroup}
              onChange={(e) => setMuscleGroup(e.target.value)}
              className="w-full bg-black border-2 border-zinc-800 px-3 py-3 text-white text-xs focus:outline-none focus:border-lime-400 rounded-none font-bold"
            >
              {musclesOption.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Custom Notes */}
          <div className="space-y-1">
            <label className="text-zinc-300 font-black uppercase tracking-wider block">Catatan Tambahan (Opsional)</label>
            <textarea
              placeholder="cth: Lakukan pull up lambat agar stimulasi scapula terasa kencang..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full bg-black border-2 border-zinc-800 p-3 text-zinc-200 text-xs focus:outline-none focus:border-lime-400 rounded-none placeholder-zinc-650"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t-2 border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-center bg-transparent hover:bg-zinc-800 text-zinc-400 font-bold py-3 rounded-none text-xs uppercase tracking-widest border-2 border-zinc-800 hover:border-zinc-700 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 bg-lime-400 hover:bg-lime-500 text-black font-black py-3 rounded-none text-xs uppercase tracking-widest border-2 border-black transition hover:scale-105 active:scale-95 duration-100 flex items-center justify-center gap-1.5 font-mono brutalist-shadow-lime"
            >
              <Save className="w-4 h-4 stroke-[2.5px]" />
              <span>SIMPAN SESI</span>
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
