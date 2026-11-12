// Migrated from Twine passage "Enemy4".
import { el, html, image, imageLink, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'Enemy4', tags: [] };

export default function p_Enemy4() {
  t.enemy4pic = true;
  text(' ');
  if (s.enemy4_state >= 0) {
    text(' ');
    t.enemytype = s.enemy4_type;
    text(' ');
    t.enemystate = s.enemy4_state;
    text(' ');
  }
  text(' ');
  if (s.action !== 1) {
    text(' ');
    if (s.enemy4_state >= 1) {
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
    if (s.enemy4_state >= 1) {
      html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
      el('div', { class: 'cpic' }, () => {
        if (s.enemy4_id !== 400) {
          text('  ');
          include('EnemyInfo');
          text(' ');
        }
        text(' ');
        include('EnemyPic');
      });
      if (s.enemy4_htype <= 999) {
        el('div', { class: 'targetholder' }, () => {
          imageLink(s.imgpath + 'Combat/targetholder.png', 'NewCombatSimulator', () => {
            s.calc = 4;
            s.action = 2;
            s.hits = true;
            s.rem = 4;
          });
        });
      } else {
        el('div', { class: 'targetholder2' }, () => {
          imageLink(s.imgpath + 'Combat/targetholder.png', 'NewCombatSimulator', () => {
            s.calc = 4;
            s.action = 2;
            s.hits = true;
            s.rem = 4;
          });
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.enemy4_state === 0) {
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    include('TypeBr');
    el('div', { class: 'cpic' }, () => {
      if (s.enemy4_taken === 1) {
        text(' ');
        t.type2 = 0;
        text(' ');
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
        text(' ');
      } else {
        text(' ');
        if (s.enemy4_id >= 100 || s.enemy4_type === 99 || s.enemy4_type === 105) {
          text(' ');
          if (s.enemy4_id === 100 || s.enemy4_id === 101 || s.enemy4_id === 102) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emonster2dead.png');
            });
          } else if (s.enemy4_id === 400) {
            text(' ');
            image(s.imgpath + 'Combat/emachine40dead.png');
            text(' ');
          } else if (s.enemy4_type === 99) {
            text(' ');
            image(s.imgpath + 'Combat/ecentidead.png');
            text(' ');
          } else if (s.enemy4_type === 105) {
            text(' ');
            if (s.enemy2_health <= 0) {
              html('<br><br><div class="tex2px"><br></div>');
            }
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emonster6dead.png');
            });
          } else {
            text(' ');
            image(s.imgpath + 'Combat/bones.png');
            text(' ');
          }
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
  if (s.enemy4_state >= 1) {
    el('div', { class: 'meterdef' }, () => {
      if (s.enemy4_htype <= 999 && s.enemy4_id !== 400) {
        text(' ');
        include('TypeBr');
        html('<div class="tex5px"> <br> </div>');
        showMeter('enemy4bar', s.enemy4_health / s.enemy4_htype);
        text('  ');
      }
      text(' ');
      if (s.enemy4_id === 400) {
        el('div', { class: 'nudge20left' }, () => {
          el('div', { class: 'meterdef' }, () => {
            html('<div class="tex5px"> <br> </div>');
            showMeter('enemy4bar', s.enemy4_health / s.enemy4_htype);
          });
        });
      }
      text(' ');
      if (s.enemy4_htype >= 1000 && s.enemy4_id !== 400) {
        el('div', { class: 'meterdef' }, () => {
          html('<br><br><div class="tex10px"> <br> </div>');
          showMeter('enemy4bar', s.enemy4_health / s.enemy4_htype);
        });
      }
    });
  }
  text(' ');
  t.enemy4pic = false;
}
