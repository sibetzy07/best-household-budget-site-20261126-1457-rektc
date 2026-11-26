// data.js — the Hartley household's seed data for November 2026.
// Every figure is invented for this fictional family. Nothing here is
// fetched from anywhere: it is the starting state the app loads on its
// first visit, before the family edits anything (store.js then saves
// their changes in localStorage).

export const HOUSEHOLD = {
  name: 'The Hartley Family',
  members: 'Maya & Daniel Hartley, with Sofia (9) and Leo (6)',
  month: 'November 2026',
  monthKey: '2026-11',
  currency: 'USD',
  startingBalance: 3240.0, // bank balance on 31 October 2026
};

export const CATEGORIES = [
  { id: 'groceries', label: 'Groceries', color: '#2e7d5b', limit: 1100 },
  { id: 'dining', label: 'Dining Out', color: '#c26a2d', limit: 220 },
  { id: 'housing', label: 'Housing', color: '#33526e', limit: 1650 },
  { id: 'utilities', label: 'Utilities', color: '#7a5ea3', limit: 430 },
  { id: 'transport', label: 'Transport', color: '#2b7a8c', limit: 460 },
  { id: 'health', label: 'Health', color: '#b03a5b', limit: 240 },
  { id: 'entertainment', label: 'Entertainment', color: '#8a6d1d', limit: 150 },
  { id: 'shopping', label: 'Shopping', color: '#4a6fa5', limit: 260 },
  { id: 'kids', label: 'Kids & School', color: '#5b8c3e', limit: 300 },
  { id: 'pets', label: 'Pets', color: '#a05a7a', limit: 130 },
];

