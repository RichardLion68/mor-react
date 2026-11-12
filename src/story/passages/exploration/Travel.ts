// Migrated from Twine passage "Travel" (tags: no-transition menu out).
import { action, el, goto, html, image, include, link, random, s, show, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Travel', tags: ['no-transition', 'menu', 'out'] };

export default function p_Travel() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          s.pic = 0;
          if (s.kah_captain === undefined) {
            text('  ');
            s.kah_captain = random(1, 6);
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (s.wopos === 170) {
              text('Kahill river');
            } else {
              text('RED RIVER');
            }
          });
          if (s.travel === 1) {
            html(
              " You're standing at the old piers of Darkmere's Ferry.  <br><br>" +
                ' This place has been run for generations by three slightly inbred families that know their way through the vast marches of Darkmere - all the way up to Prometheus Lake.  <br>' +
                '<br>',
            );
            t.ran = random(1, 5);
            html('<strong>Gulnar:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(' ');
                if (t.lovhere === true) {
                  text("Where you goin' with that blond Skandie? Is she for sale? Or ye want to travel the waters?");
                } else {
                  text('Where you want to travel, stranger?');
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                text("Is here a lookin' for a boat, Sire?");
              }
              text(' ');
              if (t.ran === 3) {
                if (t.rebhere === true) {
                  text("Is that girl ye got hidin' back there for sale? No? Ye just want to travel Darkmere?");
                } else {
                  text('If ye need boat, stranger, we have.');
                }
              }
              text(' ');
              if (t.ran === 4) {
                text("What part of Darkmere ye want help findin'?");
              }
              text(' ');
              if (t.ran === 5) {
                text('So, yer in need of our services? Ye got some luggage there I see.');
              }
              text(' ');
            });
            el('div', { class: 'storybottom' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Red river basin', 'Travel', () => {
                      s.event = 5;
                    });
                  });
                  html('<br>');
                });
                html('<div class="vendorleft"> <p class="ulvendorown">Kingsport</p> </div>');
              });
            });
          }
          text(' ');
          if (s.travel === 99) {
            text(' Do you want to leave your current location? ');
            if (s.wopos === 170) {
              html(
                '<br><br>' +
                  " The captain who brought you to Gritter's Cove is waiting by the boat, ready to depart as agreed.",
              );
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.event <= 0) {
            text(' ');
            if (s.travel === 1 || s.travel === 99) {
              text(' ');
              t.ranp = random(1, 4);
              text(' ');
              image(s.imgpath + 'Exterior/travel' + t.ranp + '.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event === 1) {
            text(' ');
            s.dest = 'LAKE CITY';
            text(' ');
            s.ticket = 250 * s.crew;
            text(' ');
            s.ticket += 250;
            text(' ');
            t.wip = true;
            text(' ');
          }
          text(' ');
          if (s.event === 2) {
            text(' ');
            s.dest = 'NEW TOKYO';
            text(' ');
            s.ticket = 350 * s.crew;
            text(' ');
            s.ticket += 350;
            text(' ');
            t.wip = true;
            text(' ');
          }
          text(' ');
          if (s.event === 3) {
            text(' ');
            s.dest = 'AVONMORE ISLAND';
            text(' ');
            s.ticket = 40 * s.crew;
            text(' ');
            s.ticket += 40;
            text(' ');
          }
          text(' ');
          if (s.event === 4) {
            text(' ');
            s.dest = 'CORAZON GORGE';
            text(' ');
            s.ticket = 120 * s.crew;
            text(' ');
            s.ticket += 120;
            text(' ');
          }
          text(' ');
          if (s.event === 5) {
            text(' ');
            s.dest = 'NORTH RIVER BASIN';
            text(' ');
            s.ticket = 100 * s.crew;
            text(' ');
            s.ticket += 100;
            text(' ');
          }
          text(' ');
          if (s.event >= 1) {
            el('div', { class: 'vendorpicwalton' }, () => {
              el('center', {}, () => {
                html('<div class="vsmalltex"><br></div>');
                el('strong', {}, () => {
                  el('div', { class: 'bigtex' }, () => {
                    text('SELECTED DESTINATION: ');
                    show(s.dest, '$dest');
                  });
                });
              });
              html('<br><br>');
              image(s.imgpath + 'Exterior/boat.png');
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                el('em', {}, () => {
                  text(' ');
                  if (s.event === 5) {
                    text(
                      ' Hiring Gulnar and his crew to take you around the North River Basin costs $100/day, per passenger. ',
                    );
                  }
                  text(' ');
                  if (s.event === 3) {
                    text(
                      ' Travelling to Avonmore Island from Darkmere takes less than an hour. Price does not include food. ',
                    );
                  }
                  text(' ');
                  if (s.event === 4) {
                    text(
                      ' Travelling to the Corazon Gorge hunting camp takes roughly four hours. Price does not include food. ',
                    );
                  }
                  t.pass = s.crew;
                  t.pass += 1;
                  html('<br><br><strong>Number of passengers:</strong> ');
                  show(t.pass, '_pass');
                  text(' ');
                });
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.cash >= s.ticket) {
                  el('center', {}, () => {
                    html('<strong>TICKET PRICE:</strong> $');
                    show(s.ticket, '$ticket');
                  });
                } else {
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      text('Insufficient funds ($');
                      show(s.ticket, '$ticket');
                      text(')');
                    });
                  });
                }
                html('<br><br>');
                if (s.cash >= s.ticket && t.wip !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    if (s.event === 1) {
                      link('DEPART!', 'Travel', () => {
                        s.event7 = true;
                        s.cash -= s.ticket;
                        s.paddle = true;
                      });
                    }
                    text(' ');
                    if (s.event === 2) {
                      link('DEPART!', 'Travel', () => {
                        s.event7 = true;
                        s.cash -= s.ticket;
                        s.paddle = true;
                      });
                    }
                    text(' ');
                    if (s.event === 3) {
                      link('DEPART!', 'Scaving', () => {
                        s.wopos = 201;
                        s.cash -= s.ticket;
                        s.scaving = 19;
                        s.paddle = true;
                      });
                    }
                    text(' ');
                    if (s.event === 4) {
                      link('DEPART!', 'Scaving', () => {
                        s.wopos = 210;
                        s.cash -= s.ticket;
                        s.scaving = 21;
                        s.paddle = true;
                      });
                    }
                    text(' ');
                    if (s.event === 5) {
                      link('DEPART!', 'NRiver', () => {
                        s.cash -= s.ticket;
                        s.paddle = true;
                      });
                    }
                  });
                } else {
                  html('<p class="ulvendorown">DEPART!</p>');
                }
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.travel === 99 && s.wopos !== 170) {
              text(' ');
              action('Yes. Set sail!', () => {
                goto('NRiver');
                delete s.travel;
                s.paddle = true;
              });
              text(' ');
            }
            text(' ');
            if (s.travel === 99 && s.wopos === 170) {
              text(' ');
              action('Yes. Set sail!', () => {
                goto('NRiver');
                delete s.travel;
                s.paddle = true;
                addhours(2);
                s.daycount += 20;
              });
              text(' ');
            }
            text(' ');
            if (s.wopos === 130) {
              text(' ');
              action("travel to Gritter's cove", () => {
                goto('M4Scaving');
                s.m4scaving = 16;
                s.adpos = 0;
                s.paddle = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            action(
              'Return',
              () => {
                delete s.travel;
                delete s.dest;
                delete s.ticket;
              },
              s.return,
            );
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
