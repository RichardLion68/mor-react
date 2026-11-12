// Migrated from Twine passage "Shun" (tags: gray no-transition nobr).
import { either, el, html, image, include, link, random, s, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Shun', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Shun() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.tavernroom = 1;
          s.inside = true;
          delete s.event0done;
          delete s.event0bdone;
          delete s.event1done;
          delete s.event1bdone;
          delete s.event2done;
          delete s.event2bdone;
          delete s.event3done;
          delete s.event3bdone;
          delete s.event4done;
          delete s.event4bdone;
          delete s.event5done;
          delete s.event5bdone;
          delete s.say0;
          delete s.say1;
          delete s.say2;
          delete s.say3;
          delete s.say4;
          delete s.say5;
          delete s.say6;
          delete s.noloop;
          if (s.battleship === 1) {
            s.battleship = 2;
          }
          if (s.daikgames === undefined) {
            s.daikgames = 2;
          }
          s.wopos = 82;
          html('<div class="headsign">Shunsuke\'s Tavern</div>');
          if (s.action === 0) {
            text(
              ' You enter the dimly lit tavern known as "Shunsuke\'s". Like the rest of Raikan\'s vendors and service locations, this establishment goes back many generations. ',
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            t.shundrink = true;
            text(' ');
            include('RanTexts');
            text(' Drink! ');
          }
          text(' ');
          if (s.action === 4) {
            text(" You decide to order in today's stew - a pot with rice and ");
            if (s.weatherroll <= 1) {
              text('steamy, vegetarian spring rolls.');
            }
            text(' ');
            if (s.weatherroll === 2) {
              text('minced beef served together with hot sauce.');
            }
            text(' ');
            if (s.weatherroll === 3) {
              text('fried fawnfish bathing in curry sauce.');
            }
            text(' ');
            if (s.weatherroll === 4) {
              text('fried salmon and peanut sauce.');
            }
            text(' ');
            if (s.weatherroll === 5) {
              text('a dozen fried shrimps - bathing in a hot chili sauce.');
            }
            text(' ');
            if (s.weatherroll === 6) {
              text('wooked vegetables.');
            }
            text(' ');
            if (s.weatherroll >= 7) {
              text('delicious octupus served together with a sweet sauce.');
            }
            text(' ');
            s.take = 1;
            text(' ');
            s.stampoints += 1;
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
          }
          text(' ');
          if (s.action === 99) {
            text(' ');
            t.nogo = true;
            text(' ');
            if (s.daikrounds === undefined) {
              text(' ');
              s.daikrounds = 0;
              text(' ');
              s.daikpoints = 12;
              text(' ');
              s.daikpes = 0;
              text(' ');
              s.daikarch = 0;
              text(' ');
              s.daiksword = 0;
              text(' ');
              s.daikspear = 0;
              text(' ');
              s.daikknight = 0;
              text(' ');
              s.daikdragon = 0;
              text(' ');
              s.endaikpes = 0;
              text(' ');
              s.endaikarch = 0;
              text(' ');
              s.endaiksword = 0;
              text(' ');
              s.endaikspear = 0;
              text(' ');
              s.endaikknight = 0;
              text(' ');
              s.endaikdragon = 0;
              text(' ');
              s.tact = 0;
              text(' ');
              s.daiken = random(1, 5);
              text(' ');
            }
            text(' ');
            t.mass = 0;
            text(' ');
            t.art = 0;
            text(' ');
            t.off = 0;
            text(' ');
            t.anticav = 0;
            text(' ');
            t.mass = s.daikpes;
            text(' ');
            t.mass *= 10;
            text(' ');
            t.art = s.daikarch;
            text(' ');
            t.art *= 10;
            text(' ');
            if (s.daikspear >= 1) {
              t.mass += 10;
              t.off += 5;
              t.anticav += 5;
            }
            text(' ');
            if (s.daikspear >= 2) {
              t.mass += 10;
              t.off += 5;
              t.anticav += 5;
            }
            text(' ');
            if (s.daikspear >= 3) {
              t.mass += 10;
              t.off += 5;
              t.anticav += 5;
            }
            text(' ');
            if (s.daikspear >= 4) {
              t.mass += 10;
              t.off += 5;
              t.anticav += 5;
            }
            text(' ');
            if (s.daikspear >= 5) {
              t.mass += 10;
              t.off += 5;
              t.anticav += 5;
            }
            text(' ');
            if (s.daikspear >= 6) {
              t.mass += 10;
              t.off += 5;
              t.anticav += 5;
            }
            text(' ');
            if (s.daiksword >= 1) {
              t.mass += 10;
              t.off += 20;
            }
            text(' ');
            if (s.daiksword >= 2) {
              t.mass += 10;
              t.off += 20;
            }
            text(' ');
            if (s.daiksword >= 3) {
              t.mass += 10;
              t.off += 20;
            }
            text(' ');
            if (s.daiksword >= 4) {
              t.mass += 10;
              t.off += 20;
            }
            text(' ');
            if (s.daikknight >= 1) {
              t.off += 40;
            }
            text(' ');
            if (s.daikknight >= 2) {
              t.off += 40;
            }
            text(' ');
            if (s.daikknight >= 3) {
              t.off += 40;
            }
            text(' ');
            if (s.daikdragon >= 1) {
              t.off += 100;
            }
            text(' ');
            if (s.daikrounds === 0) {
              if (s.action7 !== true) {
                text(' ');
                if (s.event === 1) {
                  s.fulldaikname = s.daikname;
                }
                text(' ');
                if (s.event === 2) {
                  s.fulldaikname = s.daikname2;
                }
                text(' ');
                if (s.fulldaikname === 'Johan') {
                  s.daiken = 1;
                }
                text(' ');
                if (s.fulldaikname === 'The Dragon') {
                  s.daiken = 10;
                }
                text(' ');
                if (s.daiken === 1) {
                  s.endaikpes = 10;
                  s.endaikarch = 1;
                }
                text(' ');
                if (s.daiken === 2) {
                  s.endaikpes = 4;
                  s.endaikarch = 3;
                  s.endaikspear = 1;
                }
                text(' ');
                if (s.daiken === 3) {
                  s.endaikarch = 2;
                  s.endaikspear = 1;
                  s.endaiksword = 2;
                }
                text(' ');
                if (s.daiken === 4) {
                  s.endaikarch = 2;
                  s.endaikspear = 2;
                  s.endaikknight = 1;
                }
                text(' ');
                if (s.daiken === 5) {
                  s.endaikknight = 3;
                }
                text(' ');
                if (s.daiken === 6) {
                  s.endaikknight = 2;
                  s.endaikarch = 2;
                }
                text(' ');
                if (s.daiken === 7) {
                  s.endaiksword = 2;
                  s.endaikarch = 3;
                }
                text(' ');
                if (s.daiken === 8) {
                  s.endaikspear = 6;
                }
                text(' ');
                if (s.daiken === 9) {
                  s.endaikdragon = 1;
                  s.endaikspear = 1;
                }
                text(' ');
                if (s.daiken === 10) {
                  s.endaikdragon = 1;
                  s.endaikspear = 1;
                }
                text(' ');
                s.action7 = true;
                text(' ');
              }
              el('center', {}, () => {
                html('<strong>Round I</strong><br><em>Build your army!</em><br><strong>Remaining points:</strong> ');
                show(s.daikpoints, '$daikpoints');
              });
              html('<br><br>');
              el('div', { class: 'storybox ulsmall' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholder' }, () => {
                    if (s.daikpoints >= 1) {
                      link('Peasants (-1)', 'Shun', () => {
                        s.daikpoints -= 1;
                        s.daikpes += 1;
                      });
                    } else {
                      html('<p class="ulsmallused">Peasants (-1)</p>');
                    }
                    el('div', { class: 'right padd5right' }, () => {
                      el('strong', {}, () => {
                        show(s.daikpes, '$daikpes');
                      });
                    });
                  });
                  el('div', { class: 'resholder' }, () => {
                    if (s.daikpoints >= 2) {
                      link('Archers (-2)', 'Shun', () => {
                        s.daikpoints -= 2;
                        s.daikarch += 1;
                      });
                    } else {
                      html('<p class="ulsmallused">Archers (-2)</p>');
                    }
                    el('div', { class: 'right padd5right' }, () => {
                      el('strong', {}, () => {
                        show(s.daikarch, '$daikarch');
                      });
                    });
                  });
                  el('div', { class: 'resholder' }, () => {
                    if (s.daikpoints >= 2) {
                      link('Spearmen (-2)', 'Shun', () => {
                        s.daikpoints -= 2;
                        s.daikspear += 1;
                      });
                    } else {
                      html('<p class="ulsmallused">Spearmen (-2)</p>');
                    }
                    el('div', { class: 'right padd5right' }, () => {
                      el('strong', {}, () => {
                        show(s.daikspear, '$daikspear');
                      });
                    });
                  });
                });
                html('<br>');
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholder' }, () => {
                    if (s.daikpoints >= 3) {
                      link('Swordsmen (-3)', 'Shun', () => {
                        s.daikpoints -= 3;
                        s.daiksword += 1;
                      });
                    } else {
                      html('<p class="ulsmallused">Swordsmen (-3)</p>');
                    }
                    el('div', { class: 'right padd5right' }, () => {
                      el('strong', {}, () => {
                        show(s.daiksword, '$daiksword');
                      });
                    });
                  });
                  el('div', { class: 'resholder' }, () => {
                    if (s.daikpoints >= 4) {
                      link('Knights (-4)', 'Shun', () => {
                        s.daikpoints -= 4;
                        s.daikknight += 1;
                      });
                    } else {
                      html('<p class="ulsmallused">Knights (-4)</p>');
                    }
                    el('div', { class: 'right padd5right' }, () => {
                      el('strong', {}, () => {
                        show(s.daikknight, '$daikknight');
                      });
                    });
                  });
                  el('div', { class: 'resholder' }, () => {
                    if (s.daikpoints >= 10) {
                      link('Dragon (-10)', 'Shun', () => {
                        s.daikpoints -= 10;
                        s.daikdragon += 1;
                      });
                    } else {
                      html('<p class="ulsmallused">Dragon (-10)</p>');
                    }
                    el('div', { class: 'right padd5right' }, () => {
                      el('strong', {}, () => {
                        show(s.daikdragon, '$daikdragon');
                      });
                    });
                  });
                });
              });
              el('div', { class: 'storybottom tex12px left padd50left' }, () => {
                html('<strong>Army mass:</strong> ');
                show(t.mass, '_mass');
                html('<br><strong>Ranged power:</strong> ');
                show(t.art, '_art');
                html('<br><strong>Offensive power:</strong> ');
                show(t.off, '_off');
                html('<br><strong>Anti-cavalry:</strong> +');
                show(t.anticav, '_anticav');
              });
              el('div', { class: 'storybottom ulsmall' }, () => {
                link('Reset', 'Shun', () => {
                  s.daikpoints = 12;
                  s.daikpes = 0;
                  s.daikarch = 0;
                  s.daikspear = 0;
                  s.daiksword = 0;
                  s.daikknight = 0;
                  s.daikdragon = 0;
                });
                text(' ');
                if (s.daikpoints <= 0) {
                  link('Begin!', 'Shun', () => {
                    s.daikrounds = 1;
                  });
                } else {
                  html('<p class="ulsmallused">Begin!</p>');
                }
              });
            }
            text(' ');
            if (s.daikrounds === 1) {
              el('center', {}, () => {
                html('<strong>Round II</strong><br><em>Choose tactics!</em><br><div class="tex5px"><br></div>');
                if (s.tac >= 1) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Start battle!', 'Shun', () => {
                      s.daikrounds = 3;
                    });
                  });
                } else {
                  html('<p class="ulsmallused">Start battle!</p>');
                }
              });
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  html('<strong>MY ARMY</strong><br><div class="tex5px"><br></div>');
                  el('div', { class: 'left padd80left padd40left' }, () => {
                    html('<strong>Peasants:</strong> ');
                    show(s.daikpes, '$daikpes');
                    html('.<br><strong>Archers:</strong> ');
                    show(s.daikarch, '$daikarch');
                    html('.<br><strong>Spearmen:</strong> ');
                    show(s.daikspear, '$daikspear');
                    html('.<br><strong>Swordsmen:</strong> ');
                    show(s.daiksword, '$daiksword');
                    html('.<br><strong>Knights:</strong> ');
                    show(s.daikknight, '$daikknight');
                    html('.<br><strong>Dragons:</strong> ');
                    show(s.daikdragon, '$daikdragon');
                    html('.<br>');
                  });
                });
                el('div', { class: 'vendorleft' }, () => {
                  el('div', { class: 'uppernocut' }, () => {
                    el('strong', {}, () => {
                      text(' ');
                      if (s.event === 1) {
                        show(s.daikname, '$daikname');
                        text("'s");
                      } else {
                        show(s.daikname2, '$daikname2');
                        text("'s");
                      }
                      text(' army');
                    });
                  });
                  html('<br><div class="tex5px"><br></div>');
                  el('div', { class: 'left padd80left padd40left' }, () => {
                    html('<strong>Peasants:</strong> ');
                    show(s.endaikpes, '$endaikpes');
                    html('.<br><strong>Archers:</strong> ');
                    show(s.endaikarch, '$endaikarch');
                    html('.<br><strong>Spearmen:</strong> ');
                    show(s.endaikspear, '$endaikspear');
                    html('.<br><strong>Swordsmen:</strong> ');
                    show(s.endaiksword, '$endaiksword');
                    html('.<br><strong>Knights:</strong> ');
                    show(s.endaikknight, '$endaikknight');
                    html('.<br><strong>Dragons:</strong> ');
                    show(s.endaikdragon, '$endaikdragon');
                    html('.<br>');
                  });
                });
              });
              html('<br>');
              el('div', { class: 'storybox' }, () => {
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholder' }, () => {
                    if (s.tac !== 1) {
                      link('Defense', 'Shun', () => {
                        s.tac = 1;
                      });
                    } else {
                      html('<p class="ulsmallselect">Defense</p>');
                    }
                  });
                  el('div', { class: 'resholder' }, () => {
                    if (s.tac !== 2) {
                      link('Offense', 'Shun', () => {
                        s.tac = 2;
                      });
                    } else {
                      html('<p class="ulsmallselect">Offense</p>');
                    }
                  });
                  el('div', { class: 'resholder' }, () => {
                    if (s.tac !== 3) {
                      link('Mix', 'Shun', () => {
                        s.tac = 3;
                      });
                    } else {
                      html('<p class="ulsmallselect">Mix</p>');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.daikrounds === 3) {
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              t.gambling = true;
              text(' ');
              if (s.tac === 1) {
                s.skillroll = random(25, 85);
              }
              text(' ');
              if (s.tac === 2) {
                s.skillroll = random(1, 100);
              }
              text(' ');
              if (s.tac === 3) {
                s.skillroll = random(1, 100);
              }
              text(' ');
              s.chance = s.gambling;
              text(' ');
              s.chance -= s.skillroll;
              text(' ');
              if (s.masterint >= 80) {
                s.chance += 10;
              }
              text(' ');
              if (s.masterint >= 120) {
                s.chance += 10;
              }
              text(' ');
              if (s.daiken === 1) {
                text(' ');
                t.mass -= 100;
                text(' ');
                t.art -= 10;
                text(' ');
              }
              text(' ');
              if (s.daiken === 2) {
                text(' ');
                t.mass -= 40;
                text(' ');
                t.art -= 30;
                text(' ');
                t.off -= 5;
                text(' ');
              }
              text(' ');
              if (s.daiken === 3) {
                text(' ');
                t.art -= 20;
                text(' ');
                t.off -= 45;
                text(' ');
                t.mass -= 20;
                text(' ');
              }
              text(' ');
              if (t.mass <= -40) {
                s.chance -= 10;
              }
              text(' ');
              if (t.mass <= -20) {
                s.chance -= 5;
              }
              text(' ');
              if (t.mass <= -10) {
                s.chance -= 5;
              }
              text(' ');
              if (t.mass >= 10) {
                s.chance += 5;
              }
              text(' ');
              if (t.mass >= 20) {
                s.chance += 5;
              }
              text(' ');
              if (t.mass >= 40) {
                s.chance += 10;
              }
              text(' ');
              if (t.art <= -30) {
                s.chance -= 10;
              }
              text(' ');
              if (t.art <= -20) {
                s.chance -= 10;
              }
              text(' ');
              if (t.art <= -10) {
                s.chance -= 10;
              }
              text(' ');
              if (t.art >= 10) {
                s.chance += 10;
              }
              text(' ');
              if (t.art >= 20) {
                s.chance += 10;
              }
              text(' ');
              if (t.art >= 30) {
                s.chance += 10;
              }
              text(' ');
              if (t.off <= -120) {
                s.chance -= 10;
              }
              text(' ');
              if (t.off <= -90) {
                s.chance -= 10;
              }
              text(' ');
              if (t.off <= -70) {
                s.chance -= 15;
              }
              text(' ');
              if (t.off <= -50) {
                s.chance -= 10;
              }
              text(' ');
              if (t.off <= -30) {
                s.chance -= 10;
              }
              text(' ');
              if (t.off <= -10) {
                s.chance -= 10;
              }
              text(' ');
              if (t.off >= 10) {
                s.chance += 10;
              }
              text(' ');
              if (t.off >= 30) {
                s.chance += 10;
              }
              text(' ');
              if (t.off >= 50) {
                s.chance += 10;
              }
              text(' ');
              if (t.off >= 70) {
                s.chance += 15;
              }
              text(' ');
              if (t.off >= 90) {
                s.chance += 15;
              }
              text(' ');
              if (t.off >= 120) {
                s.chance += 10;
              }
              text(' ');
              if (t.off <= -20 && s.tac === 1) {
                s.chance += 10;
              }
              text(' ');
              if (t.art >= 10 && s.tac === 1) {
                s.chance += 5;
              }
              text(' ');
              if (t.art >= 30 && s.tac === 1) {
                s.chance += 5;
              }
              text(' ');
              if (t.art >= 50 && s.tac === 1) {
                s.chance += 10;
              }
              text(' ');
              if (t.off <= -50 && s.tac === 2) {
                s.chance -= 20;
              }
              text(' ');
              if (t.off <= -20 && s.tac === 2) {
                s.chance -= 20;
              }
              text(' ');
              if (t.off >= 30 && s.tac === 2) {
                s.chance += 10;
              }
              text(' ');
              if (t.off >= 50 && s.tac === 2) {
                s.chance += 20;
              }
              text(' ');
              if (t.off >= 80 && s.tac === 2) {
                s.chance += 20;
              }
              text(' ');
              s.chance -= s.skillroll;
              text('  ');
              if (s.daiken === 5) {
                if (s.daikspear >= 1) {
                  s.chance += 5;
                }
              }
              text(' ');
              if (s.daiken === 6) {
                if (s.daikspear >= 1) {
                  s.chance += 5;
                }
                if (s.daikspear >= 2) {
                  s.chance += 10;
                }
                if (s.daikspear >= 3) {
                  s.chance += 10;
                }
                if (s.daikspear >= 2 && s.tac === 1) {
                  s.chance += 15;
                }
              }
              text(' ');
              if (s.daiken === 7) {
                if (s.daikspear >= 1) {
                  s.chance += 5;
                }
                if (s.daikspear >= 2) {
                  s.chance += 10;
                }
                if (s.daikspear >= 2 && s.tac === 1) {
                  s.chance += 15;
                }
              }
              text('  ');
              if (s.daiken === 3 || s.daiken === 2) {
                if (s.daikknight >= 1) {
                  s.chance -= 5;
                }
              }
              text(' ');
              if (s.daiken === 4) {
                if (s.daikknight >= 1) {
                  s.chance -= 5;
                }
                if (s.daikknight >= 2) {
                  s.chance -= 15;
                }
              }
              text(' ');
              if (s.daiken === 8) {
                if (s.daikknight >= 1) {
                  s.chance -= 5;
                }
                if (s.daikknight >= 2) {
                  s.chance -= 15;
                }
                if (s.daikknight >= 3) {
                  s.chance -= 15;
                }
                if (s.tac === 2 && s.daikknight >= 2) {
                  s.chance -= 15;
                }
              }
              text('  ');
              if (s.daiken === 10 || s.daiken === 9) {
                if (s.daikarch >= 2) {
                  s.chance += 10;
                }
                text(' ');
                if (s.daikarch >= 4) {
                  s.chance += 10;
                }
                text(' ');
              }
              text(' ');
              if (s.daikdragon >= 1) {
                if (s.daiken === 2) {
                  s.chance -= 15;
                }
                if (s.daiken === 3 || s.daiken === 4) {
                  s.chance -= 10;
                }
                text(' ');
              }
              text(' ');
              if (s.tac !== 1) {
                text('  ');
                if (s.daikpes >= 5 && s.daiksword <= 0) {
                  text('You charge forward with your army of peasants! ');
                  t.stop = true;
                  text(' ');
                }
                text(' ');
                if (s.daiksword >= 3) {
                  text('Your well-drilled army, with a core of swordsmen, rush forward into battle!');
                  t.stop = true;
                }
                text(' ');
                if (s.daikknight >= 2) {
                  text('You charge your knights toward you enemy!');
                  t.stop = true;
                }
                text(' ');
                if (s.daikdragon >= 1) {
                  text('Your dragon spreads his wings and attack your enemy with full force.');
                  t.stop = true;
                }
                text(' ');
                if (t.stop !== true) {
                  text('Your army marches forward against ');
                  show(s.fulldaikname, '$fulldaikname');
                  text("'s soldiers!");
                }
                text(' ');
              }
              text(' ');
              if (s.tac === 1) {
                text('  ');
                if (s.daikpes >= 5 && s.daiksword <= 0) {
                  text('You hold back with your army of peasants, bracing for ');
                  show(s.fulldaikname, '$fulldaikname');
                  text("'s attack. ");
                  t.stop = true;
                  text(' ');
                }
                text(' ');
                if (s.daiksword >= 3) {
                  text('Despite your rather offensive army composition, you fall back, waiting for ');
                  show(s.fulldaikname, '$fulldaikname');
                  text(' to make his move.');
                  t.stop = true;
                }
                text(' ');
                if (s.daikknight >= 2) {
                  text('You decide to use your knights as defence, awaiting ');
                  show(s.fulldaikname, '$fulldaikname');
                  text(
                    " to charge against you instead. It's a rather uncommon technique when your army is composed by such a strong force of cavalry. ",
                  );
                  t.stop = true;
                }
                text(' ');
                if (s.daikdragon >= 1) {
                  text('You decide to hold back your dragon, despite his extremely strong offensive capabilities.');
                  t.stop = true;
                }
                text(' ');
                if (t.stop !== true) {
                  text('You hold back, awaiting ');
                  show(s.fulldaikname, '$fulldaikname');
                  text(' to make his move.');
                }
                text(' ');
              }
              html('<br><br>');
              if (s.chance >= 1) {
                text(' ');
                if (s.shungamb === undefined) {
                  s.shungamb = 0;
                }
                text(' ');
                s.shungamb += 1;
                text(' ');
                include('Success');
                html("<br><br> After a fierce fight, you're eventually proclaimed as the victor! <br><br>");
                el('strong', {}, () => {
                  show(s.daikcoin, '$daikcoin');
                  text(' dollars added to Inventory!');
                });
                text(' ');
                s.cash += s.daikcoin;
                text(' ');
                if (s.gambling <= 59 && s.shungamb === 6) {
                  html('<br><br> Your <strong>Gambling skill (+1)</strong> has increased! ');
                  s.gambling += 1;
                  text(' ');
                  s.shungamb = 0;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                include('Fail');
                html('<br><br> Unfortunately, ');
                show(s.fulldaikname, '$fulldaikname');
                html(' is the lucky one today! <br><br>');
                el('strong', {}, () => {
                  show(s.daikcoin, '$daikcoin');
                  text(' dollars removed from Inventory!');
                });
                text(' ');
                s.cash -= s.daikcoin;
                text(' ');
              }
              text(' ');
              delete s.fulldaikname;
              text(' ');
              delete s.daikname;
              text(' ');
              delete s.daikname2;
              text(' ');
              delete s.daikrounds;
              text(' ');
              delete s.daikpoints;
              text(' ');
              delete s.daikpes;
              text(' ');
              delete s.daikarch;
              text(' ');
              delete s.daiksword;
              text(' ');
              delete s.daikspear;
              text(' ');
              delete s.daikknight;
              text(' ');
              delete s.daikdragon;
              text(' ');
              delete s.endaikpes;
              text(' ');
              delete s.endaikarch;
              text(' ');
              delete s.endaiksword;
              text(' ');
              delete s.endaikspear;
              text(' ');
              delete s.endaikknight;
              text(' ');
              delete s.endaikdragon;
              text(' ');
              delete s.tact;
              text(' ');
              delete s.daiken;
              text(' ');
              delete t.nogo;
              text(' ');
              s.daikgames -= 1;
              text(' ');
              s.action = 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 3) {
            text(' ');
            t.bid = s.daikcoin;
            html(
              ' Daiku, also known as "The Army Carpenter", is a local Raikan 1v1 tactical board game that requires wits, strategy and lucky dice rolls as you pitch two armies against each other on a simulated battlefield. <br>' +
                '<br>These players are currently available for a game of Daiku: <br><br>',
            );
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft ul' }, () => {
                el('div', { class: 'tex16px uppernocut' }, () => {
                  el('strong', {}, () => {
                    show(s.daikname, '$daikname');
                  });
                });
                html('<br>');
                if (s.event === 0) {
                  link('Challenge!', 'Shun', () => {
                    s.event = 1;
                  });
                } else {
                  if (s.event === 1) {
                    html('<p class="usedpassfull">Challenge!</p>');
                  } else {
                    html('<p class="usedpass">Challenge!</p>');
                  }
                }
              });
              el('div', { class: 'vendorleft ul' }, () => {
                el('div', { class: 'tex16px uppernocut' }, () => {
                  el('strong', {}, () => {
                    show(s.daikname2, '$daikname2');
                  });
                });
                html('<br>');
                if (s.event === 0) {
                  link('Challenge!', 'Shun', () => {
                    s.event = 2;
                  });
                } else {
                  if (s.event === 2) {
                    html('<p class="usedpassfull">Challenge!</p>');
                  } else {
                    html('<p class="usedpass">Challenge!</p>');
                  }
                }
              });
            });
            html('<br><br>');
            el('center', {}, () => {
              el('strong', {}, () => {
                html('Bet<br>$');
                show(t.bid, '_bid');
              });
            });
            el('div', { class: 'storybottom ulsmall' }, () => {
              if (s.event >= 1 && s.cash >= t.bid) {
                link('Start!', 'Shun', () => {
                  s.action = 99;
                });
              } else {
                html('<p class="ulsmallused">Start!</p>');
              }
            });
          }
          text(' ');
          if (s.action === 5) {
            text(' ');
            t.guests = 1;
            text(' ');
            t.guests += s.followers;
            text(' ');
            t.price = 0;
            text(' ');
            t.price2 = 0;
            text(' ');
            t.price += 3;
            text(' ');
            t.price2 += 6;
            text(' ');
            if (s.followers >= 1) {
              t.price *= s.followers;
              t.price2 *= s.followers;
            }
            html(
              ' You ask the Kacho, Orman Shuga, about a room for the night. <br><br><strong>Orman:</strong> <em>' +
                'What kind of room are you looking for, gaijin?</em><br><br><br><br>',
            );
            el('div', { class: 'row ulvendor' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.action2 !== 1) {
                  text(' ');
                  if (s.cash >= t.price) {
                    link('Dormitory', 'Shun', () => {
                      s.action2 = 1;
                      s.cash -= t.price;
                      s.removebutt = true;
                    });
                  } else {
                    html('<p class="ulvendorown">Dormitory</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulvendoriown">Dormitory</p>');
                }
                html('  <strong>Total price:</strong> $');
                show(t.price, '_price');
              });
              el('div', { class: 'vendorleft' }, () => {
                if (s.action2 !== 2) {
                  text(' ');
                  if (s.cash >= t.price) {
                    link('Simple', 'Shun', () => {
                      s.action2 = 2;
                      s.cash -= t.price;
                      s.removebutt = true;
                    });
                  } else {
                    html('<p class="ulvendorown">Simple </p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulvendoriown">Simple</p>');
                }
                html('  <strong>Total price:</strong> $');
                show(t.price2, '_price2');
              });
            });
            el('div', { class: 'storybottom tex18px' }, () => {
              el('center', {}, () => {
                html('<strong>GUESTS</strong><br>');
                show(t.guests, '_guests');
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 1 || s.action === 4) {
            text(' ');
            image(s.imgpath + 'Interiors/shun.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 5) {
            text(' ');
            image(s.imgpath + 'Interiors/shun2.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 99 || s.action === 3) {
            text(' ');
            image(s.imgpath + 'Interiors/shun3.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action !== 99) {
              text('  ');
              if (s.action !== 4 && s.hunger <= 80 && s.cash >= 10) {
                link('Eat ($10)', 'Shun', () => {
                  s.action = 4;
                  s.cash -= 10;
                  s.masterhunger += 20;
                });
              } else {
                html('<p class="usedpass">Eat ($10)</p>');
              }
              text(' ');
              if (s.action !== 3 && s.daikgames >= 1) {
                link('Play Daiku', 'Shun', () => {
                  s.action = 3;
                  s.event = 0;
                  s.action7 = false;
                  s.daikcoin = either(200, 250, 300, 350, 380, 400);
                  s.daikname = either(
                    'Toshi',
                    'Haruto',
                    'Miago',
                    'Helmer',
                    'The Fizzer',
                    'Rui',
                    'The Dragon',
                    'Ruy',
                    'Domi',
                    'Akira',
                    'Luci',
                    'Lambar',
                    'Johan',
                  );
                  s.daikname2 = either('Hurito', 'Hampas', 'Tai', 'Towagi', 'Esagi', 'Lui', 'Ray', 'Sun', 'Tymizo');
                });
              } else {
                html('<p class="usedpass">Play daiku</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action !== 99) {
              text(' ');
              if (s.action2 >= 1) {
                include('Conclude');
              }
              text(' ');
              if (s.action !== 5) {
                link('Rent bedroom', 'Shun', () => {
                  s.action = 5;
                });
              } else {
                html('<p class="usedpass">Rent bedroom</p>');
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
