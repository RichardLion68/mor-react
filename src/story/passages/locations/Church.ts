// Migrated from Twine passage "Church" (tags: gray no-transition).
import { el, html, image, include, link, s, t, text } from '../../api';

export const meta = { name: 'Church', tags: ['gray', 'no-transition'] };

export default function p_Church() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          if (s.wopos === 85) {
            text(' ');
            s.wopos = 90;
            text(' ');
          }
          if (s.wopos === 10) {
            text(' ');
            s.wopos = 15;
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (s.wopos === 90) {
              html('CRYSTAL CATHEDRAL <div class="tex16px center padd10top"><strong>FACTION HQ (CTM)</strong></div>');
            }
            text(' ');
            if (s.wopos === 15) {
              html(
                'THE HOLY VIRGIN <div class="tex16px center padd10top"><strong>FACTION HQ (CATHOLICS)</strong></div>',
              );
            }
          });
          html('<div class="tex6px"><br></div>');
          include('ChurchTexts');
          text(' ');
          if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
            html(
              '<br><br><strong>' +
                'You cannot interact with The Catholic Faith as long as you belong to The Church of The Two Moons!</strong>' +
                ' ',
            );
            t.blockfaction = true;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.wopos === 90) {
            text(' ');
            image(s.imgpath + 'Interiors/cath.jpg');
            text(' ');
          }
          text(' ');
          if (s.wopos === 15) {
            text(' ');
            image(s.imgpath + 'Interiors/facmain12.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.mcrel.faith === 5 && s.wopos === 15) {
              t.faithok = true;
            }
            text(' ');
            if (s.mcrel.faith === 2 && s.wopos === 90) {
              t.faithok = true;
            }
            text(' ');
            if (s.offering !== 0 || s.offering === 50 || s.offering === 99) {
              text(' ');
              if (s.pray === undefined && t.faithok === true) {
                link('Pray', 'Church', () => {
                  s.pray = 0;
                });
              } else {
                html('<p class="usedpass">Pray</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.offering !== 0) {
              text(' ');
              if (s.offering === undefined && t.faithok === true) {
                link('Make offering', 'Church', () => {
                  s.offering = 0;
                });
              } else {
                html('<p class="usedpass">Make offering</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.cathtrain >= 0 && s.cathtrained === undefined && s.offering !== 0 && s.wopos === 15) {
              text(' ');
              link('catholic militia', 'M3Scaving', () => {
                s.m3scaving = 54;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.offering === 0) {
              text(' ');
              if (s.cash >= 10) {
                link('$10 (5%)', 'Church', () => {
                  s.offering = 1;
                });
              }
              text(' ');
              if (s.cash >= 100) {
                link('$100 (8%)', 'Church', () => {
                  s.offering = 2;
                });
              }
              text(' ');
              if (s.cash >= 500) {
                link('$500 (30%)', 'Church', () => {
                  s.offering = 3;
                });
              }
              text(' ');
              if (s.cash >= 1500) {
                link('$1,500 (60%)', 'Church', () => {
                  s.offering = 4;
                });
              }
              text(' ');
              if (s.cash >= 10000) {
                link('$10,000 (80%)', 'Church', () => {
                  s.offering = 5;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.swamploot2 === 2 && s.wopos === 15) {
              text(' ');
              link('Speak to father Marinelli', 'Scaving', () => {
                s.scaving = 62;
                s.adpos = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.wopos === 90) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 11;
              });
              text(' ');
            } else {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 12;
              });
              text(' ');
              if (t.blockfaction !== true) {
                text(' ');
                if (s.quest_catho1 === 0) {
                  link('Faction (interact)', 'M3Scaving', () => {
                    s.m3scaving = 48;
                    s.adpos = 0;
                  });
                }
                text(' ');
                if (s.quest_catho1 === 1) {
                  link('Faction (tasks)', 'FactionNew', () => {
                    s.activefac = 12;
                  });
                }
                text(' ');
                if (s.mcrel.faith === 5 && s.apodays !== undefined) {
                  if (s.faction.christian.standing >= 20) {
                    link('Apostolic Council', 'M3Scaving', () => {
                      s.m3scaving = 74;
                      s.adpos = 0;
                      s.adpos2 = 0;
                      s.adpos3 = 0;
                      s.action = 0;
                    });
                  } else {
                    html('<p class="usedpass">Apostolic Council (standing 20+)!</p>');
                  }
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
