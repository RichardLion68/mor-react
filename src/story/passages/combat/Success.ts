// Migrated from Twine passage "Success".
import { el, html, s, show, t, text } from '../../api';

export const meta = { name: 'Success', tags: [] };

export default function p_Success() {
  if (t.bond === true) {
    t.texto = 'Bondage';
  }
  if (t.charm === true) {
    t.texto = 'CHARISMA';
  }
  if (t.mani === true || t.manipulate === true) {
    t.texto = 'Manipulate';
  }
  if (t.stealth === true) {
    t.texto = 'Stealth';
  }
  if (t.whip === true) {
    t.texto = 'Flagellation';
  }
  if (t.kiss === true) {
    t.texto = 'Kissing';
  }
  if (t.aca === true) {
    t.texto = 'Academics';
  }
  if (t.tech === true) {
    t.texto = 'Science';
  }
  if (t.med === true) {
    t.texto = 'Medicine';
  }
  if (t.chem === true) {
    t.texto = 'Chemistry';
  }
  if (t.gambling === true) {
    t.texto = 'Gambling';
  }
  if (t.event === true) {
    t.texto = 'Event';
  }
  if (t.survival === true) {
    t.texto = 'Survival';
  }
  if (t.fuck === true) {
    t.texto = 'Copulation';
  }
  if (t.training === true) {
    t.texto = 'Training';
  }
  if (t.listen === true) {
    t.texto = 'Listening';
  }
  if (t.prospector === true) {
    t.texto = 'Prospecting';
  }
  if (t.acro === true) {
    t.texto = 'Acrobatics';
  }
  if (t.lock === true) {
    t.texto = 'Lockpicking (INT)';
  }
  if (t.lick === true) {
    t.texto = 'Licking';
  }
  if (t.oral === true) {
    t.texto = 'Oral disposition';
  }
  if (t.int === true || t.intatri === true) {
    t.texto = 'INTELLIGENCE';
  }
  if (t.str === true) {
    t.texto = 'STRENGTH';
  }
  if (t.dex === true) {
    t.texto = 'DEXTERITY';
  }
  if (t.strength === true) {
    t.texto = 'STRENGTH';
  }
  if (t.meleeskill === true) {
    t.texto = 'Melee';
  }
  if (t.rangedskill === true) {
    t.texto = 'Ranged';
  }
  if (t.inf === true) {
    t.texto = 'Influence';
  }
  el('div', { class: 'green' }, () => {
    text('Successful ');
    show(t.texto, '_texto');
    text(' roll (Dice: ');
    show(s.skillroll, '$skillroll');
    text(', Result: +');
    show(s.chance, '$chance');
    text(')!');
  });
  if (t.atcrit === true && t.sex === 0) {
    html('<br><br><em><strong>Critical success (Attractive trait) +60!</strong></em>');
  }
}
