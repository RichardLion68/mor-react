// Migrated from Twine passage "EventEngine" (tags: no-transition gray).
import { action, el, goto, html, image, include, link, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'EventEngine', tags: ['no-transition', 'gray'] };

export default function p_EventEngine() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        delete s.gonnadragon;
        include('NewLoad');
        if (s.ver >= 10830) {
          text(' ');
        } else {
          text(' ');
          t.sex = 0;
          text(' ');
          t.callit = 'slave';
          text(' ');
          t.callyou = 'master';
          text(' ');
        }
        el('div', { class: 'story' }, () => {
          t.isinevent = true;
          s.noshow = true;
          if (t.npc.girlid <= 2 || t.npc.girlid === 6 || (t.girlid >= 18 && t.girlid <= 36 && t.girlid !== 35)) {
            text(' ');
            t.hangok = true;
            text(' ');
          }
          if (s.mctraitmis >= 100 && t.npc.sex === 1 && t.npc.age >= 18) {
            text(' ');
            delete t.hangok;
            text(' ');
          }
          html('<div class="headsign">EVENTS &amp; ACTIVITIES</div>');
          if (s.state === 0) {
            text(' ');
            s.daycount += 1;
            text(' ');
            addmins(6);
            text(' ');
          }
          text(' ');
          if (t.npc.girlid === 353 || t.npc.transformed >= 1) {
            text(' ');
            t.imprisononly = true;
            text(' ');
            t.blockthis = true;
            text(' ');
          }
          text(' ');
          if (s.prisact === 1) {
            text(' In which cell do you want to imprison ');
            show(s.girlname, '$girlname');
            text('? ');
          }
          text(' ');
          if (s.action10 === false && s.action11 === false) {
            text(' What type of activity did you have in mind? ');
            if (s.daycount >= 200 || s.daycount <= 59) {
              text(' ');
              if (s.weatherroll <= 5) {
                html("<br><br><strong><em>It's too cloudy to look at the stars tonight!</em></strong> ");
              }
              text(' ');
            }
            html('<br><br>');
            el('strong', {}, () => {
              text("The theater's opening hours are ");
              if (s.clock === 2) {
                text('4 p.m. to 8 p.m.');
              } else {
                text('16:00-20:00.');
              }
            });
            text(' ');
            if (s.ver >= 10830 && s.sawdragon === true) {
              html('<br><br>');
              el('strong', {}, () => {
                text("The Golden Dragon's opening hours are ");
                if (s.clock === 2) {
                  text('10 a.m. to 8 p.m.');
                } else {
                  text('10:00-20:00.');
                }
              });
              text(' ');
            }
            text(' ');
            s.action11 = true;
            text(' ');
          }
          text(' ');
          if (s.action >= 1) {
            text(' ');
            include('EventText');
            text(' ');
          }
          text(' ');
          include('Checker');
          text(' ');
          include('WeatherTimeEffect');
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 0 || s.action === 13 || s.action === 14) {
            text(' ');
            include('TalkTraits');
            text(' ');
          }
          text(' ');
          if (s.action === 2 && s.action1 !== true) {
            text(' ');
            t.rand = random(1, 4);
            text(' ');
            if (t.rand === 1) {
              image(s.imgpath + 'AvGen/riverwalk.jpg');
            }
            text(' ');
            if (t.rand === 2) {
              image(s.imgpath + 'AvGen/riverwalk2.jpg');
            }
            text(' ');
            if (t.rand === 3) {
              image(s.imgpath + 'AvGen/riverwalk3.jpg');
            }
            text(' ');
            if (t.rand === 4) {
              image(s.imgpath + 'AvGen/riverwalk4.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 2 && s.action1 === true) {
            text(' ');
            if (t.crow === true) {
              text(' ');
              image(s.imgpath + 'Exterior/extend_crow.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/extendwalk.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 6) {
            text(' ');
            image(s.imgpath + 'Exterior/diner.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 8) {
            text(' ');
            image(s.imgpath + 'Interiors/cinema.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 4 && s.action1 !== true) {
            text(' ');
            image(s.imgpath + 'Exterior/stars.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 4 && s.action1 === true) {
            text(' ');
            image(s.imgpath + 'Exterior/extendstar.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 11 || s.action === 12) {
            text(' ');
            image(s.imgpath + 'Interiors/house2d.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action === 0) {
              text(' ');
              if (s.daycount >= 60 && s.daycount <= 200 && t.blockthis !== true) {
                text(' ');
                if (s.walk === 0) {
                  link('A walk in the city', 'EventEngine', () => {
                    s.action = 1;
                    s.justexp = 0;
                    s.returned = 1;
                    s.walk = 1;
                    s.inside = false;
                    s.city = true;
                  });
                  if (
                    t.npc.raanaFirstTitan === true &&
                    t.npc.age >= 18 &&
                    t.npc.raanaLaraQuestV1696 !== undefined &&
                    t.npc.raanaLaraQuestV1696.stage === 'completed'
                  ) {
                    html('<br>');
                    link('A scenic detour', 'RaanaLaraScenicWalk1');
                  }
                } else {
                  html('<p class="usedpass">A walk in the city</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.daycount >= 201 || s.daycount <= 59) {
                text(' ');
                if (s.weatherroll >= 6 && s.stargaze <= 0 && t.blockthis !== true) {
                  link('Look at the stars', 'EventEngine', () => {
                    s.action = 3;
                    s.justexp = 0;
                    s.returned = 2;
                    s.stargaze = 1;
                    s.inside = false;
                  });
                } else {
                  html('<p class="usedpass">Look at the stars</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.dinnertime <= 0 && t.blockthis !== true) {
                link('Go to the diner', 'EventEngine', () => {
                  s.action = 5;
                  s.justexp = 0;
                  s.returned = 3;
                  s.dinnertime = 1;
                  s.break = true;
                  s.music = 3;
                  s.haddinner = true;
                });
              } else {
                html('<p class="usedpass">Go to the diner</p>');
              }
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
                if (
                  s.sawdragon === true &&
                  s.daycount >= 100 &&
                  s.daycount <= 200 &&
                  s.golden === undefined &&
                  t.sex === 0 &&
                  t.blockthis !== true
                ) {
                  text(' ');
                  link('Golden dragon', 'Golden', () => {
                    s.action = 1;
                    s.slave1state = 1;
                    s.gonnadragon = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.golden >= 2 || t.sex >= 1) {
                  html('<p class="usedpass">Golden dragon</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.daycount >= 160 && s.daycount <= 200 && t.blockthis !== true) {
                link('Visit the theatre', 'EventEngine', () => {
                  s.action = 7;
                  s.justexp = 0;
                  s.returned = 4;
                });
              } else {
                html('<p class="usedpass">Visit the theatre</p>');
              }
              text(' ');
              if (t.npc.traitrela >= 1) {
                t.blockprop = true;
              }
              text(' ');
              if (
                s.marno === undefined &&
                s.cash >= 500 &&
                t.npc.status !== 10 &&
                t.mychild !== true &&
                t.blocksex !== true &&
                t.sex === 0 &&
                t.age >= 18 &&
                t.blockthis !== true &&
                t.blockprop === undefined
              ) {
                text(' ');
                if (!setup.raanaLaraPendingV1699(t.npc)) {
                  if (t.npc.title !== 901) {
                    link('Propose marriage', 'QuestRoom', () => {
                      s.questgo = 19;
                      s.adpos = 0;
                    });
                  } else {
                    html('<p class="usedpass">Revoke the Heir title before proposing marriage.</p>');
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.mch.room10.type === 45 && s.mch.room10.occ <= 0) {
                t.hasprison = true;
              }
              text(' ');
              if (s.mch.room11.type === 45 && s.mch.room11.occ <= 0) {
                t.hasprison = true;
              }
              text(' ');
              if (s.mch.room12.type === 45 && s.mch.room12.occ <= 0) {
                t.hasprison = true;
              }
              text(' ');
              if (t.hasprison === true) {
                text(' ');
                if (s.prisact !== 1 && s.masterhealth >= 20 && t.kidblock !== true) {
                  text(' ');
                  link('Imprison', 'EventEngine', () => {
                    s.prisact = 1;
                    s.action = 14;
                  });
                  text(' ');
                } else {
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 2 || s.action === 4) {
              text(' ');
              if (s.event2 === true) {
                text(' ');
                link('Continue', 'EventEngine');
                text(' ');
              }
              text(' ');
              if (s.action5b === false && s.event2 === false) {
                text(' ');
                if (s.action1 === false) {
                  link('Extend walk', 'EventEngine', () => {
                    s.action1 = true;
                    s.event = 2;
                  });
                } else {
                  html('<p class="usedpass">Extend walk</p>');
                }
                text(' ');
                if (s.action2 === false && t.sex === 0 && t.blocksex !== true && t.npc.mychild !== true) {
                  link('Proclaim love', 'EventEngine', () => {
                    s.action2 = true;
                    s.event = 2;
                  });
                } else {
                  html('<p class="usedpass">Proclaim love</p>');
                }
                text(' ');
                if (s.action3 === false) {
                  link('Socialize', 'EventEngine', () => {
                    s.action3 = true;
                    s.event = 2;
                  });
                } else {
                  html('<p class="usedpass">Socialize</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 4 && s.action5b === true) {
              text(' ');
              link('Fight!', 'CombatRoom');
              text(' ');
            }
            text(' ');
            if (s.action === 6) {
              text(' ');
              if (s.event2 === true) {
                text(' ');
                link('Continue', 'EventEngine');
                text(' ');
              }
              text(' ');
              if (s.action5b === false && s.event2 === false) {
                text(' ');
                if (s.action1 === false && s.cash >= 20) {
                  link('Order food ($30)', 'EventEngine', () => {
                    s.action1 = true;
                    s.event = 2;
                    s.hadfood = true;
                  });
                } else {
                  html('<p class="usedpass">Order food ($30)</p>');
                }
                text(' ');
                if (
                  s.action2 === false &&
                  t.sex === 0 &&
                  t.blocksex !== true &&
                  t.blocksex2 !== true &&
                  t.npc.mychild !== true
                ) {
                  link('Proclaim love', 'EventEngine', () => {
                    s.action2 = true;
                    s.event = 2;
                  });
                } else {
                  html('<p class="usedpass">Proclaim love</p>');
                }
                text(' ');
                if (s.action3 === false) {
                  link('Tell joke', 'EventEngine', () => {
                    s.action3 = true;
                    s.event = 2;
                  });
                } else {
                  html('<p class="usedpass">Tell joke</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.birthok === true && s.action !== 8) {
              text(' ');
              link('Proclaim birthday', 'EventEngine', () => {
                s.cinebirth = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 8) {
              text(' ');
              if (s.cash >= 10 && s.seat === 0) {
                link('Buy ticket ($10)', 'EventEngine', () => {
                  s.seat = 1;
                  s.cash -= 10;
                  s.break = true;
                  s.music = 11;
                });
              }
              text(' ');
              if (s.cash <= 9 && s.seat === 0) {
                html('<p class="usedpass">Not enough cash! ($10)</p>');
              }
              text(' ');
              if (t.birthok === true && s.cash >= 10) {
                text(' ');
                link('Proclaim birthday', 'EventEngine', () => {
                  s.cinebirth = 1;
                });
                text(' ');
                t.noexit = true;
                text(' ');
              }
              text(' ');
              if (s.seat === 1) {
                text(' ');
                t.noexit = true;
                text(' ');
                link('The center', 'EventEngine', () => {
                  s.seat = 2;
                });
                text(' ');
                link('Back row', 'EventEngine', () => {
                  s.seat = 3;
                });
                text(' ');
                if (s.cash >= 10 && s.refresh !== true) {
                  link('Buy snacks ($10)', 'EventEngine', () => {
                    s.refresh = true;
                    s.cash -= 10;
                  });
                } else {
                  html('<p class="usedpass">Buy snacks ($10)</p>');
                }
                text(' ');
              }
              text(' ');
              if (
                s.action2 === false &&
                s.action1 === true &&
                t.blocksex !== true &&
                t.incestblock !== true &&
                t.sex === 0 &&
                t.blocksex2 !== true &&
                s.cens === undefined
              ) {
                text(' ');
                link('Blowjob', 'EventEngine', () => {
                  s.action2 = true;
                  s.event2 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.event2 === true) {
                text(' ');
                link('Normal', 'EventEngine', () => {
                  s.normsuggest = true;
                  s.event2 = false;
                  s.event3 = true;
                });
                text(' ');
                link('Dominant', 'EventEngine', () => {
                  s.domsuggest = true;
                  s.event2 = false;
                  s.event3 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.event3 === true && s.event4 === false) {
                text(' ');
                link('Continue', 'EventEngine', () => {
                  s.event4 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.passon === 1 && s.chance >= 1) {
                text(' ');
                link('Start!', 'EventEngine', () => {
                  s.passon = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.event5 === true && s.passon === 2) {
                text(' ');
                link('Cum in mouth', 'EventEngine', () => {
                  s.event6 = true;
                });
                text(' ');
                link('Abort', 'EventEngine', () => {
                  s.event7 = true;
                });
                text(' ');
              }
              text(' ');
              if (
                s.event2 === false &&
                s.event3 === false &&
                s.event4 === false &&
                s.event5 === false &&
                s.action1 === true
              ) {
                text(' ');
                if (t.sex === 0 && t.blocksex !== true && t.mychild !== true && t.blocksex2 !== true) {
                  text(' ');
                  if (s.action2 === true) {
                    html('<p class="usedpass">Blowjob</p>');
                  }
                  text(' ');
                  if (s.action3b === false) {
                    link('Cuddle', 'EventEngine', () => {
                      s.action3 = true;
                    });
                  } else {
                    html('<p class="usedpass">Cuddle</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 11 && s.action1 === false) {
              text(' ');
              if (t.casonly === true) {
                text(' ');
                link('Continue', 'EventEngine', () => {
                  s.action = 12;
                  s.action1 = true;
                  s.domsuggest = false;
                  s.normsuggest = true;
                });
                text(' ');
              } else {
                text(' ');
                link('Casual', 'EventEngine', () => {
                  s.action = 12;
                  s.action1 = true;
                  s.domsuggest = false;
                  s.normsuggest = true;
                  t.npc.dayoff = 1;
                  s.busy = 5;
                });
                text(' ');
                link('Dominant', 'EventEngine', () => {
                  s.action = 12;
                  s.action1 = true;
                  s.domsuggest = true;
                  s.normsuggest = false;
                  t.npc.dayoff = 1;
                  s.busy = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 11 && s.action1 === true) {
              text(' ');
              link('Start day off!', 'EventEngine', () => {
                s.action = 12;
                s.busy = 5;
                t.npc.dayoff = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 13) {
              text(' ');
              if (s.ownchoco >= 1 && s.hunger <= 99) {
                link('Chocolate bar', 'EventEngine', () => {
                  s.action1 = true;
                });
              } else {
                html('<p class="usedpass">Chocolate bar</p>');
              }
              text(' ');
              if (s.owncandybowl >= 1 && s.hunger <= 99) {
                link('Bowl of candy', 'EventEngine', () => {
                  s.action2 = true;
                });
              } else {
                html('<p class="usedpass">Bowl of candy</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 14) {
              text(' ');
              if (s.mch.room10.type === 45 && s.mch.room10.occ <= 0) {
                link(
                  () => show('' + s.mch.room10.name, '""+$mch.room10.name'),
                  'Interact',
                  () => {
                    s.bondage = 10;
                    s.action = 0;
                    s.mch.room10.occ = 1;
                  },
                );
              }
              text(' ');
              if (s.mch.room11.type === 45 && s.mch.room11.occ <= 0) {
                link(
                  () => show('' + s.mch.room11.name, '""+$mch.room11.name'),
                  'Interact',
                  () => {
                    s.bondage = 11;
                    s.action = 0;
                    s.mch.room11.occ = 1;
                  },
                );
              }
              text(' ');
              if (s.mch.room12.type === 45 && s.mch.room12.occ <= 0) {
                link(
                  () => show('' + s.mch.room12.name, '""+$mch.room12.name'),
                  'Interact',
                  () => {
                    s.bondage = 12;
                    s.action = 0;
                    s.mch.room12.occ = 1;
                  },
                );
              }
              text(' ');
              action('Cancel', () => {
                text(' ');
                goto('EventEngine');
                text(' ');
                delete s.prisact;
                text(' ');
                s.action = 0;
                text(' ');
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.hangok === true && s.issidact >= 1 && s.stampoints >= 5 && s.action === 0 && t.blockthis !== true) {
              text(' \t');
              if (s.daycount <= 190) {
                link('hang out together', 'MScaving', () => {
                  s.mscaving = 31;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.hanger = t.npc.girlid;
                  s.hangname = s.girlname;
                  s.hangerlove = s.masterlove;
                  s.issidact -= 1;
                });
              } else {
                html('<p class="usedpass">h. out (too late)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 0) {
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
                if (t.npc.status === 10) {
                  text(' ');
                  if (s.wcafe === undefined) {
                    link('Visit café', 'MScaving', () => {
                      s.action = 1;
                      s.mscaving = 24;
                    });
                  } else {
                    html('<p class="usedpass">Visit café</p>');
                  }
                  text(' ');
                  if (s.wrest === undefined && s.daycount >= 150) {
                    link('Visit restaurant', 'MScaving', () => {
                      s.action = 10;
                      s.restplace = 0;
                      s.mscaving = 25;
                    });
                  } else {
                    html('<p class="usedpass">Visit restaurant</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.blockthis !== true && t.npc.dayblock !== 999) {
                text(' ');
                if (s.daycount <= 100 && s.daycount >= 60) {
                  text(' ');
                  link('take the day off', 'EventEngine', () => {
                    s.action = 11;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">day off (too late!)</p>');
                }
                text(' ');
              }
              text(' ');
              t.horseok = true;
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
                t.horseok = false;
                text(' ');
                if (t.npc.status <= 3 || t.npc.status >= 9) {
                  text(' ');
                  t.horseok = true;
                  text(' ');
                }
                text(' ');
                if (t.npc.sex === 1 || t.chancellor === true) {
                  text(' ');
                  t.horseok = false;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.horseok === true && t.blockthis !== true) {
                text(' ');
                link('Horse riding', 'HorseRiding');
                text(' ');
              } else {
                html('<p class="usedpass">Horse riding</p>');
              }
              text(' ');
              link('back', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.action === 11 || s.action === 13) {
              text(' ');
              link('Back', 'EventEngine', () => {
                s.action = 0;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 12) {
              text(' ');
              link('Back', 'Interact', () => {
                s.inside = true;
              });
              text(' ');
            }
            text(' ');
            if (s.action >= 1 && s.proc !== true && s.action5b === false && s.action <= 10 && t.noexit !== true) {
              text(' ');
              if (s.haddinner !== true && s.incine !== true) {
                text(' ');
                link('End event', 'Interact', () => {
                  s.unsetter = true;
                  s.inside = true;
                });
                text(' ');
              } else {
                text(' ');
                link('End event', 'Interact', () => {
                  s.unsetter = true;
                  s.inside = true;
                  s.break = true;
                  s.music = 1;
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
        if (s.cinebirth === 1) {
          text(' ');
          s.cinebirth = 2;
          text(' ');
        }
      });
    });
  });
}
