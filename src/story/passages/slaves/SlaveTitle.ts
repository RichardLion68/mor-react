// Migrated from Twine passage "SlaveTitle".
import { s, t, text } from '../../api';

export const meta = { name: 'SlaveTitle', tags: [] };

export default function p_SlaveTitle() {
  t.stop = false;
  text(' ');
  if (
    s.av_aca >= s.av_chem &&
    s.av_aca >= s.av_tech &&
    s.av_aca >= s.av_acro &&
    s.av_aca >= s.av_dancing &&
    s.av_aca >= s.av_garden &&
    s.av_aca >= s.av_survival &&
    t.stop === false
  ) {
    text(' ');
    if (s.av_aca <= 19) {
      text('Novice book-dabbler');
    }
    text(' ');
    if (s.av_aca >= 20 && s.av_aca <= 29) {
      text('Novice Researcher');
    }
    text(' ');
    if (s.av_aca >= 30 && s.av_aca <= 49) {
      text('Novice Scholar');
    }
    text(' ');
    if (s.av_aca >= 50 && s.av_aca <= 59) {
      text('Researcher');
    }
    text(' ');
    if (s.av_aca >= 60 && s.av_aca <= 79) {
      text('Expert Scholar');
    }
    text(' ');
    if (s.av_aca >= 80) {
      text('Master Scholar');
    }
    text(' ');
    t.stop = true;
    text(' ');
  }
  text(' ');
  if (
    s.av_chem >= s.av_aca &&
    s.av_chem >= s.av_tech &&
    s.av_chem >= s.av_acro &&
    s.av_chem >= s.av_dancing &&
    s.av_chem >= s.av_garden &&
    s.av_chem >= s.av_survival &&
    t.stop === false
  ) {
    text(' ');
    if (s.av_chem <= 19) {
      text('Lab-cleaner');
    }
    text(' ');
    if (s.av_chem >= 20 && s.av_chem <= 29) {
      text('Lab-rat');
    }
    text(' ');
    if (s.av_chem >= 30 && s.av_chem <= 49) {
      text('Novice Chemist');
    }
    text(' ');
    if (s.av_chem >= 50 && s.av_chem <= 59) {
      text('Chemist');
    }
    text(' ');
    if (s.av_chem >= 60 && s.av_chem <= 79) {
      text('Expert Chemist');
    }
    text(' ');
    if (s.av_chem >= 80) {
      text('Master Chemist');
    }
    text(' ');
    t.stop = true;
    text(' ');
  }
  text(' ');
  if (
    s.av_tech >= s.av_aca &&
    s.av_tech >= s.av_chem &&
    s.av_tech >= s.av_acro &&
    s.av_tech >= s.av_dancing &&
    s.av_tech >= s.av_garden &&
    s.av_tech >= s.av_survival &&
    t.stop === false
  ) {
    text(' ');
    if (s.av_tech <= 19) {
      text('Science dabbler');
    }
    text(' ');
    if (s.av_tech >= 20 && s.av_tech <= 29) {
      text('Beginner Scientist');
    }
    text(' ');
    if (s.av_tech >= 30 && s.av_tech <= 49) {
      text('Fledgling Scientist');
    }
    text(' ');
    if (s.av_tech >= 50 && s.av_tech <= 59) {
      text('Tech-nerd');
    }
    text(' ');
    if (s.av_tech >= 60 && s.av_tech <= 79) {
      text('Master Technologist');
    }
    text(' ');
    if (s.av_tech >= 80) {
      text('Master Scientist');
    }
    text(' ');
    t.stop = true;
    text(' ');
  }
  text(' ');
  if (
    s.av_acro >= s.av_aca &&
    s.av_acro >= s.av_chem &&
    s.av_acro >= s.av_dancing &&
    s.av_acro >= s.av_tech &&
    s.av_acro >= s.av_garden &&
    s.av_acro >= s.av_survival &&
    t.stop === false
  ) {
    text(' ');
    if (s.av_acro <= 19) {
      text('Acrobat-wannabe');
    }
    text(' ');
    if (s.av_acro >= 20 && s.av_acro <= 29) {
      text('Beginner Acrobat');
    }
    text(' ');
    if (s.av_acro >= 30 && s.av_acro <= 49) {
      text('Novice Acrobat');
    }
    text(' ');
    if (s.av_acro >= 50 && s.av_acro <= 59) {
      text('Professional Acrobat');
    }
    text(' ');
    if (s.av_acro >= 60 && s.av_acro <= 79) {
      text('Master Acrobat');
    }
    text(' ');
    if (s.av_acro >= 80) {
      text('World-class Acrobat');
    }
    text(' ');
    t.stop = true;
    text(' ');
  }
  text(' ');
  if (
    s.av_dancing >= s.av_aca &&
    s.av_dancing >= s.av_chem &&
    s.av_dancing >= s.av_acro &&
    s.av_dancing >= s.av_tech &&
    s.av_dancing >= s.av_garden &&
    s.av_dancing >= s.av_survival &&
    t.stop === false
  ) {
    text(' ');
    if (s.av_dancing <= 19) {
      text('Popstar-wannabe');
    }
    text(' ');
    if (s.av_dancing >= 20 && s.av_dancing <= 29) {
      text('Novice Dancer');
    }
    text(' ');
    if (s.av_dancing >= 30 && s.av_dancing <= 49) {
      text('Dancer');
    }
    text(' ');
    if (s.av_dancing >= 50 && s.av_dancing <= 59) {
      text('Professional Dancer');
    }
    text(' ');
    if (s.av_dancing >= 60 && s.av_dancing <= 79) {
      text('Master Dancer');
    }
    text(' ');
    if (s.av_dancing >= 80) {
      text('World-class Dancer');
    }
    text(' ');
    t.stop = true;
    text(' ');
  }
  text(' ');
  if (
    s.av_garden >= s.av_aca &&
    s.av_garden >= s.av_chem &&
    s.av_garden >= s.av_dancing &&
    s.av_garden >= s.av_tech &&
    s.av_garden >= s.av_acro &&
    s.av_garden >= s.av_survival &&
    t.stop === false
  ) {
    text(' ');
    if (s.av_garden <= 19) {
      text('Novice dirt turner');
    }
    text(' ');
    if (s.av_garden >= 20 && s.av_garden <= 29) {
      text('Novice Florist');
    }
    text(' ');
    if (s.av_garden >= 30 && s.av_garden <= 49) {
      text('Gardener');
    }
    text(' ');
    if (s.av_garden >= 50 && s.av_garden <= 59) {
      text('Skilled Gardener');
    }
    text(' ');
    if (s.av_garden >= 60 && s.av_garden <= 79) {
      text('Arborist');
    }
    text(' ');
    if (s.av_garden >= 80) {
      text('Master Gardener');
    }
    text(' ');
    t.stop = true;
    text(' ');
  }
  text(' ');
  if (
    s.av_survival >= s.av_aca &&
    s.av_survival >= s.av_chem &&
    s.av_survival >= s.av_dancing &&
    s.av_survival >= s.av_tech &&
    s.av_survival >= s.av_acro &&
    s.av_survival >= s.av_garden &&
    t.stop === false
  ) {
    text(' ');
    if (s.av_survival <= 19) {
      text('Novice leaf admirer');
    }
    text(' ');
    if (s.av_survival >= 20 && s.av_survival <= 29) {
      text('Beginner Survivalist');
    }
    text(' ');
    if (s.av_survival >= 30 && s.av_survival <= 49) {
      text('Novice Survivalist');
    }
    text(' ');
    if (s.av_survival >= 50 && s.av_survival <= 59) {
      text('Survivalist');
    }
    text(' ');
    if (s.av_survival >= 60 && s.av_survival <= 79) {
      text('Master Survivalist');
    }
    text(' ');
    if (s.av_survival >= 80) {
      text('Master of the woods');
    }
    text(' ');
    t.stop = true;
    text(' ');
  }
}
