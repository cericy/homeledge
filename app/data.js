// HomeLedger sample data: one household, two months (October and November 2026), in US dollars.
// Every figure the site shows is computed from these transactions, so the dashboard, budgets and
// reports always agree with each other. Amounts are signed: income is positive, spending is negative.
// The data is the seed: once the site runs, the user's own edits are kept in localStorage instead.

export const MONTHS = [
  { id: '2026-10', label: 'October 2026' },
  { id: '2026-11', label: 'November 2026' },
];

export const DEFAULT_MONTH = '2026-11';

// Sixteen spending categories. `color` drives the dots, bars and chart, so each category is
// recognisable at a glance on every page.
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#2e6f73' },
  { id: 'groceries', name: 'Groceries', color: '#4c956c' },
  { id: 'transport', name: 'Transport', color: '#e07a5f' },
  { id: 'utilities', name: 'Utilities', color: '#c99a2e' },
  { id: 'dining', name: 'Dining out', color: '#ef8354' },
  { id: 'entertainment', name: 'Entertainment', color: '#9b5de5' },
  { id: 'subscriptions', name: 'Subscriptions', color: '#5a7dcc' },
  { id: 'health', name: 'Health', color: '#e56b6f' },
  { id: 'clothing', name: 'Clothing', color: '#b5838d' },
  { id: 'personal', name: 'Personal', color: '#6d6875' },
  { id: 'childcare', name: 'Childcare', color: '#f4a261' },
  { id: 'insurance', name: 'Insurance', color: '#457b9d' },
  { id: 'debt', name: 'Debt payments', color: '#8d6b94' },
  { id: 'gifts', name: 'Gifts', color: '#e3647c' },
  { id: 'home', name: 'Home', color: '#7a9e7e' },
  { id: 'pets', name: 'Pets', color: '#c08552' },
];

// The monthly budget for each category. It repeats every month; the Budgets page lets the
// household change any figure. Total monthly budget: $5,445.00.
export const BUDGETS = {
  housing: 1850,
  groceries: 640,
  transport: 320,
  utilities: 210,
  dining: 260,
  entertainment: 150,
  subscriptions: 85,
  health: 120,
  clothing: 100,
  personal: 150,
  childcare: 600,
  insurance: 280,
  debt: 310,
  gifts: 80,
  home: 200,
  pets: 90,
};

// Savings goals. `saved` is the total set aside so far, across all months, not just this month's
// surplus — that is why it is larger than any single month's balance.
export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 10000, saved: 6250, note: 'Six months of essentials, for the unexpected.' },
  { id: 'g2', name: 'Summer vacation', target: 2400, saved: 1180, note: 'Two weeks by the coast next July.' },
  { id: 'g3', name: 'New car down payment', target: 5000, saved: 1950, note: 'Trade in the old sedan in the spring.' },
  { id: 'g4', name: 'Home renovation', target: 3000, saved: 420, note: 'New kitchen countertops and paint.' },
];

