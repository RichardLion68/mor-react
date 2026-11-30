// Migrated from Twine passage "ThreeEngine" (tags: nobr no-transition gray).
import {
  action,
  capture,
  el,
  hovertip,
  html,
  image,
  include,
  link,
  popup,
  random,
  s,
  show,
  t,
  text,
  values,
} from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ThreeEngine', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_ThreeEngine() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.action >= 1) {
            text(' ');
            t.inthree = true;
            text('  ');
            t.cumreg = random(1, 3);
            text(' ');
            if (t.cumreg === 1) {
              text(' ');
              if (s.plimp[2] >= 1 && s.cumbuild <= 0 && s.stampoints >= 5 && s.masterhealth >= 10) {
                s.cumbuild += 2;
                s.fuckcount = 7;
                s.hascummed = false;
              }
              text(' ');
            }
            text(' ');
          }
          delete t.nostats;
          html('<div class="headsign">Threesome</div>');
          include('Libido');
          text(' ');
          if (s.action === 0) {
            text('  ');
            include('GenBusy');
            text(' ');
            include('NewLoad');
            text(' ');
          }
          text('  ');
          if (s.action >= 1) {
            text('  ');
            t.npc = s.npc[s.c_npc];
            text(' ');
            s.nodel = true;
            text('  ');
            for (t.other2 of values(s.npc)) {
              text(' ');
              if (t.other2.actnpc === s.othergirl) {
                text(' ');
                t.other = t.other2;
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 1 && t.other.girlid === 20) {
              text(' ');
              t.three = 'three1';
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 20 && t.other.girlid === 1) {
              text(' ');
              t.three = 'three1';
              text(' ');
              t.pos = 'b';
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 6 && t.other.girlid === 28) {
              text(' ');
              t.three = 'three2';
              text(' ');
              t.michad = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 28 && t.other.girlid === 6) {
              text(' ');
              t.three = 'three2';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.michad = true;
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 1 && t.other.girlid === 16) {
              text(' ');
              t.three = 'three3';
              text(' ');
              t.lovdak = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 16 && t.other.girlid === 1) {
              text(' ');
              t.three = 'three3';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.lovdak = true;
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 11 && t.other.girlid === 213) {
              text(' ');
              t.three = 'three4';
              text(' ');
              t.ariari = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 213 && t.other.girlid === 11) {
              text(' ');
              t.three = 'three4';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.ariari = true;
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 11 && t.other.girlid === 52) {
              text(' ');
              t.three = 'three5';
              text(' ');
              t.smrthree = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 52 && t.other.girlid === 11) {
              text(' ');
              t.three = 'three5';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.smrthree = true;
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 56 && t.other.girlid === 45) {
              text(' ');
              t.three = 'three6';
              text(' ');
              t.brothree = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 45 && t.other.girlid === 56) {
              text(' ');
              t.three = 'three6';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.brothree = true;
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 2 && t.other.girlid === 50) {
              text(' ');
              t.three = 'three7';
              text(' ');
              if (s.npc.av2.willpower >= 15 || s.npc.av50.willpower >= 15) {
                t.badcop = true;
              }
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 50 && t.other.girlid === 2) {
              text(' ');
              t.three = 'three7';
              text(' ');
              t.pos = 'b';
              text(' ');
              if (s.npc.av2.willpower >= 15 || s.npc.av50.willpower >= 15) {
                t.badcop = true;
              }
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 13 && t.other.girlid === 12) {
              text(' ');
              t.three = 'three8';
              text(' ');
              t.catmai = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 12 && t.other.girlid === 13) {
              text(' ');
              t.three = 'three8';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.catmai = true;
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 17 && t.other.girlid === 209) {
              text(' ');
              t.three = 'three9';
              text(' ');
              t.aifar = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 209 && t.other.girlid === 17) {
              text(' ');
              t.three = 'three9';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.aifar = true;
              text(' ');
            }
            text('  ');
            if (t.npc.girlid === 42 && t.other.girlid === 218) {
              text(' ');
              t.three = 'three10';
              text(' ');
              t.toricel = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 218 && t.other.girlid === 42) {
              text(' ');
              t.three = 'three10';
              text(' ');
              t.pos = 'b';
              text(' ');
              t.toricel = true;
              text(' ');
            }
            text('  ');
          }
          text('  ');
          if (s.action === 0) {
            text(' ');
            s.kissround = 0;
            text(' ');
            s.lickround = 0;
            text(' ');
            s.lickround2 = 0;
            text(' ');
            t.fromaff = 0;
            text(' ');
            t.fromthres = 0;
            text('  ');
            s.chance = t.npc.likesadist;
            text(' ');
            s.chance -= t.npc.willpower;
            text(' ');
            s.chance += t.npc.lesbian;
            text(' ');
            if (t.npc.masterlove >= 75) {
              s.chance += 20;
              t.fromaff += 20;
            }
            text(' ');
            if (t.npc.masterlove <= 19) {
              s.chance -= 20;
              t.fromaff -= 20;
            }
            text(' ');
            if (t.npc.masterlove <= 4) {
              s.chance -= 30;
              t.fromaff -= 30;
            }
            text(' ');
            if (t.npc.willpower <= 4 || t.npc.likesadist >= 60) {
              s.chance += 80;
              t.fromthres += 80;
            }
            text(' ');
            if (t.npc.willpower <= 4) {
              s.chance += 40;
              t.fromthres += 40;
            }
            text(' ');
            if (t.npc.traitperv >= 60) {
              s.chance += 20;
            }
            text(' ');
            s.chance -= 60;
            text(' ');
            if (s.chance >= 1) {
              el('center', {}, () => {
                el('strong', {}, () => {
                  show(s.girlnames, '$girlnames');
                  text(' willingness:');
                });
                el('div', { class: 'green' }, () => {
                  if (s.chance >= 90) {
                    text(' Ecstatic');
                    if (t.npc.lesbian <= 19 && t.npc.likesadist <= 59) {
                      text(' (from obedience)');
                    }
                    text('! ');
                  } else if (s.chance >= 70) {
                    text(' Eager');
                    if (t.npc.lesbian <= 19 && t.npc.likesadist <= 59) {
                      text(' (from obedience)');
                    }
                    text('! ');
                  } else if (s.chance >= 40) {
                    text(' Accepting! ');
                  } else if (s.chance >= 10) {
                    text(' Accepting but hesitant! ');
                  } else {
                    text(' Accepting but very hesitant! ');
                  }
                });
                html('<br><br> Select one additional participant below. <br><br>');
              });
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  for (t.other of values(s.npc)) {
                    text(' ');
                    if (
                      t.other.girlid <= 99 &&
                      t.other.state === 1 &&
                      t.other.sex === 0 &&
                      t.other.age >= 18 &&
                      t.other.girlid !== t.npc.girlid
                    ) {
                      text(' ');
                      delete t.unav;
                      text(' ');
                      if (t.other.busy >= 1) {
                        t.unav = 1;
                      }
                      text(' ');
                      if (t.other.busy === 4) {
                        t.unav = 2;
                      }
                      text(' ');
                      s.chance2 = t.other.likesadist;
                      text(' ');
                      s.chance2 -= t.other.willpower;
                      text(' ');
                      s.chance2 += t.other.lesbian;
                      text(' ');
                      if (t.other.masterlove >= 75) {
                        s.chance2 += 20;
                      }
                      text(' ');
                      if (t.other.masterlove <= 19) {
                        s.chance2 -= 20;
                      }
                      text(' ');
                      if (t.other.masterlove <= 4) {
                        s.chance2 -= 30;
                      }
                      text(' ');
                      if (t.other.willpower <= 4 || t.other.likesadist >= 60) {
                        s.chance2 += 80;
                      }
                      text(' ');
                      if (t.other.willpower <= 4) {
                        s.chance2 += 40;
                      }
                      text(' ');
                      if (t.other.traitperv >= 60) {
                        s.chance2 += 20;
                      }
                      text(' ');
                      if (t.npc.girlid === 6 && t.other.girlid === 28) {
                        s.chance += 50;
                      }
                      text(' ');
                      if (t.npc.girlid === 28 && t.other.girlid === 6) {
                        s.chance += 50;
                      }
                      text(' ');
                      s.chance2 -= 60;
                      text('   ');
                      if (t.npc.girlid === 1 || t.npc.girlid === 42 || t.npc.girlid === 214) {
                        text(' ');
                        if (t.other.girlid === 42 || t.other.girlid === 214 || t.other.girlid === 1) {
                          text(' ');
                          s.chance2 -= 10000;
                          text(' ');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (t.npc.girlid === 217 || t.npc.girlid === 218) {
                        text(' ');
                        if (t.other.girlid === 218 || t.other.girlid === 217) {
                          text(' ');
                          s.chance2 -= 10000;
                          text(' ');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (t.npc.girlid === 51 || t.npc.girlid === 52) {
                        text(' ');
                        if (t.other.girlid === 52 || t.other.girlid === 51) {
                          text(' ');
                          s.chance2 -= 10000;
                          text(' ');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (t.other.mychild === true) {
                        s.chance2 -= 10000;
                        text(' ');
                      }
                      text(' ');
                      capture(['other.actnpc'], () => {
                        text(' ');
                        if (s.chance2 >= 1 && t.unav === undefined) {
                          el('div', { class: 'abholder' }, () => {
                            el('div', { class: 'row ulsmall' }, () => {
                              s.others = [];
                              if (t.npc.girlid === 1) {
                                s.others.push(16);
                              }
                              if (t.npc.girlid === 16) {
                                s.others.push(1);
                              }
                              if (t.npc.girlid === 1) {
                                s.others.push(20);
                              }
                              if (t.npc.girlid === 20) {
                                s.others.push(1);
                              }
                              if (t.npc.girlid === 28) {
                                s.others.push(6);
                              }
                              if (t.npc.girlid === 6) {
                                s.others.push(28);
                              }
                              if (t.npc.girlid === 213) {
                                s.others.push(11);
                              }
                              if (t.npc.girlid === 11) {
                                s.others.push(213);
                              }
                              if (t.npc.girlid === 52) {
                                t.ooo = true;
                                s.others.push(11);
                              }
                              if (t.npc.girlid === 11) {
                                s.others.push(52);
                              }
                              if (t.npc.girlid === 56) {
                                s.others.push(45);
                              }
                              if (t.npc.girlid === 45) {
                                s.others.push(56);
                              }
                              if (t.npc.girlid === 2) {
                                s.others.push(50);
                              }
                              if (t.npc.girlid === 50) {
                                s.others.push(2);
                              }
                              if (t.npc.girlid === 12) {
                                s.others.push(13);
                              }
                              if (t.npc.girlid === 13) {
                                s.others.push(12);
                              }
                              if (t.npc.girlid === 17) {
                                s.others.push(209);
                              }
                              if (t.npc.girlid === 209) {
                                s.others.push(17);
                              }
                              if (t.npc.girlid === 42) {
                                s.others.push(218);
                              }
                              if (t.npc.girlid === 218) {
                                s.others.push(42);
                              }
                              el('div', { class: 'ab1 lighthover' }, () => {
                                if (s.others.includes(t.other.girlid)) {
                                  hovertip('available scenes!', () => {
                                    image(s.imgpath + 'Butt/lesb.png');
                                    text(' ');
                                  });
                                }
                                s.others = [];
                              });
                              el('div', { class: 'ab2 ulsmall' }, () => {
                                link(
                                  () => show(t.other.girlname, '_other.girlname'),
                                  'ThreeEngine',
                                  () => {
                                    s.action = 1;
                                    s.othergirl = t.other.actnpc;
                                  },
                                );
                              });
                              html('<div class="ab3"></div>');
                            });
                          });
                          html('<div class="green">Accepts!</div><div class="tex4px"><br></div>');
                        } else {
                          el('p', { class: 'ulsmallused padd5right' }, () => {
                            show(t.other.girlname, '_other.girlname');
                          });
                          capture([], () => {
                            hovertip(
                              () => {
                                html('<strong>Chance:</strong> ');
                                show(s.chance2, '$chance2');
                                text('.');
                              },
                              () => {
                                el('div', { class: 'red' }, () => {
                                  if (t.unav === undefined) {
                                    text('Refuses!');
                                  } else if (t.unav === 1) {
                                    text('Away!');
                                  } else {
                                    text('Sleeping!');
                                  }
                                });
                              },
                            );
                          });
                          html('<div class="tex4px"><br></div>');
                        }
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  for (t.other of values(s.npc)) {
                    text(' ');
                    if (
                      t.other.girlid >= 100 &&
                      t.other.state === 1 &&
                      t.other.sex === 0 &&
                      t.other.age >= 18 &&
                      t.other.girlid !== t.npc.girlid
                    ) {
                      text(' ');
                      s.chance2 = t.other.likesadist;
                      text(' ');
                      s.chance2 -= t.other.willpower;
                      text(' ');
                      s.chance2 += t.other.lesbian;
                      text(' ');
                      if (t.other.masterlove >= 75) {
                        s.chance2 += 20;
                      }
                      text(' ');
                      if (t.other.masterlove <= 19) {
                        s.chance2 -= 20;
                      }
                      text(' ');
                      if (t.other.masterlove <= 4) {
                        s.chance2 -= 30;
                      }
                      text(' ');
                      if (t.other.willpower <= 4 || t.other.likesadist >= 60) {
                        s.chance2 += 80;
                      }
                      text(' ');
                      if (t.other.traitperv >= 60) {
                        s.chance2 += 20;
                      }
                      text(' ');
                      if (t.npc.girlid === 6 && t.other.girlid === 28) {
                        s.chance2 += 50;
                      }
                      text(' ');
                      if (t.npc.girlid === 28 && t.other.girlid === 6) {
                        s.chance2 += 50;
                      }
                      text(' ');
                      s.chance2 -= 60;
                      text(' ');
                      delete t.unav;
                      text(' ');
                      if (t.other.busy >= 1) {
                        t.unav = 1;
                      }
                      text(' ');
                      if (t.other.busy === 4) {
                        t.unav = 2;
                      }
                      text('   ');
                      if (t.npc.girlid === 1 || t.npc.girlid === 42 || t.npc.girlid === 214) {
                        text(' ');
                        if (t.other.girlid === 42 || t.other.girlid === 214 || t.other.girlid === 1) {
                          text(' ');
                          s.chance2 -= 10000;
                          text(' ');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (t.npc.girlid === 217 || t.npc.girlid === 218) {
                        text(' ');
                        if (t.other.girlid === 218 || t.other.girlid === 217) {
                          text(' ');
                          s.chance2 -= 10000;
                          text(' ');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (t.npc.girlid === 51 || t.npc.girlid === 52) {
                        text(' ');
                        if (t.other.girlid === 52 || t.other.girlid === 51) {
                          text(' ');
                          s.chance2 -= 10000;
                          text(' ');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (t.other.mychild === true) {
                        s.chance2 -= 10000;
                        text(' ');
                      }
                      text(' ');
                      capture(['other.actnpc'], () => {
                        text(' ');
                        if (s.chance2 >= 1) {
                          el('div', { class: 'abholder' }, () => {
                            el('div', { class: 'row ulsmall' }, () => {
                              s.others = [];
                              if (t.npc.girlid === 1) {
                                s.others.push(16);
                              }
                              if (t.npc.girlid === 16) {
                                s.others.push(1);
                              }
                              if (t.npc.girlid === 1) {
                                s.others.push(20);
                              }
                              if (t.npc.girlid === 20) {
                                s.others.push(1);
                              }
                              if (t.npc.girlid === 28) {
                                s.others.push(6);
                              }
                              if (t.npc.girlid === 6) {
                                s.others.push(28);
                              }
                              if (t.npc.girlid === 213) {
                                s.others.push(11);
                              }
                              if (t.npc.girlid === 11) {
                                s.others.push(213);
                              }
                              if (t.npc.girlid === 52) {
                                t.ooo = true;
                                s.others.push(11);
                              }
                              if (t.npc.girlid === 11) {
                                s.others.push(52);
                              }
                              if (t.npc.girlid === 56) {
                                s.others.push(45);
                              }
                              if (t.npc.girlid === 45) {
                                s.others.push(56);
                              }
                              if (t.npc.girlid === 2) {
                                s.others.push(50);
                              }
                              if (t.npc.girlid === 50) {
                                s.others.push(2);
                              }
                              if (t.npc.girlid === 12) {
                                s.others.push(13);
                              }
                              if (t.npc.girlid === 13) {
                                s.others.push(12);
                              }
                              if (t.npc.girlid === 17) {
                                s.others.push(209);
                              }
                              if (t.npc.girlid === 209) {
                                s.others.push(17);
                              }
                              if (t.npc.girlid === 42) {
                                s.others.push(218);
                              }
                              if (t.npc.girlid === 218) {
                                s.others.push(42);
                              }
                              el('div', { class: 'ab1 lighthover' }, () => {
                                if (s.others.includes(t.other.girlid)) {
                                  hovertip('available scenes!', () => {
                                    image(s.imgpath + 'Butt/lesb.png');
                                    text(' ');
                                  });
                                }
                                s.others = [];
                              });
                              el('div', { class: 'ab2 ulsmall' }, () => {
                                link(
                                  () => show(t.other.girlname, '_other.girlname'),
                                  'ThreeEngine',
                                  () => {
                                    s.action = 1;
                                    s.othergirl = t.other.actnpc;
                                  },
                                );
                              });
                              html('<div class="ab3"></div>');
                            });
                          });
                          html('<div class="green">Accepts!</div><div class="tex4px"><br></div>');
                        } else {
                          el('p', { class: 'ulsmallused padd5right' }, () => {
                            show(t.other.girlname, '_other.girlname');
                          });
                          capture([], () => {
                            hovertip(
                              () => {
                                html('<strong>Chance:</strong> ');
                                show(s.chance2, '$chance2');
                                text('.');
                              },
                              () => {
                                el('div', { class: 'red' }, () => {
                                  if (t.unav === undefined) {
                                    text('Refuses!');
                                  } else if (t.unav === 1) {
                                    text('Away!');
                                  } else {
                                    text('Sleeping!');
                                  }
                                });
                              },
                            );
                          });
                          html('<div class="tex4px"><br></div>');
                        }
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                });
              });
            } else {
              el('center', {}, () => {
                html('<br>');
                el('strong', {}, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text('  ');
                  action('refuses', () => {
                    s.tutorial = 349;
                    popup('QuestTexts');
                  });
                  text(' to participate in a threesome with another woman!');
                });
              });
            }
            text('  ');
          }
          text('   ');
          if (s.action >= 1) {
            text('  ');
            t.timeup = random(1, 2);
            text(' ');
            if (t.timeup === 1) {
              text(' ');
              addmins(6);
              text(' ');
              s.daycount += 1;
              text(' ');
            }
            text('  ');
            if (s.hascummed === true || s.fuckcount <= 0 || s.stampoints <= 2) {
              t.mcsexend = true;
            }
            text('  ');
            if (t.npc.tempstamina <= 2 || t.other.tempstamina <= 2) {
              t.sexend = true;
            }
            text(' ');
          }
          text(' ');
          if (t.sexend === true) {
            text(' ');
            if (t.npc.tempstamina <= 2) {
              show(t.npc.girlname, '_npc.girlname');
              html(' is too <strong>exhausted!</strong> You cannot continue! <br><br>');
            }
            text(' ');
            if (t.other.tempstamina <= 2) {
              show(t.other.girlname, '_other.girlname');
              text(' is ');
              if (t.npc.tempstamina <= 2) {
                text('also ');
              } else {
                text('too');
              }
              html(' <strong>exhausted!</strong> ');
              if (t.npc.tempstamina >= 3) {
                text('You cannot continue!');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.noshow = true;
          text(' ');
          include('WeatherTimeEffect2');
          text('  ');
          if (t.sexend !== true && s.action >= 1) {
            text(' ');
            include('ThreeTexts');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 0 && s.nsfw === undefined) {
            text(' ');
            s.pic = 1;
            text(' ');
            include('Actives');
            text(' ');
          }
          text('  ');
          if (s.action >= 1 && s.nsfw === undefined) {
            text(' ');
            s.pic = 99999;
            text(' ');
            if (t.three !== undefined) {
              text(' ');
              if (t.type === undefined) {
                text(' ');
                image(s.imgpath + 'AvGen/' + t.three + '/sex' + s.action + '.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'AvGen/' + t.three + '/sex' + t.type + '_' + t.acti + '.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'AvGen/genwip.jpg');
              text(' ');
            }
            text(' ');
            include('Actives');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text('  ');
            if (s.action >= 1 && t.sexend !== true && t.needcum !== true) {
              text(' ');
              if (s.kissround <= 1) {
                link('Kiss each other!', 'ThreeEngine', () => {
                  s.action = 2;
                  s.kissround += 1;
                  s.round = 0;
                });
              } else {
                html('<p class="usedpass">kiss each other</p>');
              }
              text(' ');
              if (s.lickround <= 2 && t.npc.tempstamina >= 2) {
                link(
                  () =>
                    show(
                      t.npc.girlname + ' (lick ' + t.other.girlnames + ' pussy)!',
                      '_npc.girlname +" (lick " +_other.girlnames +" pussy)!"',
                    ),
                  'ThreeEngine',
                  () => {
                    s.action = 3;
                    s.lickround += 1;
                    s.round = 0;
                  },
                );
              } else {
                html('<p class="usedpass">lick pussy</p>');
              }
              text(' ');
              if (s.lickround2 <= 2 && t.other.tempstamina >= 2) {
                link(
                  () =>
                    show(
                      t.other.girlname + ' (lick ' + t.npc.girlnames + ' pussy)!',
                      '_other.girlname +" (lick " +_npc.girlnames +" pussy)!"',
                    ),
                  'ThreeEngine',
                  () => {
                    s.action = 4;
                    s.lickround2 += 1;
                    s.round = 0;
                  },
                );
              } else {
                html('<p class="usedpass">lick pussy</p>');
              }
              text(' ');
              if (t.mcsexend !== true) {
                link('double blowjob', 'ThreeEngine', () => {
                  s.action = 9;
                  s.round = 0;
                });
              } else {
                html('<p class="usedpass">double blowjob</p>');
              }
              text(' ');
            }
            text('  ');
            if (t.needcum === true) {
              text(' ');
              if (s.readymouth === undefined) {
                text(' ');
                if (s.action === 5) {
                  link(
                    () => show(t.npc.girlname + ' (in pussy)', '_npc.girlname +" (in pussy)"'),
                    'ThreeEngine',
                    () => {
                      s.action = 20;
                      s.hascummed = true;
                    },
                  );
                }
                text(' ');
                if (s.action === 6) {
                  link(
                    () => show(t.npc.girlname + ' (in ass)', '_npc.girlname +" (in ass)"'),
                    'ThreeEngine',
                    () => {
                      s.action = 21;
                      s.hascummed = true;
                    },
                  );
                }
                text(' ');
                if (s.action === 7) {
                  link(
                    () => show(t.other.girlname + ' (in pussy)', '_other.girlname +" (in pussy)"'),
                    'ThreeEngine',
                    () => {
                      s.action = 22;
                      s.hascummed = true;
                    },
                  );
                }
                text(' ');
                if (s.action === 8) {
                  link(
                    () => show(t.other.girlname + ' (in ass)', '_other.girlname +" (in ass)"'),
                    'ThreeEngine',
                    () => {
                      s.action = 23;
                      s.hascummed = true;
                    },
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.action >= 1 && s.mouthready === undefined) {
                link('Ready mouths!', 'ThreeEngine', () => {
                  s.action = 24;
                  s.mouthready = 1;
                });
              }
              text(' ');
              if (s.mouthready === 1) {
                text(' ');
                link(
                  () => show(t.npc.girlnames + '', '_npc.girlnames +""'),
                  'ThreeEngine',
                  () => {
                    s.mouthready = 2;
                  },
                );
                text(' ');
                link(
                  () => show(t.other.girlnames + '', '_other.girlnames +""'),
                  'ThreeEngine',
                  () => {
                    s.mouthready = 3;
                  },
                );
                text(' ');
              }
              text(' ');
              if (s.mouthready === 2 || s.mouthready === 3) {
                text(' ');
                link('Swallow!', 'ThreeEngine', () => {
                  s.cumcom = 1;
                });
                text(' ');
                link('cum-swap', 'ThreeEngine', () => {
                  s.action = 25;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text('  ');
            if (t.sexend !== true && t.needcum !== true) {
              text(' ');
              if (s.action === 3 || s.action === 5 || s.action === 6) {
                text(' ');
                if (t.mcsexend !== true) {
                  link(
                    () => show(t.npc.girlname + ' (doggy)', '_npc.girlname +" (doggy)"'),
                    'ThreeEngine',
                    () => {
                      s.action = 5;
                      s.fuckcount -= 1;
                    },
                  );
                } else {
                  el('p', { class: 'usedpass' }, () => {
                    show(t.npc.girlname, '_npc.girlname');
                    text(' (doggy)');
                  });
                }
                text(' ');
                if (s.cock >= 3 && t.npc.analxp <= 5) {
                  html('<p class="usedpass">too tight (anal)!</p>');
                } else {
                  text(' ');
                  if (t.mcsexend !== true) {
                    link(
                      () => show(t.npc.girlname + ' (anal)', '_npc.girlname +" (anal)"'),
                      'ThreeEngine',
                      () => {
                        s.action = 6;
                        s.fuckcount -= 1;
                      },
                    );
                  } else {
                    el('p', { class: 'usedpass' }, () => {
                      show(t.npc.girlname, '_npc.girlname');
                      text(' (anal)');
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.action === 4 || s.action === 7 || s.action === 8) {
                text(' ');
                if (t.mcsexend !== true) {
                  link(
                    () => show(t.other.girlname + ' (doggy)', '_other.girlname +" (doggy)"'),
                    'ThreeEngine',
                    () => {
                      s.action = 7;
                      s.fuckcount -= 1;
                    },
                  );
                } else {
                  el('p', { class: 'usedpass' }, () => {
                    show(t.other.girlname, '_other.girlname');
                    text(' (doggy)');
                  });
                }
                text(' ');
                if (s.cock >= 3 && t.other.analxp <= 5) {
                  html('<p class="usedpass">too tight (anal)!</p>');
                } else {
                  text(' ');
                  if (t.mcsexend !== true) {
                    link(
                      () => show(t.other.girlname + ' (anal)', '_other.girlname +" (anal)"'),
                      'ThreeEngine',
                      () => {
                        s.action = 8;
                        s.fuckcount -= 1;
                      },
                    );
                  } else {
                    el('p', { class: 'usedpass' }, () => {
                      show(t.other.girlname, '_other.girlname');
                      text(' (anal)');
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text('  ');
            if (s.action === 0) {
              text(' ');
              link('Cancel', 'Interact', () => {
                s.returned = 17;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            el('div', { class: 'padd20left' }, () => {
              if (s.action >= 1 && t.needcum !== true) {
                html('<br><strong>OTHER OPTIONS</strong><br><br>');
                el('div', { class: 'ul' }, () => {
                  link('Cancel', 'Interact', () => {
                    s.returned = 17;
                  });
                });
              }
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
