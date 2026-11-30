// Migrated from Twine passage "ProstGo" (tags: gray nobr no-transition).
import { action, el, goto, html, image, include, link, print, s, setup, show, t, text, timed, values } from '../../api';

export const meta = { name: 'ProstGo', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_ProstGo() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.roundgo !== true && s.round >= 2) {
            text(' ');
            for (t.pnpc of values(s.npc)) {
              text(' ');
              if (
                t.pnpc.prostring >= 1 &&
                t.pnpc.didring === 0 &&
                s.roundgo !== true &&
                t.pnpc.state >= 1 &&
                t.pnpc.health >= 10 &&
                t.pnpc.pussywear <= 99 &&
                t.pnpc.dayoff !== 1
              ) {
                text(' ');
                s.roundgo = true;
                text(' ');
                t.apnpc = t.pnpc;
                text(' ');
                t.apnpc.didring = 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<div class="headsign">PROSTITUTION</div>');
          include('ProstTexts');
        });
        el('div', { class: 'pic' }, () => {
          if (s.round === 1) {
            text(' ');
            image(s.imgpath + 'Exterior/prostgen.jpg');
            text(' ');
            t.onlyauto = true;
            text(' ');
          }
          text(' ');
          if (s.round === 2 && s.nsfw === undefined) {
            text('  ');
            if (t.apnpc !== undefined && t.apnpc.raanaFirstTitan === true) {
              text(' ');
              if (t.apnpc.likesadist >= 60) {
                text(' ');
                image('Mods/HouseWars/AvA/prost2.jpg');
                text(' ');
              } else {
                text(' ');
                image('Mods/HouseWars/AvA/prost.jpg');
                text(' ');
              }
              text(' ');
            } else if (t.apnpc.girlid <= 18 || t.apnpc.girlid === 139) {
              text(' ');
              t.img = s.imgpath;
              text(' ');
              if (t.apnpc.girlid >= 100) {
                t.img = s.imgpath + '/AvRan/';
              }
              text('  ');
              if (t.apnpc.girlid === 1 || t.apnpc.girlid === 12 || t.apnpc.girlid === 16 || t.apnpc.girlid === 18) {
                t.highcor = true;
              }
              text(' ');
              if (t.highcor === true && t.apnpc.likesadist >= 60) {
                text(' ');
                image(t.img + 'Av' + t.apnpc.girlid + '/prost2.jpg');
                text(' ');
              } else {
                text(' ');
                image(t.img + 'Av' + t.apnpc.girlid + '/prost.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'AvGen/prost.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.round === 3 && s.nsfw === undefined) {
            text(' ');
            image(s.imgpath + 'Exterior/postprost.jpg');
            text(' ');
          }
          text(' ');
          for (t.check of values(s.npc)) {
            text(' ');
            if (
              t.check.didring === 0 &&
              t.check.prostring >= 1 &&
              t.check.health >= 10 &&
              t.check.pussywear <= 99 &&
              t.check.dayoff !== 1
            ) {
              text(' ');
              t.stillgirls = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          t.nrprost = 0;
          text(' ');
          for (t.checknr of values(s.npc)) {
            text(' ');
            if (
              t.checknr.prostring >= 1 &&
              t.checknr.health >= 10 &&
              t.checknr.pussywear <= 99 &&
              t.check.dayoff !== 1
            ) {
              text(' ');
              t.nrprost += 1;
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.cracc !== true && s.cracked !== true) {
              text(' ');
              if (t.stillgirls === true) {
                text(' ');
                link('Next girl', 'ProstGo', () => {
                  s.roundgo = false;
                  s.round = 2;
                });
                text(' ');
                if (s.autoprost === 1) {
                  text(' ');
                  timed('1s', () => {
                    text(' ');
                    goto('ProstGo');
                    text(' ');
                    s.roundgo = false;
                    text(' ');
                    s.round = 2;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.autoprost === 2) {
                  text(' ');
                  timed('0.2s', () => {
                    text(' ');
                    goto('ProstGo');
                    text(' ');
                    s.roundgo = false;
                    text(' ');
                    s.round = 2;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.round === 2) {
                  html('<p class="usedpass">Next girl</p>');
                  link('conclude', 'ProstGo', () => {
                    s.roundgo = false;
                    s.round = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.cracc === true) {
              text(' ');
              if (s.cracked !== true) {
                link('Abort', 'ProstGo', () => {
                  s.round = 3;
                  s.prostgirls = 0;
                  s.cracked = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.round === 3 && s.cracked !== true && s.action === 0) {
              text(' ');
              link('Good job!', 'ProstGo', () => {
                s.action = 1;
              });
              text(' ');
              link('You need to improve', 'ProstGo', () => {
                s.action = 2;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.onlyauto === true && t.cracc !== true) {
              text(' ');
              if (s.autoprost !== 1 && s.autoprost !== 2) {
                text(' ');
                link('Auto mode', 'ProstGo', () => {
                  s.autoprost = 1;
                });
                text(' ');
                link('Auto mode (quick)', 'ProstGo', () => {
                  s.autoprost = 2;
                });
                text(' ');
              } else {
                text(' ');
                link('Auto mode off', 'ProstGo', () => {
                  s.autoprost = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.round === 3) {
              text(' ');
              action('Return', () => {
                text(' ');
                goto('Home');
                text(' ');
                s.wopos = 1;
                text(' ');
                s.cash += s.toti;
                text(' ');
                delete s.toti;
                text(' ');
                delete s.totgain;
                text(' ');
                delete s.tips;
                text(' ');
                delete s.cracked;
                text(' ');
                delete s.prostgirls;
                text(' ');
                delete s.prostgirls2;
                text(' ');
                delete s.autoprost;
                text(' ');
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            html('<br><br>');
            el('div', { class: 'ecobox' }, () => {
              el('div', { class: 'padd30left tex15px left' }, () => {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="econame"> <strong>WORKING GIRLS:</strong><br> <strong>TONIGHT\'S GAINS:</strong><br>' +
                      " <strong>TONIGHT'S TIPS:</strong><br> <strong>RUNS COMPLETED:</strong><br> </div>",
                  );
                  el('div', { class: 'econr' }, () => {
                    show(t.nrprost, '_nrprost');
                    html('<br> $');
                    print(setup.formatNumber(s.totgain));
                    html('<br> $');
                    show(s.tips, '$tips');
                    html('<br>');
                    if (s.ringturns >= 0) {
                      print(setup.formatNumber(s.ringturns));
                    } else {
                      text('0');
                    }
                  });
                });
              });
            });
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
