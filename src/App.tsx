import { useState, useEffect } from 'react';
import { plan } from './plan';
import { load, save, Log } from './storage';

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function fmt(iso: string): string {
  const [, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m-1]} ${d}`;
}

export default function App() {
  const [date, setDate] = useState<string>(() => {
    const t = today();
    return plan.find(d => d.date === t) ? t : plan[0].date;
  });

  const idx = plan.findIndex(d => d.date === date);
  const day = plan[idx] || plan[0];

  const [log, setLog] = useState<Log>(() => load(date));
  useEffect(() => { setLog(load(date)); }, [date]);

  function update<K extends keyof Log>(k: K, v: Log[K]) {
    const next = { ...log, [k]: v };
    setLog(next);
    save(date, next);
  }

  function num(v: string): number | undefined {
    return v === '' ? undefined : Number(v);
  }

  return (
    <div className="app">
      <div className="meta">WEEK {day.wk} · {day.blk}</div>
      <div className="meta">{day.wd.toUpperCase()} · {fmt(day.date)}</div>
      <h1>{day.title}</h1>

      <hr />

      <div className="section-label">TODAY</div>
      <pre>{day.body.trim()}</pre>

      <div className="gap" />
      <div className="done-row">
        <input
          type="checkbox"
          id="done"
          checked={!!log.done}
          onChange={e => update('done', e.target.checked)}
        />
        <label htmlFor="done" style={{ margin: 0, fontSize: 13, opacity: 1 }}>DONE</label>
      </div>

      <hr />

      <div className="section-label">FUEL</div>
      <div className="row">
        <div>
          <label>KCAL</label>
          <input type="number" value={log.kcal ?? ''} onChange={e => update('kcal', num(e.target.value))} />
        </div>
        <div>
          <label>PROTEIN</label>
          <input type="number" value={log.protein ?? ''} onChange={e => update('protein', num(e.target.value))} />
        </div>
      </div>
      <div className="gap" />
      <div className="row">
        <div>
          <label>CARBS</label>
          <input type="number" value={log.carbs ?? ''} onChange={e => update('carbs', num(e.target.value))} />
        </div>
        <div>
          <label>FAT</label>
          <input type="number" value={log.fat ?? ''} onChange={e => update('fat', num(e.target.value))} />
        </div>
      </div>

      <hr />

      <div className="section-label">RECOVERY</div>
      <div className="row">
        <div>
          <label>WATER OZ</label>
          <input type="number" value={log.water ?? ''} onChange={e => update('water', num(e.target.value))} />
        </div>
        <div>
          <label>SLEEP HR</label>
          <input type="number" step="0.25" value={log.sleep ?? ''} onChange={e => update('sleep', num(e.target.value))} />
        </div>
        <div>
          <label>ENERGY 1-5</label>
          <input type="number" min={1} max={5} value={log.energy ?? ''} onChange={e => update('energy', num(e.target.value))} />
        </div>
      </div>

      <hr />

      <div className="section-label">MEASUREMENTS (FILL WHEN YOU TAKE THEM)</div>
      <div className="row">
        <div>
          <label>WEIGHT</label>
          <input type="number" step="0.1" value={log.weight ?? ''} onChange={e => update('weight', num(e.target.value))} />
        </div>
        <div>
          <label>WAIST</label>
          <input type="number" step="0.1" value={log.waist ?? ''} onChange={e => update('waist', num(e.target.value))} />
        </div>
      </div>
      <div className="gap" />
      <div className="row">
        <div>
          <label>HIPS</label>
          <input type="number" step="0.1" value={log.hips ?? ''} onChange={e => update('hips', num(e.target.value))} />
        </div>
        <div>
          <label>THIGH</label>
          <input type="number" step="0.1" value={log.thigh ?? ''} onChange={e => update('thigh', num(e.target.value))} />
        </div>
        <div>
          <label>BICEP</label>
          <input type="number" step="0.1" value={log.bicep ?? ''} onChange={e => update('bicep', num(e.target.value))} />
        </div>
      </div>

      <hr />

      <label>NOTES</label>
      <textarea value={log.notes ?? ''} onChange={e => update('notes', e.target.value)} />

      <hr />

      <div className="row">
        <button disabled={idx <= 0} onClick={() => setDate(plan[idx-1].date)}>← PREV</button>
        <button disabled={idx >= plan.length-1} onClick={() => setDate(plan[idx+1].date)}>NEXT →</button>
      </div>
    </div>
  );
}