// November 2026. Income $6,850.00 (two paychecks of $3,425.00). Spending $5,000.37.
// Balance $1,849.63, savings rate 27.0%.
export const TRANSACTIONS = [
  // Income
  { id: 't001', month: '2026-11', date: '2026-11-01', desc: 'Paycheck — Northwind Logistics', category: 'income', amount: 3425 },
  { id: 't002', month: '2026-11', date: '2026-11-15', desc: 'Paycheck — Northwind Logistics', category: 'income', amount: 3425 },
  // Housing — $1,850.00
  { id: 't003', month: '2026-11', date: '2026-11-01', desc: 'Rent — Maple Court Apartments', category: 'housing', amount: -1850 },
  // Groceries — $582.40
  { id: 't004', month: '2026-11', date: '2026-11-02', desc: 'GreenMart Supermarket', category: 'groceries', amount: -142.35 },
  { id: 't005', month: '2026-11', date: '2026-11-08', desc: 'GreenMart Supermarket', category: 'groceries', amount: -118.6 },
  { id: 't006', month: '2026-11', date: '2026-11-15', desc: 'FreshChoice Market', category: 'groceries', amount: -164.2 },
  { id: 't007', month: '2026-11', date: '2026-11-22', desc: 'GreenMart Supermarket', category: 'groceries', amount: -97.85 },
  { id: 't008', month: '2026-11', date: '2026-11-28', desc: 'FreshChoice Market', category: 'groceries', amount: -59.4 },
  // Transport — $287.15
  { id: 't009', month: '2026-11', date: '2026-11-03', desc: 'Monthly metro pass', category: 'transport', amount: -98 },
  { id: 't010', month: '2026-11', date: '2026-11-07', desc: 'Fuel — Route 9 Gas', category: 'transport', amount: -46.2 },
  { id: 't011', month: '2026-11', date: '2026-11-14', desc: 'Fuel — Route 9 Gas', category: 'transport', amount: -52.45 },
  { id: 't012', month: '2026-11', date: '2026-11-18', desc: 'CityRide', category: 'transport', amount: -18.5 },
  { id: 't013', month: '2026-11', date: '2026-11-21', desc: 'Fuel — Route 9 Gas', category: 'transport', amount: -48.3 },
  { id: 't014', month: '2026-11', date: '2026-11-26', desc: 'CityRide', category: 'transport', amount: -23.7 },
  // Utilities — $196.80
  { id: 't015', month: '2026-11', date: '2026-11-05', desc: 'Electric bill — BrightPower Energy', category: 'utilities', amount: -86.4 },
  { id: 't016', month: '2026-11', date: '2026-11-10', desc: 'Water bill — City Water Dept', category: 'utilities', amount: -42.15 },
  { id: 't017', month: '2026-11', date: '2026-11-12', desc: 'Internet — FiberLink', category: 'utilities', amount: -68.25 },
  // Dining out — $243.60
  { id: 't018', month: '2026-11', date: '2026-11-04', desc: 'Blue Lantern Noodles', category: 'dining', amount: -38.2 },
  { id: 't019', month: '2026-11', date: '2026-11-09', desc: 'Sunrise Diner', category: 'dining', amount: -27.45 },
  { id: 't020', month: '2026-11', date: '2026-11-16', desc: 'Taco Verde', category: 'dining', amount: -31.8 },
  { id: 't021', month: '2026-11', date: '2026-11-20', desc: "Mario's Pizzeria", category: 'dining', amount: -42.6 },
  { id: 't022', month: '2026-11', date: '2026-11-23', desc: 'Blue Lantern Noodles', category: 'dining', amount: -36.75 },
  { id: 't023', month: '2026-11', date: '2026-11-27', desc: 'Sushi Kawa', category: 'dining', amount: -66.8 },
  // Entertainment — $118.25
  { id: 't024', month: '2026-11', date: '2026-11-06', desc: 'Starlight Cinema', category: 'entertainment', amount: -34 },
  { id: 't025', month: '2026-11', date: '2026-11-13', desc: 'Dice & Drafts game café', category: 'entertainment', amount: -28.5 },
  { id: 't026', month: '2026-11', date: '2026-11-21', desc: 'Concert — Riverfront Hall', category: 'entertainment', amount: -55.75 },
  // Subscriptions — $84.97
  { id: 't027', month: '2026-11', date: '2026-11-03', desc: 'StreamHub', category: 'subscriptions', amount: -15.99 },
  { id: 't028', month: '2026-11', date: '2026-11-03', desc: 'MusicWave', category: 'subscriptions', amount: -10.99 },
  { id: 't029', month: '2026-11', date: '2026-11-09', desc: 'CloudDrive storage', category: 'subscriptions', amount: -9.99 },
  { id: 't030', month: '2026-11', date: '2026-11-17', desc: 'FitTrack Pro', category: 'subscriptions', amount: -12.99 },
  { id: 't031', month: '2026-11', date: '2026-11-19', desc: 'NewsDaily digital', category: 'subscriptions', amount: -8 },
  { id: 't032', month: '2026-11', date: '2026-11-25', desc: 'PlayBox', category: 'subscriptions', amount: -14.99 },
  { id: 't033', month: '2026-11', date: '2026-11-27', desc: 'MealPlan app', category: 'subscriptions', amount: -12.02 },
  // Health — $45.00
  { id: 't034', month: '2026-11', date: '2026-11-11', desc: 'Corner Pharmacy', category: 'health', amount: -28.4 },
  { id: 't035', month: '2026-11', date: '2026-11-24', desc: 'Pharmacy — vitamins', category: 'health', amount: -16.6 },
  // Clothing — $62.40
  { id: 't036', month: '2026-11', date: '2026-11-14', desc: 'Thread & Co.', category: 'clothing', amount: -62.4 },
  // Personal — $96.30
  { id: 't037', month: '2026-11', date: '2026-11-08', desc: 'Haircut — Clip Joint', category: 'personal', amount: -32 },
  { id: 't038', month: '2026-11', date: '2026-11-19', desc: 'Toiletries — Everyday Goods', category: 'personal', amount: -24.15 },
  { id: 't039', month: '2026-11', date: '2026-11-26', desc: 'Toiletries — Everyday Goods', category: 'personal', amount: -40.15 },
  // Childcare — $600.00
  { id: 't040', month: '2026-11', date: '2026-11-01', desc: 'Little Oaks Daycare', category: 'childcare', amount: -600 },
  // Insurance — $275.00
  { id: 't041', month: '2026-11', date: '2026-11-06', desc: 'Auto insurance — Shield Insurance', category: 'insurance', amount: -165 },
  { id: 't042', month: '2026-11', date: '2026-11-07', desc: 'Renters insurance — Shield Insurance', category: 'insurance', amount: -110 },
  // Debt payments — $310.00
  { id: 't043', month: '2026-11', date: '2026-11-10', desc: 'Car loan — Meridian Bank', category: 'debt', amount: -310 },
  // Gifts — $35.00
  { id: 't044', month: '2026-11', date: '2026-11-18', desc: 'Birthday gift for Sam', category: 'gifts', amount: -35 },
  // Home — $145.00
  { id: 't045', month: '2026-11', date: '2026-11-12', desc: 'FixIt Depot — shelves', category: 'home', amount: -58.9 },
  { id: 't046', month: '2026-11', date: '2026-11-25', desc: 'FixIt Depot — tools', category: 'home', amount: -86.1 },
  // Pets — $68.50
  { id: 't047', month: '2026-11', date: '2026-11-05', desc: 'Paws & Co. — pet food', category: 'pets', amount: -42.75 },
  { id: 't048', month: '2026-11', date: '2026-11-20', desc: 'Happy Paws Clinic — checkup', category: 'pets', amount: -25.75 },

  // October 2026. Income $6,850.00. Spending $4,875.27.
  // Balance $1,974.73, savings rate 28.8%.
  // Income
  { id: 'u001', month: '2026-10', date: '2026-10-01', desc: 'Paycheck — Northwind Logistics', category: 'income', amount: 3425 },
  { id: 'u002', month: '2026-10', date: '2026-10-15', desc: 'Paycheck — Northwind Logistics', category: 'income', amount: 3425 },
  // Housing — $1,850.00
  { id: 'u003', month: '2026-10', date: '2026-10-01', desc: 'Rent — Maple Court Apartments', category: 'housing', amount: -1850 },
  // Groceries — $604.15
  { id: 'u004', month: '2026-10', date: '2026-10-03', desc: 'GreenMart Supermarket', category: 'groceries', amount: -158.2 },
  { id: 'u005', month: '2026-10', date: '2026-10-10', desc: 'GreenMart Supermarket', category: 'groceries', amount: -121.45 },
  { id: 'u006', month: '2026-10', date: '2026-10-17', desc: 'FreshChoice Market', category: 'groceries', amount: -176.9 },
  { id: 'u007', month: '2026-10', date: '2026-10-24', desc: 'GreenMart Supermarket', category: 'groceries', amount: -98.35 },
  { id: 'u008', month: '2026-10', date: '2026-10-30', desc: 'FreshChoice Market', category: 'groceries', amount: -49.25 },
  // Transport — $268.40
  { id: 'u009', month: '2026-10', date: '2026-10-02', desc: 'Monthly metro pass', category: 'transport', amount: -98 },
  { id: 'u010', month: '2026-10', date: '2026-10-09', desc: 'Fuel — Route 9 Gas', category: 'transport', amount: -51.3 },
  { id: 'u011', month: '2026-10', date: '2026-10-16', desc: 'Fuel — Route 9 Gas', category: 'transport', amount: -47.85 },
  { id: 'u012', month: '2026-10', date: '2026-10-22', desc: 'CityRide', category: 'transport', amount: -21.25 },
  { id: 'u013', month: '2026-10', date: '2026-10-28', desc: 'Fuel — Route 9 Gas', category: 'transport', amount: -50 },
  // Utilities — $187.55
  { id: 'u014', month: '2026-10', date: '2026-10-05', desc: 'Electric bill — BrightPower Energy', category: 'utilities', amount: -79.6 },
  { id: 'u015', month: '2026-10', date: '2026-10-09', desc: 'Water bill — City Water Dept', category: 'utilities', amount: -39.7 },
  { id: 'u016', month: '2026-10', date: '2026-10-12', desc: 'Internet — FiberLink', category: 'utilities', amount: -68.25 },
  // Dining out — $198.75
  { id: 'u017', month: '2026-10', date: '2026-10-04', desc: 'Blue Lantern Noodles', category: 'dining', amount: -33.4 },
  { id: 'u018', month: '2026-10', date: '2026-10-11', desc: 'Sunrise Diner', category: 'dining', amount: -29.85 },
  { id: 'u019', month: '2026-10', date: '2026-10-18', desc: 'Taco Verde', category: 'dining', amount: -44.2 },
  { id: 'u020', month: '2026-10', date: '2026-10-25', desc: "Mario's Pizzeria", category: 'dining', amount: -52.1 },
  { id: 'u021', month: '2026-10', date: '2026-10-29', desc: 'Sushi Kawa', category: 'dining', amount: -39.2 },
  // Entertainment — $96.00
  { id: 'u022', month: '2026-10', date: '2026-10-07', desc: 'Starlight Cinema', category: 'entertainment', amount: -32 },
  { id: 'u023', month: '2026-10', date: '2026-10-15', desc: 'Dice & Drafts game café', category: 'entertainment', amount: -24 },
  { id: 'u024', month: '2026-10', date: '2026-10-24', desc: 'Movie rental — StreamHub', category: 'entertainment', amount: -40 },
  // Subscriptions — $84.97
  { id: 'u025', month: '2026-10', date: '2026-10-03', desc: 'StreamHub', category: 'subscriptions', amount: -15.99 },
  { id: 'u026', month: '2026-10', date: '2026-10-03', desc: 'MusicWave', category: 'subscriptions', amount: -10.99 },
  { id: 'u027', month: '2026-10', date: '2026-10-09', desc: 'CloudDrive storage', category: 'subscriptions', amount: -9.99 },
  { id: 'u028', month: '2026-10', date: '2026-10-17', desc: 'FitTrack Pro', category: 'subscriptions', amount: -12.99 },
  { id: 'u029', month: '2026-10', date: '2026-10-19', desc: 'NewsDaily digital', category: 'subscriptions', amount: -8 },
  { id: 'u030', month: '2026-10', date: '2026-10-25', desc: 'PlayBox', category: 'subscriptions', amount: -14.99 },
  { id: 'u031', month: '2026-10', date: '2026-10-27', desc: 'MealPlan app', category: 'subscriptions', amount: -12.02 },
  // Health — $62.30
  { id: 'u032', month: '2026-10', date: '2026-10-08', desc: 'Corner Pharmacy', category: 'health', amount: -34.9 },
  { id: 'u033', month: '2026-10', date: '2026-10-21', desc: 'Corner Pharmacy', category: 'health', amount: -27.4 },
  // Clothing — $118.90 (over the $100 budget — the one overspend this household has)
  { id: 'u034', month: '2026-10', date: '2026-10-12', desc: 'Thread & Co.', category: 'clothing', amount: -74.5 },
  { id: 'u035', month: '2026-10', date: '2026-10-26', desc: 'StepRight Shoes', category: 'clothing', amount: -44.4 },
  // Personal — $74.20
  { id: 'u036', month: '2026-10', date: '2026-10-06', desc: 'Haircut — Clip Joint', category: 'personal', amount: -32 },
  { id: 'u037', month: '2026-10', date: '2026-10-17', desc: 'Toiletries — Everyday Goods', category: 'personal', amount: -19.75 },
  { id: 'u038', month: '2026-10', date: '2026-10-28', desc: 'Toiletries — Everyday Goods', category: 'personal', amount: -22.45 },
  // Childcare — $600.00
  { id: 'u039', month: '2026-10', date: '2026-10-01', desc: 'Little Oaks Daycare', category: 'childcare', amount: -600 },
  // Insurance — $275.00
  { id: 'u040', month: '2026-10', date: '2026-10-06', desc: 'Auto insurance — Shield Insurance', category: 'insurance', amount: -165 },
  { id: 'u041', month: '2026-10', date: '2026-10-07', desc: 'Renters insurance — Shield Insurance', category: 'insurance', amount: -110 },
  // Debt payments — $310.00
  { id: 'u042', month: '2026-10', date: '2026-10-10', desc: 'Car loan — Meridian Bank', category: 'debt', amount: -310 },
  // Gifts — $52.00
  { id: 'u043', month: '2026-10', date: '2026-10-20', desc: 'Birthday gift for Ana', category: 'gifts', amount: -52 },
  // Home — $38.45
  { id: 'u044', month: '2026-10', date: '2026-10-14', desc: 'FixIt Depot — light bulbs', category: 'home', amount: -38.45 },
  // Pets — $54.60
  { id: 'u045', month: '2026-10', date: '2026-10-04', desc: 'Paws & Co. — pet food', category: 'pets', amount: -41.2 },
  { id: 'u046', month: '2026-10', date: '2026-10-19', desc: 'Happy Paws Clinic — checkup', category: 'pets', amount: -13.4 },
];
