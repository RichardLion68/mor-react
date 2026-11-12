// Migrated from Twine passage "Moes" (tags: gray no-transition).
import { el, html, image, include, link, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Moes', tags: ['gray', 'no-transition'] };

export default function p_Moes() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.pic = 0;
          if (s.firstloren === undefined) {
            s.firstloren = 1;
          }
          if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
            t.mars = true;
          }
          if (s.action === 5) {
            t.nogo = true;
          }
          s.inside = true;
          s.wopos = 66;
          html('<div class="headsign">SLOPPY MOE\'S BAR</div>');
          if (s.action2 === true && s.action <= 1) {
            text(" You're inside Sloppy Moe's Bar, one of the few remaining taverns south of Westside Heights. ");
          }
          text(' ');
          if (s.action2 !== true) {
            html(
              " After knocking on a reinforced wooden door, you're allowed inside the dimly lit hall by one of Moe's leather-clad guards. <br>" +
                '<br>',
            );
            if (s.moeday === 1) {
              text(
                "It's a rather quiet day today. There are some conversations going on here and there, and a couple of locals huddle over a tankard of ale at the bar.",
              );
            }
            text(' ');
            if (s.moeday === 2) {
              text(
                "A travelling minstrel has occupied the scene next to the fire place, where he's playing a beautiful tune on his guitar. ",
              );
              if (s.stampoints <= 25 && s.mogive === undefined) {
                html(
                  "You're affected by the soothing atmosphere and recover three <strong>Stamina points</strong>" +
                    ' after listening to his music.',
                );
                s.stampoints += 3;
                text(' ');
                s.mogive = 1;
              }
              text(' ');
            }
            text('  ');
            if (s.moeday === 3) {
              text(
                " There's a group of Hedami performers here today, offering their service in a broad variety of crafts ranging from sharpening knives to throwing entire parties at mansions. ",
              );
              if (s.mogive !== 2) {
                html(
                  '<strong>' +
                    'A slender, middle eastern woman stands ready to perform a belly dance to anyone who can pay ($10).</strong>',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.moeday === 4) {
              if (s.merce1 === 1) {
                text(
                  'No one notices your entry, however. All eyes are instead focused on the heavily armed soldier sitting at a corner table enjoying a beer. His combat armor wears the sign of the black guard. This is one of the fabled space marines that usually guard the spheremasters!',
                );
              } else {
                text("It's a quiet day today. Nothing special's going on right now.");
              }
            }
            text(' ');
            if (s.moeday === 5) {
              if (t.mars === true) {
                text(
                  'The atmosphere is rather upset today. Some locals are complaining about the roaming raiders nearby and that Skyguard does very little to wipe out their stronghold.',
                );
              } else {
                text(
                  "You spot a travelling story teller occupies a wooden chair in front of the fireplace. His astonishing tales are mezmering, making all listeners feel like they're living inside his stories. ",
                );
                if (s.aca <= 29) {
                  html(
                    '<br><br>' +
                      'His chronicles add a few missing pieces of information to your general knowledge, which raises your <strong>' +
                      'Academics</strong> by one point!',
                  );
                  s.aca += 1;
                }
              }
            }
            text(' ');
            addmins(18);
            text(' ');
            s.daycount += 3;
            text(' ');
            s.action2 = true;
            text('  ');
          }
          text(' ');
          if (s.action >= 2) {
            text(' ');
            include('MoeText');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action !== 5 && s.action !== 6 && s.action !== 7) {
            text(' ');
            image(s.imgpath + 'Interiors/moes.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 6) {
            text(' ');
            image(s.imgpath + 'Interiors/moesbelly.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 7) {
            text(' ');
            image(s.imgpath + 'Interiors/moesnaked.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action !== 6) {
              text(' ');
              if (s.action !== 5) {
                text(' ');
                if (s.marsen2 >= 1) {
                  text(' ');
                  if (s.cash >= 2 && s.masterhunger <= 99) {
                    link('Order beer ($2)', 'Moes', () => {
                      s.action = 2;
                      s.removebutt = true;
                    });
                  } else {
                    html('<p class="usedpass">Order beer ($2)</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.masterhunger <= 99) {
                    link('Free beer ($0)', 'Moes', () => {
                      s.action = 2;
                    });
                  } else {
                    html('<p class="usedpass">Free beer ($0)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.cash >= 4 && s.masterhunger <= 79) {
                  link('Buy food ($4)', 'Moes', () => {
                    s.action = 3;
                    s.removebutt = true;
                  });
                } else {
                  html('<p class="usedpass">Buy food ($4)</p>');
                }
                html('<p class="usedpass">Check rumors</p>');
              } else {
                text(' ');
                if (s.event === 0) {
                  text(' ');
                  if (s.cash >= 20) {
                    link('Belinda (20$)', 'Moes', () => {
                      s.action3 = true;
                      s.event = 1;
                    });
                  } else {
                    html('<p class="usedpass">Belinda (20$)</p>');
                  }
                  text(' ');
                  if (s.cash >= 20) {
                    link('Avril (20$)', 'Moes', () => {
                      s.action4 = true;
                      s.event = 1;
                    });
                  } else {
                    html('<p class="usedpass">Avril (20$)</p>');
                  }
                  text(' ');
                  link('Cancel', 'Moes', () => {
                    s.action = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.event === 1) {
                  text(' ');
                  link('Cum in mouth!', 'Moes', () => {
                    s.event = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.event === 2) {
                  text(' ');
                  if (s.cash >= 5 && s.action5 !== true) {
                    link('Tip the girl (5$)', 'Moes', () => {
                      s.action5 = true;
                      s.cash -= 5;
                      s.event = 3;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.marsspec1 === 2) {
                  link('Tell me more', 'Moes', () => {
                    s.marsspec1 = 3;
                  });
                }
                text(' ');
                if (s.marsspec1 !== 2) {
                  text(' ');
                  if (s.event === 2 || s.event === 3) {
                    text(' ');
                    link('Continue', 'Moes', () => {
                      s.event = 0;
                      s.action = 1;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.cash >= 20) {
                link('Strip naked! ($20)', 'Moes', () => {
                  s.action = 7;
                  s.cash -= 20;
                });
              } else {
                html('<p class="usedpass">Strip naked! ($20)</p>');
              }
              text(' ');
              link('Finish', 'Moes', () => {
                s.action = 1;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action !== 5 && s.action !== 6) {
              text(' ');
              if (s.moeday === 3) {
                text(' ');
                if (s.action !== 6 && s.action !== 7) {
                  text(' ');
                  if (s.cash >= 10 && s.mogive !== 2) {
                    link('Hire belly dancer', 'Moes', () => {
                      s.action = 6;
                      s.mogive = 2;
                      s.cash -= 10;
                    });
                  } else {
                    html('<p class="usedpass">Hire belly dancer</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_aes3 === 1) {
                text(' ');
                link('ask about aesir raiders', 'M4Scaving', () => {
                  s.m4scaving = 4;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
                include('Loren');
                text(' ');
                if (s.npc.av20.state === 0) {
                  text(' ');
                  if (s.firstloren === 1) {
                    text(' ');
                    link('Loren (interact)', 'RoamAdd', () => {
                      s.c_npc = 'av20';
                      s.pic = 1;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Hire Loren', 'RoamAdd', () => {
                      s.c_npc = 'av20';
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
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
