// Le panneau de réglages (F1) : changer les nombres en jouant.
import type { Tuning } from '../core/index.ts';
import type { Settings } from './settings.ts';
import type { Strings } from './strings/index.ts';

export interface PanelActions { restart(): void; save(): void; changed(tuning: Tuning): void; settings(s: Settings): void }

export const createPanel = (root: HTMLElement, actions: PanelActions) => {
  const box = document.createElement('div');
  box.style.cssText = 'position:absolute;top:10px;right:10px;width:300px;max-height:92vh;overflow:auto;display:none;'
    + 'pointer-events:auto;background:rgba(12,6,8,.94);border:1px solid #fff1d6;padding:12px;font:13px/1.6 sans-serif;';
  root.appendChild(box);

  const number = (label: string, value: number, step: number, apply: (v: number) => void): void => {
    const row = box.appendChild(document.createElement('label'));
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.textContent = label;
    const input = row.appendChild(document.createElement('input'));
    Object.assign(input, { type: 'number', value: String(value), step: String(step) });
    input.style.width = '80px';
    input.onchange = () => { apply(Number(input.value)); };
  };
  const check = (label: string, value: boolean, apply: (v: boolean) => void): void => {
    const row = box.appendChild(document.createElement('label'));
    row.style.display = 'block';
    const input = row.appendChild(document.createElement('input'));
    Object.assign(input, { type: 'checkbox', checked: value });
    input.onchange = () => { apply(input.checked); };
    row.append(` ${label}`);
  };
  const choice = <V extends string>(label: string, value: V, options: readonly (readonly [V, string])[], apply: (v: V) => void): void => {
    const row = box.appendChild(document.createElement('label'));
    row.style.display = 'block';
    row.textContent = `${label} `;
    const input = row.appendChild(document.createElement('select'));
    for (const [key, text] of options) input.add(new Option(text, key, false, key === value));
    // Rendre la main au jeu : sinon les flèches changeraient le choix.
    input.onchange = () => { apply(input.value as V); input.blur(); };
  };
  const button = (label: string, act: () => void): void => {
    const b = box.appendChild(document.createElement('button'));
    b.textContent = label;
    b.style.margin = '6px 6px 0 0';
    b.onclick = () => { b.blur(); act(); };
  };

  return {
    get open() { return box.style.display !== 'none'; },
    close(): void { box.style.display = 'none'; },
    toggle(s: Strings, t: Tuning, settings: Settings): void {
      if (this.open) return this.close();
      box.replaceChildren();
      box.appendChild(document.createElement('b')).textContent = s.panel;
      const edit = (apply: (next: Tuning) => void): void => { const next = structuredClone(t); apply(next); t = next; actions.changed(next); };
      number(s.whiteRadius, t.heat.whiteRadius, 10, (v) => edit((n) => { n.heat.whiteRadius = v; }));
      number(s.redDistance, t.heat.redDistance, 8, (v) => edit((n) => { n.heat.redDistance = v; }));
      number(s.damage, t.B, 1, (v) => edit((n) => { n.B = v; }));
      number(s.ballSpeed, t.ball.speed * 60, 100, (v) => edit((n) => { n.ball.speed = v / 60; }));
      number(s.dashCooldown, Math.round((t.alma.dashCooldown * 1000) / 60), 50, (v) => edit((n) => { n.alma.dashCooldown = Math.round(v * 0.06); }));
      number(s.hp, t.alma.hp, 1, (v) => edit((n) => { n.alma.hp = v; }));
      number(s.bossHp, t.boss.hp, 100, (v) => edit((n) => { n.boss = { ...n.boss, hp: v }; }));
      check(s.boost, t.boost !== 1, (v) => edit((n) => { n.boost = v ? 1.2 : 1; }));
      for (const rule of ['openBarrel', 'coldLead', 'whistle'] as const) {
        check(s[rule], t.rules[rule], (v) => edit((n) => { n.rules[rule] = v; }));
      }
      const prefs = { ...settings };
      for (const key of ['aimAssist', 'voice', 'flashes'] as const) {
        check(s[key], prefs[key], (v) => { prefs[key] = v; actions.settings({ ...prefs }); });
      }
      number(s.shake, prefs.shake, 0.25, (v) => { prefs.shake = Math.min(1, Math.max(0, v)); actions.settings({ ...prefs }); });
      choice(s.cues, prefs.cues, [['whistle', s.cuesA], ['steam', s.cuesB]], (v) => { prefs.cues = v; actions.settings({ ...prefs }); });
      button(s.restart, () => actions.restart());
      button(s.save, () => actions.save());
      button(s.close, () => this.close());
      box.style.display = 'block';
    },
  };
};
