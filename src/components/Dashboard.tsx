import React from 'react';
import { UserStats, Workout } from '../types';
import { Flame, Clock, Trophy, CheckSquare, Dumbbell, History, Calendar } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  workouts: Workout[];
  onSelectDay: (day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, workouts, onSelectDay }) => {
  const daysOfWeek: Workout['day'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  
  // Completed workouts this week
  const activeWorkoutsThisWeek = workouts.length;
  const completedThisWeek = workouts.filter(w => w.isCompleted).length;
  const completionRate = activeWorkoutsThisWeek > 0 
    ? Math.round((completedThisWeek / activeWorkoutsThisWeek) * 100) 
    : 0;

  // Simple calorie estimation (average 6.5 kcal per minute)
  const caloriesBurned = stats.totalWorkoutMinutes * 6.5;

  return (
    <div className="space-y-10">
      
      {/* High-Impact Hero Header Section */}
      <div className="bg-black border-4 border-zinc-800 p-8 relative overflow-hidden brutalist-shadow-lime">
        {/* Decorative Grid Accents */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-lime-400/5 blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1 text-sm font-black text-black bg-lime-400 uppercase tracking-widest font-mono">
              BERANDA UTAMA
            </span>
            <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tighter text-white uppercase">
              SIAPKAN <br className="hidden md:inline" /> <span className="text-lime-400 underline decoration-8 underline-offset-4">URAT OTOTMU!</span>
            </h2>
            <p className="text-zinc-300 max-w-2xl text-sm font-semibold uppercase tracking-wide leading-relaxed font-sans">
              Jaga konsistensi jadwal Anda demi puncak performa fisik. Atur porsi latihan secara mandiri atau gunakan asisten cerdas AI.
            </p>
          </div>

          <div className="flex gap-4 items-center bg-zinc-900 border-4 border-lime-400 p-6 self-start md:self-auto brutalist-shadow-lime">
            <div className="p-3 bg-lime-400 text-black">
              <Flame className="w-10 h-10 text-black fill-black" />
            </div>
            <div>
              <div className="text-4xl font-black text-white font-mono leading-none">{stats.streak} <span className="text-lg font-bold text-lime-400">HARI</span></div>
              <div className="text-xs text-zinc-400 font-black tracking-widest mt-1 uppercase">SESI BERUNTUN</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Stats Row - High-Contrast Brutalist Layout */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-zinc-900 border-4 border-zinc-800 p-6 hover:border-lime-400 transition brutalist-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-zinc-400 text-xs font-black uppercase tracking-widest font-mono">DURASI TOTAL</span>
            <div className="p-2 bg-zinc-800 text-white border border-zinc-700">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-black text-white font-display leading-none">
            {stats.totalWorkoutMinutes} <span className="text-sm text-zinc-400 font-bold uppercase">MNT</span>
          </div>
          <p className="text-zinc-500 text-[10px] font-bold uppercase mt-2 tracking-wider">Total gerakan aktif terlatih</p>
        </div>

        <div className="bg-zinc-900 border-4 border-zinc-800 p-6 hover:border-lime-400 transition brutalist-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-zinc-400 text-xs font-black uppercase tracking-widest font-mono">KALORI AKTIF</span>
            <div className="p-2 bg-zinc-800 text-lime-400 border border-zinc-700">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-black text-white font-display leading-none">
            {Math.round(caloriesBurned)} <span className="text-sm text-zinc-400 font-bold uppercase">KCAL</span>
          </div>
          <p className="text-zinc-500 text-[10px] font-bold uppercase mt-2 tracking-wider">Estimasi energi dibakar</p>
        </div>

        <div className="bg-zinc-900 border-4 border-zinc-800 p-6 hover:border-lime-400 transition brutalist-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-zinc-400 text-xs font-black uppercase tracking-widest font-mono">SESI SELESAI</span>
            <div className="p-2 bg-zinc-800 text-white border border-zinc-700">
              <Trophy className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-black text-white font-display leading-none">
            {stats.completedWorkoutsCount} <span className="text-sm text-zinc-400 font-bold uppercase">SESI</span>
          </div>
          <p className="text-zinc-500 text-[10px] font-bold uppercase mt-2 tracking-wider">Total kelulusan program</p>
        </div>

        <div className="bg-zinc-900 border-4 border-zinc-800 p-6 hover:border-lime-400 transition brutalist-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-zinc-400 text-xs font-black uppercase tracking-widest font-mono font-bold">RASIO PEKAN INI</span>
            <div className="p-2 bg-lime-400 text-black">
              <CheckSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-black text-white font-mono leading-none">
            {completionRate}%
          </div>
          <div className="w-full bg-zinc-800 h-3 mt-4 border border-zinc-700">
            <div 
              className="bg-lime-400 h-full transition-all duration-500" 
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content Areas split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Weekly Progress Overview list */}
        <div className="lg:col-span-2 bg-zinc-900 border-4 border-zinc-800 p-6 brutalist-shadow">
          <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-zinc-850">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-lime-400" />
              <h3 className="text-2xl font-black uppercase tracking-tight text-white">Jadwal Minggu Ini</h3>
            </div>
            <span className="text-xs bg-white text-black font-black px-3 py-1 uppercase font-mono">
              {completedThisWeek} / {activeWorkoutsThisWeek} SELESAI
            </span>
          </div>

          <p className="text-zinc-300 text-xs font-bold uppercase tracking-wide mb-6">
            PILIH HARI UNTUK MENINJAU PROGRAM LATIHAN AKTIF:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {daysOfWeek.map((day) => {
              const dayWorkouts = workouts.filter(w => w.day === day);
              const isActive = dayWorkouts.length > 0;
              const isAllDone = isActive && dayWorkouts.every(w => w.isCompleted);
              
              return (
                <button
                  key={day}
                  onClick={() => onSelectDay(day)}
                  className={`flex flex-col items-center justify-between p-4 transition text-center duration-150 relative ${
                    isAllDone
                      ? 'bg-emerald-950/40 border-2 border-emerald-500 text-emerald-300'
                      : isActive
                      ? 'bg-zinc-800 border-2 border-lime-400 text-white font-extrabold'
                      : 'bg-black border-2 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-wider">{day.substring(0, 3)}</span>
                  {isActive ? (
                    <div className="mt-3 flex flex-col items-center gap-1.5">
                      <div className={`w-3 h-3 rounded-none ${isAllDone ? 'bg-emerald-500' : 'bg-lime-400'}`} />
                      <span className="text-[9px] font-mono font-bold text-zinc-300 uppercase leading-none">
                        {dayWorkouts.length} Sesi
                      </span>
                    </div>
                  ) : (
                    <span className="text-[9px] font-mono text-zinc-700 mt-3 block uppercase font-bold tracking-tight">REST</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Tips Box with high contrast */}
          <div className="mt-8 p-5 bg-zinc-950 border-2 border-zinc-850 flex items-start gap-4">
            <div className="p-2.5 bg-lime-400 text-black border border-black shrink-0">
              <Dumbbell className="w-6 h-6 stroke-[2.5px]" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">PANDUAN INTENSITAS HARI INI</h4>
              <p className="text-zinc-400 text-xs mt-2 leading-relaxed font-sans">
                Lakukan pemanasan dinamis minimal 5 menit. Fokus pada tempo gerakan (2 detik konsentrik, 3 detik eksentrik) untuk stimulasi hipertrofi serat otot yang maksimal. Hidrasi secara konsisten!
              </p>
            </div>
          </div>
        </div>

        {/* Workout History Sidebar with Bold Brutalist Rows */}
        <div className="bg-zinc-900 border-4 border-zinc-800 p-6 brutalist-shadow flex flex-col h-full">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-zinc-850">
            <History className="w-6 h-6 text-lime-400" />
            <h3 className="text-2xl font-black uppercase tracking-tight text-white">Riwayat Latihan</h3>
          </div>

          {stats.history.length === 0 ? (
            <div className="text-center py-12 my-auto space-y-4">
              <div className="w-14 h-14 bg-zinc-800 border-2 border-zinc-700 flex items-center justify-center mx-auto text-zinc-500">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-zinc-300 text-sm font-black uppercase tracking-wide">Jumawa Belum Dimulai</p>
                <p className="text-zinc-500 text-[11px] font-medium leading-relaxed mt-1">
                  Selesaikan program latihan harian Anda dan saksikan log riwayat besi terisi penuh di sini!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 overflow-y-auto max-h-[350px] pr-1">
              {stats.history.slice().reverse().map((entry) => (
                <div 
                  key={entry.id}
                  className="p-4 bg-black border-2 border-zinc-800 hover:border-lime-400 transition flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-black uppercase tracking-tight text-white truncate max-w-[150px]">{entry.workoutName}</h4>
                      <span className="text-[10px] font-mono text-zinc-500 block mt-1 uppercase font-bold tracking-tight">
                        {entry.day}, {new Date(entry.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                    <span className="text-[10px] bg-lime-400 text-black px-3 py-1 border border-black font-black uppercase tracking-wider font-mono">
                      SELESAI
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-zinc-400 border-t border-zinc-900 pt-2 font-mono">
                    <span className="flex items-center gap-1 font-bold">
                      <Clock className="w-3.5 h-3.5 text-zinc-500" /> {entry.duration} MENIT
                    </span>
                    <span className="font-bold">
                      {entry.completedExercisesCount} / {entry.totalExercisesCount} GERAKAN
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
