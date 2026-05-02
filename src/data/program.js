// The training program — single source of truth.
// Edit this file to change exercises, prescriptions, or notes.

export const program = {
  Mon: {
    type: 'Limit Bouldering',
    duration: '90 min',
    location: 'Commercial wall',
    notes: 'Hardest single moves of the week. Long warm-up (15 min). 6-10 attempts at limit (V5-V6, occasionally V7). Rest 3-5 min between attempts — this is strength training, not cardio.',
    exercises: [
      { id: 'mon-1', name: 'Warm-up traverse', prescription: '10-15 min', notes: 'Easy traversing, then progressive V0→V3 problems. No skipping this — cold pulls = injuries.', video: 'https://www.youtube.com/watch?v=hcNFu26IFNo' },
      { id: 'mon-2', name: 'Limit attempts', prescription: '6-10 attempts', logFields: ['hardest_grade'], notes: 'Pick 2-3 problems at your absolute limit. Full rest between attempts. Quality over quantity.', video: 'https://www.youtube.com/watch?v=Vhsv2VIPjp4' },
      { id: 'mon-3', name: 'Cool-down problems', prescription: '2-3 problems', notes: 'Easier movement to flush forearms and reinforce technique.' }
    ]
  },
  Tue: {
    type: 'Push + Antagonist',
    duration: '60 min',
    location: 'Gym',
    notes: 'Climb yesterday → fresh upper body today. DB bench is better than barbell for shoulder stability and addressing imbalances.',
    exercises: [
      { id: 'tue-1', name: 'Dumbbell Bench Press', prescription: '4 × 6-8', logFields: ['weight', 'reps'], notes: 'Heavier than barbell sets of 5 since stability is the limiter.', video: 'https://www.youtube.com/shorts/1V3vpcaxRYQ' },
      { id: 'tue-2', name: 'Dumbbell Overhead Press', prescription: '3 × 6-8', logFields: ['weight', 'reps'], notes: 'Seated if possible for better isolation.', video: 'https://www.youtube.com/watch?v=qEwKCR5JCog' },
      { id: 'tue-3', name: 'Incline DB Press or Push-ups', prescription: '3 × 8-10', logFields: ['weight', 'reps'], notes: 'Weighted backpack push-ups once bodyweight gets easy.', video: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
      { id: 'tue-4', name: 'Face Pulls / Band Pull-aparts', prescription: '3 × 15', logFields: ['weight'], notes: 'Critical for shoulder health. Light weight, slow tempo, squeeze shoulder blades.', video: 'https://www.youtube.com/watch?v=eIq5CB9JfKE' },
      { id: 'tue-5', name: 'Reverse Wrist Curls', prescription: '3 × 15', logFields: ['weight'], notes: 'Antagonist for forearm flexors — directly prevents medial elbow pain.', video: 'https://www.youtube.com/watch?v=nRSXC-Sa3wE' },
      { id: 'tue-6', name: 'Scapular Push-ups', prescription: '2 × 15', notes: 'Plank position, shoulder blades together then apart. Activation work.', video: 'https://www.youtube.com/watch?v=akl4hi1NUNs' }
    ]
  },
  Wed: {
    type: 'Board Session',
    duration: '60-75 min',
    location: 'Kilter / MoonBoard / Tension',
    notes: 'Highest-intensity finger stimulus of the week. Long warm-up (boards punish cold fingers). Stop at the first sign of form breakdown.',
    exercises: [
      { id: 'wed-1', name: 'Off-wall warm-up', prescription: '5-10 min', notes: 'Wrist circles, finger band work, light jumping jacks. Get blood flowing.', video: 'https://www.youtube.com/watch?v=RNc5lkTrsRI' },
      { id: 'wed-2', name: 'On-wall warm-up', prescription: '15-20 min', notes: 'Start at lowest angle on jugs. Climb 6-10 easy benchmarks, building intensity gradually. Do NOT skip.', video: 'https://www.youtube.com/watch?v=-VNw75WyF6g' },
      { id: 'wed-3', name: 'Limit benchmarks', prescription: '8-12 attempts', logFields: ['hardest_grade'], notes: 'Pick 2-4 benchmarks at your limit. Rest 3-5 min between. Stop when you feel form going.', video: 'https://www.youtube.com/watch?v=-VNw75WyF6g' },
      { id: 'wed-4', name: 'Cool-down', prescription: '5 min', notes: 'Easy hangs, finger flossing, light stretching.' }
    ]
  },
  Thu: {
    type: 'Pull/Legs + Antagonist',
    duration: '60 min',
    location: 'Gym',
    notes: 'Single-leg work and posterior chain — more climbing-relevant than back squats anyway. Add lifting straps when grip becomes the limiter.',
    exercises: [
      { id: 'thu-1', name: 'Goblet Squat', prescription: '3 × 8-10', logFields: ['weight', 'reps'], notes: 'Single heavy DB at chest. When you hit 15+ reps with max DB, switch focus to Bulgarians.', video: 'https://www.youtube.com/watch?v=MeIiIdhvXT4' },
      { id: 'thu-2', name: 'Romanian Deadlift (DBs)', prescription: '3 × 8-10', logFields: ['weight', 'reps'], notes: 'Soft knees, hinge at hips, feel hamstrings stretch. Use straps when grip fails first.', video: 'https://www.youtube.com/shorts/wqMYwk_-P14' },
      { id: 'thu-3', name: 'Bulgarian Split Squat', prescription: '3 × 8 each leg', logFields: ['weight', 'reps'], notes: 'DBs at sides, back foot on bench. Brutal but unmatched for climbing leg strength.', video: 'https://www.youtube.com/watch?v=hiLF_pF3EJM' },
      { id: 'thu-4', name: 'Weighted Pull-ups', prescription: '4 × 5', logFields: ['weight', 'reps'], notes: 'Backpack or dip belt. Add weight at 8 clean BW reps. Resist doing more sets — climbing already destroys pulling.', video: 'https://www.youtube.com/watch?v=HRV5YKKaeVw' },
      { id: 'thu-5', name: 'Single-leg Calf Raises', prescription: '3 × 12 each', logFields: ['weight'], notes: 'On stair edge for full range. Crucial for foot precision.', video: 'https://www.youtube.com/watch?v=3ZTHvTHE5g4' },
      { id: 'thu-6', name: 'Pike Push-ups', prescription: '3 × 8', notes: 'Vertical pushing for shoulders without overhead loading.', video: 'https://www.youtube.com/watch?v=EA8g7q9jauM' },
      { id: 'thu-7', name: 'Wrist Extensors + Finger Bands', prescription: '2 × 20', notes: 'Rubber band finger extensions + reverse wrist curls. Tendon insurance.', video: 'https://www.youtube.com/watch?v=l9NLGqCXwXg' }
    ]
  },
  Fri: {
    type: 'Rest / Mobility',
    duration: '20-30 min',
    location: 'Anywhere',
    rest: true,
    notes: 'Active recovery. Light yoga, hip openers, T-spine mobility, foam roll forearms. No hard pulling, no fingers under load.',
    exercises: [
      { id: 'fri-1', name: 'Mobility flow', prescription: '20-30 min', notes: 'Optional. T-spine rotations, hip openers, ankle mobility, wrist circles. Forearm massage if sore.', video: 'https://www.youtube.com/watch?v=4BOTvaRaDjI' }
    ]
  },
  Sat: {
    type: 'Project Day',
    duration: '90-120 min',
    location: 'Commercial wall',
    notes: 'Freshest day of the week after Friday rest. Sustained work on 1-3 hard projects. Generous rests. This is where breakthroughs happen.',
    exercises: [
      { id: 'sat-1', name: 'Long warm-up', prescription: '20 min', notes: 'Progressive grades. Get fully primed — projects demand max effort.', video: 'https://www.youtube.com/watch?v=hcNFu26IFNo' },
      { id: 'sat-2', name: 'Project work', prescription: '60-80 min', logFields: ['hardest_grade'], notes: '1-3 projects. Take long rests between attempts. Film yourself for beta refinement.', video: 'https://www.youtube.com/watch?v=zwR0dRFvk3s' },
      { id: 'sat-3', name: 'Volume cooldown', prescription: '15 min', notes: '4-6 problems below your limit for movement reinforcement.' }
    ]
  },
  Sun: {
    type: 'Full Rest',
    duration: '—',
    location: 'Couch',
    rest: true,
    notes: 'Genuine rest day. Eat well, sleep 8+ hours, do nothing strenuous. This is when you actually get stronger.',
    exercises: []
  }
}

export const meals = [
  { name: 'Breakfast', cals: '~700 kcal', desc: 'Oats (80g) cooked with milk, scoop of whey, banana, 2 tbsp peanut butter, handful of berries.' },
  { name: 'Lunch', cals: '~650 kcal', desc: 'Chicken breast (180g) with rice (80g dry), big serving of veg, olive oil drizzle.' },
  { name: 'Pre-train snack', cals: '~300 kcal', desc: 'Greek yogurt (200g) with honey, granola, mixed nuts. Eat 90 min before climbing.' },
  { name: 'Dinner', cals: '~800 kcal', desc: 'Pasta (100g dry) with lean mince (150g), tomato sauce, parmesan, side salad.' },
  { name: 'Pre-bed', cals: '~250 kcal', desc: 'Cottage cheese (200g) with berries, or casein shake. Slow protein for overnight recovery.' },
  { name: 'Climbing days +', cals: '+200 kcal', desc: 'Add a banana + handful of almonds, or extra rice at lunch. Hard sessions burn more.' }
]

export const macros = {
  calories: 2950,
  caloriesNote: 'kcal · ~+300 surplus',
  protein: 150,
  proteinNote: 'grams · 2.1g/kg',
  carbs: 400,
  carbsNote: 'grams',
  fat: 85,
  fatNote: 'grams'
}

export const principles = [
  { title: 'Climbing First', text: 'On overlap days, climb before lifting. Never lift heavy upper body the day before a hard climbing day. The schedule is engineered around fresh fingers for Wed (board) and Sat (projects).' },
  { title: 'Small Surplus', text: '~300 kcal above maintenance. Bigger surpluses just add fat and kill power-to-weight. Patience wins this game — 0.3 kg/week is the sweet spot.' },
  { title: 'Antagonist Work is Mandatory', text: 'Face pulls, push-ups, wrist extensors — not optional. This is how you avoid the elbow tendinopathy that catches every climber who lifts.' },
  { title: 'No Hangboard Yet', text: 'At V4-V6 with under a year of dedicated training, the wall + board provides plenty of finger stimulus. Revisit hangboarding in 6-12 months.' },
  { title: 'Deload Every 4-6 Weeks', text: 'When you start feeling beat up, take a deload week — everything at 60% volume. This is how adaptation locks in.' }
]

export const progressionRules = [
  { title: 'Lifts', text: 'When you hit the top of the rep range with good form on all sets, add 2.5kg next session (or move to the next DB increment). If form breaks, repeat the weight.' },
  { title: 'Pull-ups', text: 'Add weight when you can do 8 clean bodyweight reps. Add 2.5kg increments via backpack or dip belt.' },
  { title: 'Climbing', text: 'Send a grade 3 times across different sessions before considering it your "level." Project the next grade up — most growth happens at your limit.' }
]

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
