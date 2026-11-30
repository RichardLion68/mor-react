// Migrated from Twine passage "Bondagemaster" (tags: no-transition gray).
import { action, el, goto, html, include, link, s, show, t, text, values } from '../../api';

export const meta = { name: 'Bondagemaster', tags: ['no-transition', 'gray'] };

export default function p_Bondagemaster() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.isinbond = true;
          t.isinbond2 = true;
          include('NewLoad');
          text(' ');
          if (t.npc.belted >= 1) {
            t.isbelted = true;
          }
          text(' ');
          if (s.ownrack === undefined) {
            s.ownrack = 1;
            s.rackbusy = 0;
            s.stoolbusy = 0;
          }
          text(' ');
          if (s.likesadist <= 29 && s.afraid <= 2) {
            text(' ');
            if (s.analhook === true || s.clamped === true || s.dildoing === true) {
              text(' ');
              s.afraid += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.punok >= 1 && s.defcount >= 1) {
            text(' ');
            t.punok = true;
            text(' ');
          }
          text(' ');
          if (s.procbondbirth === 1 && s.agedays === 0) {
            text(' ');
            t.bday = true;
            text(' ');
          }
          text(' ');
          if (s.enoughdildo === true) {
            text(' ');
            delete s.dildoing;
            text(' ');
            delete s.adildoing;
            text(' ');
          }
          text(' ');
          if (s.bondcat === 0 && s.bondage >= 1) {
            text(' ');
            if (s.bondage === 1) {
              s.pic = 59;
            }
            text(' ');
            if (s.bondage === 3) {
              s.pic = 60;
            }
            text(' ');
          }
          text(' ');
          include('BDSMpara');
          if (s.newweapons === true) {
            text(' ');
            if (
              s.mcwpslot1 === 'whipstick' ||
              s.mcwpslot2 === 'whipstick' ||
              s.mcwpslot3 === 'whipstick' ||
              s.mcwpslot4 === 'whipstick' ||
              s.ownwhipstick >= 1
            ) {
              t.ownwhipstick = 1;
            }
            text(' ');
          } else {
            text(' ');
            t.ownwhipstick = s.ownwhipstick;
            text(' ');
          }
          html('<div class="headsign">TRAINING ROOM</div>');
          if (s.beltaway === true) {
            text(' ');
            el('strong', {}, () => {
              text(' ');
              if (t.npc.belted === 1) {
                s.owncha += 1;
                text('Chastity belt');
              }
              text(' ');
              if (t.npc.belted === 2) {
                s.owncha2 += 1;
                text('Dildo belt');
              }
              text(' ');
              t.npc.belted = 0;
              text(' has been removed! ');
            });
            text(' ');
            delete t.isbelted;
            text(' ');
            delete s.beltaway;
            text(' ');
            s.take = 1;
            text(' ');
          }
          text(' ');
          if (s.plugaway === true) {
            text(' ');
            el('strong', {}, () => {
              text(' ');
              if (t.npc.nightblock === 1) {
                s.ownaplug1 += 1;
              }
              text(' ');
              if (t.npc.nightblock === 2) {
                s.ownaplug2 += 1;
              }
              text(' ');
              if (t.npc.nightblock === 3) {
                s.ownaplug3 += 1;
              }
              text(' ');
              if (t.npc.nightblock === 4) {
                s.ownaplug4 += 1;
              }
              text(' ');
              if (t.npc.nightblock === 5) {
                s.ownaplug5 += 1;
              }
              text(' ');
              if (t.npc.nightblock === 6) {
                s.ownaplug6 += 1;
              }
              text(' ');
              t.npc.nightblock = 0;
              text(' ');
              show(s.girlnames, '$girlnames');
              text(' butt plug has been removed! ');
            });
            text(' ');
            delete s.plugaway;
            text(' ');
            s.take = 1;
            text(' ');
          }
          text(' ');
          if (s.bondrounds <= 1 && s.bondage === 0) {
            html(
              " You can perform a bondage session in your brother's old slave training room.  <br><br>" +
                ' How do you want to initiate this session with ',
            );
            show(s.girlname, '$girlname');
            text('? ');
            if (t.npc.status <= 3 || t.npc.likesadist >= 60 || t.npc.willpower <= 19) {
              text(' ');
              t.bruteok = true;
              text(' ');
            }
            text('  ');
            if (t.npc.status === 4) {
              text(' ');
              if (t.npc.likesadist >= 60 || t.npc.willpower <= 0) {
                text(' ');
                t.bruteok = true;
                text(' ');
                t.likebrute = true;
                text(' ');
              } else {
                text(' ');
                t.bruteok = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            delete t.bruteok;
            text(' ');
            if (t.npc.likesadist >= 40 && t.npc.status <= 4) {
              text(' ');
              t.bruteok = true;
              text(' ');
              t.likebrute = true;
              text(' ');
            }
            text(' ');
            if (t.npc.likesadist >= 80 && t.npc.status >= 5) {
              text(' ');
              t.bruteok = true;
              text(' ');
              t.likebrute = true;
              text(' ');
            }
            text(' ');
            if (t.npc.status <= 3 && t.npc.willpower <= 19) {
              text(' ');
              t.bruteok = true;
              text(' ');
              t.likebrute = true;
              text(' ');
            }
            text(' ');
            if (t.npc.status <= 2) {
              text(' ');
              t.bruteok = true;
              text(' ');
            }
            text(' ');
            if (t.npc.girlid === 56) {
              text(' ');
              t.bruteok = true;
              text(' ');
            }
            text(' ');
            if (t.likebrute !== true && s.girlid !== 54) {
              text(' ');
              t.collectstr = s.masterstrength;
              text('  ');
              for (t.fohelp of values(s.npc)) {
                text(' ');
                delete t.blocked;
                text('  ');
                if (
                  t.npc.girlid === 218 &&
                  t.fohelp.likesadist <= 89 &&
                  (t.fohelp.girlid === 23 || t.fohelp.girlid === 217)
                ) {
                  text(' ');
                  t.blocked = true;
                  text(' ');
                }
                text('  ');
                if (t.npc.girlid === 1 && (t.fohelp.girlid === 214 || t.fohelp.girlid === 362)) {
                  t.blocked = true;
                }
                text(' ');
                if (t.npc.girlid === 42 && (t.fohelp.girlid === 214 || t.fohelp.girlid === 362)) {
                  t.blocked = true;
                }
                text(' ');
                if (
                  t.fohelp.dayblock === 999 &&
                  t.blocked !== true &&
                  (t.fohelp.likesadist >= 60 ||
                    t.fohelp.kind <= 29 ||
                    t.fohelp.masterlove >= 90 ||
                    t.fohelp.respect >= 30)
                ) {
                  text(' ');
                  t.collectstr += t.fohelp.str;
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (t.npc.str >= s.masterstrength && t.collectstr === s.masterstrength) {
                delete t.bruteok;
                t.toostrong = true;
                html('<br><br><div class="red">PHYSICAL ACTIONS DISABLED!</div><br>');
                show(t.girlname, '_girlname');
                html(
                  "'s <strong>STRENGTH</strong> is currently greater than yours. <br><br>" +
                    ' Followers with Corruption 60+, Kindness below 30, Soulmate+ Affection, or Respect 30+ will however contribute their STRENGTH to your attempt. ',
                );
              } else if (t.npc.str < t.collectstr && t.npc.str >= s.masterstrength) {
                html('<br><br>');
                el('strong', {}, () => {
                  show(t.girlname, '_girlname');
                  text(' is physically stronger than you!');
                });
                html(
                  '<br><br>' +
                    ' Fortunately, some of your Followers are willing to help, contributing their STRENGTH to any <em>' +
                    'Physical</em> attempts. ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 54 && s.rheatalk1 === 0) {
              html('<br><br><strong>Rhea:</strong> ');
              el('em', {}, () => {
                text(
                  'Are you contemplating on our next session together? My sinful soul is ready for whatever discipline the Lord intends. I’ll know when the time is right, brother ',
                );
                show(s.pcFirstName, '$pcFirstName');
                text(
                  '. I am also not blind to the distractions a man might see when he watches my naked, helpless body. So let it be a test for you as well, my faithful guide. ',
                );
              });
              html(
                '<br><br><center> <strong>INSIGHT REACHED!</strong><br> <em>' +
                  'Rhea gets a +30 chance modifier for all whipping rolls. All non-whipping related actions suffer a -40 penalty, however.</em>' +
                  ' </center>',
              );
              s.missiontake = true;
              delete s.rheatalk1;
            }
            text(' ');
            if (s.defcount >= 2 && s.followset === undefined) {
              html('<br><br><strong><em>Defiance threshold reached! New dialogue options available.</em></strong> ');
            }
            text(' ');
            if (s.agedays === 0 && s.procbondbirth !== 2 && s.followset === undefined) {
              html('<br><br>');
              el('center', {}, () => {
                el('strong', {}, () => {
                  text(' ');
                  el('em', {}, () => {
                    html(' Special birthday event available!<br>');
                    if (s.procbondbirth >= 1) {
                      html('<div class="green">(ENABLED)</div>');
                    }
                    text(' ');
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.bondage === 0 || s.starting === true) {
            text(' ');
            if (s.virgindildo === 0 || s.virgindildo === 1 || s.virgindildo === 2) {
              text(' ');
              include('VirginTied');
              text(' ');
            } else {
              text(' ');
              include('TiedText');
              text(' ');
            }
            html('<br><br>');
            delete s.starting;
          }
          text(' ');
          if (s.bondage >= 1 && s.starting !== true && s.followset === undefined) {
            text(' ');
            include('BondText');
            text(' ');
          }
          text(' ');
          if (s.stampoints <= 4 && s.followset === undefined) {
            html(
              '<br><br><center> <div class="red"><strong>You\'re over-fatigued and need to rest!</strong></div>' +
                ' </center>',
            );
            s.bondcat = 0;
          }
          text(' ');
          if (s.health <= 0 || (s.tempstamina <= 0 && s.followset === undefined)) {
            html('<br><br>');
            el('center', {}, () => {
              el('div', { class: 'red' }, () => {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(' is unconscious! You cannot continue.');
                });
              });
            });
            s.bondcat = 0;
          }
          text(' ');
          if (s.followset === 1) {
            text(' You invite your assigned Followers to observe the session between you and ');
            show(t.npc.girlname, '_npc.girlname');
            html('.<br><br>');
            for (t.in of values(s.npc)) {
              text(' ');
              if (
                t.in.dayblock === 999 &&
                t.in.bondage === 0 &&
                t.in.health >= 1 &&
                t.in.tempstamina >= 1 &&
                t.in.age >= 18
              ) {
                html(' <strong>-</strong> ');
                show(t.in.girlname, '_in.girlname');
                text(' ');
                show(t.in.last, '_in.last');
                html('.<br>');
              }
              text(' ');
            }
            text(' ');
            s.bondfollower = 1;
            text(' ');
            delete s.followset;
            text(' ');
          }
          text(' ');
          if (s.followset === 2) {
            text(' You decide to clear the room from spectators, leaving you alone together with ');
            show(t.npc.girlname, '_npc.girlname');
            text('. ');
            delete s.bondfollower;
            text(' ');
            delete s.followset;
            text(' ');
          }
          text(' ');
          if (
            s.bondcat === 2 &&
            s.dildoing === undefined &&
            s.adildoing === undefined &&
            s.hooking !== 1 &&
            s.bondage !== 3 &&
            (s.owndildo >= 1 || s.ownelstim >= 1)
          ) {
            t.nodef = true;
            el('div', { class: 'storybottom padd80left padd80right' }, () => {
              if (s.owndildo >= 1) {
                html('<center><strong>DILDO SIZE</strong></center>');
                el('div', { class: 'row ulsmall' }, () => {
                  if (s.activedildo !== 1) {
                    link('Small', 'Bondagemaster', () => {
                      s.activedildo = 1;
                    });
                  } else {
                    html('<p class="ulsmallselect">small</p>');
                  }
                  text(' ');
                  if (s.activedildo !== 2) {
                    link('medium', 'Bondagemaster', () => {
                      s.activedildo = 2;
                    });
                  } else {
                    html('<p class="ulsmallselect">medium</p>');
                  }
                  text(' ');
                  if (s.activedildo !== 3) {
                    link('massive', 'Bondagemaster', () => {
                      s.activedildo = 3;
                    });
                  } else {
                    html('<p class="ulsmallselect">massive</p>');
                  }
                });
                html('<br>');
              }
              text('  ');
              if (t.npc.elstimmed >= 1) {
                html('<center><strong>ENS MODULE</strong></center>');
                el('div', { class: 'row ulvsmall' }, () => {
                  if (t.npc.elstimmed !== 1) {
                    link('stim-1', 'Bondagemaster', () => {
                      s.elstim = 1;
                    });
                  } else {
                    html('<p class="ulvsmallselect">stim-1</p>');
                  }
                  text(' ');
                  if (t.npc.elstimmed !== 2) {
                    link('stim-2', 'Bondagemaster', () => {
                      s.elstim = 2;
                    });
                  } else {
                    html('<p class="ulvsmallselect">stim-2</p>');
                  }
                  text(' ');
                  if (t.npc.elstimmed !== 3) {
                    link('stim-3', 'Bondagemaster', () => {
                      s.elstim = 3;
                    });
                  } else {
                    html('<p class="ulvsmallselect">stim-3</p>');
                  }
                  text(' ');
                  if (t.npc.elstimmed !== 4) {
                    link('stim-4', 'Bondagemaster', () => {
                      s.elstim = 4;
                    });
                  } else {
                    html('<p class="ulvsmallselect">stim-4</p>');
                  }
                });
              }
            });
          }
          text(' ');
          if (
            s.connorcheck === undefined &&
            t.npc.girlid === 218 &&
            (s.offcloth === 1 || (s.offcloth >= 2 && s.chance >= 1))
          ) {
            text('  ');
            include('DiceRolls');
            text(' ');
            t.chance = s.masterstealth;
            text(' ');
            t.chance += 40;
            text(' ');
            t.chance -= s.skillroll;
            text(' ');
            t.chance -= s.npc.av23.int;
            text(' ');
            t.stealth = true;
            text(' ');
            for (t.con of values(s.npc)) {
              text(' ');
              if (
                t.con.state >= 1 &&
                t.con.bondage <= 0 &&
                t.con.girlid === 23 &&
                t.con.likesadist <= 89 &&
                t.npc.status !== 10 &&
                t.con.health >= 5 &&
                t.con.dayblock !== 409 &&
                t.con.dayblock !== 413 &&
                (t.con.busy === 0 ||
                  t.con.dayblock === 15 ||
                  t.con.dayblock === 17 ||
                  t.con.dayblock === 0 ||
                  t.con.dayblock === 14 ||
                  t.con.dayblock === 15 ||
                  t.con.dayblock === 999)
              ) {
                text(' ');
                if (t.chance >= 1) {
                  text(' ');
                  include('Success');
                  html('<br><br> Your dungeon session with ');
                  show(t.girlname, '_girlname');
                  text(' goes unnoticed by her father, Connor Sunderland. ');
                } else {
                  text(' ');
                  goto('M4Scaving');
                  text(' ');
                  s.m4scaving = 10;
                  text(' ');
                  s.adpos = 0;
                  text(' ');
                  s.interacting = false;
                  text(' ');
                  s.cel_willpower = t.npc.willpower;
                  text(' ');
                  s.cel_masterlove = t.npc.masterlove;
                  text(' ');
                  s.cel_likesadist = t.npc.likesadist;
                  text(' ');
                }
                text('  ');
              }
              text('  ');
            }
            text(' ');
            s.connorcheck = true;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.bondage <= 0 && s.bondready !== 1 && s.bondready !== 2) {
              text(' ');
              if (t.bruteok === true && t.toostrong === undefined) {
                text(' ');
                link('Physical', 'Bondagemaster', () => {
                  s.offcloth = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.refuse1 !== true) {
                text(' ');
                link('Demanding tone', 'Bondagemaster', () => {
                  s.offcloth = 2;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Demanding tone</p>');
              }
              text(' ');
              if (s.refuse2 !== true) {
                text(' ');
                link('Casual tone', 'Bondagemaster', () => {
                  s.offcloth = 3;
                  s.casualv = true;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Casual tone</p>');
              }
              text(' ');
              if (s.defcount >= 2 && t.npc.status <= 3) {
                text(' ');
                if (s.refuse4 !== true) {
                  text(' ');
                  link('Proclaim punishment!', 'Bondagemaster', () => {
                    s.offcloth = 4;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">Proclaim punishment!</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.bondage <= 0 && s.bondready >= 1) {
              text(' ');
              if (s.analvirgin === false && s.virgin === false) {
                text(' ');
                if (s.stoool === true) {
                  text(' ');
                  if (s.owndildost >= 1 && t.punok !== true && s.stoolbusy !== s.owndildost && s.girlid !== 17) {
                    link('The chair', 'Bondagemaster', () => {
                      s.action = 3;
                      s.bondage = 3;
                      s.starting = true;
                      s.stoolbusy += 1;
                    });
                  } else {
                    el('p', { class: 'usedpass' }, () => {
                      text('The chair ');
                      if (s.stoolbusy >= s.owndilsost) {
                        text('(Busy!)');
                      }
                    });
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.stoool === true) {
                  text(' ');
                  if (s.virgindildo !== 1) {
                    text(' ');
                    if (s.owndildost >= 1 && t.punok !== true && s.stoolbusy !== s.owndildost) {
                      link('The chair', 'Bondagemaster', () => {
                        s.virgindildo = 0;
                      });
                    } else {
                      el('p', { class: 'usedpass' }, () => {
                        text('The chair ');
                        if (s.stoolbusy >= s.ownrack) {
                          text('(Busy!)');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.virgindildo === 1) {
                    text(' ');
                    link('Yes, the chair!', 'Bondagemaster', () => {
                      s.action = 3;
                      s.bondage = 3;
                      s.starting = true;
                      s.virgindildo = 2;
                      s.stoolbusy += 1;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.rackbusy !== s.ownrack) {
                link('The rack', 'Bondagemaster', () => {
                  s.action = 1;
                  s.bondage = 1;
                  s.starting = true;
                  s.rackbusy += 1;
                });
              } else {
                html('<p class="usedpass">The rack (busy!)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.bondage >= 1 && s.stampoints >= 5 && s.tempstamina >= 1 && s.health >= 1) {
              text(' ');
              if (s.bondcat === 0) {
                text(' ');
                delete s.offcloth;
                text(' ');
                link('Gags & deprivation', 'Bondagemaster', () => {
                  s.bondcat = 1;
                });
                text(' ');
                link('Dildos & Hooks', 'Bondagemaster', () => {
                  s.bondcat = 2;
                });
                text(' ');
                link('Pain instruments', 'Bondagemaster', () => {
                  s.bondcat = 3;
                });
                text(' ');
                link('disciplinary acts', 'Bondagemaster', () => {
                  s.bondcat = 4;
                });
                text(' ');
                link('Stimulate', 'Bondagemaster', () => {
                  s.bondcat = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.bondcat === 1) {
                text(' ');
                if (s.ballgag !== true && s.oralgag !== true && s.owngags >= 1) {
                  link('Ball gag', 'Bondagemaster', () => {
                    s.gagging = 1;
                  });
                }
                text(' ');
                if (s.ballgag === true) {
                  link('Remove Ball gag', 'Bondagemaster', () => {
                    s.gagging = 1;
                  });
                }
                text(' ');
                if (s.oralgag === true || s.owngags <= 0) {
                  html('<p class="usedpass">ball gag</p>');
                }
                text(' ');
                if (s.oralgag !== true && s.ballgag !== true && s.owngags >= 1) {
                  link('oral gag', 'Bondagemaster', () => {
                    s.gagging = 2;
                  });
                }
                text(' ');
                if (s.ballgag === true || s.owngags <= 0) {
                  html('<p class="usedpass">oral gag</p>');
                }
                text(' ');
                if (s.oralgag === true) {
                  link('Remove oral gag', 'Bondagemaster', () => {
                    s.gagging = 2;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.bondcat === 2) {
                text(' ');
                if (t.big !== true) {
                  text(' ');
                  if (s.dildoing === undefined && s.adildoing === undefined) {
                    text(' ');
                    if (s.refusehook !== true) {
                      text(' ');
                      if (s.owndildo >= 1 && s.bondage !== 3 && t.isbelted === undefined) {
                        text(' ');
                        link('Dildo (pussy)', 'Bondagemaster', () => {
                          s.dildoing = 1;
                          s.pic = 61;
                        });
                        text(' ');
                        if (s.analhook !== true && t.isbelted === undefined) {
                          link('Dildo (anal)', 'Bondagemaster', () => {
                            s.adildoing = 1;
                            s.pic = 61;
                          });
                        } else {
                          html('<p class="usedpass">Dildo (anal)</p>');
                        }
                        text(' ');
                      } else {
                        html('<p class="usedpass">Dildo (pussy)</p><p class="usedpass">Dildo (anal)</p>');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      link('Push it in!', 'Bondagemaster', () => {
                        s.continuehooking = true;
                        s.hooking = 1;
                      });
                      text(' ');
                      link('Abort', 'Bondagemaster', () => {
                        s.nohook = true;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.bondage !== 3) {
                    text(' ');
                  } else {
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                }
                text(' ');
                if (s.bondage !== 3 && s.adildoing === undefined && s.dildoing === undefined) {
                  text(' ');
                  if (s.ownanalhook >= 1 && s.refusehook !== true && s.analwear <= 99 && t.isbelted !== true) {
                    text(' ');
                    if (s.analhook !== true) {
                      link('anal hook', 'Bondagemaster', () => {
                        s.hooking = 1;
                      });
                    } else {
                      if (t.npc.elstimmed === undefined || t.npc.elstimmed === 0) {
                        link('remove hook', 'Bondagemaster', () => {
                          s.hooking = 1;
                        });
                      } else {
                        html('<p class="usedpass">remove hook</p>');
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                  if (
                    s.analhook === true &&
                    s.ownelstim >= 1 &&
                    (t.npc.elstimmed === undefined || t.npc.elstimmed === 0)
                  ) {
                    text(' ');
                    link('ENS Module', 'Bondagemaster', () => {
                      s.elstim = 99;
                      t.npc.elstimmed = 1;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (t.npc.elstimmed >= 1) {
                    text(' ');
                    link('ENS Module (remove)', 'Bondagemaster', () => {
                      t.npc.elstimmed = 0;
                      s.equip = true;
                      s.elstim = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.ownanalhook >= 1 && s.refusehook !== true && s.analwear >= 100 && s.analhook !== true) {
                    html('<p class="usedpass">Gaping anus!</p>');
                  }
                  text(' ');
                  if (s.analhook === true && s.analwear >= 100) {
                    text(' ');
                    link('remove hook!', 'Bondagemaster', () => {
                      s.hooking = 1;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.owncha2 >= 1 && t.isbelted === undefined && s.analhook !== true) {
                    link('dildo belt', 'Bondagemaster', () => {
                      s.belther = true;
                      t.npc.belted = 2;
                      s.owncha2 -= 1;
                    });
                  }
                  text(' ');
                  if (s.owncha2 && s.analhook === true) {
                    html('<p class="usedpass">dildo belt</p>');
                  }
                  text(' ');
                  if (t.isbelted === true) {
                    text(' ');
                    link('remove belt', 'Bondagemaster', () => {
                      s.beltaway = true;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.big !== true) {
                  text(' ');
                  if (s.dildoing >= 1 || s.adildoing >= 1) {
                    text(' ');
                    if (s.dildoing >= 1) {
                      link('Continue', 'Bondagemaster', () => {
                        s.dildoing += 1;
                      });
                    }
                    text(' ');
                    if (s.adildoing >= 1) {
                      link('Continue', 'Bondagemaster', () => {
                        s.adildoing += 1;
                      });
                    }
                    text(' ');
                    link('Enough', 'Bondagemaster', () => {
                      s.enoughdildo = true;
                      s.dildoing = 0;
                      s.adildoing = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.big === true) {
                  text(' ');
                  action('Abort', () => {
                    text(' ');
                    goto('Bondagemaster');
                    text(' ');
                    delete s.dildoing;
                    text(' ');
                    delete s.adildoing;
                    text(' ');
                  });
                  text(' ');
                }
                text('  ');
              }
              text(' ');
              if (s.bondcat === 3) {
                text(' ');
                if (s.clamped !== true) {
                  text(' ');
                  link('Nipple clamps', 'Bondagemaster', () => {
                    s.clamping = 1;
                  });
                } else {
                  text(' ');
                  link('Remove clamps', 'Bondagemaster', () => {
                    s.clamping = 1;
                  });
                  text(' ');
                }
                html('<p class="usedpass">Hot wax (WIP)</p>');
              }
              text(' ');
              if (s.bondcat === 4) {
                text(' ');
                if (s.slaprest2 !== true && s.bondage !== 3) {
                  link('Slap ass', 'Bondagemaster', () => {
                    s.slapping = 2;
                    s.noclick = true;
                    s.slaprest2 = true;
                    s.justwhipped = true;
                    s.justslapped = true;
                  });
                } else {
                  html('<p class="usedpass">Slap ass</p>');
                }
                text(' ');
                if (s.slaprest2 !== true && t.ownwhipstick >= 1 && s.bondage !== 3) {
                  link('Cane', 'Bondagemaster', () => {
                    s.whippingass = 1;
                    s.noclick = true;
                    s.slaprest2 = true;
                    s.whipping = true;
                    s.justwhipped = true;
                    s.thrash = false;
                  });
                } else {
                  html('<p class="usedpass">Cane</p>');
                }
                text(' ');
                if (s.slaprest2 !== true && t.ownwhipstick >= 1 && s.bondage !== 3) {
                  link('Cane (hard)', 'Bondagemaster', () => {
                    s.whippingass = 1;
                    s.noclick = true;
                    s.slaprest2 = true;
                    s.whipping = true;
                    s.justwhipped = true;
                    s.thrash = true;
                  });
                } else {
                  html('<p class="usedpass">Cane (hard)</p>');
                }
                text(' ');
                if (s.slaprest2 !== true && s.bondage !== 3) {
                  link('Use belt', 'Bondagemaster', () => {
                    s.whippingass = 2;
                    s.noclick = true;
                    s.slaprest2 = true;
                    s.whipping = true;
                    s.justwhipped = true;
                  });
                } else {
                  html('<p class="usedpass">Use belt</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.bondcat === 5) {
                text(' ');
                if (t.isbelted === undefined) {
                  link('Grope pussy', 'Bondagemaster', () => {
                    s.groping = 1;
                    s.pic = 68;
                  });
                } else {
                  html('<p class="usedpass">grope pussy</p>');
                }
                text(' ');
                if (t.isbelted === undefined) {
                  link('Caress pussy', 'Bondagemaster', () => {
                    s.groping = 2;
                    s.pic = 68;
                  });
                } else {
                  html('<p class="usedpass">caress pussy</p>');
                }
                text(' ');
                if (s.saydirt !== 2) {
                  link('Dirty talk', 'Bondagemaster', () => {
                    s.dirty = 1;
                  });
                } else {
                  html('<p class="usedpass">dirty talk</p>');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.bondage <= 0) {
              text(' ');
              if (s.agedays === 0 && s.bondrounds === 1 && s.procbondbirth !== 2) {
                text(' ');
                if (s.procbondbirth !== 1) {
                  link('Enable birthday event', 'Bondagemaster', () => {
                    s.procbondbirth = 1;
                    s.bondrounds = 0;
                    s.justprocced = true;
                  });
                } else {
                  link('Disable birthday event', 'Bondagemaster', () => {
                    s.procbondbirth = 0;
                    s.bondrounds = 0;
                    s.justprocced = true;
                  });
                }
                text(' ');
              }
              text(' ');
              link('Return', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.bondcat >= 1 && s.dildoing === undefined && s.adildoing === undefined && s.refusehook !== true) {
              text(' ');
              link('Back', 'Bondagemaster', () => {
                s.bondcat = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.bondcat === 0 && s.bondage >= 1) {
              text(' ');
              if (s.hascummed === false && s.tempstamina >= 4 && s.stampoints >= 5 && s.health >= 1) {
                text(' ');
                link('Fuck girl', 'Bondsex', () => {
                  s.bondsexrounds = 0;
                  s.event1 = false;
                  s.event2 = false;
                  s.event3 = false;
                  s.event4 = false;
                  s.event5 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.hascummed === true) {
                html('<p class="usedpass">Fuck girl</p>');
              }
              text(' ');
              if (s.action12 === false) {
                link('Free girl', 'Interact', () => {
                  s.tied = false;
                  s.oralgag = false;
                  s.gagged = false;
                  s.ballgag = false;
                  s.clamped = false;
                  s.analhook = false;
                  s.returned = 18;
                  s.sexacts = false;
                  s.uncheck = true;
                  s.groperound = 0;
                  s.bdsmfree = s.bondage;
                  s.checkelstimmed = true;
                });
              }
              text(' ');
              if (s.action12 === false) {
                link('Leave girl', 'Interact');
              }
              text(' ');
              if (s.bondfollower === undefined && s.followers >= 1) {
                text(' ');
                link('Invite followers', 'Bondagemaster', () => {
                  s.followset = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.bondfollower >= 1) {
                text(' ');
                link('clear the room', 'Bondagemaster', () => {
                  s.followset = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.health <= 10 && s.ownstimb >= 1) {
                text(' ');
                link('Use stimpack', 'Bondagemaster', () => {
                  s.health += 15;
                  s.stimmed = true;
                  s.ownstimb -= 1;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('BondInt');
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
        delete s.gagging;
        delete s.folding;
        delete s.slaprest;
        delete s.slaprest2;
        delete s.refusehook;
        delete s.nohook;
        delete s.hooking;
        delete s.clamping;
        delete s.dirty;
        delete s.groping;
        if (s.bondage === 1) {
          s.pic = 59;
        }
        if (s.bondage === 3) {
          s.pic = 60;
        }
        if (s.justwhipped === true) {
          s.endwhip = true;
        }
        if (s.justwhipped !== true) {
          delete s.whippingass;
          delete s.endwhip;
          delete s.slapping;
        }
        delete s.whipping;
        delete s.justwhipped;
        delete s.justslapped;
        delete s.enoughdildo;
        s.refuse3 = false;
        if (s.agedays !== 0) {
          text(' ');
          delete s.procbondbirth;
          text(' ');
        }
        if (s.continuehooking === true) {
          delete s.continuehooking;
        }
      });
    });
  });
}
