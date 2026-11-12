// Migrated from Twine passage "Enemy1".
import { el, html, image, imageLink, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'Enemy1', tags: [] };

export default function p_Enemy1() {
  t.enemy1pic = true;
  text(' ');
  if (s.enemy1_state >= 0) {
    text(' ');
    t.enemytype = s.enemy1_type;
    text(' ');
    t.enemystate = s.enemy1_state;
    text(' ');
  }
  text(' ');
  if (s.action !== 1) {
    text(' ');
    if (s.enemy1_state >= 1) {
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
    if (s.enemy1_state >= 1) {
      html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
      el('div', { class: 'cpic' }, () => {
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
      });
      el('div', { class: 'targetholder' }, () => {
        imageLink(s.imgpath + 'Combat/targetholder.png', 'NewCombatSimulator', () => {
          s.calc = 1;
          s.action = 2;
          s.action1 = false;
          s.hits = true;
          s.rem = 1;
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.enemy1_state === 0) {
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      if (s.enemy1_taken === 1 || (s.combat >= 200 && s.enemy1_health <= 0)) {
        text(' ');
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
        text(' ');
      } else {
        text(' ');
        if (s.enemy1_id === 400) {
          text(' ');
          image(s.imgpath + 'Combat/emachine40dead.png');
          text(' ');
        } else if (s.enemy1_type === 99) {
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
    include('TypeBr');
    text(' ');
  }
  text(' ');
  if (s.enemy1_state >= 1) {
    text(' ');
    if (s.enemy1_id !== 400) {
      el('div', { class: 'meterdef' }, () => {
        include('TypeBr');
        html('<div class="tex5px"> <br> </div>');
        showMeter('enemy1bar', s.enemy1_health / s.enemy1_htype);
      });
    } else {
      text(' ');
      if (s.enemy1_id === 400) {
        el('div', { class: 'nudge20left' }, () => {
          el('div', { class: 'meterdef' }, () => {
            el('div', { class: 'tex5px' }, () => {
              html('<br>');
              showMeter('enemy1bar', s.enemy1_health / s.enemy1_htype);
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  t.enemy1pic = false;
}
