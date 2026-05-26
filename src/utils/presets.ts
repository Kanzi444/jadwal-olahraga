import { PresetRoutine, Workout, Exercise } from '../types';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const defaultWorkouts: Workout[] = [
  {
    id: 'w1',
    name: 'Sesi Push (Dada, Bahu, Trisep)',
    day: 'Senin',
    muscleGroup: 'Dada, Bahu & Trisep',
    duration: 60,
    isCompleted: false,
    notes: 'Fokus pada bentuk gerakan yang benar dan kontrol beban.',
    exercises: [
      { id: 'e1_1', name: 'Bench Press (Barbell/Dumbbell)', sets: 4, reps: '8-12', weight: '20 kg', isCompleted: false },
      { id: 'e1_2', name: 'Overhead Press (Bahu)', sets: 3, reps: '10', weight: '15 kg', isCompleted: false },
      { id: 'e1_3', name: 'Incline Dumbbell Press', sets: 3, reps: '12', weight: '12.5 kg', isCompleted: false },
      { id: 'e1_4', name: 'Lateral Raise (Bahu Samping)', sets: 3, reps: '15', weight: '5 kg', isCompleted: false },
      { id: 'e1_5', name: 'Tricep Pushdown (Kabel/Tali)', sets: 4, reps: '12', weight: '15 kg', isCompleted: false }
    ]
  },
  {
    id: 'w2',
    name: 'Sesi Pull (Punggung & Bisep)',
    day: 'Rabu',
    muscleGroup: 'Punggung & Bisep',
    duration: 55,
    isCompleted: false,
    notes: 'Jaga tulang punggung tetap lurus saat deadlift / row.',
    exercises: [
      { id: 'e2_1', name: 'Lat Pulldown', sets: 4, reps: '10-12', weight: '35 kg', isCompleted: false },
      { id: 'e2_2', name: 'Bent Over Row', sets: 3, reps: '10', weight: '25 kg', isCompleted: false },
      { id: 'e2_3', name: 'Seated Cable Row', sets: 3, reps: '12', weight: '30 kg', isCompleted: false },
      { id: 'e2_4', name: 'Bicep Curl (Barbell/Dumbbell)', sets: 3, reps: '12', weight: '10 kg', isCompleted: false },
      { id: 'e2_5', name: 'Hammer Curl', sets: 3, reps: '15', weight: '7.5 kg', isCompleted: false }
    ]
  },
  {
    id: 'w3',
    name: 'Sesi Legs & Abs (Kaki & Perut)',
    day: 'Jumat',
    muscleGroup: 'Kaki & Perut',
    duration: 65,
    isCompleted: false,
    notes: 'Sesi latihan paling menantang. Jangan lewatkan pemanasan lutut.',
    exercises: [
      { id: 'e3_1', name: 'Squat (Barbell/Dumbbell/Mesin)', sets: 4, reps: '8-10', weight: '30 kg', isCompleted: false },
      { id: 'e3_2', name: 'Leg Press', sets: 3, reps: '12', weight: '60 kg', isCompleted: false },
      { id: 'e3_3', name: 'RDL (Romanian Deadlift)', sets: 3, reps: '10', weight: '25 kg', isCompleted: false },
      { id: 'e3_4', name: 'Lying Leg Curl', sets: 3, reps: '15', weight: '20 kg', isCompleted: false },
      { id: 'e3_5', name: 'Plank', sets: 3, reps: '60 detik', weight: 'Beban Tubuh', isCompleted: false },
      { id: 'e3_6', name: 'Crunches', sets: 3, reps: '20', weight: 'Beban Tubuh', isCompleted: false }
    ]
  }
];

