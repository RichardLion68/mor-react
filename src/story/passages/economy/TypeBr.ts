// Migrated from Twine passage "TypeBr" (tags: nobr).
import { html, t, text } from '../../api';

export const meta = { name: 'TypeBr', tags: ['nobr'] };

export default function p_TypeBr() {
  if ((t.enemytype >= 70 && t.enemytype <= 83) || t.enemytype === 97) {
    html('<div class="tex7px"><br></div>');
    if (t.enemytype === 180) {
      html('<br><br><div class="tex7px"><br></div>');
    }
    text(' ');
    if (t.enemytype === 104 || t.enemytype === 105) {
      html('<br><br><div class="tex7px"><br></div>');
    }
    text(' ');
    if (t.enemystate === 0) {
      html('<div class="tex11px"><br></div>');
    }
    text(' ');
  }
  text(' ');
  if (t.enemytype === 218 || t.enemytype === 219) {
    html('<br><div class="tex8px"><br></div>');
  }
}
