"use client";
import { useEffect, useState } from 'react';

type Menu = { breakfast: string[]; lunch: string[]; snacks: string[] };

export default function AdminMenuForm({ date }: { date: string }) {
  const [menu, setMenu] = useState<Menu>({ breakfast: [], lunch: [], snacks: [] });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/menu?date=${date}`);
      if (res.ok) setMenu(await res.json());
    })();
  }, [date]);

  function setField(field: keyof Menu, text: string) {
    setMenu((m) => ({ ...m, [field]: text.split(',').map((s) => s.trim()).filter(Boolean) }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch('/api/menu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, menu })
    });
    setSaving(false);
  }

  return (
    <form onSubmit={onSubmit} className="stack">
      <div>
        <label className="label">Breakfast (comma separated)</label>
        <input className="input" value={menu.breakfast.join(', ')} onChange={(e) => setField('breakfast', e.target.value)} />
      </div>
      <div>
        <label className="label">Lunch (comma separated)</label>
        <input className="input" value={menu.lunch.join(', ')} onChange={(e) => setField('lunch', e.target.value)} />
      </div>
      <div>
        <label className="label">Snacks (comma separated)</label>
        <input className="input" value={menu.snacks.join(', ')} onChange={(e) => setField('snacks', e.target.value)} />
      </div>
      <button className="btn" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save menu'}</button>
    </form>
  );
}
