// Migrated from Twine passage "Talk" (tags: no-transition gray).
import { el, html, image, include, link, s, setup, show, t, text } from '../../api';
import { spyTalkLink } from '../../lib/spy-talk';

export const meta = { name: 'Talk', tags: ['no-transition', 'gray'] };

export default function p_Talk() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.intalk = true;
          html('<div class="headsign">TALK</div>');
          if (s.talk4 === true && s.action === 0) {
            text(' ');
            if (s.fearpoints >= 1) {
              html(' You can either <strong>Frighten</strong> or <strong>Terrorize</strong> ');
              show(s.girlname, '$girlname');
              text(' in an attempt to increase ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' obedience and understanding of ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(
                ' current situation. While <strong>Frighten</strong>' +
                  ' is a cruel but more subtle way of instilling fear, <strong>Terrorize</strong>' +
                  " is an all-out sadistic way that'll have a more noticeable impact whether you’re successful or not. ",
              );
            }
            text(' ');
            if (s.fearpoints <= 0) {
              html(
                '<br><center> <strong> You have exhausted your mental capabilities to instill fear today!<br>' +
                  'Try again tomorrow.  </strong> </center>',
              );
            }
            text(' ');
            if (s.likesadist >= 60) {
              html('<br><br>');
              el('strong', {}, () => {
                show(s.girlnames, '$girlnames');
                text(' CORRUPTION is too high! Intimidation will not have any effect!');
              });
              text(' ');
            }
            el('center', {}, () => {
              html('<br><br>');
              if (s.defcount <= 2 && s.likesadist <= 39) {
                html('<strong>NOTE!</strong><br> Due to ');
                show(s.girlnames, '$girlnames');
                html(' low Defiance score, any threats issued from here might<br><em>severely</em> decrease ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' Affection toward you!');
              }
            });
          }
          text(' ');
          if (s.free !== true) {
            text(' ');
            if (
              s.talk1 === false &&
              s.talk2 === false &&
              s.talk3 === false &&
              s.action4 === false &&
              s.talk4 !== true
            ) {
              text(' What type of conversation did you have in mind?');
            }
            text(' ');
            if (s.action4 === true) {
              text(' ');
              if (s.dayblock >= 1) {
                text(' ');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(' is currently working. You have to withdraw your ');
                  show(t.callit, '_callit');
                  text(' from labor before you can give ');
                  if (t.sex === 0) {
                    text('her');
                  } else {
                    text('him');
                  }
                  text(' the day off.');
                });
                html('<br><br>');
              }
              text(' ');
              if (s.dayblock === 0) {
                html(
                  ' <strong>You:</strong> <em>' +
                    "Alright! I'll not ask anything from you until tomorrow. Take some time to recuperate.</em><br><br>",
                );
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(' has taken the day off! ');
                  if (t.sex === 0) {
                    text('She');
                  } else {
                    text('He');
                  }
                  text("'ll not be available for interaction until 7 am tomorrow.");
                });
                text(' ');
                if (s.anticheat === true) {
                  text(' ');
                  s.busy = 5;
                  text(' ');
                  s.happiness += 2;
                  text(' ');
                  s.masterlove += 1;
                  text(' ');
                  delete s.anticheat;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.talk1 === true && s.action <= 0) {
              text('  ');
              if (s.okanswer === true && s.give <= 0) {
                text(' ');
                el('strong', {}, () => {
                  el('em', {}, () => {
                    text('You have already asked ');
                    show(s.girlname, '$girlname');
                    text(' about ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' well-being. Try again tomorrow!');
                  });
                });
                html('<br><br>');
              }
              text(' ');
              if (s.hopesanswer === true) {
                text(' ');
                el('strong', {}, () => {
                  el('em', {}, () => {
                    text('You have already asked ');
                    show(s.girlname, '$girlname');
                    text(' about ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' hopes and dreams. Try again tomorrow!');
                  });
                });
                html('<br><br>');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 6) {
              text(' ');
              el('b', {}, () => {
                el('em', {}, () => {
                  text(' ');
                  if (s.virgin === true) {
                    show(s.girlname, '$girlname');
                    html(" is still a virgin and can't answer questions about her thoughts on vaginal sex!<br><br>");
                  }
                  text(' ');
                  if (s.analvirgin === true) {
                    show(s.girlname, '$girlname');
                    html(
                      " is still an anal virgin and can't answer any questions about what she feels for anal sex.<br><br>",
                    );
                  }
                  text(' ');
                  if (s.spokensex >= 3 && s.spokensex <= 5) {
                    text('You have asked ');
                    show(s.girlname, '$girlname');
                    text(' enough about her sexual preferences for today. You can continue tomorrow.');
                  }
                  text(' ');
                  if (s.spokensex >= 10) {
                    text(' You have turned ');
                    show(s.girlname, '$girlname');
                    text(
                      ' off completely by your dominance and cannot discuss her sexual preferences anymore today. Try again tomorrow! ',
                    );
                  }
                  text(' ');
                });
              });
              text(' ');
            }
            text(' ');
            if (s.talk1 === true && s.action !== 2) {
              text(' ');
              include('AskEngine');
              text(' ');
            }
            text(' ');
            if (s.talk1 === true && s.action === 2) {
              text(' ');
              include('GirlHistory');
              text(' ');
            }
            text(' ');
            if (s.talk1 === true && s.action === 3) {
              text(' ');
              include('GirlHistory');
              text(' ');
            }
            text(' ');
            if (s.talk2 === true) {
              text(' ');
              include('ExplainEngine');
              text(' ');
              if (s.action === 0) {
                text(' ');
                if (s.talkchores === true && s.talksex === false) {
                  text(' ');
                  el('b', {}, () => {
                    el('em', {}, () => {
                      text('You have already explained ');
                      show(s.girlnames, '$girlnames');
                      text(' duty as a servant and cannot affect ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' more in that matter today!');
                    });
                  });
                  text(' ');
                }
                text(' ');
                if (s.talkchores === false && s.talksex === true) {
                  text(' ');
                  el('b', {}, () => {
                    el('em', {}, () => {
                      text('You have already explained ');
                      show(s.girlnames, '$girlnames');
                      text(' duty as a sex slave and cannot affect ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' more in that matter today!');
                    });
                  });
                  text(' ');
                }
                text(' ');
                if (s.talkchores === true && s.talksex === true) {
                  text(' ');
                  el('b', {}, () => {
                    el('em', {}, () => {
                      text('You have already discussed ');
                      show(s.girlnames, '$girlnames');
                      text(' duty as a maid and as a sex slave. You cannot affect ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' more today!');
                    });
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.talk3 === true) {
              text(' ');
              include('EncourEngine');
              text(' ');
            }
            text(' ');
            if (s.talk4 === true) {
              text(' ');
              include('FearEngine');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            include('FreePass');
            text(' ');
          }
          text(' ');
          if (t.def === true) {
            if (t.defscore === undefined) {
              t.defscore = 2;
            }
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            text(' ');
            el('strong', {}, () => {
              text('Defiance (+');
              show(t.defscore, '_defscore');
              text(')');
            });
            text(' has increased! ');
            s.defcount += t.defscore;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.tpic === undefined) {
            text(' ');
            include('TalkTraits');
            text(' ');
          } else {
            text(' ');
            if (s.tpic === 1) {
              image(s.imgpath + 'Av' + s.girlid + '/enslave.jpg');
            }
            text(' ');
          }
          delete s.tpic;
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.talk1 === true) {
              text(' ');
              if (s.action === 6 && s.action3 === false && s.spokensex <= 2) {
                link('Tone: Normal', 'Talk', () => {
                  s.action3 = true;
                });
              }
              text(' ');
              if (s.action === 6 && s.action3 === true && s.spokensex <= 2) {
                link('tone: Dominant', 'Talk', () => {
                  s.action3 = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.talk2 === true && s.action === 0) {
              text(' ');
              if (s.action3 === false) {
                link('Tone: normal', 'Talk', () => {
                  s.action3 = true;
                });
              }
              text(' ');
              if (s.action3 === true) {
                link('Tone: dominant', 'Talk', () => {
                  s.action3 = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (
              s.talk1 === false &&
              s.talk2 === false &&
              s.talk3 === false &&
              s.action4 === false &&
              s.free !== true &&
              s.talk4 !== true
            ) {
              text(' ');
              link('Ask something', 'Talk', () => {
                s.talk1 = true;
              });
              text(' ');
              if (t.sex === 0 && t.status <= 3) {
                link('Explain something', 'Talk', () => {
                  s.talk2 = true;
                });
              } else {
                html('<p class="usedpass">Explain something</p>');
              }
              text(' ');
              link('Affect', 'Talk', () => {
                s.talk3 = true;
              });
              text(' ');
              if (t.sex === 0 && t.status <= 2) {
                link('Intimidate', 'Talk', () => {
                  s.talk4 = true;
                });
              }
              text(' ');
            }
            text('  ');
            if (s.talk1 === true && s.action <= 0) {
              text(' ');
              if (s.okanswer === false && s.give === 0) {
                link('Are you okay?', 'Talk', () => {
                  s.action = 1;
                });
              } else {
                html('<p class="usedpass">Are you okay?</p>');
              }
              text('  ');
              if (t.npc.girlid >= 300 && t.npc.girlid <= 330 && t.npc.newrandie !== true) {
                text(' ');
                t.block084 = true;
                text(' ');
              }
              text(' ');
              if (t.block084 === undefined && t.girlid !== 331) {
                text(' ');
                if (t.girlid <= 349 || t.mychild === true) {
                  text(' ');
                  link('Background?', 'Talk', () => {
                    s.action = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.girlid <= 99) {
                if (s.hopesanswer === false) {
                  link('Hopes and dreams?', 'Talk', () => {
                    s.action = 3;
                  });
                } else {
                  html('<p class="usedpass">Hopes and dreams?</p>');
                }
              }
              text(' ');
              link('About me?', 'Talk', () => {
                s.action = 4;
              });
              text(' ');
              if (t.sex === 0 && t.age >= 18 && t.blocksex !== true && t.npc.mychild !== true) {
                link('Sexual preferences', 'Talk', () => {
                  s.action = 6;
                });
              }
              text(' ');
              if (s.girlid === 14 && s.masterlove >= 60 && s.quest_bro === 6 && s.invhold >= 5) {
                link('About my brother', 'QuestRoom', () => {
                  s.questgo = 23;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              }
              text('  ');
              if (s.girlid === 45 && s.quest_bro === 24) {
                link('About my brother', 'M4Scaving', () => {
                  s.m4scaving = 11;
                });
                t.blockrelic = true;
              }
              text('  ');
              if (s.girlid === 45 && s.quest_stacey === 199 && t.blockrelic === undefined) {
                link('About relic', 'M2Scaving', () => {
                  s.m2scaving = 33;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              }
              text('  ');
              spyTalkLink();
              text('  ');
              if (s.girlid === 48 && s.blackamir === 2) {
                link('About amir', 'M3Scaving', () => {
                  s.m3scaving = 26;
                });
              }
              text('  ');
              if (s.girlid === 48 && s.quest_smr === 34) {
                link('About Weber lab', 'M3Scaving', () => {
                  s.m3scaving = 31;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (t.npc.girlid === 361) {
                text(' ');
                link('Tell me about Blaylock house!', 'MScaving', () => {
                  s.mscaving = 70;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_aria === 8 || s.quest_aria === 7) {
                text(' ');
                if (t.npc.girlid === 11 && t.npc.masterlove >= 60) {
                  text(' ');
                  link("I'll help you with the rebellion", 'MScaving', () => {
                    s.mscaving = 44;
                    s.adpos = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 44) {
                text(' ');
                if (s.ionafirst === 2 || s.ionafirst === 3) {
                  text(' ');
                  link('About investment', 'MScaving', () => {
                    s.mscaving = 63;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_aria === 11 && t.npc.girlid === 11) {
                text(' ');
                link('Phase two?', 'MScaving', () => {
                  s.mscaving = 46;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_aria === 12 && t.npc.girlid === 11) {
                text(' ');
                link('Phase three?', 'MScaving', () => {
                  s.mscaving = 50;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_aria3 <= 1 && s.quest_aria >= 11 && t.npc.girlid === 40 && t.npc.masterlove >= 60) {
                text(' ');
                link('Joining the rebellion', 'MScaving', () => {
                  s.mscaving = 47;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.quest_aria3 = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.talk1 === true) {
              text(' ');
              if (s.action === 2) {
                text(' ');
                if (t.rcc === true && s.ownrrc === 1) {
                  text(' ');
                  link('Present circlet', 'Talk', () => {
                    s.ownrrc = 0;
                    s.action2 = true;
                    s.ownrrcnote = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (t.looktat === true) {
                  text(' ');
                  link('Let me take a look at your tattoos', 'MScaving', () => {
                    s.mscaving = 52;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 1 && s.event1 === true && t.sex === 0 && t.status <= 3) {
                text(' ');
                link('How can I help?', 'Talk', () => {
                  s.action = 7;
                });
                text(' ');
                link("It's your fault!", 'Talk', () => {
                  s.action = 8;
                });
                text(' ');
                s.event1 = false;
                text(' ');
              }
              text(' ');
              if (s.action === 3 && s.event2 === true) {
                text(' ');
                if (t.noscold !== true && t.npc.status !== 5) {
                  text(' ');
                  link('Never going to happen', 'Talk', () => {
                    s.action = 9;
                  });
                  text(' ');
                  link('If you behave', 'Talk', () => {
                    s.action = 10;
                  });
                  text(' ');
                }
                text(' ');
                s.event2 = false;
                text(' ');
              }
              text(' ');
              if (s.action === 4 && s.event3 === true) {
                text(' ');
                if (s.improve === false && t.sex === 0) {
                  link('How can I improve?', 'Talk', () => {
                    s.action = 11;
                  });
                } else {
                  html('<p class="usedpass">How can I improve?</p>');
                }
                text(' ');
                s.event3 = false;
                text(' ');
              }
              text(' ');
              if (s.action === 6 && s.scarefactor <= 1 && s.hopessaidno <= 1) {
                text(' ');
                if (s.spokensex <= 2) {
                  text(' ');
                  if (s.virgin === false) {
                    link('How about sex?', 'Talk', () => {
                      s.action = 12;
                    });
                  } else {
                    html('<p class="usedpass">How about sex?</p>');
                  }
                  text(' ');
                  if (s.analvirgin === false) {
                    link('How about anal?', 'Talk', () => {
                      s.action = 13;
                    });
                  } else {
                    html('<p class="usedpass">How about anal?</p>');
                  }
                  text(' ');
                  link('How about oral?', 'Talk', () => {
                    s.action = 14;
                  });
                  text(' ');
                  link('How about BDSM?', 'Talk', () => {
                    s.action = 15;
                  });
                  text(' ');
                }
                text(' ');
                if (s.spokensex >= 3) {
                  html(
                    '<p class="usedpass">How about sex?</p><p class="usedpass">How about anal?</p><p class="usedpass">' +
                      'How about oral?</p><p class="usedpass">How about BDSM?</p>',
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.talk2 === true && s.action === 0) {
              text(' ');
              if (s.talkchores === false) {
                link('chores', 'Talk', () => {
                  s.action = 1;
                });
              } else {
                html('<p class="usedpass">chores</p>');
              }
              text(' ');
              if (s.talksex === false && t.sex === 0 && t.blocksex !== true && t.mychild !== true) {
                link('sexual duties', 'Talk', () => {
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">sexual duties</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.talk2 === true) {
              text(' ');
              if (s.action === 2 && s.event3 === true) {
                text(' ');
                link('Answer dominantly', 'Talk', () => {
                  s.action = 4;
                });
                text(' ');
                link('Answer carefully', 'Talk', () => {
                  s.action = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.talk3 === true && s.action === 0) {
              text(' ');
              if (s.encour === false && s.scarefactor <= 1 && s.hopessaidno <= 2 && t.sex === 0) {
                link('Encourage', 'Talk', () => {
                  s.action = 1;
                });
              } else {
                html('<p class="usedpass">Encourage</p>');
              }
              text(' ');
              if (s.compliment <= 1 && s.scarefactor <= 1 && s.hopessaidno <= 2 && t.sex === 0) {
                link('Compliment', 'Talk', () => {
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">Compliment</p>');
              }
              text(' ');
              if (s.mcrel.faith !== s.traitrel && s.mcrel.devotion >= 100) {
                link('Convert!', 'Talk', () => {
                  s.action = 10;
                });
              }
              text(' ');
              if (t.npc.girlid === 218 || t.npc.girlid === 217) {
                t.blockenslave = true;
              }
              text(' ');
              if (setup.raanaLaraCannotDemoteV1699(t.npc)) {
                t.blockenslave = true;
              }
              text(' ');
              if (
                t.npc.status === 3 &&
                t.npc.enslave !== true &&
                t.blockenslave !== true &&
                !setup.raanaLaraCannotDemoteV1699(t.npc)
              ) {
                link('Enslave', 'Talk', () => {
                  s.action = 13;
                });
              }
              text('  ');
              if (t.npc.status === 5 && (t.npc.girlid === 40 || t.npc.girlid === 34 || t.npc.girlid === 56)) {
                t.parok = true;
              }
              text(' ');
              if (
                t.npc.enslave !== true &&
                (t.npc.status === 4 || t.parok === true) &&
                !setup.raanaLaraCannotDemoteV1699(t.npc)
              ) {
                text(' ');
                link('Enslave', 'Talk', () => {
                  s.action = 16;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.talk3 === true) {
              text(' ');
              if (s.action === 2) {
                text(' ');
                if (t.sex === 0) {
                  text(' ');
                  link('Beauty', 'Talk', () => {
                    s.action = 3;
                  });
                  text(' ');
                  if (t.npc.age >= 18 && t.mychild !== true) {
                    link('Sexual appeal', 'Talk', () => {
                      s.action = 4;
                    });
                  }
                  text(' ');
                  link('Intelligence', 'Talk', () => {
                    s.action = 5;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">Beauty</p><p class="usedpass">Sexual appeal</p>');
                  link('Intelligence', 'Talk', () => {
                    s.action = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 10) {
                text(' ');
                link('Wise approach', 'Talk', () => {
                  s.action = 11;
                });
                text(' ');
                link('Dominant approach', 'Talk', () => {
                  s.action = 12;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 13 && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
                text(' ');
                link('Normal', 'Talk', () => {
                  s.action = 14;
                });
                text(' ');
                link('threaten', 'Talk', () => {
                  s.action = 15;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 16 && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
                text(' ');
                link('Signing a slave contract?', 'Talk', () => {
                  s.action = 17;
                  t.npc.enslave = true;
                });
                text(' ');
                if (s.adpos2 === 1) {
                  html('<p class="usedpassfull">Bribe ($5,000)</p>');
                } else {
                  text(' ');
                  if (s.adpos2 !== 1 && s.cash >= 5000) {
                    link('Bribe ($5,000)', 'Talk', () => {
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">Bribe ($5,000)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 2) {
                  html('<p class="usedpassfull">Bribe ($25,000)</p>');
                } else {
                  text(' ');
                  if (s.adpos2 !== 1 && s.cash >= 25000) {
                    link('Bribe ($25,000)', 'Talk', () => {
                      s.adpos2 = 2;
                    });
                  } else {
                    html('<p class="usedpass">Bribe ($25,000)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 3) {
                  html('<p class="usedpassfull">Bribe ($50,000)</p>');
                } else {
                  text(' ');
                  if (s.adpos2 !== 1 && s.cash >= 50000) {
                    link('Bribe ($50,000)', 'Talk', () => {
                      s.adpos2 = 3;
                    });
                  } else {
                    html('<p class="usedpass">Bribe ($50,000)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.talk4 === true) {
              text(' ');
              if (s.fearpoints >= 1 && s.likesadist <= 59) {
                text(' ');
                link('Frighten', 'Talk', () => {
                  s.action = 1;
                });
                text(' ');
                link('Terrorize', 'Talk', () => {
                  s.action = 2;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Frighten</p><p class="usedpass">Terrorize</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.talk1 === true) {
              text(' ');
              if (s.action === 0) {
                link('Back', 'Talk', () => {
                  s.talk1 = false;
                });
              }
              text(' ');
              if (s.action >= 1 && s.action <= 11) {
                link('Back', 'Talk', () => {
                  s.action = 0;
                });
              }
              text(' ');
              if (s.action >= 12) {
                link('Back', 'Talk', () => {
                  s.action = 6;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.talk2 === true && s.action === 0) {
              text(' ');
              link('Back', 'Talk', () => {
                s.talk2 = false;
                s.talk3 = false;
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.talk2 === true && s.action >= 1) {
              text(' ');
              link('Back', 'Talk', () => {
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.talk3 === true && s.action >= 1) {
              text(' ');
              link('Back', 'Talk', () => {
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.talk3 === true && s.action === 0) {
              text(' ');
              link('Back', 'Talk', () => {
                s.talk3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.talk4 === true && s.action === 0) {
              text(' ');
              link('Back', 'Talk', () => {
                s.talk4 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.freed !== true) {
              text(' ');
              if (s.wsex !== 1) {
                text(' ');
                link('Stop talking', 'Interact', () => {
                  s.intalk = false;
                  s.freedslave = 0;
                });
                text(' ');
              } else {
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
      });
    });
  });
}
