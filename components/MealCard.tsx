"use client";
import { useEffect, useState } from 'react';

type Props = {
  mealType: 'breakfast' | 'lunch' | 'snacks';
  date: string;
  items: string[];
  cutoff: string; // HH:mm
};

type Selection = {
  optedIn: boolean;
};

export default function MealCard({ mealType, date, items, cutoff }: Props) {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/selection?date=${date}&meal=${mealType}`);
      if (res.ok) {
        const data = await res.json();
        setSelection(data);
      }
    })();
  }, [date, mealType]);

  async function updateSelection(optedIn: boolean) {
    setSaving(true);
    await fetch('/api/selection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, meal: mealType, optedIn })
    });
    setSelection({ optedIn });
    setSaving(false);
  }

  return (
    <div className="card">
      <div className="row" style={{ justifyContent:'space-between' }}>
        <h3 style={{ margin:0, textTransform:'capitalize' }}>{mealType}</h3>
        <span className="badge">Cutoff {cutoff}</span>
      </div>
      <ul>
        {items.map((i) => (<li key={i}>{i}</li>))}
      </ul>
      <div className="row">
        <button className="btn" disabled={saving} onClick={() => updateSelection(true)}>
          {saving ? 'Saving...' : 'I will have it'}
        </button>
        <button className="btn secondary" disabled={saving} onClick={() => updateSelection(false)}>
          {saving ? 'Saving...' : 'Skip'}
        </button>
      </div>
      {selection && (
        <p className="section-title" style={{ marginTop:12 }}>
          Your choice: {selection.optedIn ? 'Opted-in' : 'Opted-out'}
        </p>
      )}
    </div>
  );
}
