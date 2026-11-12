// Migrated from Twine passage "Rpalace" (tags: gray no-transition nobr).
import { el, html, image, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Rpalace', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Rpalace() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 99;
          include('GirlCheck');
          html('<div class="headsign">REPUBLIC PALACE</div>');
          if (s.ohioreward === 1) {
            html(
              ' <strong> $5,000 added to Inventory!<br> 7.62 ammo (x200) added to Inventory!<br>' +
                ' Energy cell (x10) added to Inventory!<br> Tendstim (x10) added to Inventory!<br>' +
                ' Combat tendstim (x2) added to Inventory! </strong> ',
            );
            s.cash += 5000;
            text(' ');
            s.a556 += 200;
            text(' ');
            s.aenergy += 10;
            text(' ');
            s.ownstimb += 10;
            text(' ');
            s.ownstima += 2;
            text(' ');
            if (t.genmerc !== undefined) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              html(
                ' <em>' +
                  "Is that it? Is this really the cost of saving Arizona Adler's life? I would've thought Ohio valued his sister a bit more than that.</em>" +
                  ' ',
              );
            }
            text(' ');
            s.take = 1;
            text(' ');
            delete s.ohioreward;
            text(' ');
          }
          text(' ');
          if (s.quest_aria === 15) {
            text(' ');
            if (s.adpos !== 1) {
              html(
                ' You and your troop enter through the main gates, advancing carefully into the foyer of the great palace building. <br>' +
                  '<br>' +
                  ' You immediately spot a group of heavily armed men, most of them carrying swords. Some of them seem to belong to the Hakusan wazi guard you faced off against outside.  <br>' +
                  '<br><strong>WARMASTER:</strong> <em>' +
                  'You cannot pass! In the name of The Republic - leave this building immediately!</em> ',
              );
              t.nogo = true;
              text(' ');
              t.palpic = 1;
              text(' ');
              s.break = true;
              text(' ');
              s.music = 5;
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              t.nogo = true;
              text(' ');
              t.mani = true;
              text(' ');
              include('DiceRolls');
              text(' ');
              s.chance = s.manipulate;
              text(' ');
              if (s.mcpower >= 40) {
                s.chance += 10;
              }
              text(' ');
              if (s.mcpower >= 100) {
                s.chance += 10;
              }
              text(' ');
              if (s.mcpower >= 250) {
                s.chance += 10;
              }
              text(' ');
              s.chance -= s.skillroll;
              text(' ');
              s.chance -= 40;
              html(
                ' <strong>You:</strong> <em>' +
                  "Lay down your weapons and you'll not get hurt. You have my word. The Palace district is now under the control of The Third Republic. Resistance is futile.</em>" +
                  '<br><br>',
              );
              if (s.chance >= 1) {
                text(' ');
                include('Success');
                html(
                  '<br><br>' +
                    " Your booming voice and the obvious problematic situation are enough to persuade the guards, who're forcefully, yet respectfully apprehended by three newly arrived rebel fighters. <br>" +
                    '<br><strong>WARMASTER:</strong> <em>' +
                    'I will remember you, Sir. This city will bounce back. It always has. You just wait!</em> ',
                );
                t.succ = true;
                text(' ');
              } else {
                text(' ');
                include('Fail');
                html(
                  '<br><br> Your words are not enough to persuade the group of loyalists. <br><br><strong>' +
                    'WARMASTER:</strong> <em>For The Chancellor! Fight to the death!</em> ',
                );
              }
              text(' ');
              t.palpic = 1;
              text(' ');
            }
            text(' ');
            t.nob = true;
            text(' ');
          }
          text(' ');
          if (s.action === 0 && t.nob !== true) {
            text(
              " You enter the public welcoming hall of the great republic palace. This grand building, honoring the current senate's admiration for Georgian architecture, was erected over 50 years ago during ",
            );
            if (s.quest_aria >= 20 && s.quest_aria <= 98) {
              text('the former');
            }
            text(" Mordecai Adler's first years as Chancellor. ");
            if (s.quest_aria >= 25 && s.questaria <= 98) {
              html(
                '<br><br> Today, all the paintings and statues of Mr. Adler have either been defamed or destroyed.  ',
              );
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (t.palpic === undefined) {
            text(' ');
            image(s.imgpath + 'Interiors/rpalace.jpg');
            text(' ');
          } else if (t.palpic === 1) {
            text(' ');
            image(s.imgpath + 'qpics/aria13.jpg');
            text(' ');
          } else if (t.palpic === 2) {
            text(' ');
            image(s.imgpath + 'qpics/aria13.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.quest_aria === 15) {
              text(' ');
              t.nobofors = true;
              text(' ');
              if (s.adpos !== 1) {
                text(' ');
                link('Lay down your weapons!', 'Rpalace', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (t.succ !== true) {
                text(' ');
                link('Attack guards!', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 7;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.succ === true) {
              html('<p class="usedpass">Lay down your weapons!</p>');
              link('Continue', 'MScaving', () => {
                s.mscaving = 54;
                s.adpos = 5;
                s.break = true;
                s.music = 1;
                s.adpos2 = 0;
              });
              text(' ');
              t.nobofors = true;
              text(' ');
            }
            text(' ');
            if (s.quest_aria === 19) {
              text(' ');
              link("The Red Guards' Hall", 'MScaving', () => {
                s.mscaving = 62;
                s.adpos = 0;
                s.break = true;
                s.music = 14;
              });
              text(' ');
              t.nobofors = true;
              text(' ');
            }
            text(' ');
            if (s.ohioreward === true) {
              text(' ');
              link('Claim reward (Ohio)', 'Rpalace', () => {
                s.ohioreward = 1;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.quest_smr >= 10) {
              text(' ');
              link('Enter republic library', 'M3Scaving', () => {
                s.m3scaving = 3;
                s.adpos = 0;
                s.adpos2 = 0;
                s.dooropen1 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 12) {
              text(' ');
              link('Arizona adler', 'M3Scaving', () => {
                s.m3scaving = 13;
                s.adpos = 0;
                s.adpos2 = 0;
                s.dooropen1 = true;
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 28 && s.smraria === undefined) {
              text(' ');
              link('Arizona adler', 'M3Scaving', () => {
                s.m3scaving = 25;
                s.adpos = 0;
                s.adpos2 = 0;
                s.dooropen1 = true;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 15 && s.daycount >= 99 && s.daycount <= 190) {
              text(' ');
              link('Sword of Edaren', 'M3Scaving', () => {
                s.m3scaving = 16;
                s.adpos = 0;
                s.adpos2 = 0;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 29 && t.kansashere === true) {
              text(' ');
              link('Report to Arizona', 'M3Scaving', () => {
                s.m3scaving = 29;
                s.adpos = 0;
                s.adpos2 = 0;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 48) {
              text(' ');
              link('Arizona', 'M3Scaving', () => {
                s.m3scaving = 38;
                s.adpos = -1;
                s.adpos2 = 0;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 37) {
              text(' ');
              link('hand in research material', 'M3Scaving', () => {
                s.m3scaving = 34;
                s.adpos = 0;
                s.adpos2 = 0;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 50) {
              text(' ');
              link('attend ball', 'M3Scaving', () => {
                s.m3scaving = 39;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.adpos4 = 0;
                s.adpos5 = 0;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 54) {
              text(' ');
              link('search for Arizona!', 'M3Scaving', () => {
                s.m3scaving = 41;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.adpos4 = 0;
                s.adpos5 = 0;
                s.music = 5;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 56) {
              text(' ');
              link('mordecai adler', 'M3Scaving', () => {
                s.m3scaving = 43;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.adpos4 = 0;
                s.adpos5 = 0;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 62) {
              text(' ');
              link('start wedding!', 'M3Scaving', () => {
                s.m3scaving = 44;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.adpos4 = 0;
                s.adpos5 = 0;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_aria2 === 0) {
              text(' ');
              link('Enter closed gardens', 'MScaving', () => {
                s.mscaving = 48;
                s.adpos = 0;
                s.adpos2 = 0;
                s.music = 1;
                s.break = true;
                s.dooropen1 = true;
              });
              text(' ');
              t.nobofors = true;
              text(' ');
            }
            text(' ');
            include('Art');
            text(' ');
            if (s.npc.av49.state === 0 && s.courtxp >= 300) {
              text(' ');
              link('hire bofors gun', 'RoamAdd', () => {
                s.c_npc = 'av49';
              });
              text(' ');
            }
            text(' ');
            if (s.npc.av51.state === 0 && s.quest_smr >= 41) {
              text(' ');
              link('Louisiana (interact)', 'RoamAdd', () => {
                s.c_npc = 'av51';
              });
              text(' ');
            }
            text(' ');
            if (s.quest_aria >= 35 && s.quest_aria <= 98) {
              text(' ');
              if (s.npc.av11.state === 0) {
                text(' ');
                link('Aria (Interact)', 'RoamAdd', () => {
                  s.c_npc = 'av11';
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_smr >= 63) {
              text(' ');
              if (s.npc.av52.state === 0) {
                text(' ');
                link('Arizona (Interact)', 'RoamAdd', () => {
                  s.c_npc = 'av52';
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.smraria === true) {
              text(' ');
              if (s.npc.av11.state === 0 || s.npc.av11.state === -3) {
                text(' ');
                link('Aria (Interact)', 'RoamAdd', () => {
                  s.c_npc = 'av11';
                });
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
