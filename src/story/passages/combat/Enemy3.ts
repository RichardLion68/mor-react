// Migrated from Twine passage "Enemy3".
import { el, html, image, imageLink, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'Enemy3', tags: [] };

export default function p_Enemy3() {
  t.enemy3pic = true;
  text(' ');
  if (s.enemy3_state >= 0) {
    text(' ');
    t.enemytype = s.enemy3_type;
    text(' ');
    t.enemystate = s.enemy3_state;
    text(' ');
  }
  text(' ');
  if (s.action !== 1) {
    text(' ');
    if (s.enemy3_state >= 1) {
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
    if (s.enemy3_state >= 1) {
      html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
      el('div', { class: 'cpic' }, () => {
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
      });
      el('div', { class: 'targetholder' }, () => {
        imageLink(s.imgpath + 'Combat/targetholder.png', 'NewCombatSimulator', () => {
          s.calc = 3;
          s.action = 2;
          s.hits = true;
          s.rem = 3;
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.enemy3_state === 0) {
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    include('TypeBr');
    el('div', { class: 'cpic' }, () => {
      if (s.enemy3_taken === 1) {
        text(' ');
        t.type2 = 0;
        text(' ');
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
        text(' ');
      } else {
        text(' ');
        if (s.enemy3_type === 99) {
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
  if (s.enemy3_state >= 1) {
    el('div', { class: 'meterdef' }, () => {
      include('TypeBr');
      html('<div class="tex5px"> <br> </div>');
      showMeter('enemy3bar', s.enemy3_health / s.enemy3_htype);
    });
  }
  text(' ');
  t.enemy3pic = false;
}
