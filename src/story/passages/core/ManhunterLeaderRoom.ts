// Migrated from Twine passage "ManhunterLeaderRoom" (tags: nobr gray).
import { action, el, goto, html, imageLink, include, link, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'ManhunterLeaderRoom', tags: ['nobr', 'gray'] };

export default function p_ManhunterLeaderRoom() {
  if (setup.raanaExpandedEnabledV1677('manhunter')) {
    text(' ');
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'story' }, () => {
            html('<div class="headsign">MANHUNTER LEADER</div>');
            include('RaanaManhunterInit');
            s.inside = true;
            s.wopos = 70;
            t.mhLeader = null;
            for (t.mhl of values(s.npc)) {
              if (t.mhl.dayblock === 704) {
                t.mhLeader = t.mhl;
              }
            }
            t.mhLeaderSofas = s.manout.leaderfurn.sofa + s.manout.leaderfurn.luxsofa;
            t.mhLeaderFull = setup.raanaManhunterLeaderFull();
            html('<br><br>');
            el('center', {}, () => {
              if (s.manout.leaderroom === 0) {
                text('A dedicated room is required before a Manhunter Leader can be assigned.');
              } else {
                html('<strong>Leader:</strong> ');
                if (t.mhLeader === null) {
                  text('Not assigned');
                } else {
                  show(t.mhLeader.girlname, '_mhLeader.girlname');
                  text(' ');
                  show(t.mhLeader.last, '_mhLeader.last');
                }
                html(
                  '<br><br>' +
                    "The leader trains assigned Manhunters in Dexterity, Survival, Discipline and the Manhunter trait up to the leader's own values.<br>",
                );
                if (t.mhLeaderFull === true) {
                  html('<br><strong>Full furnishing bonus:</strong> +5% training.');
                }
              }
            });
            if (s.manout.leaderroom >= 1) {
              html('<br><strong>FURNITURE</strong>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'furnholder1 left' }, () => {
                  if (s.manout.leaderfurn.sofa >= 1) {
                    html('<li>Sofa.</li>');
                  }
                });
                el('div', { class: 'furnholder2' }, () => {
                  if (s.manout.leaderfurn.sofa >= 1) {
                    imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterLeaderRoom', () => {
                      s.manout.leaderfurn.sofa -= 1;
                      s.ownsofa1 += 1;
                    });
                  }
                });
              });
              el('div', { class: 'row' }, () => {
                el('div', { class: 'furnholder1 left' }, () => {
                  if (s.manout.leaderfurn.luxsofa >= 1) {
                    html('<li>Luxury sofa.</li>');
                  }
                });
                el('div', { class: 'furnholder2' }, () => {
                  if (s.manout.leaderfurn.luxsofa >= 1) {
                    imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterLeaderRoom', () => {
                      s.manout.leaderfurn.luxsofa -= 1;
                      s.ownsofa2 += 1;
                    });
                  }
                });
              });
              el('div', { class: 'row' }, () => {
                el('div', { class: 'furnholder1 left' }, () => {
                  if (s.manout.leaderfurn.chair >= 1) {
                    el('li', {}, () => {
                      text('Arm chair');
                      if (s.manout.leaderfurn.chair >= 2) {
                        text(' (x');
                        show(s.manout.leaderfurn.chair, '$manout.leaderfurn.chair');
                        text(')');
                      }
                      text('.');
                    });
                  }
                });
                el('div', { class: 'furnholder2' }, () => {
                  if (s.manout.leaderfurn.chair >= 1) {
                    imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterLeaderRoom', () => {
                      s.manout.leaderfurn.chair -= 1;
                      s.owngchair += 1;
                    });
                  }
                });
              });
              el('div', { class: 'row' }, () => {
                el('div', { class: 'furnholder1 left' }, () => {
                  if (s.manout.leaderfurn.shelf >= 1) {
                    el('li', {}, () => {
                      text('Book shelf');
                      if (s.manout.leaderfurn.shelf >= 2) {
                        text(' (x');
                        show(s.manout.leaderfurn.shelf, '$manout.leaderfurn.shelf');
                        text(')');
                      }
                      text('.');
                    });
                  }
                });
                el('div', { class: 'furnholder2' }, () => {
                  if (s.manout.leaderfurn.shelf >= 1) {
                    imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterLeaderRoom', () => {
                      s.manout.leaderfurn.shelf -= 1;
                      s.ownshelf += 1;
                    });
                  }
                });
              });
              el('div', { class: 'row' }, () => {
                el('div', { class: 'furnholder1 left' }, () => {
                  if (s.manout.leaderfurn.bed === 1) {
                    html('<li>Single bed.</li>');
                  } else if (s.manout.leaderfurn.bed === 2) {
                    html('<li>Double bed.</li>');
                  } else if (s.manout.leaderfurn.bed >= 3) {
                    html('<li>Mega bed.</li>');
                  }
                });
                el('div', { class: 'furnholder2' }, () => {
                  if (s.manout.leaderfurn.bed === 1) {
                    imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterLeaderRoom', () => {
                      s.manout.leaderfurn.bed = 0;
                      s.ownbed1 += 1;
                    });
                  } else if (s.manout.leaderfurn.bed === 2) {
                    imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterLeaderRoom', () => {
                      s.manout.leaderfurn.bed = 0;
                      s.ownbed2 += 1;
                    });
                  } else if (s.manout.leaderfurn.bed >= 3) {
                    imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterLeaderRoom', () => {
                      s.manout.leaderfurn.bed = 0;
                      s.ownmegabed += 1;
                    });
                  }
                });
              });
            }
          });
          el('div', { class: 'pic raana-mh-shop-pic' }, () => {
            if (s.manout.leaderroom >= 1) {
              html('<img src="Mods/HouseWars/Man.out/leader.room.png">');
            } else {
              html('<img src="Mods/HouseWars/Man.out/Manhunter_outpost.png">');
            }
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('OptionsMain');
              text(' ');
              if (s.manout.leaderroom === 0) {
                if (s.cash >= 50000) {
                  link('Build leader room ($50,000)', 'ManhunterLeaderRoom', () => {
                    s.cash -= 50000;
                    s.manout.leaderroom = 1;
                  });
                } else {
                  html('<p class="usedpass">Build leader room ($50,000)</p>');
                }
                text(' ');
              } else if (s.furnadd === 1) {
                el('div', { class: 'raana-mh-furn-scroll' }, () => {
                  if (t.mhLeaderSofas === 0 && s.ownsofa1 >= 1) {
                    link('Sofa', 'ManhunterLeaderRoom', () => {
                      s.ownsofa1 -= 1;
                      s.manout.leaderfurn.sofa += 1;
                    });
                  }
                  text(' ');
                  if (t.mhLeaderSofas === 0 && s.ownsofa2 >= 1) {
                    link('Luxury sofa', 'ManhunterLeaderRoom', () => {
                      s.ownsofa2 -= 1;
                      s.manout.leaderfurn.luxsofa += 1;
                    });
                  }
                  text(' ');
                  if (t.mhLeaderSofas >= 1) {
                    html('<p class="ulsmallselect">sofa (max)</p>');
                  }
                  text(' ');
                  if (s.manout.leaderfurn.chair < 2 && s.owngchair >= 1) {
                    link('arm chair', 'ManhunterLeaderRoom', () => {
                      s.owngchair -= 1;
                      s.manout.leaderfurn.chair += 1;
                    });
                  }
                  if (s.manout.leaderfurn.chair >= 2) {
                    html('<p class="ulsmallselect">arm chair (max)</p>');
                  }
                  text(' ');
                  if (s.manout.leaderfurn.shelf < 2 && s.ownshelf >= 1) {
                    link('book Shelf', 'ManhunterLeaderRoom', () => {
                      s.ownshelf -= 1;
                      s.manout.leaderfurn.shelf += 1;
                    });
                  }
                  if (s.manout.leaderfurn.shelf >= 2) {
                    html('<p class="ulsmallselect">book s. (max)</p>');
                  }
                  text(' ');
                  if (s.manout.leaderfurn.bed === 0 && s.ownbed1 >= 1) {
                    link('single bed', 'ManhunterLeaderRoom', () => {
                      s.ownbed1 -= 1;
                      s.manout.leaderfurn.bed = 1;
                    });
                  }
                  if (s.manout.leaderfurn.bed === 0 && s.ownbed2 >= 1) {
                    link('double bed', 'ManhunterLeaderRoom', () => {
                      s.ownbed2 -= 1;
                      s.manout.leaderfurn.bed = 2;
                    });
                  }
                  if (s.manout.leaderfurn.bed === 0 && s.ownmegabed >= 1) {
                    link('mega bed', 'ManhunterLeaderRoom', () => {
                      s.ownmegabed -= 1;
                      s.manout.leaderfurn.bed = 3;
                    });
                  }
                  if (s.manout.leaderfurn.bed >= 1) {
                    html('<p class="ulsmallselect">bed (max)</p>');
                  }
                  html('<div class="tex9px"><br></div>');
                  action('back', () => {
                    delete s.furnadd;
                    goto('ManhunterLeaderRoom');
                  });
                });
              } else {
                html('<p class="usedpass">Leader room built</p><div class="tex9px"><br></div>');
                link('add furniture', 'ManhunterLeaderRoom', () => {
                  s.furnadd = 1;
                });
              }
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              if (s.furnadd !== 1) {
                text('  ');
                if (s.manout.leaderroom >= 1) {
                  text(' ');
                  if (s.manout.leaderevents === 1) {
                    link("Disable Send captive to leader\\'s bed", 'ManhunterLeaderRoom', () => {
                      s.manout.leaderevents = 0;
                    });
                  } else {
                    link("Enable Send captive to leader\\'s bed", 'ManhunterLeaderRoom', () => {
                      s.manout.leaderevents = 1;
                    });
                  }
                  text(' ');
                }
                text(' ');
                link('Back to outpost', 'ManhunterOutpost');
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
    text(' ');
  }
}
