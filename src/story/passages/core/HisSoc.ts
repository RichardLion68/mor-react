// Migrated from Twine passage "HisSoc" (tags: gray no-transition).
import { el, html, image, include, link, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'HisSoc', tags: ['gray', 'no-transition'] };

export default function p_HisSoc() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          if (s.faction.his === undefined) {
            text(' ');
            s.faction.his = {
              state: 1,
              men: 145,
              power: 1500,
              focus: 8,
              money: 14778540,
              leader: 'The Grandmaster',
              other: 1,
              standing: 0,
              standfill: 0,
            };
            text(' ');
            s.libuse = 0;
            text(' ');
            s.ciguse = 0;
            text(' ');
            s.hisactions = 0;
            text(' ');
          }
          s.wopos = 33;
          s.inside = true;
          html(
            '<div class="headsign">historical society<br> <div class="tex16px center padd10top"><strong>' +
              'FACTION HQ (ACADEMY)</strong></div></div><div class="tex6px"><br></div>',
          );
          if (s.action === 0) {
            text(
              'You enter Whitehaven Historical Society - the only true bastion of knowledge that remains on Raana today. This building has served as a place of congregation for the learned elite since before the severance and all academists and scientists that have any status are members here.',
            );
            s.action = 1;
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            if (s.aca_work >= 1 || s.aca >= 80 || s.tech >= 80 || s.credit >= 3000) {
              t.joinok = true;
            }
            html(
              ' Any prominent gentleman can "join" The Historical Society and freely use its chambers and hallways for political, historical and scientific discussions during opening hours. <br>' +
                '<br>' +
                ' Having enough status, and donating $5,000 to The Gatekeeper, also provide you with permanent access to the great library and cigar room.  <br>' +
                '<br>' +
                ' One of these four prerequisites must be true for the Historical Society to accept you as a scholar knight: <br>' +
                '<br><strong>Influence:</strong> ',
            );
            if (s.credit >= 3000) {
              el('div', { class: 'green' }, () => {
                print(setup.formatNumber(s.credit));
                text('/3,000');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(s.credit, '$credit');
                text('/3000');
              });
            }
            html('<br><strong>Academy assignment:</strong> ');
            if (s.aca_work >= 1) {
              html('<div class="green">Yes</div>');
            } else {
              html('<div class="red">No</div>');
            }
            html('<br><strong>Academic skill:</strong> ');
            if (s.aca >= 80) {
              el('div', { class: 'green' }, () => {
                show(s.aca, '$aca');
                text('/80');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(s.aca, '$aca');
                text('/80');
              });
            }
            html('<br><strong>Science skill:</strong> ');
            if (s.tech >= 80) {
              el('div', { class: 'green' }, () => {
                show(s.tech, '$tech');
                text('/80');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(s.tech, '$tech');
                text('/80');
              });
            }
            html('<br>');
          }
          text(' ');
          if (s.action === 3) {
            text(' ');
            t.libuse = true;
            text(' ');
            include('RanTexts');
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            text(' ');
            t.ciguse = true;
            text(' ');
            include('RanTexts');
            text(' ');
          }
          text(' ');
          if (s.action === 7) {
            html(
              '<br><center><strong>MEMBERSHIP GRANTED!</strong><br> <em><strong>Location Actions unlocked!</strong>' +
                '</em> </center><br>',
            );
            s.action = 1;
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action <= 2) {
            text(' ');
            image(s.imgpath + 'Interiors/his0.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 3) {
            text(' ');
            image(s.imgpath + 'Interiors/his1.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            text(' ');
            image(s.imgpath + 'Interiors/his2.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.faction.his.standing >= 10 && s.action === 1) {
              text(' ');
              if (s.hisactions <= 1) {
                link('Use library', 'HisSoc', () => {
                  s.action = 3;
                  s.hisactions += 1;
                });
              } else {
                html('<p class="usedpass">Use library</p>');
              }
              text(' ');
              if (s.hisactions <= 1) {
                link('Use cigar room', 'HisSoc', () => {
                  s.action = 4;
                  s.hisactions += 1;
                });
              } else {
                html('<p class="usedpass">Use cigar room</p>');
              }
              text(' ');
            }
            text('  ');
            if (s.action <= 1) {
              text(' ');
              if (s.quest_smr === 13) {
                text(' ');
                link('regarding berryl ape artifact', 'M3Scaving', () => {
                  s.m3scaving = 14;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_bro === 25 && t.staceyhere === true) {
                text(' ');
                link('Investigate Atlow', 'M4Scaving', () => {
                  s.m4scaving = 12;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action !== 2 && s.faction.his.standing <= 9) {
              link('Membership', 'HisSoc', () => {
                s.action = 2;
              });
            }
            text(' ');
            if (s.action === 2) {
              if (s.cash >= 5000 && t.joinok === true) {
                link('Join! ($5,000)', 'HisSoc', () => {
                  s.cash -= 5000;
                  s.removebutt = true;
                  s.faction.his.standing += 10;
                  s.action = 7;
                });
              } else {
                html('<p class="usedpass">Join! ($5000)</p>');
              }
            }
            text(' ');
            if (s.quest_bro === 10) {
              link('Present odd writings', 'Scaving', () => {
                s.scaving = 64;
                s.adpos = 0;
              });
            }
            text(' ');
            if (s.oldone4 >= 11 && s.askedwright === undefined) {
              link('Ask for professor Arkwright', 'MScaving', () => {
                s.mscaving = 72;
                s.adpos = 0;
              });
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action === 1) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 14;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 3 || s.action === 4 || s.action === 2) {
              text(' ');
              link('Back', 'HisSoc', () => {
                s.action = 1;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.faction.his.standing >= 10) {
              el('div', { class: 'interactbox' }, () => {
                html('<br>');
                el('div', { class: 'tex17px center' }, () => {
                  html('<strong>HISTORICAL SOC. ACTIONS</strong><br>');
                  show(s.hisactions, '$hisactions');
                  html('/2<div> </div>');
                });
              });
            } else {
              text(' ');
              include('InteractStart');
              text(' ');
            }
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
