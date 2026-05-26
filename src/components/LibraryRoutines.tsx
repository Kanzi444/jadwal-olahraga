import React, { useState } from 'react';
import { PresetRoutine } from '../types';
import { presetRoutines } from '../utils/presets';
import { Dumbbell, Calendar, Check, AlertCircle } from 'lucide-react';

interface LibraryRoutinesProps {
  onApplyPreset: (workouts: any[]) => void;
  onBack: () => void;
}

export const LibraryRoutines: React.FC<LibraryRoutinesProps> = ({ onApplyPreset, onBack }) => {
  // Safe state for confirm modal instead of blocking window.confirm inside sandboxed iFrame
  const [confirmingRoutineId, setConfirmingRoutineId] = useState<string | null>(null);

  const handleConfirmApply = (routine: PresetRoutine) => {
    onApplyPreset(routine.workouts);
    setConfirmingRoutineId(null);
  };

  return (
    <div className="space-y-8">
      
      {/* Header section with back option */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-4 border-zinc-850">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-lime-400 text-black border-2 border-black brutalist-shadow-lime">
            <Dumbbell className="w-5 h-5 text-black" />
          </div>
          <div>
            <span className="text-xs font-black text-lime-400 uppercase tracking-widest font-mono">TEMPLATE PILIHAN KLASIK</span>
            <h2 className="text-2xl md:text-3xl font-black text-white font-display uppercase tracking-tighter mt-0.5">
              ROUTINE LIBRARY
            </h2>
            <p className="text-xs text-zinc-400 font-bold uppercase tracking-wide mt-1">
              Pilih dari program olahraga paling efektif dan teruji untuk mengisi jadwal mingguan Anda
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

      {/* Routine Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {presetRoutines.map((routine) => {
          const isConfirming = confirmingRoutineId === routine.id;

          return (
            <div
              key={routine.id}
              className="bg-zinc-900 border-4 border-zinc-800 overflow-hidden p-6 flex flex-col justify-between space-y-6 relative brutalist-shadow"
            >
              {/* Confirm state overlay */}
              {isConfirming && (
                <div className="absolute inset-0 bg-black/95 z-10 p-6 flex flex-col justify-between animate-fade-in border-4 border-lime-455">
                  <div className="space-y-4 text-center my-auto">
                    <div className="w-12 h-12 bg-lime-400 text-black border-2 border-black flex items-center justify-center mx-auto brutalist-shadow-sm">
                      <AlertCircle className="w-6 h-6 text-black stroke-[2.5px]" />
                    </div>
                    <div>
                      <h4 className="text-md font-black text-white uppercase font-mono tracking-tight">KUBUR JADWAL LAMA?</h4>
                      <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-wide pt-2 leading-relaxed">
                        Mengaktifkan "{routine.name}" akan mengganti seluruh jadwal latihan Anda dengan program ini.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 font-mono">
                    <button
                      onClick={() => setConfirmingRoutineId(null)}
                      className="bg-zinc-850 hover:bg-neutral-800 text-white border-2 border-zinc-700 py-2.5 text-xs font-black uppercase tracking-widest"
                    >
                      BATAL
                    </button>
                    <button
                      onClick={() => handleConfirmApply(routine)}
                      className="bg-lime-400 hover:bg-lime-500 text-black border-2 border-black py-2.5 text-xs font-black uppercase tracking-widest brutalist-shadow"
                    >
                      YA, SETUJU
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex justify-between items-start gap-3 flex-wrap">
                  <span className={`px-2.5 py-1 text-[10px] font-black border-2 border-black uppercase font-mono ${
                    routine.level === 'Pemula' 
                      ? 'bg-blue-500 text-black' 
                      : routine.level === 'Menengah' 
                      ? 'bg-lime-400 text-black' 
                      : 'bg-red-500 text-black'
                  }`}>
                    {routine.level}
                  </span>

                  <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider font-mono">
                    Target: <strong className="text-white">{routine.muscleTarget}</strong>
                  </span>
                </div>

                <h3 className="text-xl font-black text-white uppercase italic tracking-tight font-display leading-tight">
                  {routine.name}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed font-bold uppercase tracking-wider">
                  {routine.description}
                </p>
              </div>

              {/* Structured training summary */}
              <div className="space-y-3 pt-4 border-t-2 border-zinc-800">
                <div className="text-[10px] text-lime-400 font-black uppercase tracking-widest font-mono">
                  STRUKTUR PROGRAM HARIAN:
                </div>
                <div className="space-y-2.5 font-mono">
                  {routine.workouts.map((w, idx) => (
                    <div key={w.id} className="flex justify-between items-center text-xs">
                      <span className="text-zinc-400 font-bold uppercase tracking-wide">
                        Hari {w.day}: <strong className="text-white normal-case">{w.name}</strong>
                      </span>
                      <span className="text-[10px] text-zinc-500 font-black">
                        [{w.exercises.length} GERAKAN]
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setConfirmingRoutineId(routine.id)}
                className="w-full bg-black hover:bg-lime-400 hover:text-black border-2 border-zinc-700 hover:border-black text-lime-400 py-3 text-xs font-black uppercase tracking-widest font-mono transition-colors brutalist-shadow-lime"
              >
                Gunakan Rutinitas Ini
              </button>

            </div>
          );
        })}
      </div>

    </div>
  );
};
