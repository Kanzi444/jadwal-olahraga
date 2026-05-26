import React, { useState } from 'react';
import { Workout, Exercise } from '../types';
import { Clock, Dumbbell, Trash2, CheckCircle2, ChevronLeft, Plus, Save, SquareDot, CheckSquare, Sparkles } from 'lucide-react';

interface WorkoutDetailProps {
  workout: Workout;
  onBack: () => void;
  onUpdateWorkout: (updatedWorkout: Workout) => void;
  onDeleteWorkout: (workoutId: string) => void;
  onCompleteWorkout: (workout: Workout) => void;
}

export const WorkoutDetail: React.FC<WorkoutDetailProps> = ({
  workout,
  onBack,
  onUpdateWorkout,
  onDeleteWorkout,
  onCompleteWorkout,
}) => {
  const [exercises, setExercises] = useState<Exercise[]>(workout.exercises);
  const [newExerciseName, setNewExerciseName] = useState('');
  const [newExerciseSets, setNewExerciseSets] = useState(3);
  const [newExerciseReps, setNewExerciseReps] = useState('10-12');
  const [newExerciseWeight, setNewExerciseWeight] = useState('Beban Tubuh');
  const [showAddForm, setShowAddForm] = useState(false);
  const [isEditingMeta, setIsEditingMeta] = useState(false);

  // Meta state editing
  const [workoutName, setWorkoutName] = useState(workout.name);
  const [workoutNotes, setWorkoutNotes] = useState(workout.notes || '');
  const [workoutDuration, setWorkoutDuration] = useState(workout.duration);

  // Stats
  const completedCount = exercises.filter(e => e.isCompleted).length;
  const totalCount = exercises.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const toggleExerciseCheck = (exerciseId: string) => {
    const updated = exercises.map(ex => {
      if (ex.id === exerciseId) {
        return { ...ex, isCompleted: !ex.isCompleted };
      }
      return ex;
    });
    setExercises(updated);
    onUpdateWorkout({ ...workout, exercises: updated });
  };

  const handleUpdateWeight = (exerciseId: string, value: string) => {
    const updated = exercises.map(ex => {
      if (ex.id === exerciseId) {
        return { ...ex, weight: value };
      }
      return ex;
    });
    setExercises(updated);
    onUpdateWorkout({ ...workout, exercises: updated });
  };

  const handleAddExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExerciseName.trim()) return;

    const newEx: Exercise = {
      id: Math.random().toString(36).substr(2, 9),
      name: newExerciseName.trim(),
      sets: newExerciseSets,
      reps: newExerciseReps,
      weight: newExerciseWeight.trim(),
      isCompleted: false
    };

    const updated = [...exercises, newEx];
    setExercises(updated);
    onUpdateWorkout({ ...workout, exercises: updated });

    // Reset Form
    setNewExerciseName('');
    setNewExerciseSets(3);
    setNewExerciseReps('10-12');
    setNewExerciseWeight('Beban Tubuh');
    setShowAddForm(false);
  };

  const handleDeleteExercise = (exerciseId: string) => {
    const updated = exercises.filter(ex => ex.id !== exerciseId);
    setExercises(updated);
    onUpdateWorkout({ ...workout, exercises: updated });
  };

  const handleSaveMetaChanges = () => {
    onUpdateWorkout({
      ...workout,
      name: workoutName,
      notes: workoutNotes,
      duration: workoutDuration
    });
    setIsEditingMeta(false);
  };

  const handleCompletedAll = () => {
    const allCompletedExercises = exercises.map(ex => ({ ...ex, isCompleted: true }));
    setExercises(allCompletedExercises);
    const updatedWorkout = { ...workout, exercises: allCompletedExercises, isCompleted: true };
    onUpdateWorkout(updatedWorkout);
    onCompleteWorkout(updatedWorkout);
  };

  return (
    <div className="space-y-8">
      {/* Upper Navigation Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest text-zinc-300 hover:text-white bg-zinc-900 border-2 border-zinc-800 px-5 py-3 transition font-mono"
        >
          <ChevronLeft className="w-4 h-4 text-lime-400 stroke-[3px]" />
          <span>KEMBALI KE JADWAL</span>
        </button>

        <button
          onClick={() => {
            if (confirm('Apakah Anda yakin ingin menghapus seluruh sesi latihan ini dari jadwal Anda?')) {
              onDeleteWorkout(workout.id);
            }
          }}
          className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest text-red-500 hover:text-white bg-red-950/20 hover:bg-red-900/40 border-2 border-red-900 px-5 py-3 transition font-mono"
        >
          <Trash2 className="w-4 h-4 text-red-500" />
          <span>HAPUS SESI LATIHAN</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side Column: Sesi Meta & Tracker */}
        <div className="bg-zinc-900 border-4 border-zinc-800 p-6 space-y-6 brutalist-shadow">
          {isEditingMeta ? (
            <div className="space-y-4">
              <h3 className="text-lg font-black text-white uppercase tracking-widest font-mono pb-2 border-b-2 border-zinc-800">EDIT SESI</h3>
              
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Nama Sesi Latihan</label>
                <input
                  type="text"
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  className="w-full bg-black border-2 border-zinc-800 px-3 py-2 rounded-none text-sm text-white focus:outline-none focus:border-lime-400 font-display font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Target Kelompok Otot</label>
                <span className="text-xs bg-black block border-2 border-zinc-800 text-zinc-400 p-2 font-mono uppercase font-black">
                  {workout.muscleGroup}
                </span>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Estimasi Durasi (Menit)</label>
                <input
                  type="number"
                  value={workoutDuration}
                  onChange={(e) => setWorkoutDuration(Number(e.target.value))}
                  className="w-full bg-black border-2 border-zinc-800 px-3 py-2 rounded-none text-sm text-white focus:outline-none focus:border-lime-400 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Catatan Tambahan</label>
                <textarea
                  value={workoutNotes}
                  onChange={(e) => setWorkoutNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-black border-2 border-zinc-800 p-3 text-xs text-zinc-300 focus:outline-none focus:border-lime-400"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSaveMetaChanges}
                  className="flex-1 bg-lime-400 hover:bg-lime-500 text-black border-2 border-black font-black py-2 text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 font-mono"
                >
                  <Save className="w-4 h-4" />
                  <span>SIMPAN</span>
                </button>
                <button
                  onClick={() => {
                    setWorkoutName(workout.name);
                    setWorkoutNotes(workout.notes || '');
                    setWorkoutDuration(workout.duration);
                    setIsEditingMeta(false);
                  }}
                  className="bg-zinc-800 hover:bg-zinc-750 text-zinc-300 font-bold border-2 border-zinc-700 px-3 py-2 text-xs uppercase tracking-wider transition font-mono"
                >
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 text-[10px] font-black bg-white text-black uppercase font-mono tracking-widest border border-black">
                HARI {workout.day}
              </span>
              
              <div>
                <h3 className="text-3xl font-black font-display text-white uppercase tracking-tighter leading-tight italic">{workout.name}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs text-lime-400 mt-2 bg-black px-3 py-1 border border-zinc-800 font-mono font-black uppercase tracking-widest">
                  <Dumbbell className="w-4 h-4 text-lime-400 stroke-[2.5px]" /> {workout.muscleGroup}
                </span>
              </div>

              <div className="flex items-center gap-6 text-xs font-mono font-black uppercase tracking-wider py-4 border-y-2 border-zinc-800">
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <Clock className="w-4 h-4 text-zinc-500" />
                  <span>{workout.duration} MENIT</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400" />
                  <span>{completedCount} / {totalCount} DIKERJAKAN</span>
                </div>
              </div>

              {workout.notes && (
                <div className="bg-black p-4 border-l-4 border-lime-400 border-y border-r border-zinc-850 text-zinc-300 text-xs leading-relaxed italic">
                  &ldquo;{workout.notes}&rdquo;
                </div>
              )}

              <button
                onClick={() => setIsEditingMeta(true)}
                className="w-full text-center text-xs text-lime-400 font-black uppercase tracking-widest hover:underline decoration-2 underline-offset-4"
              >
                Pindai / Edit Detail Sesi Latihan ini &rarr;
              </button>
            </div>
          )}

          {/* Progress Tracker Card info styled brutalist */}
          <div className="p-5 bg-black border-4 border-zinc-800 space-y-4 brutalist-shadow-lime">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-white flex items-center gap-1.5 uppercase tracking-widest font-mono">
                <Sparkles className="w-4 h-4 text-lime-400" /> STATUS SESI
              </span>
              <span className="text-xs text-lime-400 font-mono font-black">{percentage}% COMPLETE</span>
            </div>

            <div className="w-full bg-zinc-900 h-4 border border-zinc-700">
              <div 
                className="bg-lime-400 h-full transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>

            {percentage === 100 ? (
              <div className="text-center py-1">
                <p className="text-xs font-black text-lime-400 uppercase tracking-wider">Luar biasa! Seluruh latihan telah diselesaikan!</p>
              </div>
            ) : (
              <p className="text-[10px] text-zinc-450 leading-normal uppercase font-bold tracking-wider">
                Centang setiap gerakan setelah Anda menyelesaikannya untuk mengukir progres besi hari ini secara presisi.
              </p>
            )}

            <button
              onClick={handleCompletedAll}
              disabled={totalCount === 0}
              className={`w-full py-4 border-2 border-black font-black text-xs uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 ${
                percentage === 100 
                  ? 'bg-emerald-400 text-black shadow-[4px_4px_0px_0px_#10b981]' 
                  : 'bg-lime-400 text-black shadow-[4px_4px_0px_0px_#84cc16]'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <CheckCircle2 className="w-4 h-4 stroke-[2.5px]" />
              <span>Selesaikan Sesi Ini & Lapor!</span>
            </button>
          </div>

        </div>

        {/* Right Side Column: Playlist of Workout Exercises */}
        <div className="lg:col-span-2 bg-zinc-900 border-4 border-zinc-800 p-6 space-y-6 brutalist-shadow">
          <div className="flex items-center justify-between pb-4 border-b-2 border-zinc-800">
            <div>
              <h3 className="text-xl font-black uppercase text-white tracking-tight">Gerakan Latihan ({totalCount})</h3>
              <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider mt-1">CATAT SETS, REPETISI, DAN BEBAN LOGAM BERAT</p>
            </div>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-1.5 px-4 py-2 bg-zinc-800 text-white border-2 border-zinc-700 text-xs font-black uppercase tracking-wider hover:bg-zinc-750 transition"
            >
              <Plus className="w-4 h-4 text-lime-400 stroke-[2.5px]" />
              <span>TAMBAH GERAKAN</span>
            </button>
          </div>

          {/* Quick inline insert exercise form with brutalist cards */}
          {showAddForm && (
            <form onSubmit={handleAddExercise} className="bg-black p-5 border-2 border-zinc-800 space-y-4">
              <h4 className="text-sm font-black text-white uppercase tracking-widest font-mono pb-2 border-b border-zinc-850">LATIHAN BARU</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1">Nama Gerakan</label>
                  <input
                    type="text"
                    required
                    placeholder="misal: Bench Press, Pull Up, Squats"
                    value={newExerciseName}
                    onChange={(e) => setNewExerciseName(e.target.value)}
                    className="w-full bg-zinc-900 border-2 border-zinc-800 p-2 text-xs text-white focus:outline-none focus:border-lime-400 rounded-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1">Set Latihan</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newExerciseSets}
                    onChange={(e) => setNewExerciseSets(Number(e.target.value))}
                    className="w-full bg-zinc-900 border-2 border-zinc-800 p-2 text-xs text-white focus:outline-none focus:border-lime-400 rounded-none font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1">Repetisi (Reps)</label>
                  <input
                    type="text"
                    placeholder="misal: 10-12, 15, atau 45 dtk"
                    value={newExerciseReps}
                    onChange={(e) => setNewExerciseReps(e.target.value)}
                    className="w-full bg-zinc-900 border-2 border-zinc-800 p-2 text-xs text-white focus:outline-none focus:border-lime-400 rounded-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1">Beban Mulai</label>
                  <input
                    type="text"
                    placeholder="misal: Beban Tubuh, 20 kg, Max"
                    value={newExerciseWeight}
                    onChange={(e) => setNewExerciseWeight(e.target.value)}
                    className="w-full bg-zinc-900 border-2 border-zinc-800 p-2 text-xs text-white focus:outline-none focus:border-lime-400 rounded-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="bg-transparent hover:bg-zinc-900 text-zinc-400 font-bold px-4 py-2 text-xs uppercase tracking-wider transition rounded-none border border-transparent hover:border-zinc-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-lime-400 hover:bg-lime-500 text-black border-2 border-black font-black px-5 py-2 text-xs uppercase tracking-wider transition rounded-none font-mono"
                >
                  TAMBAHKAN GERAKAN
                </button>
              </div>
            </form>
          )}

          {/* List layout of exercises */}
          {exercises.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 text-xs font-bold uppercase tracking-wider border-2 border-dashed border-zinc-800 bg-black/40">
              Belum ada gerakan latihan dalam sesi ini. Silakan klik + TAMBAH GERAKAN di atas!
            </div>
          ) : (
            <div className="space-y-4">
              {exercises.map((ex, idx) => (
                <div 
                  key={ex.id}
                  className={`p-5 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition duration-150 ${
                    ex.isCompleted 
                      ? 'bg-emerald-950/10 border-emerald-900 text-zinc-400' 
                      : 'bg-black border-zinc-800 hover:border-lime-400 text-white brutalist-shadow'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Tick box */}
                    <button
                      onClick={() => toggleExerciseCheck(ex.id)}
                      className="mt-1 flex-none border-2 border-zinc-700 bg-zinc-900 text-lime-400 hover:border-lime-400 transition p-0.5"
                    >
                      {ex.isCompleted ? (
                        <CheckSquare className="w-5 h-5 text-emerald-400 stroke-[3px]" />
                      ) : (
                        <div className="w-5 h-5 rounded-none hover:bg-zinc-800 transition" />
                      )}
                    </button>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-zinc-500 font-mono font-bold">#0{idx+1}</span>
                        <h4 className={`text-lg font-black uppercase tracking-tight ${ex.isCompleted ? 'line-through text-zinc-500' : 'text-zinc-100 italic'}`}>
                          {ex.name}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-bold font-mono">
                        <span className="bg-zinc-900 px-2 py-0.5 border border-zinc-850 text-white font-black uppercase">
                          {ex.sets} SET
                        </span>
                        <span>&times;</span>
                        <span className="bg-zinc-900 px-2 py-0.5 border border-zinc-850 text-lime-400 font-black uppercase">
                          {ex.reps} REPS
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Weight modifier input & Trash */}
                  <div className="flex items-center gap-4 self-end sm:self-auto shrink-0 font-mono">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-400 font-black uppercase tracking-widest font-mono">BEBAN:</span>
                      <input
                        type="text"
                        value={ex.weight || 'Beban Tubuh'}
                        onChange={(e) => handleUpdateWeight(ex.id, e.target.value)}
                        className="bg-zinc-900 border-2 border-zinc-800 text-xs px-3 py-1 text-center font-bold text-white focus:outline-none focus:border-lime-400 tracking-wide rounded-none max-w-[120px]"
                        placeholder="Beban Tubuh"
                      />
                    </div>

                    <button
                      onClick={() => handleDeleteExercise(ex.id)}
                      className="p-2 hover:bg-zinc-850 hover:text-red-400 text-zinc-500 border border-transparent hover:border-zinc-800 transition"
                      title="Hapus gerakan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
