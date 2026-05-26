import React from 'react';
import { Workout } from '../types';
import { Calendar, Plus, ChevronRight, CheckCircle2, Dumbbell, Clock } from 'lucide-react';

interface WeeklyScheduleProps {
  workouts: Workout[];
  activeDay: Workout['day'];
  onSelectDay: (day: Workout['day']) => void;
  onSelectWorkout: (workout: Workout) => void;
  onAddManualWorkout: (day: Workout['day']) => void;
}

export const WeeklySchedule: React.FC<WeeklyScheduleProps> = ({
  workouts,
  activeDay,
  onSelectDay,
  onSelectWorkout,
  onAddManualWorkout,
}) => {
  const daysOfWeek: Workout['day'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  // Workouts for the currently active day
  const activeDayWorkouts = workouts.filter((w) => w.day === activeDay);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-0 bg-zinc-900 border-4 border-zinc-800 overflow-hidden brutalist-shadow">
      
      {/* Day Selector Navigation Column */}
      <div className="md:col-span-4 bg-black border-b-4 md:border-b-0 md:border-r-4 border-zinc-800 p-6 space-y-4">
        <div className="flex items-center gap-2 pb-4 border-b-2 border-zinc-800">
          <Calendar className="w-5 h-5 text-lime-400" />
          <span className="text-sm font-black text-white tracking-widest uppercase font-mono">
            NAVIGASI PROGRAM
          </span>
        </div>

        <div className="flex overflow-x-auto md:flex-col gap-2 pb-2 md:pb-0 scrollbar-none">
          {daysOfWeek.map((day) => {
            const dayWorkouts = workouts.filter((w) => w.day === day);
            const isSelected = activeDay === day;
            const isCompleted = dayWorkouts.length > 0 && dayWorkouts.every((w) => w.isCompleted);
            
            return (
              <button
                key={day}
                onClick={() => onSelectDay(day)}
                className={`flex-none font-mono flex items-center justify-between px-5 py-3 border-2 transition duration-150 uppercase text-xs font-black tracking-widest ${
                  isSelected
                    ? 'bg-lime-400 text-black border-black brutalist-shadow'
                    : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-850'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-none ${
                    dayWorkouts.length > 0 
                      ? isCompleted 
                        ? 'bg-emerald-500' 
                        : isSelected 
                        ? 'bg-black' 
                        : 'bg-lime-400'
                      : 'bg-zinc-800'
                  }`} />
                  <span>{day}</span>
                </div>

                <div className="flex items-center gap-2 font-mono">
                  {dayWorkouts.length > 0 && (
                    <span className={`text-[10px] font-black px-2 py-0.5 border ${
                      isSelected ? 'bg-black text-lime-400 border-black' : 'bg-black text-zinc-400 border-zinc-800'
                    }`}>
                      {dayWorkouts.length} SESI
                    </span>
                  )}
                  {isCompleted && (
                    <CheckCircle2 className={`w-4 h-4 ${
                      isSelected ? 'text-black' : 'text-emerald-500'
                    }`} />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workouts list for the selected day */}
      <div className="md:col-span-8 p-8 flex flex-col justify-between min-h-[500px]">
        <div>
          {/* Header of selected day */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b-2 border-zinc-800">
            <div>
              <div className="text-xs font-black text-lime-400 uppercase tracking-widest font-mono">PROGRAM LATIHAN JADWAL</div>
              <h3 className="text-3xl md:text-4xl font-black text-white font-display uppercase tracking-tighter mt-1">
                HARI {activeDay}
              </h3>
              <p className="text-xs text-zinc-400 font-bold uppercase mt-1 tracking-wider">
                {activeDayWorkouts.length === 0 
                  ? 'Hari istirahat terencana (REST DAY). Fokus penyerapan protein dan pemulihan stamina!' 
                  : `Ditemukan ${activeDayWorkouts.length} sesi latihan aktif logam berat.`}
              </p>
            </div>

            <button
              onClick={() => onAddManualWorkout(activeDay)}
              className="flex items-center justify-center gap-2 bg-lime-400 text-black border-2 border-black px-4 py-2 text-xs font-black uppercase tracking-wider hover:bg-lime-500 transition-transform hover:scale-105 active:scale-95 duration-100 font-mono"
            >
              <Plus className="w-4 h-4 stroke-[3px]" />
              <span>TAMBAH SESI</span>
            </button>
          </div>

          {/* List of active workouts or Rest state */}
          {activeDayWorkouts.length === 0 ? (
            <div className="text-center py-16 flex flex-col items-center justify-center space-y-6 my-auto">
              <div className="w-16 h-16 bg-zinc-950 border-4 border-zinc-850 flex items-center justify-center text-lime-400 brutalist-shadow">
                <Dumbbell className="w-8 h-8 text-lime-400" />
              </div>
              <div className="space-y-2">
                <p className="text-2xl font-black text-white uppercase italic tracking-tighter">HARI ISTIRAHAT (REST DAY)</p>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto font-medium leading-relaxed uppercase tracking-wider">
                  Istirahat yang baik membantu pembentukan otot baru dan memulihkan stamina. Tidur cukup dan penuhi kebutuhan hidrasi!
                </p>
              </div>
              <button
                onClick={() => onAddManualWorkout(activeDay)}
                className="mt-2 text-xs font-black text-lime-400 hover:text-white uppercase tracking-widest underline decoration-2 underline-offset-4"
              >
                Atau jadwalkan sesi latihan manual baru &rarr;
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {activeDayWorkouts.map((workout, index) => (
                <div
                  key={workout.id}
                  onClick={() => onSelectWorkout(workout)}
                  className={`group relative overflow-hidden bg-black border-4 ${
                    workout.isCompleted 
                      ? 'border-emerald-800 bg-emerald-950/10 hover:border-emerald-600' 
                      : 'border-zinc-800 hover:border-lime-400'
                  } p-6 cursor-pointer transition shadow-xl brutalist-shadow`}
                >
                  {/* Status Indicator Bar */}
                  <div className={`absolute top-0 bottom-0 left-0 w-2.5 ${
                    workout.isCompleted ? 'bg-emerald-500' : 'bg-lime-400'
                  }`} />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pl-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-2xl font-black text-zinc-600 font-mono uppercase tracking-tighter">0{index + 1}</span>
                        <h4 className="text-xl md:text-2xl font-black text-white uppercase group-hover:text-lime-400 transition italic tracking-tight">
                          {workout.name}
                        </h4>
                        {workout.isCompleted && (
                          <span className="text-[10px] bg-emerald-500 text-black px-3 py-0.5 font-black uppercase tracking-wider border border-black">
                            SELESAI SESI
                          </span>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                        <span className="bg-zinc-900 border border-zinc-800 px-3 py-1 font-black text-white text-[10px] font-mono">
                          {workout.muscleGroup}
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-zinc-300 text-[11px]">
                          <Clock className="w-4 h-4 text-zinc-500 stroke-[2.5px]" /> {workout.duration} MENIT
                        </span>
                        <span>|</span>
                        <span className="text-zinc-300">
                          {workout.exercises.length} GERAKAN
                        </span>
                      </div>
 
                      {workout.notes && (
                        <p className="text-xs text-zinc-500 italic block tracking-wide">
                          Catatan: "{workout.notes}"
                        </p>
                      )}
                    </div>
 
                    <div className="flex items-center gap-2 self-end sm:self-auto text-xs font-black uppercase tracking-wider text-zinc-400 group-hover:text-lime-400 transition font-mono border border-transparent px-3 py-1 group-hover:border-lime-400 group-hover:bg-zinc-950">
                      <span>MULAI MELATIH</span>
                      <ChevronRight className="w-4 h-4 text-lime-400 transform group-hover:translate-x-1.5 transition" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Small motivational quote */}
        <div className="mt-12 border-t-2 border-zinc-800 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 gap-4">
          <span>"DISIPLIN MELAKUKAN APA YANG HARUS DILAKUKAN MESKIPUN ANDA SEDANG TIDAK INGIN."</span>
          <span className="bg-zinc-800 text-zinc-300 px-3 py-1 border border-zinc-700">#PEJUANGKEBUGARAN</span>
        </div>

      </div>

    </div>
  );
};
