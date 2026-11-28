// Kakeibo House — the Sora household, November 2026.
// The Soras are a fictional sample household of four (two earners, two children)
// living in a rented house in a small port city. Every figure on this site is an
// illustrative sample in yen, sized to an ordinary Japanese household budget —
// it is not official statistics and it is not a real family's record. The site
// says so on its own pages, so nobody mistakes the sample for a survey.

export const household = {
  name: 'The Sora Household',
  month: 'November 2026',
  members: '2 earners · 2 children (9 and 5) · rented house, small port city',
  note: 'Sample household. All figures are illustrative examples in Japanese yen.',
};

export const income = [
  { label: 'Salary — first earner (take-home)', amount: 286000, day: 25 },
  { label: 'Salary — second earner, part-time (take-home)', amount: 98000, day: 25 },
  { label: 'Child allowance (2 children)', amount: 25000, day: 10 },
  { label: 'Market stall, two Saturdays', amount: 19000, day: 15 },
];

// Envelope budgets: the money is divided on payday into named envelopes.
// spent is filled in from the ledger below, never typed twice.
export const envelopes = [
  { id: 'home', label: 'Home & rent', room: 'The roof', budget: 118000, color: '#1d2a3a', blurb: 'Rent ¥105,000, repairs and household goods.' },
  { id: 'food', label: 'Food & market', room: 'The kitchen', budget: 72000, color: '#c73e2e', blurb: 'Weekly market, school lunches, one family meal out.' },
  { id: 'utilities', label: 'Utilities', room: 'The hearth', budget: 28000, color: '#b98a2f', blurb: 'Electricity, gas, water, phones and internet.' },
  { id: 'travel', label: 'Travel & school runs', room: 'The doorway', budget: 24000, color: '#5b7a4a', blurb: 'Fuel, train passes, bicycle repairs.' },
  { id: 'children', label: 'Children & learning', room: 'The study', budget: 36000, color: '#7a5ba6', blurb: 'Swimming, books, school trips, shoes that fit.' },
  { id: 'health', label: 'Health & care', room: 'The quiet room', budget: 18000, color: '#2e7a8a', blurb: 'Clinic visits, medicine, haircuts.' },
  { id: 'joy', label: 'Joy & small treats', room: 'The garden', budget: 20000, color: '#d2691e', blurb: 'Cinema, matcha sweets, a record, flowers.' },
  { id: 'future', label: 'Future & savings', room: 'The storehouse', budget: 52000, color: '#40513b', blurb: 'Straight to savings on payday — pay the future first.' },
  { id: 'buffer', label: 'Unexpected & buffer', room: 'The cushion', budget: 60000, color: '#8a6d3b', blurb: 'The month never goes to plan. This envelope is the plan for that — untouched so far in November, and December’s bills are already counted against the income, not against luck.' },
];

// The ledger: every entry for November, in order. amount is yen spent;
// income rows live in `income` above and are not repeated here.
export const ledger = [
  { day: 1, label: 'Rent for November', env: 'home', amount: 105000 },
  { day: 1, label: 'Savings moved on payday', env: 'future', amount: 52000 },
  { day: 2, label: 'Weekly market — vegetables, fish, rice', env: 'food', amount: 11840 },
  { day: 3, label: 'Electricity bill (October use)', env: 'utilities', amount: 8640 },
  { day: 4, label: 'Swimming lessons, both children', env: 'children', amount: 11000 },
  { day: 5, label: 'Train pass top-up', env: 'travel', amount: 6480 },
  { day: 6, label: 'Clinic visit and medicine', env: 'health', amount: 3240 },
  { day: 7, label: 'Cinema — family matinee', env: 'joy', amount: 5600 },
  { day: 8, label: 'Gas bill', env: 'utilities', amount: 5120 },
  { day: 9, label: 'Weekly market — market day', env: 'food', amount: 10260 },
  { day: 10, label: 'School lunch fees', env: 'children', amount: 8800 },
  { day: 11, label: 'Fuel for the small car', env: 'travel', amount: 5200 },
  { day: 12, label: 'Haircuts, two children', env: 'health', amount: 3600 },
  { day: 13, label: 'Household goods — detergent, bulbs, tape', env: 'home', amount: 4380 },
  { day: 14, label: 'Matcha sweets and tea with neighbours', env: 'joy', amount: 2840 },
  { day: 16, label: 'Weekly market — vegetables and eggs', env: 'food', amount: 9870 },
  { day: 17, label: 'Water bill (two months)', env: 'utilities', amount: 6980 },
  { day: 18, label: 'Picture books and a school trip fee', env: 'children', amount: 7450 },
  { day: 19, label: 'Bicycle brake repair', env: 'travel', amount: 4200 },
  { day: 20, label: 'Phones and internet', env: 'utilities', amount: 7980 },
  { day: 21, label: 'Family meal out — noodle shop', env: 'food', amount: 6800 },
  { day: 22, label: 'A record and flowers for the table', env: 'joy', amount: 4980 },
  { day: 23, label: 'Weekly market — fish and tofu', env: 'food', amount: 11230 },
  { day: 24, label: 'New shoes for the nine-year-old', env: 'children', amount: 5980 },
  { day: 25, label: 'Medicine refill', env: 'health', amount: 2180 },
  { day: 26, label: 'Light rail day tickets, family trip', env: 'travel', amount: 3600 },
  { day: 27, label: 'Cleaning supplies and a door mat', env: 'home', amount: 5120 },
  { day: 28, label: 'Weekly market — end of month basket', env: 'food', amount: 9460 },
];

