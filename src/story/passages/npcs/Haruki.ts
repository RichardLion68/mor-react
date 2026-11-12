// Migrated from Twine passage "Haruki" (tags: gray no-transition nobr).
import { action, el, goto, html, image, include, link, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Haruki', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Haruki() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 81;
          s.inside = true;
          if (s.ownimpflowers === undefined) {
            s.ownimpflowers = 0;
          }
          if (s.quest_ring >= 8) {
            t.tea = true;
          }
          html('<div class="headsign">Haruki\'s store</div>');
          if (s.action === 0) {
            text(" You step through a reinforced wooden door and enter Raikan's old general store. ");
            if (s.quest_ring === undefined) {
              text(
                "You've heard that this establishment belongs to House Haruki - one of Raikan's most esteemed families.",
              );
            }
            html(
              '<br><br>' +
                ' The smell of incense, oil and exotic foodstuffs hit you in the face like a gust from a Tushio storm.  ',
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 1 && s.intalk === true) {
            text(' ');
            t.ran = random(1, 3);
            text(' ');
            if (s.adpos === 0) {
              html(
                " You approach Botan Haruki, the fifth-generation owner of Haruki's general store. <br><br><strong>" +
                  'Botan:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (s.credit <= 9999 && s.raien1 >= 1) {
                  text(' ');
                  if (t.ran === 1) {
                    text('How may I help you?');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Yes, ijin?');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('Welcome, ijin. How can I help you?');
                  }
                  text(' ');
                }
                text(' ');
                if (s.credit >= 10000 && s.raien1 >= 1) {
                  text(' ');
                  if (t.ran === 1) {
                    text('Oh, the venerable Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text('. What is the king of Redhaven doing so far from his castle?');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Welcome. What business does the Master of Redhaven have in Raikan?');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("Yes? Ah, it's you. Mr. ");
                    show(s.pcLastName, '$pcLastName');
                    text('. Welcome. Always an honor to have an esteemed customer in my store.');
                  }
                  text(' ');
                }
                text(' ');
                if (s.raien1 === undefined) {
                  text(' ');
                  t.ran = random(1, 4);
                  text(' ');
                  if (t.ran === 1) {
                    text('Hai! All respect to Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text(
                      ', the slayer of the black scorpion. Please, have some raikan tea. My wife will prepare. Just for you. ',
                    );
                    t.tea = true;
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Welcome! What an honor to have you here. The hero of Raikan. How can I help you?');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('Ah. The slayer of The Black Scorpion. How may I assist you?');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text(
                      'Irasshaimase! The scourge of The Black Scorpion. I am humbled to have you visiting my store. How can I help you?',
                    );
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              if (s.raien1 >= 1 && s.credit <= 9999) {
                html(
                  '<br><br><strong><em>' +
                    " You have to gain Botan's trust either by defeating The Black Scorpion or reaching an Influence of 10,000+ in order to activate his quest. </em>" +
                    '</strong> ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              html(
                ' <strong>You:</strong> <em>' +
                  "How's business around here? I understand you're pretty well-estsablished. Isn't this Raana's oldest store?</em>" +
                  '<br><br><strong>Botan:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (s.credit <= 9999 && s.raien4 >= 1) {
                  html(
                    " That is true. My family has owned this shōten for over 320 years. Built by my great-great-great-grandfather when jinrui touched Raana's soil for the first time. <br>" +
                      '<br>' +
                      ' Things are a little bleak at the moment. Disturbances are causing a drop in wares. Nothing to worry about. I will increase my supplies shortly (fake smile). ',
                  );
                }
                text(' ');
                if (s.credit >= 10000 && s.raien1 >= 1) {
                  html(
                    " I am humbled by your interest about my family. We have owned this shōten for over 320 years. It was built by my great-great-great-grandfather when humans touched Raana's soil for the first time. <br>" +
                      '<br>' +
                      " (Disgruntled grin) But right now... things are troublesome. Local gangs are causing disturbances. I've lost many customers for the past ten years. People are getting poor and cannot purchase like they did before. And... I've recently had to pay protector's fee to The Black Scorpion. It is indeed dark times. The wise men at Jiin square say mokushi is over us. I hope the clouds will clear soon. ",
                  );
                }
                text(' ');
                if (s.raien1 === undefined) {
                  html(
                    ' Everything is well here. Thanks to the  heroes of Ikaanos (big smile). <br><br>' +
                      ' Know that I always offer tea and good friendship to you, gaijin. ',
                  );
                  t.tea = true;
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              html(
                ' <strong>You:</strong> <em>' +
                  'You\'re in need of any assistance? I am a freelancer in many "businesses", if you understand what I mean.</em>' +
                  '<br><br><strong>Botan:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (s.raien1 === undefined) {
                  text(
                    " Ah. I do, my friend. Using your powerful army to clean Raikan of The Black Scorpion's filth has certainly displayed the talent. ",
                  );
                } else {
                  text(' I certainly do. Your reputation tells of great deeds in the gaijin districts of Ika. ');
                }
                html(
                  '<br><br>' +
                    ' And... Ehm, it actually happens to exist a small... business problem that I could need help with. Having that problem remedied by an outsider would be very prefable. Eh... Are you interested? ',
                );
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              html(
                " <strong>You:</strong> <em>Of course. Tell me the details. I'll handle this with discretion.</em>" +
                  '<br><br><strong>Botan:</strong> <em>' +
                  "That sounds good, gaijin.  It happens that I've lost a very valuable family heirloom. A ring that belonged to my esteemed grandmother. This ring was later passed over to my wife and she wore it for 25 years before succumbing to her illness. </em>" +
                  "<br><br><strong>You:</strong> <em>I'm sorry to hear about your wife, Mr. Haruki.</em><br><br>" +
                  '<strong>Botan:</strong> <em>' +
                  "Yes. Ehm... That's all in the past now.... Anyway. This ring. It reminds me of her. I need it back. It was stolen by a drifter, a gaijin girl who I... let into my store out of generosity. She worked here for about a week before stealing the ring along with hundreds of silver dollars. I don't need the money back. I just want the ring. <br>" +
                  '<br>' +
                  " This girl, Elin, now lives as a simple whore at Divine Juices. In Watery Eyes. I cannot... speak to her for obvious reasons. My name would be tarnished in all of Raikan. And I have no contacts who can help. I'm willing to offer you a trove of imperial flowers if you assist me. </em>" +
                  "<br><br><strong>You:</strong> <em>Alright. I'll see what I can do.</em><br><br><strong>" +
                  'Botan:</strong> ',
              );
              el('em', {}, () => {
                text('Thank you, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(
                  '. Please come back as soon as the ring is in your possession. Or if you have any other information about its whereabouts.',
                );
              });
              html('<br><br>');
              t.questname = 'The Ring';
              include('QuestStart');
              s.quest_ring = 1;
              html('<br><br>');
            }
            text('  ');
          }
          text(' ');
          if (s.action >= 2) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Weapons/priflebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Haruki');
                      text(' \t');
                      s.event = 31;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Weapons/wakibutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Haruki');
                      text(' \t');
                      s.event = 35;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/buttflower.png');
                    },
                    () => {
                      text(' \t');
                      goto('Haruki');
                      text('     \t');
                      s.event = 15;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/advocbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Haruki');
                      text('     \t');
                      s.event = 16;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/galebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Haruki');
                      text('     \t');
                      s.event = 17;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/gpowbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Haruki');
                      text('     \t');
                      s.event = 3;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
          text(' ');
          if (t.tea === true && s.daycount <= 200 && s.action <= 1 && s.intalk !== true) {
            el('div', { class: 'bellplace' }, () => {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + '/Stuff/tea.png');
                  },
                  () => {
                    text(' \t');
                    goto('Haruki');
                    text('     \t');
                    s.stampoints += 1;
                    text(' \t');
                    addmins(18);
                    text('     ');
                    s.daycount += 3;
                    text('     ');
                    s.masterhunger += 1;
                    text(' ');
                  },
                );
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.intalk !== true && s.event === 0) {
            text(' ');
            image(s.imgpath + 'Interiors/raistore.jpg');
            text(' ');
          }
          text(' ');
          if (s.intalk === true && s.event === 0) {
            text(' ');
            image(s.imgpath + 'Interiors/raistore2.jpg');
            text(' ');
          }
          text(' ');
          if (s.event >= 1) {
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
              if (s.action !== 2) {
                text(' ');
                link('Browse wares', 'Haruki', () => {
                  s.action = 2;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Browse wares</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("How's business?", 'Haruki', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos !== 2 && s.quest_ring === undefined) {
                text(' ');
                if (s.raien1 === undefined || s.credit >= 10000) {
                  link('Need any help?', 'Haruki', () => {
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">Need any help?</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Of course!', 'Haruki', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.intalk !== true) {
              text(' ');
              link('Talk to owner', 'Haruki', () => {
                s.intalk = true;
                s.action = 1;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
              if (s.quest_ring === 7) {
                link('Return ring', 'MScaving', () => {
                  s.mscaving = 7;
                  s.adpos = 0;
                  s.quest_ring = 8;
                });
              }
              text(' ');
            } else {
              text(' ');
              link('End conversation', 'Haruki', () => {
                s.intalk = false;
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
        s.removebutt = false;
      });
    });
  });
}
