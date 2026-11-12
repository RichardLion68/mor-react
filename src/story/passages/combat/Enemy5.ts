// Migrated from Twine passage "Enemy5".
import { el, html, image, imageLink, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'Enemy5', tags: [] };

export default function p_Enemy5() {
  t.enemy5pic = true;
  text(' ');
  if (s.enemy5_state >= 0) {
    text(' ');
    t.enemytype = s.enemy5_type;
    text(' ');
    t.enemystate = s.enemy5_state;
    text(' ');
  }
  text(' ');
  if (s.action !== 1) {
    text(' ');
    if (s.enemy5_state >= 1) {
      html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
      el('div', { class: 'cpic' }, () => {
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
      });
    }
    text(' ');
  }
  text(' ');
  if (s.action === 1) {
    text(' ');
    if (s.enemy5_state >= 1) {
      html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
      el('div', { class: 'cpic' }, () => {
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
      });
      el('div', { class: 'targetholder' }, () => {
        imageLink(s.imgpath + 'Combat/targetholder.png', 'NewCombatSimulator', () => {
          s.calc = 5;
          s.action = 2;
          s.hits = true;
          s.rem = 5;
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.enemy5_state === 0) {
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    include('TypeBr');
    el('div', { class: 'cpic' }, () => {
      if (s.enemy5_taken === 1) {
        text(' ');
        t.type2 = 0;
        text(' ');
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
        text(' ');
      } else {
        text(' ');
        if (s.enemy5_type === 99) {
          text(' ');
          image(s.imgpath + 'Combat/ecentidead.png');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Combat/bones.png');
          text(' ');
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.enemy5_state >= 1) {
    el('div', { class: 'meterdef' }, () => {
      include('TypeBr');
      html('<div class="tex5px"> <br> </div>');
      showMeter('enemy5bar', s.enemy5_health / s.enemy5_htype);
    });
  }
  text(' ');
  t.enemy5pic = false;
}
