// Migrated from Twine passage "ManhunterDorm" (tags: nobr gray).
import { action, el, goto, html, imageLink, include, link, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'ManhunterDorm', tags: ['nobr', 'gray'] };

export default function p_ManhunterDorm() {
  if (setup.raanaExpandedEnabledV1677('manhunter')) {
    text(' ');
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'story' }, () => {
            html('<div class="headsign">MANHUNTER DORMITORY</div>');
            include('RaanaManhunterInit');
            s.inside = true;
            s.wopos = 70;
            t.mhDormBedMax = s.manout.dorm >= 1 ? 8 : 4;
            t.mhDormSofaMax = s.manout.dorm >= 1 ? 2 : 1;
            t.mhDormChairMax = s.manout.dorm >= 1 ? 2 : 0;
            t.mhDormShelfMax = s.manout.dorm >= 1 ? 2 : 0;
            t.mhDormSofas = s.manout.dormfurn.sofa + s.manout.dormfurn.luxsofa;
            t.mhDormFull = setup.raanaManhunterDormFull();
            html('<br><br>');
            el('center', {}, () => {
              html('<strong>Current capacity:</strong> ');
              print(s.manout.dorm >= 1 ? 8 : 4);
              html(' Manhunters.<br>');
              if (s.manout.dorm === 0) {
                html('Expanding the dormitory raises total capacity to 8 Manhunters.<br><br>');
              }
              text(' ');
              if (t.mhDormFull === true) {
                html('<strong>Full furnishing bonus:</strong> +5% training.<br>');
              }
            });
            html('<br><strong>FURNITURE</strong>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'furnholder1 left' }, () => {
                if (s.manout.dormfurn.sofa >= 1) {
                  el('li', {}, () => {
                    text('Sofa');
                    if (s.manout.dormfurn.sofa >= 2) {
                      text(' (x');
                      show(s.manout.dormfurn.sofa, '$manout.dormfurn.sofa');
                      text(')');
                    }
                    text('.');
                  });
                }
              });
              el('div', { class: 'furnholder2' }, () => {
                if (s.manout.dormfurn.sofa >= 1) {
                  imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterDorm', () => {
                    s.manout.dormfurn.sofa -= 1;
                    s.ownsofa1 += 1;
                  });
                }
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'furnholder1 left' }, () => {
                if (s.manout.dormfurn.luxsofa >= 1) {
                  el('li', {}, () => {
                    text('Luxury sofa');
                    if (s.manout.dormfurn.luxsofa >= 2) {
                      text(' (x');
                      show(s.manout.dormfurn.luxsofa, '$manout.dormfurn.luxsofa');
                      text(')');
                    }
                    text('.');
                  });
                }
              });
              el('div', { class: 'furnholder2' }, () => {
                if (s.manout.dormfurn.luxsofa >= 1) {
                  imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterDorm', () => {
                    s.manout.dormfurn.luxsofa -= 1;
                    s.ownsofa2 += 1;
                  });
                }
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'furnholder1 left' }, () => {
                if (s.manout.dormfurn.chair >= 1) {
                  el('li', {}, () => {
                    text('Arm chair');
                    if (s.manout.dormfurn.chair >= 2) {
                      text(' (x');
                      show(s.manout.dormfurn.chair, '$manout.dormfurn.chair');
                      text(')');
                    }
                    text('.');
                  });
                }
              });
              el('div', { class: 'furnholder2' }, () => {
                if (s.manout.dormfurn.chair >= 1) {
                  imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterDorm', () => {
                    s.manout.dormfurn.chair -= 1;
                    s.owngchair += 1;
                  });
                }
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'furnholder1 left' }, () => {
                if (s.manout.dormfurn.shelf >= 1) {
                  el('li', {}, () => {
                    text('Book shelf');
                    if (s.manout.dormfurn.shelf >= 2) {
                      text(' (x');
                      show(s.manout.dormfurn.shelf, '$manout.dormfurn.shelf');
                      text(')');
                    }
                    text('.');
                  });
                }
              });
              el('div', { class: 'furnholder2' }, () => {
                if (s.manout.dormfurn.shelf >= 1) {
                  imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterDorm', () => {
                    s.manout.dormfurn.shelf -= 1;
                    s.ownshelf += 1;
                  });
                }
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'furnholder1 left' }, () => {
                if (s.manout.dormfurn.beds >= 1) {
                  el('li', {}, () => {
                    text('Single bed');
                    if (s.manout.dormfurn.beds >= 2) {
                      text(' (x');
                      show(s.manout.dormfurn.beds, '$manout.dormfurn.beds');
                      text(')');
                    }
                    text('.');
                  });
                }
              });
              el('div', { class: 'furnholder2' }, () => {
                if (s.manout.dormfurn.beds >= 1) {
                  imageLink(s.imgpath + 'Butt/cancel2.png', 'ManhunterDorm', () => {
                    s.manout.dormfurn.beds -= 1;
                    s.ownbed1 += 1;
                  });
                }
              });
            });
          });
          el('div', { class: 'pic raana-mh-shop-pic' }, () => {
            if (s.manout.dorm === 0) {
              html('<img src="Mods/HouseWars/Man.out/dorm.png">');
            } else {
              html('<img src="Mods/HouseWars/Man.out/dorm1.png">');
            }
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('OptionsMain');
              el('div', { class: 'raana-mh-furn-scroll' }, () => {
                if (s.furnadd === 1) {
                  text(' ');
                  if (s.ownsofa1 >= 1 && t.mhDormSofas < t.mhDormSofaMax) {
                    link('Sofa', 'ManhunterDorm', () => {
                      s.ownsofa1 -= 1;
                      s.manout.dormfurn.sofa += 1;
                    });
                  }
                  text(' ');
                  if (s.ownsofa2 >= 1 && t.mhDormSofas < t.mhDormSofaMax) {
                    link('Luxury sofa', 'ManhunterDorm', () => {
                      s.ownsofa2 -= 1;
                      s.manout.dormfurn.luxsofa += 1;
                    });
                  }
                  text(' ');
                  if (t.mhDormSofas >= t.mhDormSofaMax) {
                    html('<p class="ulsmallselect">sofas (max)</p>');
                  }
                  text(' ');
                  if (t.mhDormChairMax >= 1) {
                    if (s.owngchair >= 1 && s.manout.dormfurn.chair < t.mhDormChairMax) {
                      link('arm chair', 'ManhunterDorm', () => {
                        s.owngchair -= 1;
                        s.manout.dormfurn.chair += 1;
                      });
                    }
                    if (s.manout.dormfurn.chair >= t.mhDormChairMax) {
                      html('<p class="ulsmallselect">arm chair (max)</p>');
                    }
                  }
                  text(' ');
                  if (t.mhDormShelfMax >= 1) {
                    if (s.ownshelf >= 1 && s.manout.dormfurn.shelf < t.mhDormShelfMax) {
                      link('book Shelf', 'ManhunterDorm', () => {
                        s.ownshelf -= 1;
                        s.manout.dormfurn.shelf += 1;
                      });
                    }
                    if (s.manout.dormfurn.shelf >= t.mhDormShelfMax) {
                      html('<p class="ulsmallselect">book s. (max)</p>');
                    }
                  }
                  text(' ');
                  if (s.ownbed1 >= 1 && s.manout.dormfurn.beds < t.mhDormBedMax) {
                    link('single bed', 'ManhunterDorm', () => {
                      s.ownbed1 -= 1;
                      s.manout.dormfurn.beds += 1;
                    });
                  }
                  if (s.manout.dormfurn.beds >= t.mhDormBedMax) {
                    html('<p class="ulsmallselect">beds (max)</p>');
                  }
                  html('<div class="tex9px"><br></div>');
                  action('back', () => {
                    delete s.furnadd;
                    goto('ManhunterDorm');
                  });
                  text(' ');
                } else {
                  if (s.manout.dorm === 0) {
                    if (s.cash >= 100000) {
                      link('Expand dormitory ($100,000)', 'ManhunterDorm', () => {
                        s.cash -= 100000;
                        s.manout.dorm = 1;
                      });
                    } else {
                      html('<p class="usedpass">Expand dormitory ($100,000)</p>');
                    }
                  } else {
                    html('<p class="usedpass">Dormitory fully expanded</p>');
                  }
                  html('<div class="tex9px"><br></div>');
                  link('add furniture', 'ManhunterDorm', () => {
                    s.furnadd = 1;
                  });
                  html('<div class="tex9px"><br></div>');
                  if (s.manout.dormfloorcrawlers === 0) {
                    text(' ');
                    link('use captives as floor crawlers (off)', 'ManhunterDorm', () => {
                      s.manout.dormfloorcrawlers = 1;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('use captives as floor crawlers (on)', 'ManhunterDorm', () => {
                      s.manout.dormfloorcrawlers = 0;
                    });
                    text(' ');
                  }
                  html('<div class="tex9px"><br></div>');
                  if (s.manout.dormrelations === 0) {
                    text(' ');
                    link('relations (off)', 'ManhunterDorm', () => {
                      s.manout.dormrelations = 1;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('relations (on)', 'ManhunterDorm', () => {
                      s.manout.dormrelations = 0;
                    });
                    text(' ');
                  }
                }
              });
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              if (s.furnadd !== 1) {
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
