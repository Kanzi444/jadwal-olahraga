export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string; // can be "12" or "8-12" or "Sesuai limit"
  weight?: string; // e.g. "Beban Tubuh", "10 kg", etc.
  isCompleted?: boolean;
}

export interface Workout {
  id: string;
  name: string;
  day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';
  muscleGroup: string; // e.g. "Dada & Trisep", "Kaki", "Kardio", "Rest"
  duration: number; // in minutes
  exercises: Exercise[];
  isCompleted: boolean;
  notes?: string;
}

export interface PresetRoutine {
  id: string;
  name: string;
  description: string;
  level: 'Pemula' | 'Menengah' | 'Mahir';
  muscleTarget: string;
  workouts: Workout[];
}

export interface UserPreferences {
  goal: string;
  equipment: string;
  level: string;
  daysPerWeek: number;
}

export interface WorkoutHistoryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  workoutName: string;
  day: string;
  duration: number;
  completedExercisesCount: number;
  totalExercisesCount: number;
}

export interface UserStats {
  streak: number;
  lastCompletedDate?: string; // YYYY-MM-DD
  totalWorkoutMinutes: number;
  completedWorkoutsCount: number;
  history: WorkoutHistoryEntry[];
}