export const presetRoutines: PresetRoutine[] = [
  {
    id: 'pr-1',
    name: 'Push-Pull-Legs (PPL) Semi-Klasik',
    description: 'Program kebugaran 3 hari per minggu yang membagi latihan berdasarkan kelompok otot pendorong, penarik, dan kaki. Sangat bagus untuk membangun massa otot secara seimbang.',
    level: 'Menengah',
    muscleTarget: 'Seluruh Tubuh',
    workouts: defaultWorkouts
  },
  {
    id: 'pr-2',
    name: 'Full Body Kalistenik & Rumahan',
    description: 'Latihan menggunakan berat badan sendiri (bodyweight) tanpa alat berat, fokus pada kekuatan fungsional, mobilitas, dan pengencangan otot.',
    level: 'Pemula',
    muscleTarget: 'Seluruh Tubuh',
    workouts: [
      {
        id: 'cali1',
        name: 'Full Body Circuit A',
        day: 'Selasa',
        muscleGroup: 'Tubuh Bagian Atas & Core',
        duration: 45,
        isCompleted: false,
        notes: 'Lakukan sirkuit ini sebanyak 3-4 putaran dengan istirahat 2 menit setiap akhir putaran.',
        exercises: [
          { id: 'ec1', name: 'Push Up', sets: 4, reps: '10-15', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec2', name: 'Inverted Rows (atau Pull Up)', sets: 4, reps: '8-12', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec3', name: 'Pike Push Up (Bahu)', sets: 3, reps: '8-10', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec4', name: 'Bench Dips', sets: 3, reps: '12', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec5', name: 'Plank Shoulder Taps', sets: 3, reps: '20 (total)', weight: 'Beban Tubuh', isCompleted: false }
        ]
      },
      {
        id: 'cali2',
        name: 'Full Body Circuit B',
        day: 'Kamis',
        muscleGroup: 'Kaki & Kondisi Kardio',
        duration: 40,
        isCompleted: false,
        notes: 'Fokus pada kekuatan plyometrik dan eksplosivitas kaki.',
        exercises: [
          { id: 'ec6', name: 'Bodyweight Squats', sets: 4, reps: '20', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec7', name: 'Walking Lunges', sets: 3, reps: '12 per kaki', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec8', name: 'Glute Bridges', sets: 3, reps: '15', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec9', name: 'Calf Raises (Jinjit)', sets: 4, reps: '20', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'ec10', name: 'Mountain Climbers', sets: 3, reps: '45 detik', weight: 'Beban Tubuh', isCompleted: false }
        ]
      }
    ]
  },
  {
    id: 'pr-3',
    name: 'Sesi Pembakar Lemak & HIIT',
    description: 'Latihan intensitas tinggi dirancang untuk meningkatkan pembakaran kalori, mengoptimalkan kardiovaskular, serta mengencangkan tubuh secara kilat.',
    level: 'Mahir',
    muscleTarget: 'Kardio & Lemak',
    workouts: [
      {
        id: 'hiit1',
        name: 'HIIT Cardio Explosive',
        day: 'Selasa',
        muscleGroup: 'Kardio Tubuh Penuh',
        duration: 35,
        isCompleted: false,
        notes: 'Interval: 40 detik kerja keras, 20 detik istirahat murni.',
        exercises: [
          { id: 'eh1', name: 'Burpees', sets: 4, reps: '40 dtk', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'eh2', name: 'Jump Squat', sets: 4, reps: '40 dtk', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'eh3', name: 'High Knees', sets: 4, reps: '40 dtk', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'eh4', name: 'Push Up to Plank', sets: 3, reps: '40 dtk', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'eh5', name: 'Jumping Jacks', sets: 4, reps: '40 dtk', weight: 'Beban Tubuh', isCompleted: false }
        ]
      },
      {
        id: 'hiit2',
        name: 'Active Recovery & Core Yoga',
        day: 'Sabtu',
        muscleGroup: 'Perut & Fleksibilitas',
        duration: 40,
        isCompleted: false,
        notes: 'Lakukan dengan pernapasan teratur dan mendalam.',
        exercises: [
          { id: 'eh6', name: 'Downward Dog Pose', sets: 1, reps: '3 menit', weight: 'Relaksasi', isCompleted: false },
          { id: 'eh7', name: 'Plank Hold', sets: 3, reps: '60 dtk', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'eh8', name: 'Bicycle Crunches', sets: 3, reps: '25', weight: 'Beban Tubuh', isCompleted: false },
          { id: 'eh9', name: 'Cobra Stretch', sets: 1, reps: '2 menit', weight: 'Peregangan', isCompleted: false }
        ]
      }
    ]
  }
];
