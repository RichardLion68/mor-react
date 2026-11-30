// Unit tests for the Spy Chief rules (pure logic). Run: npm run test:spy
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import LZString from 'lz-string';
import * as c from '../src/story/lib/spy-core.ts';

let n = 0;
const test = (name: string, fn: () => void) => { fn(); n++; console.log('ok  ' + name); };
const lv = (recruit = 0, training = 0, safehouses = 0) => ({ recruit, training, safehouses });
const base: c.Candidate = { int: 50, charisma: 40, admin: 20, aca: 0, discipline: 40, willpower: 25, masterlove: 50, health: 10, bondage: 0, state: 1 };

test('a candidate exactly on every minimum is eligible', () => assert.deepEqual(c.unmetRequirements(base), []));
test('each requirement is enforced and reported', () => {
  for (const r of c.REQUIREMENTS) {
    const bad = { ...base, [r.key]: r.min - 1 };
    const unmet = c.unmetRequirements(bad);
    assert.equal(unmet.length, 1); assert.equal(unmet[0].label, r.label); assert.equal(unmet[0].min, r.min);
  }
});
test('tier boundaries', () => {
  assert.equal(c.tierOf(0).name, 'Rookie'); assert.equal(c.tierOf(39).name, 'Rookie');
  assert.equal(c.tierOf(40).name, 'Established'); assert.equal(c.tierOf(59).name, 'Established');
  assert.equal(c.tierOf(60).name, 'Professional'); assert.equal(c.tierOf(79).name, 'Professional');
  assert.equal(c.tierOf(80).name, 'Spymaster'); assert.equal(c.tierOf(100).name, 'Spymaster');
});
test('rating is clamped to 0..100 and the stealth trait adds 5', () => {
  assert.equal(c.spyRating({ ...base, int: 999, charisma: 999, admin: 999, aca: 999, discipline: 999 }), 100);
  assert.equal(c.spyRating({ ...base, int: 0, admin: 0, charisma: 0, discipline: 0 }), 0);
  assert.equal(c.spyRating({ ...base, traitstealth: 100 }) - c.spyRating(base), 5);
});
test('capacity: tier + recruitment, minus caught spies, capped at 12', () => {
  assert.equal(c.capacity(10, lv(), 0), 2);
  assert.equal(c.capacity(45, lv(2), 0), 6);
  assert.equal(c.capacity(45, lv(2), 1), 5);
  assert.equal(c.capacity(90, lv(4), 0), 12);
  assert.equal(c.capacity(10, lv(), 5), 0);
});
test('bonuses, exposure and wages', () => {
  assert.equal(c.infoBonus(45, lv(0, 2)), 5 + 6);
  assert.equal(c.exposurePct(0, lv()), 4);
  assert.ok(c.exposurePct(100, lv(0, 0, 3)) >= c.MIN_EXPOSURE);
  assert.equal(c.exposurePct(100, lv(0, 0, 3)), c.MIN_EXPOSURE);
  assert.equal(c.wagePerSpy(lv(0, 2)), 25 + 20);
});
test('upgrade costs end at the maximum level', () => {
  assert.equal(c.upgradeCost('recruit', 0), 2000); assert.equal(c.upgradeCost('recruit', 3), 20000); assert.equal(c.upgradeCost('recruit', 4), null);
  assert.equal(c.upgradeCost('training', 3), null);
});
test('chief availability reasons', () => {
  assert.match(c.unavailableReason(undefined)!, /No Spy Chief/);
  assert.match(c.unavailableReason({ ...base, state: 0 })!, /household/);
  assert.match(c.unavailableReason({ ...base, health: 0 })!, /incapacitated/);
  assert.match(c.unavailableReason({ ...base, bondage: 1 })!, /restrained/);
  assert.equal(c.unavailableReason(base), null);
});
test('quality thresholds', () => {
  assert.equal(c.qualityOf(-1), 0); assert.equal(c.qualityOf(0), 1); assert.equal(c.qualityOf(19), 1);
  assert.equal(c.qualityOf(20), 2); assert.equal(c.qualityOf(39), 2); assert.equal(c.qualityOf(40), 3);
});
test('intel roll: no spies = no coverage; spies, bonuses and surveillance all help; deterministic with a fixed rng', () => {
  const none = c.intelRollCore({ rng: () => 0.99, infoBonus: 15, spies: 0, statBonus: 5, intel: 100 });
  assert.equal(none.quality, -1);
  const mk = (o: Partial<c.RollInput>) => c.intelRollCore({ rng: () => 0.49, infoBonus: 0, spies: 1, statBonus: 0, intel: 0, ...o });
  const baseRoll = mk({});
  assert.equal(baseRoll.roll, 50); assert.equal(baseRoll.total, 50 + 4);
  assert.equal(mk({ spies: 3 }).total, 50 + 12);
  assert.equal(mk({ spies: 99 }).total, 50 + c.SPY_ROLL_CAP);
  assert.equal(mk({ infoBonus: 10 }).total, baseRoll.total + 10);
  assert.equal(mk({ intel: 55 }).total, baseRoll.total + 5);
  assert.equal(mk({ extra: 3 }).total, baseRoll.total + 3);
  assert.equal(mk({ difficulty: 20 }).quality, 2); // margin 34
  assert.equal(mk({ difficulty: 14 }).quality, 3); // margin 40
});
test('statistically, a stronger network gets better information', () => {
  const avg = (o: Partial<c.RollInput>) => { let q = 0; for (let i = 0; i < 4000; i++) q += c.intelRollCore({ rng: Math.random, infoBonus: 0, spies: 1, statBonus: 0, intel: 0, ...o }).quality; return q / 4000; };
  const weak = avg({}), strong = avg({ infoBonus: 15, spies: 5, statBonus: 4, intel: 80 });
  assert.ok(strong > weak + 0.8, `weak ${weak.toFixed(2)} strong ${strong.toFixed(2)}`);
});
test('targets are well formed', () => {
  const ids = new Set(c.TARGETS.map((t) => t.id));
  assert.equal(ids.size, c.TARGETS.length);
  for (const t of c.TARGETS) assert.ok(t.reports.length >= 3 && t.label && t.blurb);
  assert.ok(!ids.has('clinic') && !ids.has('factions'), 'retired targets are gone');
  assert.equal(c.TARGETS.filter((t) => t.faction).length, c.FACTIONS.length, 'one target per faction');
});

