// Migrated from Twine passage "Sultan" (tags: out nobr no-transition).
import { el, html, image, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Sultan', tags: ['out', 'nobr', 'no-transition'] };

export default function p_Sultan() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          s.wopos = 171;
          html('<div class="headsign">SULTAN\'S CUP</div>');
          if (s.action === 0) {
            html(
              " You step into Sultan's Cup, the only tavern worth its name in Gritter's Cove. The warm, humid air is thick with the scents of roasted river fish and exotic spices, clasped in a type of architecture that speaks of the establishment's diverse history; first built by Muslim tradesmen in the dark ages before passing through the hands of several Aesir merchants until the current owners, \"The Richmonds\", took over roughly 40 years ago. <br>" +
                '<br>' +
                " The tavern, surprisingly large and well-kept for being a frontier establishment, serves as the settlement's social heart - a place where weary travelers gather for a hot meal and local gossip, while planning expeditions into the surrounding jungles. ",
            );
            if (t.genmerc !== undefined) {
              t.ran = random(1, 15);
              html('<br><br>');
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text('Looks lively enough. Better keep an eye on your coin pouch, Commander.');
                }
                text(' ');
                if (t.ran === 2) {
                  text("A warm meal and a sturdy chair... that's all I ask after a boat ride like that.");
                }
                text(' ');
                if (t.ran === 3) {
                  text("Every port's got a tavern with stories to tell...");
                }
                text(' ');
                if (t.ran === 4) {
                  text("Do your business, Commander. I'll keep an eye out for trouble.");
                }
                text(' ');
                if (t.ran === 5) {
                  text('Better than I expected.');
                }
                text(' ');
                if (t.ran === 6) {
                  text("Not a bad place. I've slept in far worse.");
                }
                text(' ');
                if (t.ran === 7) {
                  text('I wonder how good their beds are.');
                }
                text(' ');
                if (t.ran === 8) {
                  text("The locals seem relaxed. That's usually a good sign.");
                }
                text(' ');
                if (t.ran === 9) {
                  text("Let's grab a table, Commander.");
                }
                text(' ');
                if (t.ran === 10) {
                  text("If we're lucky, someone here knows these jungles better than we do.");
                }
                text(' ');
                if (t.ran === 11) {
                  text('What a quaint place.');
                }
                text(' ');
                if (t.ran === 12) {
                  text('The roof looks a bit... leaky.');
                }
                text(' ');
                if (t.ran === 13) {
                  text("Doesn't look like much, but I've been surprised before.");
                }
                text(' ');
                if (t.ran === 14) {
                  text('Feels good to be somewhere with real walls, instead of wild mangrove trees.');
                }
                text(' ');
                if (t.ran === 15) {
                  text('Ah... Just the right place after a long boat ride.');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text('  ');
          if (s.action === 2) {
            text(' ');
            t.guests = 1;
            text(' ');
            t.guests += s.followers;
            text(' ');
            t.price = 0;
            text(' ');
            t.price2 = 0;
            text(' ');
            t.price += 3;
            text(' ');
            t.price2 += 8;
            text(' ');
            if (s.followers >= 1) {
              t.price *= s.followers;
              t.price2 *= s.followers;
            }
            html(' You ask one of the Richmonds about a room for the night. <br><br>');
            el('strong', {}, () => {
              if (s.weatherroll <= 4) {
                text('Jolene');
              } else {
                text("D'arcy");
              }
              text(' Richmond:');
            });
            text(' ');
            el('em', {}, () => {
              text('Alright, ');
              if (s.credit <= 199999) {
                text('Sir');
              } else {
                show(s.mctitle, '$mctitle');
              }
              text('. What kind of room are you looking for?');
            });
            html('<br><br><br><br>');
            el('div', { class: 'row ulvendor' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.action2 !== 1) {
                  text(' ');
                  if (s.cash >= t.price) {
                    link('Simple', 'Sultan', () => {
                      s.action2 = 1;
                      s.cash -= t.price;
                      s.removebutt = true;
                      s.sultanroom = 1;
                    });
                  } else {
                    html('<p class="ulvendorown">Simple</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulvendoriown">Simple</p>');
                }
                html('  <strong>Total price:</strong> $');
                show(t.price, '_price');
              });
              el('div', { class: 'vendorleft' }, () => {
                if (s.action2 !== 2) {
                  text(' ');
                  if (s.cash >= t.price) {
                    link('Good', 'Sultan', () => {
                      s.action2 = 2;
                      s.cash -= t.price2;
                      s.removebutt = true;
                      s.sultanroom = 2;
                    });
                  } else {
                    html('<p class="ulvendorown">Good</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulvendoriown">Good</p>');
                }
                html('  <strong>Total price:</strong> $');
                show(t.price2, '_price2');
              });
            });
            el('div', { class: 'storybottom tex18px' }, () => {
              el('center', {}, () => {
                html('<strong>GUESTS</strong><br>');
                show(t.guests, '_guests');
              });
            });
          }
          text('  ');
          if (s.sultansleep === true) {
            text(' ');
            if (s.sultanroom === 1) {
              html(
                ' You wake up lying on a hard but serviceable bed, while hearing the muffled sounds of the tavern below drifting through the creaking floorboards. The scent of newly caught fish stream through the half-open window as you stretch your body, preparing for the day ahead. <br>' +
                  '<br><strong>Stamina Points modifier:</strong><div class="red">-3.</div>',
              );
              s.stampoints -= 3;
            } else if (s.sultanroom === 2) {
              html(
                ' You wake up in a surprisingly comfortable bed, the room quiet except for the distant chatter of patrons coming from the main hall below.  <br>' +
                  '<br>' +
                  " The misty morning light spills through the clean windows, making it easy to forget you're in a remote frontier settlement. <br>" +
                  '<br><strong>Stamina Points modifier:</strong><div class="green">+2.</div>',
              );
              s.stampoints += 2;
            }
            text(' ');
            delete s.sultanroom;
            text(' ');
            delete s.sultansleep;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action <= 1) {
            text(' ');
            image(s.imgpath + 'Interiors/sultan1.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/sultan2.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.quest_bro === 38 && s.katsultan === true) {
              text(' ');
              link('Kateryna (interact)', 'M4Scaving', () => {
                s.m4scaving = 19;
                s.adpos = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action2 >= 1) {
              include('Conclude');
            } else {
              link('Rent bedroom', 'Sultan', () => {
                s.action = 2;
                s.tavernroom = 4;
              });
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
