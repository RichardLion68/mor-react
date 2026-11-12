// Migrated from Twine passage "Captives" (tags: nobr gray no-transition).
import { el, html, image, include, link, s, text } from '../../api';

export const meta = { name: 'Captives', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_Captives() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.captivee = true;
          html('<div class="headsign">Random captives</div>');
          if (s.wopos === 21) {
            text(
              " Kymanto Hall collaborates with Hamilton Court and a wide variety of slavers who provide the great house with captives that haven't yet entered slavery. The syndicate also harbor a large dorm for transit slaves bound for other destinations. ",
            );
          }
          text(' ');
          if (s.wopos === 62) {
            text(
              " You're able to hire able-bodied Scandinavians at Warrior Hall. These hardnened colonists accept most types of labor.  ",
            );
          }
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft' }, () => {
              html('<br><center><b>MALES</b></center><br><div class="tex10px"><br></div>');
              if (s.ownaar === undefined && s.wopos === 21) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Brawler', 'SlaveHall', () => {
                    s.event = 4;
                    s.action = 3;
                    s.action1 = true;
                    s.capttype = 1;
                  });
                });
                html('<br>');
              }
              text(' ');
              if (s.quest_tori >= 11 && s.wopos === 21) {
                text(' ');
                if (s.helm1 === true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Mr. Helm', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.capttype = 2;
                    });
                  });
                  html('<br>');
                }
                text(' ');
              }
              text(' ');
              if (s.wopos === 62) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Scandie male', 'SlaveHall', () => {
                    s.event = 4;
                    s.action = 3;
                    s.action1 = true;
                    s.capttype = 2;
                  });
                });
                html('<br>');
              }
            });
            el('div', { class: 'vendorright' }, () => {
              html('<br><center><b>FEMALES</b></center><br><div class="tex10px"><br></div>');
              if (s.quest_tori >= 11 && s.wopos === 21) {
                text(' ');
                if (s.helm2 === true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Mrs. Helm', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.capttype = 3;
                    });
                  });
                  html('<br>');
                }
                text(' ');
              }
            });
          });
        });
        el('div', { class: 'pic' }, () => {
          if (s.wopos === 21) {
            text(' ');
            image(s.imgpath + 'Interiors/kymcapt.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.wopos === 21) {
              text(' ');
              link('Back', 'Kymanto');
              text(' ');
            }
            text(' ');
            if (s.wopos === 62) {
              text(' ');
              link('Back', 'WarHall');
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