// ---- against real characters from the newest save

// ---- reports (pure parts)
test('find chance: none without spies, grows with spies and surveillance, is capped', () => {
  assert.equal(c.findChance(0, 100), 0);
  assert.ok(c.findChance(2, 0) > c.findChance(1, 0));
  assert.ok(c.findChance(2, 100) > c.findChance(2, 0));
  assert.equal(c.findChance(50, 100), c.PACE.findCap);
});
test('sparse pacing: a decent network gives well under one find per target per day', () => {
  assert.ok(c.findChance(2, 0) < 0.2);
  assert.ok(c.findChance(2, 100) < 0.3);
});
test('generator picking: respects minimum quality, skips generators that do not apply, falls through to one that does', () => {
  const gens = [
    { id: 'op', weight: 10, minQuality: 2 },
    { id: 'tip', weight: 10, minQuality: 1 },
    { id: 'rumour', weight: 10, minQuality: 0 },
  ];
  const rng = () => 0; // always the first allowed candidate
  assert.equal(c.pickGenerator(gens, 0, rng, (g) => g.id)!.gen.id, 'rumour');
  assert.equal(c.pickGenerator(gens, 2, rng, (g) => g.id)!.gen.id, 'op');
  // op does not apply (returns null) -> the next one is tried
  assert.equal(c.pickGenerator(gens, 2, rng, (g) => (g.id === 'op' ? null : g.id))!.gen.id, 'tip');
  assert.equal(c.pickGenerator(gens, 3, rng, () => null), null);
});
test('generator picking is weighted', () => {
  const gens = [
    { id: 'a', weight: 90, minQuality: 0 },
    { id: 'b', weight: 10, minQuality: 0 },
  ];
  let a = 0;
  for (let i = 0; i < 2000; i++) if (c.pickGenerator(gens, 0, Math.random, (g) => g.id)!.gen.id === 'a') a++;
  assert.ok(a > 1650 && a < 1950, String(a));
});
test('deadlines: a deadline day is still actionable, the day after is expired', () => {
  assert.equal(c.isExpired(10, 10), false);
  assert.equal(c.isExpired(10, 11), true);
  assert.equal(c.daysLeft(10, 8), 2);
  assert.equal(c.daysLeft(10, 12), 0);
});
const savePath = path.resolve(new URL('../../../MOR2/slavemasters-of-haalu-20260811-152139.save', import.meta.url).pathname);
if (fs.existsSync(savePath)) {
  const vars = JSON.parse(LZString.decompressFromBase64(fs.readFileSync(savePath, 'utf8'))!).state.delta[0].variables;
  const byName = Object.fromEntries(Object.values<any>(vars.npc).filter((x) => x?.girlname).map((x) => [x.girlname, x]));
  test('save: eligible characters and their ratings (Stacey 88, Doyle 60, Ayden 58, Ellen 58)', () => {
    for (const [name, rating] of [['Stacey', 88], ['Doyle', 60], ['Ayden', 58], ['Ellen', 58]] as const) {
      assert.deepEqual(c.unmetRequirements(byName[name]), [], name);
      assert.equal(c.spyRating(byName[name]), rating, name);
    }
    assert.equal(c.tierOf(88).name, 'Spymaster');
  });
  test('save: Armand (Administration 92) is blocked only by Willpower 10, and the reason says so', () => {
    assert.deepEqual(c.unmetRequirements(byName.Armand).map((u) => u.label), ['Willpower']);
  });
  test('save: Nicole fails only on Administration (8 of 20)', () => {
    assert.deepEqual(c.unmetRequirements(byName.Nicole).map((u) => u.label), ['Administration']);
  });
  test('save: only a small, interesting pool qualifies', () => {
    const ok = Object.values<any>(byName).filter((x) => x.state >= 1 && c.unmetRequirements(x).length === 0);
    console.log('     eligible household members:', ok.map((x) => x.girlname).join(', '));
    assert.ok(ok.length >= 3 && ok.length <= 10);
  });
} else console.log('(save not found, skipping save-based tests)');

console.log(`\n${n} tests passed`);
