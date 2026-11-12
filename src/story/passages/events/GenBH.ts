// Migrated from Twine passage "GenBH".
import { either, include, random, s, t, text } from '../../api';

export const meta = { name: 'GenBH', tags: [] };

export default function p_GenBH() {
  include('RanMale');
  text(' ');
  t.bh1ocu = either('Raider', 'Rapist', 'Huntsman', 'Merchant', 'Slave trainer', 'Ex-soldier');
  text(' ');
  t.bh1wanted = either(
    'Treason',
    'Murder',
    'Killing a child',
    'Temple desecration',
    'Robbery',
    'High forgery',
    'Insulting a nobleman',
    'Murder',
    'Smuggling',
    'Arson',
  );
  text(' ');
  if (t.bh1ocu === 'Rapist') {
    text(' ');
    t.bh1wanted = either(
      'Raping a noblewoman',
      "Raping a nobleman's child",
      'Rape (3rd degree)',
      'Sodomizing a girl',
      'Prohibited sodomy',
      'Killing a child',
      'Killing a woman',
      'Robbery and rape',
      'Murder',
    );
    text(' ');
  }
  text(' ');
  t.bh1crew = random(0, 2);
  text(' ');
  t.bh1level = random(1, 5);
  text(' ');
  t.bh1reward = either(400, 500, 550, 600, 650);
  text(' ');
  t.bh1loc = random(1, 10);
  text(' ');
  t.bh1target = random(0, 1);
  text(' ');
  t.bh1age = random(15, 55);
  text(' ');
  t.bh1story = random(1, 31);
  text(' ');
  if (s.days <= 15 && t.bh1level >= 2) {
    t.bh1level -= 1;
  }
  text(' ');
  if (t.bh1level === 5 || t.bh1level === 4) {
    t.bh1target = 1;
  }
  text(' ');
  t.ranr = random(1, 5);
  text(' ');
  if (s.bhpoints >= 35 && t.ranr === 5) {
    t.bh1level = 6;
  }
  text(' ');
  if (s.bhpoints >= 90 && t.ranr >= 4) {
    t.bh1level = 6;
  }
  text(' ');
  if (s.bhpoints >= 5) {
    t.bh1reward += 25;
  }
  text(' ');
  if (s.bhpoints >= 15) {
    t.bh1reward += 25;
  }
  text(' ');
  if (s.bhpoints >= 35) {
    t.bh1reward += 25;
  }
  text(' ');
  if (s.bhpoints >= 55) {
    t.bh1reward += 50;
  }
  text(' ');
  if (s.bhpoints >= 75) {
    t.bh1reward += 50;
  }
  text(' ');
  if (s.bhpoints >= 100) {
    t.bh1reward += 70;
  }
  text(' ');
  if (s.bhpoints >= 150 && t.ranr === 5) {
    t.bh1level = 7;
  }
  text(' ');
  if (t.bh1level === 3) {
    t.bh1reward += 400;
  }
  text(' ');
  if (t.bh1level === 4) {
    t.bh1reward += 800;
    if (t.bh1crew >= 2) {
      t.bh1reward += 300;
    }
  }
  text(' ');
  if (t.bh1level === 5) {
    t.bh1reward += 1200;
    if (t.bh1crew >= 2) {
      t.bh1reward += 400;
    }
  }
  text(' ');
  if (t.bh1level === 6) {
    t.bh1crew += 2;
    t.bh1reward += 1400;
    if (t.bh1crew >= 3) {
      t.bh1reward += 400;
    }
  }
  text(' ');
  if (t.bh1level === 7) {
    t.bh1crew += 3;
    t.bh1reward += 5000;
  }
  text(' ');
  if (t.bh1level >= 5 && s.faction.ikaanos.control >= 80) {
    t.bh1reward -= 400;
  }
  text(' ');
  if (t.bh1crew >= 5) {
    s.bh1crew = 4;
  }
  text(' ');
  if (s.bh1 === undefined) {
    s.bh1 = [
      t.name,
      t.surname,
      t.bh1crew,
      t.bh1level,
      t.bh1reward,
      t.bh1loc,
      t.bh1target,
      t.bh1age,
      t.bh1ocu,
      t.bh1wanted,
      t.bh1story,
    ];
    text(' ');
    delete s.bhidol;
    text(' ');
  }
}
