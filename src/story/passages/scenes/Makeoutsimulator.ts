// Migrated from Twine passage "Makeoutsimulator" (tags: gray no-transition).
import { el, goto, html, include, link, random, s, setup, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Makeoutsimulator', tags: ['gray', 'no-transition'] };

export default function p_Makeoutsimulator() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.sedarousalcap = 10;
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 60) {
            t.sedarousalcap += 2;
          }
          text(' ');
          if (t.npc.orgtoday >= 1) {
            t.sedarousalcap += t.npc.orgtoday;
          }
          text(' ');
          s.pussypart = 'pussy';
          text(' ');
          s.boobparts = 'boobs';
          text(' ');
          if (
            s.girlid === 13 &&
            s.masterlove <= 59 &&
            s.willpower >= 10 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            t.cat = true;
          }
          text(' ');
          if (
            s.girlid === 13 &&
            s.masterlove >= 65 &&
            s.willpower >= 10 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
            s.quest_cat >= 23
          ) {
            t.cat2 = true;
          }
          text(' ');
          s.ismaking = true;
          text(' ');
          t.checksed = true;
          text(' ');
          include('ClothCheck');
          text(' ');
          if (s.comesfromchange === false) {
            text(' ');
            s.sedrounds += 1;
            text(' ');
          }
          text(' ');
          include('DiceRolls');
          text(' ');
          s.skillroll2 = random(20, 75);
          text(' ');
          s.descroll = random(1, 5);
          text(' ');
          s.descroll2 = random(1, 5);
          text(' ');
          s.descroll3 = random(1, 10);
          text(' ');
          s.descroll4 = random(1, 5);
          text(' ');
          if (s.arousal <= -5 && s.willpower >= 30 && s.action5 === false && s.action6 === false) {
            s.cancelmakeout = true;
            s.returned = 15;
            s.sexacts = false;
            if (s.wsex === 1) {
              goto('WInt');
            } else {
              goto('Interact');
            }
          }
          text(' ');
          if (s.arousal <= -6 && s.willpower >= 15 && s.willpower <= 29 && s.action5 === false && s.action6 === false) {
            s.cancelmakeout = true;
            s.returned = 15;
            s.sexacts = false;
            if (s.wsex === 1) {
              goto('WInt');
            } else {
              goto('Interact');
            }
          }
          text(' ');
          if (s.arousal <= -18 && s.willpower >= 1 && s.willpower <= 14 && s.action5 === false && s.action6 === false) {
            s.cancelmakeout = true;
            s.returned = 15;
            s.sexacts = false;
            if (s.wsex === 1) {
              goto('WInt');
            } else {
              goto('Interact');
            }
          }
          text(' ');
          if (s.tempstamina <= 1) {
            s.event1 = true;
            s.tempstamina = 0;
          }
          text(' ');
          if (s.comesfromchange === false) {
            text(' ');
            if (s.sedrounds === 1) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 2) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 3) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
              s.stampoints -= 1;
              text(' ');
              s.tempstamina -= 2;
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 4) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 5) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 6) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 7) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
              s.stampoints -= 1;
              text(' ');
              s.tempstamina -= 2;
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 9) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 12) {
              text(' ');
              s.daycount += 2;
              text(' ');
              addmins(12);
              text(' ');
              s.stampoints -= 1;
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 14) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 16) {
              text(' ');
              s.daycount += 1;
              text(' ');
              addmins(6);
              text(' ');
            }
            text(' ');
            if (s.sedrounds === 21) {
              text(' ');
              s.daycount += 5;
              text(' ');
              addmins(30);
              text(' ');
              s.stampoints -= 1;
              text(' ');
              s.event2 = true;
              text(' ');
            }
            text(' ');
            if (s.sedrounds >= 21) {
              text(' ');
              s.event2 = true;
              text(' ');
            }
            text(' ');
          }
          s.comesfromchange = false;
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          if (s.connorcheck === undefined) {
            text(' ');
            if (t.npc.girlid === 217) {
              text('  ');
              s.chance3 = s.chance;
              text(' ');
              include('DiceRolls');
              text(' ');
              s.chance = s.masterstealth;
              text(' ');
              s.chance += 40;
              text(' ');
              s.chance -= s.skillroll;
              text('  ');
              if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
                text(' ');
                if (s.masterwill < t.npc.willpower) {
                  text(' ');
                  s.chance -= 100;
                  text(' ');
                } else if (s.masterwill < t.npc.willpower + 40) {
                  text(' ');
                  s.chance -= 30;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              s.chance -= s.npc.av23.int;
              text(' ');
              t.stealth = true;
              text(' ');
              for (t.con of values(s.npc)) {
                text(' ');
                if (
                  t.con.state >= 1 &&
                  t.con.bondage <= 0 &&
                  t.con.girlid === 23 &&
                  t.con.health >= 5 &&
                  t.con.traitrela === 217 &&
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
                  if (s.chance >= 1) {
                    text(' ');
                    include('Success');
                    html(
                      '<br><br> You\'re able to hide your "romantic adventure" with Erica from her husband, Connor.  ',
                    );
                  } else {
                    text(' ');
                    include('Fail');
                    html(
                      '<br><br>' +
                        ' Somehow, your romantic adventure with Erica reaches the ears of her husband, Connor Sunderland! <br>' +
                        "<br> Connor's <strong>Affection (-15)</strong> and <strong>Anger (+5)</strong> have been modified! ",
                    );
                    s.npc.av23.masterlove -= 15;
                    text(' ');
                    s.npc.av23.scarefactor += 5;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              html('<br><br>');
              s.chance = s.chance3;
              delete s.chance3;
            }
            text('  ');
            s.connorcheck = true;
            text(' ');
            delete t.stealth;
            text(' ');
          }
          text(' ');
          if (s.action6 === true) {
            text(' ');
            if (s.event === 0) {
              text(' Any commands issued from here will use demeaning words in an effort to lower ');
              show(s.girlnames, '$girlnames');
              html(
                ' <strong>WILLPOWER</strong>' +
                  ' and raise her obedience. A failed skillroll will have a lasting impact on your relationship with the girl!<br>' +
                  '<br>',
              );
              if (s.naked === true) {
                text('Stripping disabled. ');
                show(s.girlname, '$girlname');
                html(' is already naked!<br><br>');
              }
              text(' ');
              if (s.panties === 1 || s.pants === 1) {
                show(s.girlname, '$girlname');
                html(' needs her panties removed before she can spread her buttocks for you!<br><br>');
              }
              text(' ');
              if (s.refuse6 === true) {
                html(
                  " <strong>You cannot command the girl right now! She's too upset and won't obey you at all!</strong>" +
                    '<br><br>',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event1 === true) {
            html(' The girl passes out due to exhaustion! You can no longer seduce her!<br><br>');
          }
          text(' ');
          if (s.event1 === false && s.event2 === true) {
            html(' Your foreplay is closing in on two hours! Get on with it!<br><br>');
            s.action1 = false;
            s.action2 = false;
            s.action3 = false;
            s.action4 = false;
            s.action5 = false;
            s.action6 = false;
            s.action9 = false;
            s.action10 = false;
            s.action11 = false;
            s.action12 = false;
            t.nomore = true;
          }
          text(' ');
          if (s.event3b === true) {
            text(' ');
            el('strong', {}, () => {
              text(' ');
              if (s.nooralday === true) {
                text("You've turned off ");
                show(s.girlname, '$girlname');
                html(" in such a bad way that she'll refuse oral sex for the rest of the day!<br><br>");
              }
              text(' ');
              if (s.noanalday === true) {
                html(
                  "Your attempts at getting the girl to spread her buttocks are met with such defiance that she'll not agree to any form of anal sex for the rest of the day!<br>" +
                    '<br>',
                );
              }
              text(' ');
              if (s.nopussyday === true) {
                text('You have failed miserably at getting ');
                show(s.girlname, '$girlname');
                text(' to spread her legs');
                if (s.nooralday === true || s.noanalday === true) {
                  text(' as well');
                }
                html(
                  ', making any attempts at persuading her into intercourse impossible for the rest of the day.<br><br>',
                );
              }
              text(' ');
            });
            text(' ');
            s.event3b = false;
            text(' ');
          }
          text(' ');
          if (s.sedrounds === 1) {
            text(' ');
            include('SedPos');
            text(' ');
          }
          text(' ');
          if (s.event1 === false && s.event2 === false && s.cancelmakeout === false) {
            text(' ');
            if (s.action1) {
              text(' ');
              include('SeduceText');
              text(' ');
              s.action1 = false;
              text(' ');
            }
            text(' ');
            if (s.action2) {
              text(' ');
              include('SeduceText');
              text(' ');
              s.action2 = false;
              text(' ');
            }
            text(' ');
            if (s.action3) {
              text(' ');
              include('SeduceText');
              text(' ');
              s.action3 = false;
              text(' ');
            }
            text(' ');
            if (s.action4) {
              text(' ');
              include('SeduceText');
              text(' ');
              s.action4 = false;
              text(' ');
            }
            text(' ');
            if (s.action5) {
              text(' ');
              include('TalkText');
              text(' ');
            }
            text(' ');
            if (s.action6 && s.event >= 10) {
              text(' ');
              include('CommandSed');
              text(' ');
            }
            text(' ');
            if (s.action7c) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action7c = false;
              text(' ');
            }
            text(' ');
            if (s.action9) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action9 = false;
              text(' ');
            }
            text(' ');
            if (s.action10) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action10 = false;
              text(' ');
            }
            text(' ');
            if (s.action11) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action11 = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.cancelmakeout === false && s.event1 === false) {
            text(' ');
            if (s.action8a) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action8a = false;
              text(' ');
            }
            text(' ');
            if (s.action8) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action8 = false;
              text(' ');
            }
            text(' ');
            if (s.action7) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action7 = false;
              text(' ');
            }
            text(' ');
            if (s.action7b) {
              text(' ');
              include('SeduceText2');
              text(' ');
              s.action7b = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event2 === true) {
            text(' ');
            if (s.action8) {
              text(' ');
              if (s.event1 === false) {
                text(' ');
                include('SeduceText2');
                text(' ');
              }
              text(' ');
              s.action8 = false;
              text(' ');
            }
            text(' ');
            if (s.action7) {
              text(' ');
              if (s.event1 === false) {
                text(' ');
                include('SeduceText2');
                text(' ');
              }
              text(' ');
              s.action7 = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          include('ClothCheck');
          if (s.action15 === true) {
            text(' ');
            s.massagerounds = 1;
            text(' ');
            s.action15 = false;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.pic === 74) {
            text(' ');
            t.skippic = true;
            text(' ');
          }
          if (t.skippic !== true) {
            text(' ');
            if (s.arousal <= -3) {
              s.pic = 56;
            }
            text(' ');
            if (s.arousal >= -2 && s.arousal <= 2) {
              s.pic = 55;
            }
            text(' ');
            if (s.arousal >= 3) {
              s.pic = 57;
            }
            text(' ');
          }
          if (s.cun === true) {
            text(' ');
            s.pic = 13;
            text(' ');
            delete s.cun;
            text(' ');
          }
          include('Actives');
          s.pic = 0;
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (
              s.event1 === false &&
              s.event2 === false &&
              s.action5 === false &&
              s.action6 === false &&
              t.cat !== true
            ) {
              text(' ');
              if (s.aggroround === 1 && s.refuse3 === false) {
                text(' ');
                link('Continue', 'Makeoutsimulator', () => {
                  s.action3 = true;
                });
                text(' ');
                link('Take it easier', 'Makeoutsimulator', () => {
                  s.aggroround = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.aggroround === 0 || s.aggroround === 2) {
                text(' ');
                if (s.refuse4 === false && s.caressround <= 1) {
                  text(' ');
                  link('Caress', 'Makeoutsimulator', () => {
                    s.action4 = true;
                  });
                } else {
                  html('<p class="usedpass">Caress</p>');
                }
                text(' ');
                if (s.refuse1 === false && s.kissround <= 1) {
                  link('Kissing', 'Makeoutsimulator', () => {
                    s.action1 = true;
                  });
                } else {
                  html('<p class="usedpass">Kissing</p>');
                }
                text(' ');
                if (s.refuse2 === false && s.bodykissround <= 1) {
                  text(' ');
                  link('Body kissing', 'Makeoutsimulator', () => {
                    s.action2 = true;
                  });
                } else {
                  html('<p class="usedpass">Body kissing</p>');
                }
                text(' ');
                if (s.massageround <= 2 && s.refuse10 === false) {
                  link('Give massage', 'Makeoutsimulator', () => {
                    s.action10 = true;
                  });
                } else {
                  html('<p class="usedpass">Give massage</p>');
                }
                text(' ');
                link('Talk', 'Makeoutsimulator', () => {
                  s.action5 = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action5 === true) {
              text(' ');
              if (s.saynow === 0) {
                text(' ');
                if (s.cens === undefined) {
                  text(' ');
                  if (s.talkround <= 1) {
                    link('Dirty talk (rude)', 'Makeoutsimulator', () => {
                      s.event5 = true;
                      s.saynow = 1;
                    });
                  } else {
                    html('<p class="usedpass">Dirty talk (rude)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.talkround <= 1) {
                  link('Dirty talk (normal)', 'Makeoutsimulator', () => {
                    s.event6 = true;
                    s.saynow = 1;
                  });
                } else {
                  html('<p class="usedpass">Dirty talk (normal)</p>');
                }
                text(' ');
                if (s.talkround <= 1) {
                  link('Sweet talk', 'Makeoutsimulator', () => {
                    s.event7 = true;
                    s.saynow = 1;
                  });
                } else {
                  html('<p class="usedpass">Sweet talk</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.saynow === 1) {
                text(' ');
                link('Continue', 'Makeoutsimulator', () => {
                  s.saynow = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action6 === true && s.refuse6 === false) {
              text(' ');
              if (s.event === 0 || s.event === 10 || s.event === 20 || s.event === 30) {
                text(' ');
                if (s.ubody >= 1 || s.pants >= 1 || s.panties >= 1 || s.bra >= 1) {
                  link('Get undressed!', 'Makeoutsimulator', () => {
                    s.event = 10;
                  });
                } else {
                  html('<p class="usedpass">Get undressed!</p>');
                }
                text(' ');
                if (s.panties === 0 && s.pants === 0 && s.event !== 20) {
                  link('Spread your butt!', 'Makeoutsimulator', () => {
                    s.event = 20;
                  });
                } else {
                  html('<p class="usedpass">Spread your butt!</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.event === 11) {
              text(' ');
              link('Threaten', 'Makeoutsimulator', () => {
                s.event = 12;
              });
              text(' ');
            }
            text(' ');
            if (s.event === 13) {
              text(' ');
              link('Threaten!', 'Makeoutsimulator', () => {
                s.event = 14;
              });
              text(' ');
            }
            text(' ');
            if (s.event === 21) {
              text(' ');
              link('Threaten', 'Makeoutsimulator', () => {
                s.event = 22;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.nomore !== true && t.cat !== true) {
              text(' ');
              if (s.aggroround === 0 || s.aggroround === 2) {
                text(' ');
                if (s.action5 === false && s.action6 === false) {
                  text(' ');
                  if (s.event1 === false && s.event2 === false) {
                    text(' ');
                    if (s.cens === undefined) {
                      text(' ');
                      link('Dominate', 'Makeoutsimulator', () => {
                        s.action6 = true;
                      });
                      text(' ');
                      if (s.refuse3 === false && s.aggroround <= 1) {
                        link('Rough petting', 'Makeoutsimulator', () => {
                          s.action3 = true;
                        });
                      } else {
                        html('<p class="usedpass">Rough petting</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.ubody >= 1 && s.refuse7 === false) {
                      link('Take off dress', 'Makeoutsimulator', () => {
                        s.action7 = true;
                        s.action = 0;
                      });
                    }
                    text(' ');
                    if (s.refuse7 === true) {
                      html('<p class="usedpass">Take off dress</p>');
                    }
                    text(' ');
                    if (s.ubody === 0 && s.bra >= 1 && s.refuse7b === false) {
                      link('Take off bra', 'Makeoutsimulator', () => {
                        s.action7b = true;
                        s.action = 0;
                      });
                    }
                    text(' ');
                    if (s.refuse7b === true) {
                      html('<p class="usedpass">Take off bra</p>');
                    }
                    text(' ');
                    if (s.ubody === 0 && s.bra === 0 && s.boobfondleround <= 1 && s.refuse7c === false) {
                      link('Fondle breasts', 'Makeoutsimulator', () => {
                        s.action7c = true;
                      });
                    }
                    text(' ');
                    if (s.refuse7c === true || s.boobfondleround >= 2) {
                      html('<p class="usedpass">Fondle breasts</p>');
                    }
                    text(' ');
                    if (s.pants >= 1 && s.refuse8a === false) {
                      link('Take off pants', 'Makeoutsimulator', () => {
                        s.action8a = true;
                        s.action = 0;
                      });
                    }
                    text(' ');
                    if (s.refuse8a === true) {
                      html('<p class="usedpass">Take off pants</p>');
                    }
                    text(' ');
                    if (
                      s.action8 === false &&
                      s.pants === 0 &&
                      s.panties >= 1 &&
                      s.refuse8 === false &&
                      s.event1 !== true
                    ) {
                      link('Take off panties', 'Makeoutsimulator', () => {
                        s.action8 = true;
                        s.action = 0;
                      });
                    }
                    text(' ');
                    if (s.refuse8 === true) {
                      html('<p class="usedpass">Take off panties</p>');
                    }
                    text(' ');
                    if (
                      s.panties === 0 &&
                      s.pants === 0 &&
                      s.lickround <= 1 &&
                      s.refuse9 === false &&
                      (t.npc.belted <= 0 || t.npc.belted === undefined)
                    ) {
                      link('Lick her pussy!', 'Makeoutsimulator', () => {
                        s.action9 = true;
                        s.cun = true;
                      });
                    }
                    text(' ');
                    if (s.lickround >= 2 || s.refuse9 === true) {
                      html('<p class="usedpass">Lick her pussy</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.event1 !== true) {
                      text(' ');
                      if (s.action8 === false && s.panties >= 1 && s.refuse8 === false) {
                        link('Take off panties', 'Makeoutsimulator', () => {
                          s.action8 = true;
                          s.action = 0;
                        });
                      }
                      text(' ');
                      if (s.action7 === false && s.ubody >= 1 && s.refuse7 === false) {
                        link('Take off dress', 'Makeoutsimulator', () => {
                          s.action7 = true;
                          s.action = 0;
                        });
                      }
                      text(' ');
                      if (s.ubody === 0 && s.bra >= 1 && s.refuse7b === false) {
                        link('Take off bra', 'Makeoutsimulator', () => {
                          s.action7b = true;
                          s.action = 0;
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.saynow !== 1) {
                    link('Return', 'Makeoutsimulator', () => {
                      s.action5 = false;
                      s.action6 = false;
                      s.comesfromchange = true;
                      s.event = 0;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            el('div', { class: 'padd20left' }, () => {
              html('<br><strong>SPECIAL OPTIONS</strong><br><br>');
              if (s.event1 === false) {
                el('div', { class: 'ul' }, () => {
                  link('Suggest sex', 'Sextime', () => {
                    s.comesfromsed = true;
                    s.comesfromint = false;
                  });
                });
              }
              text(' ');
              if (s.wsex === 1) {
                text(' ');
              } else {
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