// One entry per row. type is 'expense' or 'income'; income rows carry
// category 'income' and are not charged against any budget.
export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', description: 'November rent — Maple Court Apt 4B', category: 'housing', amount: 1650.0, type: 'expense' },
  { id: 't02', date: '2026-11-01', description: 'Maya salary — Northgate Clinic', category: 'income', amount: 2310.0, type: 'income' },
  { id: 't03', date: '2026-11-02', description: 'GreenMart weekly shop', category: 'groceries', amount: 148.62, type: 'expense' },
  { id: 't04', date: '2026-11-02', description: 'Dog food & treats — Pet Barn', category: 'pets', amount: 42.18, type: 'expense' },
  { id: 't05', date: '2026-11-03', description: 'School lunch money — Sofia & Leo', category: 'kids', amount: 40.0, type: 'expense' },
  { id: 't06', date: '2026-11-03', description: 'Bus passes — monthly top-up', category: 'transport', amount: 96.0, type: 'expense' },
  { id: 't07', date: '2026-11-04', description: 'Pizza night — Tony’s', category: 'dining', amount: 38.45, type: 'expense' },
  { id: 't08', date: '2026-11-05', description: 'Electric bill — City Power', category: 'utilities', amount: 141.9, type: 'expense' },
  { id: 't09', date: '2026-11-05', description: 'Kids’ dentist check-up', category: 'health', amount: 85.0, type: 'expense' },
  { id: 't10', date: '2026-11-06', description: 'Daniel freelance — logo design', category: 'income', amount: 740.0, type: 'income' },
  { id: 't11', date: '2026-11-06', description: 'GreenMart weekly shop', category: 'groceries', amount: 132.4, type: 'expense' },
  { id: 't12', date: '2026-11-07', description: 'Cinema — family movie afternoon', category: 'entertainment', amount: 46.5, type: 'expense' },
  { id: 't13', date: '2026-11-08', description: 'Petrol — Shell on Route 9', category: 'transport', amount: 52.3, type: 'expense' },
  { id: 't14', date: '2026-11-09', description: 'Pharmacy — Leo’s inhaler refill', category: 'health', amount: 28.6, type: 'expense' },
  { id: 't15', date: '2026-11-09', description: 'GreenMart weekly shop', category: 'groceries', amount: 121.85, type: 'expense' },
  { id: 't16', date: '2026-11-10', description: 'Sofia’s ballet term fee', category: 'kids', amount: 120.0, type: 'expense' },
  { id: 't17', date: '2026-11-11', description: 'Takeaway Thai — busy Tuesday', category: 'dining', amount: 44.2, type: 'expense' },
  { id: 't18', date: '2026-11-12', description: 'Internet — FiberHome monthly', category: 'utilities', amount: 79.0, type: 'expense' },
  { id: 't19', date: '2026-11-12', description: 'Winter coats — Leo & Sofia', category: 'shopping', amount: 118.9, type: 'expense' },
  { id: 't20', date: '2026-11-13', description: 'Maya salary — Northgate Clinic', category: 'income', amount: 2310.0, type: 'income' },
  { id: 't21', date: '2026-11-13', description: 'GreenMart weekly shop', category: 'groceries', amount: 156.3, type: 'expense' },
  { id: 't22', date: '2026-11-14', description: 'Board games for family night', category: 'entertainment', amount: 34.99, type: 'expense' },
  { id: 't23', date: '2026-11-15', description: 'Petrol — Shell on Route 9', category: 'transport', amount: 48.75, type: 'expense' },
  { id: 't24', date: '2026-11-15', description: 'Vet visit — Biscuit’s annual shots', category: 'pets', amount: 68.0, type: 'expense' },
  { id: 't25', date: '2026-11-16', description: 'Water bill — City Water', category: 'utilities', amount: 67.8, type: 'expense' },
  { id: 't26', date: '2026-11-16', description: 'GreenMart weekly shop', category: 'groceries', amount: 118.44, type: 'expense' },
  { id: 't27', date: '2026-11-17', description: 'School book fair — Sofia', category: 'kids', amount: 32.5, type: 'expense' },
  { id: 't28', date: '2026-11-18', description: 'Lunch out with friends — Maya', category: 'dining', amount: 27.8, type: 'expense' },
  { id: 't29', date: '2026-11-18', description: 'Daniel freelance — website fixes', category: 'income', amount: 740.0, type: 'income' },
  { id: 't30', date: '2026-11-19', description: 'New running shoes — Daniel', category: 'shopping', amount: 89.95, type: 'expense' },
  { id: 't31', date: '2026-11-19', description: 'GreenMart weekly shop', category: 'groceries', amount: 129.7, type: 'expense' },
  { id: 't32', date: '2026-11-20', description: 'Streaming — movies & music', category: 'entertainment', amount: 24.98, type: 'expense' },
  { id: 't33', date: '2026-11-21', description: 'Thanksgiving groceries — turkey & sides', category: 'groceries', amount: 96.55, type: 'expense' },
  { id: 't34', date: '2026-11-21', description: 'Petrol — Shell on Route 9', category: 'transport', amount: 44.1, type: 'expense' },
  { id: 't35', date: '2026-11-22', description: 'Thanksgiving dinner with grandparents', category: 'dining', amount: 62.3, type: 'expense' },
  { id: 't36', date: '2026-11-23', description: 'Leo’s glasses — new frames', category: 'health', amount: 112.0, type: 'expense' },
  { id: 't37', date: '2026-11-23', description: 'GreenMart weekly shop', category: 'groceries', amount: 104.2, type: 'expense' },
  { id: 't38', date: '2026-11-24', description: 'Car insurance — monthly premium', category: 'transport', amount: 186.0, type: 'expense' },
  { id: 't39', date: '2026-11-24', description: 'Craft supplies — Sofia’s school project', category: 'kids', amount: 24.75, type: 'expense' },
  { id: 't40', date: '2026-11-25', description: 'Phone plan — family mobile', category: 'utilities', amount: 112.0, type: 'expense' },
  { id: 't41', date: '2026-11-25', description: 'Coffee & cake — Daniel & Maya', category: 'dining', amount: 18.6, type: 'expense' },
  { id: 't42', date: '2026-11-26', description: 'GreenMart top-up — milk & bread', category: 'groceries', amount: 28.9, type: 'expense' },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', note: 'Three months of essentials, for peace of mind.', target: 6000, saved: 4250 },
  { id: 'g2', name: 'Summer beach trip', note: 'A week at the coast in July — cabin, fuel, ice cream.', target: 2400, saved: 1180 },
  { id: 'g3', name: 'Backyard playset', note: 'Swing set and climbing frame for Sofia and Leo.', target: 900, saved: 340 },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent — Maple Court Apt 4B', amount: 1650.0, due: '2026-11-01', paid: true, note: 'Paid by bank transfer' },
  { id: 'b2', name: 'Electric — City Power', amount: 141.9, due: '2026-11-12', paid: true, note: 'Auto-pay on the 12th' },
  { id: 'b3', name: 'Internet — FiberHome', amount: 79.0, due: '2026-11-15', paid: true, note: 'Auto-pay on the 15th' },
  { id: 'b4', name: 'Water — City Water', amount: 67.8, due: '2026-11-18', paid: true, note: 'Auto-pay on the 18th' },
  { id: 'b5', name: 'Car insurance — SafeDrive', amount: 186.0, due: '2026-11-24', paid: true, note: 'Paid by card' },
  { id: 'b6', name: 'Phone plan — family mobile', amount: 112.0, due: '2026-11-27', paid: false, note: 'Due Friday — pay in the carrier app' },
];

// Six months of totals, for the trend chart (June–November 2026).
export const MONTHLY_TREND = [
  { month: 'Jun', income: 6120, spent: 3980 },
  { month: 'Jul', income: 6450, spent: 4310 },
  { month: 'Aug', income: 6380, spent: 4190 },
  { month: 'Sep', income: 6610, spent: 4020 },
  { month: 'Oct', income: 6540, spent: 4260 },
  { month: 'Nov', income: 6100, spent: 4575 },
];
