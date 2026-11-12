// Migrated from Twine passage "Court" (tags: gray nobr no-transition).
import { action, el, goto, html, image, include, link, popup, s, show, t, text } from '../../api';

export const meta = { name: 'Court', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_Court() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 99;
          s.inside = true;
          html('<div class="headsign">Old city hall</div>');
          if (s.action === 0) {
            text(' ');
            if (s.quest_aria === 19 || s.quest_aria === 18 || (s.quest_aria >= 19 && s.quest_aria <= 26)) {
              text(
                " It's eerily quiet in here, except for a rebel group that've secured one of the city hall towers. ",
              );
            } else {
              html(
                " You're standing inside The Old City Hall, where ministers and department heads convey the will of The Great Chancellor.  <br>" +
                  '<br> This is also the location of <strong>The Senate of Ikaanos</strong>' +
                  ', who gathers once every three days to ratify new laws and pass edicts from The Court of The Legislators. <br>' +
                  '<br>',
              );
              el('center', {}, () => {
                el('em', {}, () => {
                  el('strong', {}, () => {
                    if (s.courtday === 0) {
                      text('There ');
                      if (s.daycount >= 130 && s.daycount <= 180) {
                        text('is');
                        t.gosenate = true;
                      } else if (s.daycount <= 129) {
                        text('is');
                      } else {
                        text('was');
                      }
                      text(' a scheduled Senate meeting today (between ');
                      if (s.clock === 1) {
                        text('13:00 and 18:00');
                      } else {
                        text('1 pm and 6 pm');
                      }
                      text(')!');
                    } else {
                      text('New Senate meeting is in ');
                      show(s.courtday, '$courtday');
                      text(' day');
                      if (s.courtday >= 2) {
                        text('s');
                      }
                      text('!');
                    }
                  });
                });
              });
              if (s.quest_aria >= 20 && s.quest_aria <= 98) {
                html(
                  '<br><br> Professor Graves - the chief administrator of The Third Republic, is also stationed here. ',
                );
                if (s.npc.av11.masterlove <= 19) {
                  html(
                    "<br><br> Unfortunately, Aria Bianchi's made sure you don't have access to his office anymore.  ",
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            if (s.mctraitrepublic === undefined) {
              s.mctraitrepublic = 0;
            }
            html(' <strong>Professor Graves:</strong>  ');
            if (s.mctraitrepublic <= -1) {
              text(' ');
              t.dayz = s.mctraitrepublic;
              text(' ');
              t.dayz *= -1;
              text(' ');
              el('em', {}, () => {
                text('Still doing the paperwork here. Please come back in ');
                show(t.dayz, '_dayz');
                text(" days and we'll set you up with a new position, my Lord.");
              });
              text(' ');
            } else {
              text(' ');
              if (s.mctraitrepublic === 0) {
                html(
                  ' <em>' +
                    "Alright, Sir, by instructions from Chancellor Bianchi, you're allowed to obtain one of these titles.</em>" +
                    ' ',
                );
              } else if (s.mctraitrepublic === 1) {
                html(' <em>Honorary Marshal! Welcome. I hope everything is well in Fort Redhaven.</em> ');
              } else if (s.mctraitrepublic === 2) {
                html(' <em>Happy to make your acquaintance, honorary Professor.</em> ');
              } else if (s.mctraitrepublic === 3) {
                text(' ');
                el('em', {}, () => {
                  text('Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text('. I hope everything is well down in Redhaven?');
                });
                text(' ');
              } else {
                text(' ');
              }
              text(' ');
            }
            html(
              '<br><br><strong> <ul> <li>You can only carry one active title at the same time.</li> <li>' +
                "When clearing a title, the Ikaanian bureaucracy subjects you to a five day cooldown before you're able to select a new one.</li>" +
                ' <li>' +
                "Note that many titles may weaken the republic's finances. Having no title automatically provides a +3 Affection boost (up to Soulmate) for Aria Bianchi.</li>" +
                ' </ul> </strong> ',
            );
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 2 && s.mctraitrepublic >= 0) {
            html('<br>');
            if (s.mctraitrepublic >= 1) {
              el('div', { class: 'storybottom' }, () => {
                el('center', {}, () => {
                  el('div', { class: 'ulvendor' }, () => {
                    action('clear honorary title', () => {
                      goto('Court');
                      s.mctraitrepublic = -5;
                    });
                  });
                });
              });
            }
            text(' ');
            if (s.mctraitrepublic === 0) {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ntraitholder' }, () => {
                  el('div', { class: 'ntrait' }, () => {
                    el('center', {}, () => {
                      html(
                        '<div class="uppernocut tex13px"><strong>Honorary marshal</strong></div><div class="tex8px"><hr>' +
                          '</div><div class="tex3px"><br></div>',
                      );
                      el('div', { class: 'ulsmall scale80' }, () => {
                        action('info', () => {
                          text(' ');
                          s.tutorial = 259;
                          t.read = 1;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        });
                      });
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Court', () => {
                          s.mctraitrepublic = 1;
                        });
                      });
                    });
                  });
                });
                el('div', { class: 'ntraitholder' }, () => {
                  el('div', { class: 'ntrait' }, () => {
                    el('center', {}, () => {
                      html(
                        '<div class="uppernocut tex13px"><strong>State academist</strong></div><div class="tex8px"><hr></div>' +
                          '<div class="tex3px"><br></div>',
                      );
                      el('div', { class: 'ulsmall scale80' }, () => {
                        action('info', () => {
                          text(' ');
                          s.tutorial = 259;
                          t.read = 2;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        });
                      });
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Court', () => {
                          s.mctraitrepublic = 2;
                        });
                      });
                    });
                  });
                });
                el('div', { class: 'ntraitholder' }, () => {
                  el('div', { class: 'ntrait' }, () => {
                    el('center', {}, () => {
                      html(
                        '<div class="uppernocut tex13px"><strong>above the law</strong></div><div class="tex8px"><hr></div>' +
                          '<div class="tex3px"><br></div>',
                      );
                      el('div', { class: 'ulsmall scale80' }, () => {
                        action('info', () => {
                          text(' ');
                          s.tutorial = 259;
                          t.read = 3;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        });
                      });
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Court', () => {
                          s.mctraitrepublic = 3;
                        });
                      });
                    });
                  });
                });
              });
            }
            text('  ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/court.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.courtday <= 0 && t.gosenate === true) {
              text(' ');
              link('Senate meeting', 'Court2', () => {
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.adpos4 = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.quest_aria >= 20 && s.quest_aria <= 98) {
              if (s.action !== 2 && s.npc.av11.masterlove >= 20) {
                link('Honorary titles', 'Court', () => {
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">honorary titles</p>');
              }
            }
            text(' ');
            if (s.hawaii === 1) {
              text(' ');
              link('Hawaii Adler', 'M3Scaving', () => {
                s.m3scaving = 46;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.hawaii === 2) {
              text(' ');
              link("accept hawaii's proposal", 'M3Scaving', () => {
                s.m3scaving = 46;
                s.adpos = 4;
              });
              text(' ');
            }
            text(' ');
            link('Leave', 'Palace');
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
