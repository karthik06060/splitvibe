import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(paise: number, currency: string = 'INR'): string {
  const rupees = paise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(rupees);
}

export function calculateLevelFromXp(totalXp: number): number {
  const thresholds = [0, 500, 1500, 3500, 7000, 15000];
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (totalXp >= thresholds[i]) {
      return i + 1;
    }
  }
  return 1;
}

export function getXpForNextLevel(currentXp: number): number {
  const thresholds = [0, 500, 1500, 3500, 7000, 15000];
  const currentLevel = calculateLevelFromXp(currentXp);
  if (currentLevel >= thresholds.length) {
    return thresholds[thresholds.length - 1];
  }
  return thresholds[currentLevel];
}

export function generatePseudonym(): string {
  const adjectives = ['Silent', 'Swift', 'Sharp', 'Smart', 'Strong', 'Sleek', 'Stealthy', 'Secure'];
  const nouns = ['Fox', 'Hawk', 'Tiger', 'Dragon', 'Phoenix', 'Falcon', 'Viper', 'Wolf'];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(Math.random() * 999);
  return `${adj}${noun}${num}`;
}

export function calculateBalances(expenses: any[], groupMembers: string[]): Record<string, number> {
  const balances: Record<string, number> = {};

  groupMembers.forEach(member => {
    balances[member] = 0;
  });

  expenses.forEach(expense => {
    const payer = expense.payerId;
    const shares = expense.shares;

    shares.forEach((share: any) => {
      const participant = share.userId;
      const amount = share.amountPaise;

      if (participant !== payer) {
        balances[participant] -= amount;
        balances[payer] += amount;
      }
    });
  });

  return balances;
}

export function validatePercentages(percentages: number[]): boolean {
  const sum = percentages.reduce((acc, p) => acc + p, 0);
  return Math.abs(sum - 100) < 0.01;
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
