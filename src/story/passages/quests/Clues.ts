// Migrated from Twine passage "Clues".
import { action, el, html, image, imageLink, popup, s, t, text } from '../../api';

export const meta = { name: 'Clues', tags: [] };

export default function p_Clues() {
  if (t.cluead === 38) {
    text(' ');
    if (s.amloot1 === 3) {
      t.clue1 = 1;
      t.setac = 9;
      t.clue2 = 2;
      t.settut = 186;
    }
    text(' ');
  }
  el('div', { class: 'interactbox' }, () => {
    html('<center><strong>- CLUES AND DISCOVERIES -</strong></center><div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (t.clue1 === undefined) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/clue.png');
          });
        } else {
          el('div', { class: 'lighthover' }, () => {
            if (t.clue1 === 1) {
              imageLink(s.imgpath + 'Butt/cluebook.png', 'ClueRead', () => {
                s.action = t.setac;
                s.noclick = true;
              });
            }
            text(' ');
            if (t.clue1 === 2) {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'Butt/cluenote.png');
                },
                () => {
                  s.tutorial = t.settut;
                  popup('QuestTexts');
                },
              );
              text(' ');
            }
            text('  ');
            if (t.clue1 === 3) {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'Butt/clueblay.png');
                },
                () => {
                  s.tutorial = 276;
                  popup('QuestTexts');
                },
              );
              text(' ');
            }
          });
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (t.clue2 === undefined) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/clue.png');
          });
        } else {
          el('div', { class: 'lighthover' }, () => {
            if (s.scaving === 38 && s.amloot1 >= 3) {
              t.clue2 = 6;
            }
            if (t.clue2 === 1) {
              imageLink(s.imgpath + 'Butt/cluebook.png', 'ClueRead', () => {
                s.action = t.setac;
              });
            }
            text(' ');
            if (t.clue2 === 2) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cluenote.png', 'MScaving', () => {
                s.adpos = 10;
                s.oldone4 = 10;
              });
              text(' ');
            }
            text(' ');
            if (t.clue2 === 3) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cluenote.png', 'ScavOut', () => {
                s.adpos = 3;
                s.oldone4 = 15;
              });
              text(' ');
            }
            text(' ');
            if (t.clue2 === 5) {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'Butt/clueholder.png');
                },
                () => {
                  s.tutorial = t.settut;
                  popup('QuestTexts');
                },
              );
              text(' ');
            }
            text('  ');
            if (t.clue2 === 6) {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'Butt/cluenote.png');
                },
                () => {
                  s.tutorial = t.settut;
                  popup('QuestTexts');
                },
              );
              text(' ');
            }
          });
        }
      });
    });
    html('<div class="tex5px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (t.clue3 === undefined) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/clue.png');
          });
        } else {
          el('div', { class: 'lighthover' }, () => {
            if (t.clue3 === 2) {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'Butt/cluenote.png');
                },
                () => {
                  s.tutorial = t.settut;
                  popup('QuestTexts');
                },
              );
              text(' ');
            }
          });
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (t.clue4 === undefined) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/clue.png');
          });
        } else {
          text(' XXX ');
        }
      });
    });
  });
}