export const bills = [
  { label: 'Rent — December', due: 'Dec 1', amount: 105000 },
  { label: 'Electricity (November use)', due: 'Dec 3', amount: 9200 },
  { label: 'School lunch — December', due: 'Dec 10', amount: 8800 },
  { label: 'Phones and internet', due: 'Dec 20', amount: 7980 },
];

export const goals = [
  { label: 'Bicycle fund — a bigger bike for spring', target: 45000, saved: 31500, due: 'March 2027' },
  { label: 'Summer trip to see grandparents', target: 120000, saved: 68000, due: 'August 2027' },
  { label: 'Rainy-day cushion (3 months of rent)', target: 315000, saved: 214000, due: 'No date — steady' },
  { label: 'New kotatsu blanket before winter', target: 18000, saved: 18000, due: 'Done — bought Nov 27' },
];

export const subscriptions = [
  { label: 'Music streaming, family plan', monthly: 1480, used: 'Every day' },
  { label: 'Film streaming', monthly: 990, used: 'Twice a week' },
  { label: 'Photo storage', monthly: 380, used: 'Automatic backup' },
  { label: 'Gym app nobody opens', monthly: 1200, used: 'Not opened in 74 days' },
  { label: 'News site, second subscription', monthly: 980, used: 'Read on Sundays only' },
];

// Real figures for comparison — NOT the Sora sample. These are official
// statistics, checked against the source document itself:
// Statistics Bureau of Japan (Ministry of Internal Affairs and
// Communications), Family Income and Expenditure Survey, annual averages
// for 2024, households of two or more persons (average 2.88 persons).
// Source: "Family Income and Expenditure Survey Report [Income and
// Expenditure], Summary of 2024 Annual Averages" (stat.go.jp).
export const japanStats = [
  { label: 'All consumption spending', value: 300243, note: 'per household, per month, 2024 average' },
  { label: 'Food', value: 89936, note: 'per month — an Engel coefficient of 28.3% of spending' },
  { label: 'Fuel, light & water', value: 23111, note: 'per month — electricity, gas, other fuel and water' },
];
export const japanStatsSource = 'Statistics Bureau of Japan, Family Income and Expenditure Survey — annual averages for 2024, households of two or more persons (stat.go.jp). Real official figures, shown only for comparison; the Soras above are a fictional sample and are not part of this survey.';

export const questions = [
  { q: 'How much do we have?', a: 'Income this month is ¥428,000. It arrived in four parts, and every yen was given a job on payday.' },
  { q: 'How much do we want to save?', a: '¥52,000 — 12% of income — moved to the storehouse envelope before anything else was spent.' },
  { q: 'How much did we spend?', a: 'The ledger answers this to the yen, envelope by envelope, with nothing rounded away or hidden.' },
  { q: 'How can we do better?', a: 'November found ¥2,180 a month in subscriptions nobody uses. Cancelling them funds the bicycle by spring.' },
];
