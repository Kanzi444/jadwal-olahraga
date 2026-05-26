import { useState, useEffect } from 'react';
import { Workout, UserStats, Exercise } from './types';
import { defaultWorkouts } from './utils/presets';
import { Dashboard } from './components/Dashboard';
import { WeeklySchedule } from './components/WeeklySchedule';
import { WorkoutDetail } from './components/WorkoutDetail';
import { AIGenerator } from './components/AIGenerator';
import { LibraryRoutines } from './components/LibraryRoutines';
import { WorkoutFormModal } from './components/WorkoutFormModal';
import { Dumbbell, Calendar, Flame, Sparkles, BookOpen, Clock, Activity, MessageCircle, AlertCircle } from 'lucide-react';

export default function App() {
  // Navigation State: 'dashboard' | 'schedule' | 'ai-coach' | 'preset-library'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'ai-coach' | 'preset-library'>('dashboard');
  
  // Workout Work-in-Progress context (to display a focused session execution page)
  const [activeWorkoutDetail, setActiveWorkoutDetail] = useState<Workout | null>(null);

  // General Application States loaded from LocalStorage
  const [workouts, setWorkouts] = useState<Workout[]>(() => {
    const saved = localStorage.getItem('fitnes_workouts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved workouts", e);
      }
    }
    return defaultWorkouts;
  });

  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('fitnes_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved stats", e);
      }
    }
    return {
      streak: 3, // start with a nice default motivator
      totalWorkoutMinutes: 180,
      completedWorkoutsCount: 3,
      history: [
        {
          id: 'hist-init-1',
          date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          workoutName: 'Sesi Legs & Abs (Kaki & Perut)',
          day: 'Jumat',
          duration: 65,
          completedExercisesCount: 6,
          totalExercisesCount: 6
        },
        {
          id: 'hist-init-2',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          workoutName: 'Sesi Push (Dada, Bahu, Trisep)',
          day: 'Senin',
          duration: 60,
          completedExercisesCount: 5,
          totalExercisesCount: 5
        },
        {
          id: 'hist-init-3',
          date: new Date().toISOString().split('T')[0],
          workoutName: 'Sesi Pull (Punggung & Bisep)',
          day: 'Rabu',
          duration: 55,
          completedExercisesCount: 5,
          totalExercisesCount: 5
        }
      ]
    };
  });

  const [selectedDay, setSelectedDay] = useState<Workout['day']>(() => {
    // Default focus to today's Indonesian name
    const idDays: Record<number, Workout['day']> = {
      0: 'Minggu',
      1: 'Senin',
      2: 'Selasa',
      3: 'Rabu',
      4: 'Kamis',
      5: 'Jumat',
      6: 'Sabtu'
    };
    const currentDayIndex = new Date().getDay();
    return idDays[currentDayIndex] || 'Senin';
  });

  // Manual Creation modal trigger
  const [showFormModal, setShowFormModal] = useState(false);
  const [targetCreationDay, setTargetCreationDay] = useState<Workout['day']>('Senin');

  // Side Effect: Local Storage Synchronization
  useEffect(() => {
    localStorage.setItem('fitnes_workouts', JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem('fitnes_stats', JSON.stringify(stats));
  }, [stats]);

  // Core Mutation Handlers
  const handleUpdateWorkout = (updatedWorkout: Workout) => {
    const nextWorkouts = workouts.map(w => w.id === updatedWorkout.id ? updatedWorkout : w);
    setWorkouts(nextWorkouts);
    if (activeWorkoutDetail?.id === updatedWorkout.id) {
      setActiveWorkoutDetail(updatedWorkout);
    }
  };

  const handleDeleteWorkout = (workoutId: string) => {
    const nextWorkouts = workouts.filter(w => w.id !== workoutId);
    setWorkouts(nextWorkouts);
    setActiveWorkoutDetail(null);
  };

  const handleAddManualWorkout = (day: Workout['day']) => {
    setTargetCreationDay(day);
    setShowFormModal(true);
  };

  const handleSaveManualWorkout = (newMetaData: Omit<Workout, 'id' | 'exercises' | 'isCompleted'>) => {
    const newWorkout: Workout = {
      id: `man-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: newMetaData.name,
      day: newMetaData.day,
      muscleGroup: newMetaData.muscleGroup,
      duration: newMetaData.duration,
      notes: newMetaData.notes,
      isCompleted: false,
      exercises: [] // User adds exercises directly within the detail screen dynamically
    };

    setWorkouts([...workouts, newWorkout]);
    setShowFormModal(false);
    
    // Jump straight to detail focus to add exercises immediately
    setActiveWorkoutDetail(newWorkout);
  };

  const handleCompleteWorkout = (completedWorkout: Workout) => {
    // 1. Mark completed inside our primary workout list
    const updatedWorkouts = workouts.map(w => {
      if (w.id === completedWorkout.id) {
        return { ...w, isCompleted: true };
      }
      return w;
    });
    setWorkouts(updatedWorkouts);

    // 2. Format a new history log entry
    const todayStr = new Date().toISOString().split('T')[0];
    const totalEx = completedWorkout.exercises.length;
    const completedEx = completedWorkout.exercises.filter(ex => ex.isCompleted).length;

    const historyEntry = {
      id: `hist-${Date.now()}`,
      date: todayStr,
      workoutName: completedWorkout.name,
      day: completedWorkout.day,
      duration: completedWorkout.duration,
      completedExercisesCount: completedEx,
      totalExercisesCount: totalEx
    };

    // 3. Increment streak if not already logged today
    let newStreak = stats.streak;
    if (stats.lastCompletedDate !== todayStr) {
      newStreak += 1;
    }

    setStats(prev => ({
      ...prev,
      streak: newStreak,
      lastCompletedDate: todayStr,
      totalWorkoutMinutes: prev.totalWorkoutMinutes + completedWorkout.duration,
      completedWorkoutsCount: prev.completedWorkoutsCount + 1,
      history: [...prev.history, historyEntry]
    }));

    // Back to view and show alert toast celebration
    setActiveWorkoutDetail(null);
    setActiveTab('dashboard');
  };

  // AI & Preset routine applications
  const handleApplyNewWeeklySchedule = (newWorkouts: Workout[]) => {
    setWorkouts(newWorkouts);
    setActiveWorkoutDetail(null);
    setActiveTab('schedule');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-lime-400 selection:text-neutral-950 flex flex-col justify-between">
      
      {/* Visual Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-black border-b-4 border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex flex-col sm:flex-row items-center justify-between py-3 gap-2">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-lime-400 border-2 border-black flex items-center justify-center brutalist-shadow-lime">
              <Dumbbell className="w-6 h-6 text-neutral-950 fill-neutral-950" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black font-display leading-none text-white tracking-tighter">
                FITNES <span className="text-lime-400">JADWAL</span>
              </h1>
              <p className="text-[10px] text-zinc-400 font-mono tracking-widest font-black uppercase">MAXIMUM INTENSITY WORKOUTS</p>
            </div>
          </div>

          {/* Tab Navigation Controls (Responsive & clean with brutalist accents) */}
          <nav className="flex items-center gap-1.5">
            <button
              onClick={() => { setActiveTab('dashboard'); setActiveWorkoutDetail(null); }}
              className={`flex items-center gap-1 px-4 py-2 font-black transition text-xs uppercase ${
                activeTab === 'dashboard' && !activeWorkoutDetail
                  ? 'bg-lime-400 text-black border-2 border-black'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900 border-2 border-transparent'
              }`}
            >
              <Activity className="w-3.5 h-3.5 stroke-[2.5px]" />
              <span>BERANDA</span>
            </button>

            <button
              onClick={() => { setActiveTab('schedule'); setActiveWorkoutDetail(null); }}
              className={`flex items-center gap-1 px-4 py-2 font-black transition text-xs uppercase ${
                activeTab === 'schedule' || activeWorkoutDetail
                  ? 'bg-lime-400 text-black border-2 border-black'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900 border-2 border-transparent'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 stroke-[2.5px]" />
              <span>JADWAL SAYA</span>
            </button>

            <button
              onClick={() => { setActiveTab('ai-coach'); setActiveWorkoutDetail(null); }}
              className={`flex items-center gap-1.5 px-4 py-2 font-black transition text-xs uppercase ${
                activeTab === 'ai-coach'
                  ? 'bg-white text-black border-2 border-black'
                  : 'bg-zinc-900 text-lime-400 hover:bg-zinc-800 border-2 border-zinc-850'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 stroke-[2.5px]" />
              <span>RENCANA AI</span>
            </button>

            <button
              onClick={() => { setActiveTab('preset-library'); setActiveWorkoutDetail(null); }}
              className={`flex items-center gap-1 px-4 py-2 font-black transition text-xs uppercase ${
                activeTab === 'preset-library'
                  ? 'bg-lime-400 text-black border-2 border-black'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900 border-2 border-transparent'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 stroke-[2.5px]" />
              <span>TEMPLATE</span>
            </button>
          </nav>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl w-full mx-auto px-4 md:px-6 py-8 flex-grow">
        
        {/* Render a detailed active ongoing workout session sheet */}
        {activeWorkoutDetail ? (
          <WorkoutDetail
            workout={activeWorkoutDetail}
            onBack={() => setActiveWorkoutDetail(null)}
            onUpdateWorkout={handleUpdateWorkout}
            onDeleteWorkout={handleDeleteWorkout}
            onCompleteWorkout={handleCompleteWorkout}
          />
        ) : (
          /* Otherwise render standard tabs navigation content */
          <div>
            {activeTab === 'dashboard' && (
              <Dashboard 
                stats={stats} 
                workouts={workouts}
                onSelectDay={(day) => {
                  setSelectedDay(day);
                  setActiveTab('schedule');
                }}
              />
            )}

            {activeTab === 'schedule' && (
              <WeeklySchedule
                workouts={workouts}
                activeDay={selectedDay}
                onSelectDay={setSelectedDay}
                onSelectWorkout={setActiveWorkoutDetail}
                onAddManualWorkout={handleAddManualWorkout}
              />
            )}

            {activeTab === 'ai-coach' && (
              <AIGenerator
                onBack={() => setActiveTab('dashboard')}
                onApplySchedule={handleApplyNewWeeklySchedule}
              />
            )}

            {activeTab === 'preset-library' && (
              <LibraryRoutines
                onBack={() => setActiveTab('dashboard')}
                onApplyPreset={handleApplyNewWeeklySchedule}
              />
            )}
          </div>
        )}

      </main>

      {/* Manual creation overlay modal */}
      {showFormModal && (
        <WorkoutFormModal
          day={targetCreationDay}
          onClose={() => setShowFormModal(false)}
          onSave={handleSaveManualWorkout}
        />
      )}

      {/* Sleek footer credit with local timezone status */}
      <footer className="bg-black border-t-4 border-zinc-800 py-6 mt-12 text-center text-xs text-zinc-400 font-sans leading-relaxed">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-extrabold uppercase tracking-wide">&copy; 2026 JADWAL FITNES AI. POWERED BY GEMINI PRO.</p>
          <div className="flex gap-4 font-mono text-[10px] text-zinc-400">
            <span className="bg-zinc-900 px-3 py-1 border border-zinc-800 text-lime-400 font-bold uppercase">SUHU OTOT: GAGAH 🔥</span>
            <span className="bg-zinc-900 px-3 py-1 border border-zinc-800 text-white font-bold uppercase">TARGET KALORI: TERLACAK</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
