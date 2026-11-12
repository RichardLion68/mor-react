// Migrated from Twine passage "Kira" (tags: gray no-transition nobr).
import { action, el, goto, html, image, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Kira', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Kira() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.kira_standing === undefined) {
            s.kira_standing = 0;
          }
          s.wopos = 47;
          s.inside = true;
          html('<div class="headsign">KIRA\'S MERCH</div>');
          if (s.action === 0) {
            text(
              ' You enter the small general store called "Kira\'s Merch" - an incense smelling installation that primarily supplies the locals with food, clothes and other basic materials.  ',
            );
            s.adpos = 0;
            text(' ');
            s.bell = true;
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/woodbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Kira');
                      text(' \t');
                      s.event = 6;
                      text(' \t');
                      s.action1 = true;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/ropebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Kira');
                      text(' \t');
                      s.event = 13;
                      text(' \t');
                      s.action1 = true;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Weapons/spearbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Kira');
                      text(' \t');
                      s.event = 36;
                      text(' \t');
                      s.action1 = true;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
          text(' ');
          if (s.intalk === true && s.adpos === 0) {
            text(' ');
            t.ran = random(1, 5);
            html(
              " You approach the store owner, Kira Denser, who's always close at hand to help any potential customer. <br>" +
                '<br><strong>Kira:</strong> ',
            );
            el('em', {}, () => {
              text(' ');
              if (s.kira_standing !== 2) {
                text(' ');
                if (t.ran === 1) {
                  text('Good day, Sir. ');
                  if (s.credit >= 25000) {
                    text('Oh, Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text(' - from Redhaven. What are you doing in Procoms?');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 2) {
                  text('Hello! How can I assist you? ');
                  if (s.credit >= 25000) {
                    text('Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text(', I assume? ');
                    if (s.kira_standing === 0) {
                      text('Your face is familiar.');
                    }
                  }
                }
                text(' ');
                if (t.ran === 3) {
                  if (s.credit >= 25000) {
                    text('Oh. What brings such a fine gentleman to this humble store?');
                  } else {
                    text('Yes? Welcome!');
                  }
                }
                text(' ');
                if (t.ran === 4) {
                  if (s.credit >= 25000) {
                    text('Sir. An honor to have you here.');
                  } else {
                    text('How can I assist you?');
                  }
                }
                text(' ');
                if (t.ran === 5) {
                  text('How can I help you, Sir?');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran <= 3) {
                  text('My saviour! Welcome!');
                }
                text(' ');
                if (t.ran >= 4) {
                  text('Is there anything I can do for you, Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text('?');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.adpos === 1) {
            text(' ');
            if (s.kira_standing === 2) {
              html(
                ' <strong>You:</strong> <em>How are things here, Kira? Got any new problems I need to deal with?</em>' +
                  '<br><br><strong>Kira:</strong> <em>' +
                  "No, Sir, everything's fine. Thanks again! Business is up and running like they was back in the old days.</em>" +
                  ' ',
              );
            }
            text(' ');
            if (s.kira_standing === 1) {
              html(' <strong>You:</strong> <em>How are things going, Kira?</em><br><br>');
              if (s.killedkira === true) {
                html(' <strong>Kira:</strong> ');
                el('em', {}, () => {
                  text('HOW ARE THINGS GOING? You... took out the fucking Wrool Cats! I am truly in your debt, Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text(
                    ". Thank you! All store owners of southern Procoms should salute your deed. ... If you want to make any business deals or use my shop for selling your goods, I'm fully available. ",
                  );
                });
                html('<br><br><em>Thank you!</em>');
                s.kira_standing = 2;
                html('<br><br><br><div class="blink_me"><strong>Location Menu unlocked!</strong></div>');
              } else {
                html(
                  ' <strong>Kira:</strong> <em>' +
                    "Well... It's tough. And you know why. At least it's better living behind the walls than out in the wilderness. One can only fantazise what would happen to a city gal like me out there.</em>" +
                    ' ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.kira_standing === 0) {
              html(
                " <strong>You:</strong> <em>How's business around here? Need any help? Got yourself covered?</em><br>" +
                  '<br>',
              );
              if (s.killedkira === undefined) {
                html(
                  ' <strong>Kira:</strong> <em>' +
                    "Oh, a caring man, are you? (smile) Those are uncommon in Ikaanos these days. I... Guess everything... is what it is. I live under the yoke of WCW, like most other store owners in Procoms. So you'll have to exuse the high prices. <br>" +
                    '<br>Let me know if you need any help!</em> ',
                );
                s.kira_standing = 1;
                text(' ');
              } else {
                html(
                  ' <strong>Kira:</strong> <em>' +
                    "It's you! You... took out the Wrool Cats! I am truly in your debt. Thank you! All store owners of southern Procoms are. If you want to make any business deals or use my shop for selling your goods, I'm totally available. Just say the word.</em>" +
                    '<br><br><br><div class="blink_me"><strong>Location Menu unlocked!</strong></div>',
                );
                s.kira_standing = 2;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 99) {
            text(' ');
            include('InvEngine');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action1 !== true) {
            text(' ');
            if (s.action === 99) {
              text(' ');
              if (s.event >= 1) {
                text(' ');
                include('InvEngine2');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/kira.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action !== 99) {
              text(' ');
              if (s.intalk !== true) {
                text(' ');
                image(s.imgpath + 'Interiors/kira.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/kira2.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            include('GenBuy');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.intalk !== true) {
              text(' ');
              link('Browse wares', 'Kira', () => {
                s.action = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.adpos === 0) {
                link("How's business?", 'Kira', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.intalk !== true) {
              text(' ');
              if (s.kira_standing >= 2) {
                link('Location menu', 'Kira', () => {
                  s.actinv = 6;
                  s.action = 99;
                  s.action1 = false;
                });
              }
              text(' ');
              link('Talk to owner', 'Kira', () => {
                s.intalk = true;
                s.action1 = false;
                s.action = 1;
              });
              text(' ');
            } else {
              text(' ');
              link('End conversation', 'Kira', () => {
                s.intalk = false;
                s.adpos = 0;
                s.action1 = false;
              });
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
        delete s.removebutt;
      });
    });
  });
}
