// Migrated from Twine passage "MyTav" (tags: gray no-transition nobr).
import { either, el, html, image, include, link, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'MyTav', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_MyTav() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 9;
          if (s.state === 0) {
            s.gambling = 90;
          }
          include('GirlCheck');
          if (s.tavactions === undefined) {
            s.tavactions = 3;
          }
          if (s.activehslot === 7) {
            t.active = s.mch.yardslot7;
            t.day = 37;
          }
          if (s.activehslot === 8) {
            t.active = s.mch.yardslot8;
            t.day = 38;
          }
          delete s.comesfrommytav;
          el('div', { class: 'padd5right' }, () => {
            el('div', { class: 'headsign' }, () => {
              show(t.active.name, '_active.name');
            });
          });
          if (s.action === 1) {
            text(" You're standing inside ");
            show(t.active.name, '_active.name');
            text('. ');
          }
          text(' ');
          if (s.action === 0) {
            text(' You enter ');
            show(t.active.name, '_active.name');
            html(', one of your public establishments in Redhaven. <br><br>');
            if (t.active.other3 !== 0) {
              show(t.active.other3, '_active.other3');
              text(' is currently running the show in here. ');
            } else {
              text(" This tavern doesn't have a barkeeper! ");
              t.nott = true;
              text(' ');
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action <= 1) {
            t.barmaidran = either(1, 10, 11, 13, 14, 15, 16);
            html('<br><br><strong>ACTIVE WORKERS</strong><br>');
            for (t.tavi of values(s.npc)) {
              text(' ');
              if (t.tavi.dayblock === t.day) {
                el('li', {}, () => {
                  el('strong', {}, () => {
                    show(t.tavi.girlname, '_tavi.girlname');
                  });
                  text(' (');
                  if (t.tavi.reserved1 === 0) {
                    if (t.tavi.sex === 0) {
                      text('Waitress');
                      if (t.tavi.raanaFirstTitan === true) {
                        t.laraBarmaid119 = true;
                      } else if (t.tavi.girlid === t.barmaidran) {
                        t.barmaidpic = t.tavi.girlid;
                      }
                    } else {
                      text('Waiter');
                    }
                  }
                  if (t.tavi.reserved1 === 3) {
                    if (t.tavi.sex === 0) {
                      text('Busgirl');
                    } else {
                      text('Busboy');
                    }
                  }
                  if (t.tavi.reserved1 === 1) {
                    text('Bouncer');
                  }
                  if (t.tavi.reserved1 === 2) {
                    text('Performer');
                  }
                  text(').');
                });
              }
              text(' ');
            }
            text(' ');
            if (t.active.setting1 >= 1) {
              html('<br><strong>GOLD WALKERS</strong><br>');
              for (t.gold of values(s.npc)) {
                text(' ');
                if (t.gold.dayblock === 20 && t.gold.bondage <= 0 && t.gold.health >= 5) {
                  el('li', {}, () => {
                    show(t.gold.girlname, '_gold.girlname');
                    text('.');
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.action === 2) {
            text(' ');
            if (s.round === 1) {
              html('<br><center><strong>SELECT GAME</strong></center><div class="tex10px"><br></div>');
              el('div', { class: 'row ulsmall' }, () => {
                link('Juggernaut', 'MyTav', () => {
                  s.round = 2;
                  s.tavactions -= 1;
                });
                text(' ');
                link('Poker', 'MyTav', () => {
                  s.round = 3;
                  s.tavactions -= 1;
                });
                html('<p class="ulsmallused">Vacant</p><p class="ulsmallused">Vacant</p>');
              });
              html('<br><br><br><center><strong>SELECT BET</strong></center><div class="tex10px"><br></div>');
              el('div', { class: 'row ulsmall' }, () => {
                if (s.bet !== 20) {
                  link('$20', 'MyTav', () => {
                    s.bet = 20;
                  });
                } else {
                  html('<p class="ulsmallselect">$20</p>');
                }
                text(' ');
                if (s.bet !== 50) {
                  link('$50', 'MyTav', () => {
                    s.bet = 50;
                  });
                } else {
                  html('<p class="ulsmallselect">$50</p>');
                }
                text(' ');
                if (t.active.other6 >= 150) {
                  text(' ');
                  if (s.bet !== 500) {
                    link('$500', 'MyTav', () => {
                      s.bet = 500;
                    });
                  } else {
                    html('<p class="ulsmallselect">$500</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Rep 150+!</p>');
                }
                text(' ');
                if (t.active.other6 >= 500) {
                  text(' ');
                  if (s.bet !== 1500) {
                    link('$1,500', 'MyTav', () => {
                      s.bet = 1500;
                    });
                  } else {
                    html('<p class="ulsmallselect">$1,500</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Rep 500+!</p>');
                }
              });
            }
            text(' ');
            if (s.round >= 2) {
              text(' ');
              t.mytavgamb = true;
              text(' ');
              include('RanTexts');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 3) {
            text(' ');
            t.mytavcar = true;
            text(' ');
            include('RanTexts');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (t.laraBarmaid119 === true && (t.barmaidpic === undefined || t.barmaidpic < 1)) {
            text(' ');
            if (s.faction.ikaanos.corruption <= 79) {
              html(' <img src="setup.raanaLaraScenePicV16119(&quot;barmaid.jpg&quot;, &quot;Home/bar1.jpg&quot;)"> ');
            } else {
              html(' <img src="setup.raanaLaraScenePicV16119(&quot;barmaid2.jpg&quot;, &quot;Home/bar1.jpg&quot;)"> ');
            }
            text(' ');
          } else if (t.barmaidpic >= 1) {
            text(' ');
            if (s.faction.ikaanos.corruption <= 79) {
              text(' ');
              image(s.imgpath + 'Av' + t.barmaidpic + '/barmaid.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Av' + t.barmaidpic + '/barmaid2.jpg');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Home/bar1.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.tavactions > 0 && t.nott === undefined) {
              text(' ');
              link('Gambling', 'MyTav', () => {
                s.action = 2;
                s.round = 1;
                s.bet = 20;
              });
              text(' ');
              link('Carousing', 'MyTav', () => {
                s.action = 3;
                s.tavactions -= 1;
              });
              text(' ');
            } else {
              html('<p class="usedpass">Gambling</p><p class="usedpass">Carousing</p>');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Manage', 'House', () => {
              s.comesfrommytav = true;
              s.action = 1;
              s.event2 = 0;
            });
          });
          el('div', { class: 'alt3' }, () => {
            if (t.active.other6 >= 1000) {
              t.active.other6 = 1000;
            }
            html('<br>');
            if (t.active.other6 < 0) {
              t.active.other6 = 0;
            }
            html('<br>');
            el('div', { class: 'interactbox tex17px' }, () => {
              html('<strong>REPUTATION</strong><br>');
              print(setup.formatNumber(t.active.other6));
              html('/1,000 <br><div class="tex10px"><br></div>');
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
