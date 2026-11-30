// Migrated from Twine passage "Reds" (tags: gray nobr).
import { el, hovertip, html, image, imageLink, include, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Reds', tags: ['gray', 'nobr'] };

export default function p_Reds() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          if (s.quest_bud === 2) {
            text(' ');
            s.npc.av30.masterlove += 30;
            text(' ');
            s.quest_bud = 3;
            text(' ');
          }
          include('TellCrew');
          text(' ');
          s.interacting = false;
          text(' ');
          s.inside = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.wopos = 25;
          text(' ');
          if (s.redsen0 === undefined) {
            text(' ');
            s.redsen1 = 1;
            text(' ');
            s.redsen2 = 1;
            text(' ');
            s.redsen3 = 1;
            text(' ');
            s.redspoi = 1;
            text(' ');
            s.redsen0 = 1;
            text(' ');
            s.quest_reds = 0;
            text(' ');
          }
          text(' ');
          s.pic = 0;
          text(' ');
          s.mpic = 0;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 1;
            text(' ');
            addmins(6);
            text(' ');
            if (s.mctraitlimp >= 75 && t.travel === undefined) {
              s.daycount += 1;
              addmins(6);
            }
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/reds.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/reds_night.jpg');
            text(' ');
          }
          el('div', { class: 'upmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_redup.png', 'Red');
          });
          el('div', { class: 'leftdown lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_ishirleft.png', 'Maps', () => {
              s.wopos = 29;
              s.music = 13;
              s.break = true;
            });
          });
          if (s.quest_reds <= 5) {
            el('div', { class: 'underworld opac' }, () => {
              image(s.imgpath + 'Maps/burned.png');
            });
          }
          text(' ');
          include('FacEn');
          text(' ');
          if (setup.raanaLaraExpeditionStepV1697() >= 0 && setup.raanaLaraExpeditionStepV1697() <= 4) {
            el('div', { class: 'lighthover', style: 'position:absolute;left:285px;top:145px' }, () => {
              hovertip('Urban Titan hideout', () => {
                imageLink(s.imgpath + 'Maps/poiicon.png', 'RaanaLaraRedhavenV1697');
              });
            });
          }
          el('div', { class: 'kai' }, () => {
            if (s.daycount >= 80 && s.daycount <= 220) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/butt_kai.png', 'Carp', () => {
                  s.bell = true;
                  s.noclick = true;
                });
              });
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          if (s.redsen1 === 1) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 162;
              });
            });
          }
          text(' ');
          if (s.redsen2 === 1) {
            el('div', { class: 'brian lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 163;
              });
            });
          }
          text(' ');
          if (s.bwalk === undefined) {
            s.bwalk = 1;
            s.bdone = 0;
          }
          text(' ');
          if (s.bdone === 0 && s.bwalk < 11 && s.daycount >= 60 && s.daycount <= 200 && s.weatherroll >= 4) {
            t.left = s.bwalk;
            t.left -= 1;
            el('div', { class: 'enpos3 lighthover' }, () => {
              hovertip(
                () => {
                  text('The boardwalks (');
                  show(t.left, '_left');
                  text('/10)');
                },
                () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'MScaving', () => {
                    s.mscaving = 34;
                  });
                  text(' ');
                },
              );
            });
          }
          text(' ');
          if (s.quest_bud === 1 && t.budhere === true) {
            el('div', { class: 'leftup lighthover' }, () => {
              hovertip("Bud's bullies", () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'CombatRoom', () => {
                  s.combat = 166;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.oldone4 === 18) {
            el('div', { class: 'wolfbunker lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/wolfbunker.png', 'MScaving', () => {
                s.mscaving = 77;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
            });
          }
          text(' ');
          if (s.quest_reds >= 0) {
            el('div', { class: 'enpos8 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/magistrate.png', 'MScaving', () => {
                s.mscaving = 35;
                s.adpos = 0;
                s.adpos2 = 0;
                s.inside = true;
              });
            });
          }
          text(' ');
          if (s.quest_reds === 3) {
            el('div', { class: 'scrapper lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/scrappertom.png', 'MScaving', () => {
                s.mscaving = 36;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.scrapplace === 1) {
            el('div', { class: 'scrapper2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/pikers.png', 'MScaving', () => {
                s.mscaving = 37;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.mcrel.faith >= 2 && s.mcrel.faith <= 8 && s.mcrel.faith !== 6 && t.okpreach === true) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              hovertip('preach!', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/preach.png', 'M3Scaving', () => {
                  s.m3scaving = 58;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html(
              '<div class="utforskar_rubrik">SOUTH REDHAVEN <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
            );
            include('WeatherTimeEffect');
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
