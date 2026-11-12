// Migrated from Twine passage "Enemy2".
import { el, html, image, imageLink, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'Enemy2', tags: [] };

export default function p_Enemy2() {
  t.enemy2pic = true;
  text(' ');
  if (s.enemy2_state >= 0) {
    text(' ');
    t.enemytype = s.enemy2_type;
    text(' ');
    t.enemystate = s.enemy2_state;
    text(' ');
  }
  text(' ');
  if (s.action !== 1) {
    text(' ');
    if (s.enemy2_state >= 1) {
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
    if (s.enemy2_state >= 1) {
      html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
      el('div', { class: 'cpic' }, () => {
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
      });
      if (s.enemy2_htype <= 999) {
        el('div', { class: 'targetholder' }, () => {
          imageLink(s.imgpath + 'Combat/targetholder.png', 'NewCombatSimulator', () => {
            s.calc = 2;
            s.action = 2;
            s.hits = true;
            s.rem = 2;
          });
        });
      } else {
        el('div', { class: 'targetholder2' }, () => {
          imageLink(s.imgpath + 'Combat/targetholder.png', 'NewCombatSimulator', () => {
            s.calc = 2;
            s.action = 2;
            s.hits = true;
            s.rem = 2;
          });
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.enemy2_state === 0) {
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    include('TypeBr');
    el('div', { class: 'cpic' }, () => {
      if (s.enemy2_taken === 1) {
        text(' ');
        t.type2 = 0;
        text(' ');
        include('EnemyInfo');
        text(' ');
        include('EnemyPic');
        text(' ');
      } else {
        text(' ');
        if (s.enemy2_htype <= 999 && s.enemy2_type !== 99) {
          text(' ');
          image(s.imgpath + 'Combat/bones.png');
          text(' ');
        } else if (s.enemy2_type === 99) {
          text(' ');
          image(s.imgpath + 'Combat/ecentidead.png');
          text(' ');
        } else {
          text(' ');
          if (s.enemy2_id === 100 || s.enemy2_id === 999) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emonsterdead.png');
            });
          }
          text(' ');
          if (s.enemy2_id === 101 || s.enemy2_id === 102) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emonster2dead.png');
            });
          }
          text(' ');
          if (s.enemy2_id === 103) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emonster4dead.png');
            });
          }
          text('  ');
          if (s.enemy2_type >= 104 && s.enemy2_type <= 106) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emonster6dead.png');
            });
          }
          text(' ');
          if (s.enemy2_id === 156) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/ecrawlerdead.png');
            });
          }
          text(' ');
          if (s.enemy2_id === 170) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emonster5dead.png');
            });
          }
          text(' ');
          if (s.enemy2_type === 180) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/etardead.png');
            });
          }
          text(' ');
          if (s.enemy2_type === 93) {
            el('div', { class: 'monsterpadd' }, () => {
              image(s.imgpath + 'Combat/emechdead.png');
            });
          }
          text(' ');
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.enemy2_state >= 1) {
    el('div', { class: 'meterdef' }, () => {
      if (s.enemy2_htype <= 999) {
        text('  ');
        include('TypeBr');
        html('<div class="tex5px"> <br> </div>');
        showMeter('enemy2bar', s.enemy2_health / s.enemy2_htype);
        text(' ');
      }
      text(' ');
      if (s.enemy2_htype >= 1000) {
        el('div', { class: 'meterdef' }, () => {
          if (t.enemytype === 93) {
            html('<br><br>');
          }
          text('  ');
          if (t.enemytype === 180) {
            html('<br><br><br><br>');
          }
          html('<br><br><div class="tex10px"> <br> </div>');
          if (t.enemytype === 180) {
            el('div', { class: 'nudge40left' }, () => {
              el('div', { class: 'nudge40left' }, () => {
                showMeter('enemy2bar', s.enemy2_health / s.enemy2_htype);
              });
            });
          } else {
            text(' ');
            showMeter('enemy2bar', s.enemy2_health / s.enemy2_htype);
            text(' ');
          }
        });
      }
    });
  }
  text(' ');
  t.enemy2pic = false;
}
