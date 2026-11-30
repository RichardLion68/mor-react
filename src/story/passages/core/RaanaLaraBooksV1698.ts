// Migrated from Twine passage "RaanaLaraBooksV1698" (tags: nobr gray).
import { action, capture, el, html, image, include, link, print, s, setup, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'RaanaLaraBooksV1698', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraBooksV1698() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.checkbusy = true;
          include('BusyEngine');
          delete s.checkbusy;
          s.inside = true;
          s.interacting = true;
          if (s.tired === true && s.stampoints <= 49) {
            t.tired = true;
          }
          if (s.testfire === true && s.testsound === true) {
            text(' ');
            s.firerange = true;
            text(' ');
            delete s.testfire;
            delete s.testsound;
            text(' ');
          }
          html('<div class="headsign">RARE BOOKS</div>');
          if (s.raanaLaraBooksV1698 !== undefined) {
            text(' ');
            for (t.bi = 0; t.bi < 3; t.bi++) {
              t.book = setup.raanaLaraBooksV1698[t.bi];
              t.progress = s.raanaLaraBooksV1698[t.bi];
              el('div', { class: 'padd10side' }, () => {
                el('b', {}, () => {
                  print(t.book.title);
                });
                html('<br>');
                el('progress', { value: String(t.progress.progress), max: '100' });
                print(t.progress.progress);
                html('%<br>');
                if (t.progress.bonus) {
                  html('<b>BOOK COMPLETED</b><br>');
                  for (t.si = 0; t.si < 3; t.si++) {
                    print(t.book.labels[t.si]);
                    text(': +');
                    print(t.progress.bonus[t.si]);
                    html('<br>');
                  }
                  text(' ');
                } else if (s.trained <= 1) {
                  capture(['bi'], () => {
                    action(
                      'Read book',
                      () => {
                        if (setup.raanaLaraBookReadV1698(t.bi, false)) {
                          addhours(3);
                          s.daycount += 30;
                        }
                      },
                      'RaanaLaraBooksV1698',
                    );
                    html('<br>');
                    t.coffeeCost = s.faction.ikaanos.prosp >= 20 ? 1 : 5;
                    if (s.cash >= t.coffeeCost) {
                      capture(['coffeeCost'], () => {
                        action(
                          'Read with coffee',
                          () => {
                            if (s.cash >= t.coffeeCost && setup.raanaLaraBookReadV1698(t.bi, true)) {
                              s.cash -= t.coffeeCost;
                              s.stampoints += 1;
                              addhours(3);
                              s.daycount += 30;
                            }
                          },
                          'RaanaLaraBooksV1698',
                        );
                      });
                    }
                  });
                  text(' ');
                } else {
                  text('You cannot improve yourself any more today.');
                }
              });
              html('<br>');
            }
          }
        });
        el('div', { class: 'pic' }, () => {
          image(s.imgpath + 'Player/1.jpg');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            link('Return to Training & Education', 'EduMaster', () => {
              s.action3 = true;
              s.action2 = false;
              s.event = 0;
            });
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Return', 'Home');
          });
          html('<div class="alt3"> </div>');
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
