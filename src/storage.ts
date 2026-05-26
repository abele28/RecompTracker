export type Log = {
  done?: boolean;
  kcal?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  water?: number;
  sleep?: number;
  energy?: number;
  notes?: string;
  weight?: number;
  waist?: number;
  hips?: number;
  thigh?: number;
  bicep?: number;
};

export function load(date: string): Log {
  try { return JSON.parse(localStorage.getItem(`log:${date}`) || '{}'); }
  catch { return {}; }
}

export function save(date: string, log: Log): void {
  localStorage.setItem(`log:${date}`, JSON.stringify(log));
}
