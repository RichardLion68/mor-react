// Migrated from Twine passage "ManhunterPrisons" (tags: nobr gray).
import {
  action,
  capture,
  el,
  goto,
  html,
  image,
  imageLink,
  include,
  link,
  print,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';

export const meta = { name: 'ManhunterPrisons', tags: ['nobr', 'gray'] };

export default function p_ManhunterPrisons() {
  if (setup.raanaExpandedEnabledV1677('manhunter')) {
    text(' ');
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'story' }, () => {
            html('<div class="headsign">PRISON BASEMENT</div>');
            include('RaanaManhunterInit');
            s.inside = true;
            s.wopos = 70;
            t.mhCap = setup.raanaManhunterPrisonCapacity();
            html('<br><br>');
            el('center', {}, () => {
              html('<strong>Cells built:</strong> ');
              show(s.manout.cells, '$manout.cells');
              html('/6<br><strong>Captives held:</strong> ');
              show(s.manout.takensl, '$manout.takensl');
              text('/');
              show(t.mhCap, '_mhCap');
            });
            html('<br>');
            for (t.mhi = 1; t.mhi <= 6; t.mhi++) {
              capture(['mhi'], () => {
                if (t.mhi <= s.manout.cells) {
                  el('strong', {}, () => {
                    text('CELL ');
                    show(t.mhi, '_mhi');
                  });
                  text(' — Captives: ');
                  print(setup.raanaManhunterCellOccupancy(t.mhi));
                  text('/');
                  print(setup.raanaManhunterCellCapacity(t.mhi));
                  html('<br>');
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'furnholder1 left' }, () => {
                      if (s.manout.cellbeds[t.mhi - 1] >= 1) {
                        el('li', {}, () => {
                          text('Single bed');
                          if (s.manout.cellbeds[t.mhi - 1] >= 2) {
                            text(' (x2)');
                          }
                          text('.');
                        });
                      }
                    });
                    el('div', { class: 'furnholder2' }, () => {
                      if (
                        s.manout.cellbeds[t.mhi - 1] === 1 ||
                        (s.manout.cellbeds[t.mhi - 1] >= 2 && s.manout.taken['slot' + t.mhi].bed2.state !== 1)
                      ) {
                        imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterPrisons', () => {
                          s.manout.cellbeds[t.mhi - 1] -= 1;
                          s.ownbed1 += 1;
                        });
                      } else if (s.manout.cellbeds[t.mhi - 1] >= 2 && s.manout.taken['slot' + t.mhi].bed2.state === 1) {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/cancel2.png');
                        });
                      }
                    });
                  });
                } else {
                  el('strong', {}, () => {
                    text('CELL ');
                    show(t.mhi, '_mhi');
                  });
                  html(' — Locked<br><br>');
                }
              });
            }
          });
          html('<div class="pic raana-mh-shop-pic"><img src="Mods/HouseWars/Man.out/prisons.png"></div>');
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('OptionsMain');
              text(' ');
              if (s.furnadd === 1) {
                el('div', { class: 'raana-mh-furn-scroll' }, () => {
                  if (s.raanaMhCellFurniture >= 1 && s.raanaMhCellFurniture <= s.manout.cells) {
                    el('strong', {}, () => {
                      text('CELL ');
                      show(s.raanaMhCellFurniture, '$raanaMhCellFurniture');
                    });
                    html('<br>');
                    if (s.ownbed1 >= 1 && s.manout.cellbeds[s.raanaMhCellFurniture - 1] < 2) {
                      link('single bed', 'ManhunterPrisons', () => {
                        s.ownbed1 -= 1;
                        s.manout.cellbeds[s.raanaMhCellFurniture - 1] += 1;
                      });
                    }
                    if (s.manout.cellbeds[s.raanaMhCellFurniture - 1] >= 2) {
                      html('<p class="ulsmallselect">beds (max)</p>');
                    }
                  }
                  html('<div class="tex9px"><br></div>');
                  action('back', () => {
                    delete s.furnadd;
                    delete s.raanaMhCellFurniture;
                    goto('ManhunterPrisons');
                  });
                });
              } else {
                el('div', { class: 'raana-mh-furn-scroll' }, () => {
                  if (s.manout.cells < 6) {
                    if (s.cash >= 50000) {
                      link('Build another cell ($50,000)', 'ManhunterPrisons', () => {
                        s.cash -= 50000;
                        s.manout.cells += 1;
                      });
                    } else {
                      html('<p class="usedpass">Build another cell ($50,000)</p>');
                    }
                  } else {
                    html('<p class="usedpass">All six cells built</p>');
                  }
                  html('<div class="tex9px"><br></div>');
                  if (s.manout.cells >= 1) {
                    link('add furniture - cell 1', 'ManhunterPrisons', () => {
                      s.raanaMhCellFurniture = 1;
                      s.furnadd = 1;
                    });
                  }
                  text(' ');
                  if (s.manout.cells >= 2) {
                    link('add furniture - cell 2', 'ManhunterPrisons', () => {
                      s.raanaMhCellFurniture = 2;
                      s.furnadd = 1;
                    });
                  }
                  text(' ');
                  if (s.manout.cells >= 3) {
                    link('add furniture - cell 3', 'ManhunterPrisons', () => {
                      s.raanaMhCellFurniture = 3;
                      s.furnadd = 1;
                    });
                  }
                  text(' ');
                  if (s.manout.cells >= 4) {
                    link('add furniture - cell 4', 'ManhunterPrisons', () => {
                      s.raanaMhCellFurniture = 4;
                      s.furnadd = 1;
                    });
                  }
                  text(' ');
                  if (s.manout.cells >= 5) {
                    link('add furniture - cell 5', 'ManhunterPrisons', () => {
                      s.raanaMhCellFurniture = 5;
                      s.furnadd = 1;
                    });
                  }
                  text(' ');
                  if (s.manout.cells >= 6) {
                    link('add furniture - cell 6', 'ManhunterPrisons', () => {
                      s.raanaMhCellFurniture = 6;
                      s.furnadd = 1;
                    });
                  }
                  html('<div class="tex9px"><br></div>');
                  if (setup.raanaManhunterGroupCount(1) >= 1) {
                    text(' ');
                    action('Process cells 1-3', () => {
                      setup.raanaManhunterBeginVanillaBatch(1);
                      if (s.raanaMhBridgeActive === true) {
                        goto('BusinessEngine');
                      } else {
                        goto('ManhunterPrisons');
                      }
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Process cells 1-3</p>');
                  }
                  text(' ');
                  if (setup.raanaManhunterGroupCount(2) >= 1) {
                    text(' ');
                    action('Process cells 4-6', () => {
                      setup.raanaManhunterBeginVanillaBatch(2);
                      if (s.raanaMhBridgeActive === true) {
                        goto('BusinessEngine');
                      } else {
                        goto('ManhunterPrisons');
                      }
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Process cells 4-6</p>');
                  }
                });
              }
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              if (s.furnadd !== 1) {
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
