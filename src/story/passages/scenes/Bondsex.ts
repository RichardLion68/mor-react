// Migrated from Twine passage "Bondsex" (tags: no-transition gray).
import { el, html, include, link, random, s, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Bondsex', tags: ['no-transition', 'gray'] };

export default function p_Bondsex() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          html('<div class="headsign">BONDAGE SEX</div>');
          include('Libido');
          text(' ');
          t.bondsex = true;
          text(' ');
          if (s.bondsexrounds >= 2) {
            text(' ');
            s.fuckcount -= 1;
            text(' ');
            s.stampoints -= 1;
            text(' ');
            s.tempstamina -= 1;
            text(' ');
            s.hygiene -= 2;
            text(' ');
            s.masterfilth -= 2;
            text(' ');
            s.daycount += 2;
            text(' ');
            addmins(12);
            text(' ');
          }
          text(' ');
          if (s.bondsexrounds === 0) {
            text(' ');
            if (s.analhook === true) {
              text(' ');
              el('strong', {}, () => {
                text('You cannot have anal sex with ');
                show(s.girlname, '$girlname');
                text(', as a metal rod currently occupies her ass!');
              });
              html('<br><br>');
            }
            text(' ');
            if (s.ballgag === true) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(' is wearing a ball gag! Oral sex disabled.');
              });
              html('<br><br>');
            }
            text(' ');
            if (s.bondage === 3) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(' is sitting on a dildo stool! Vaginal and anal sex disabled.');
              });
              html('<br><br>');
            }
            text(' ');
            if (s.refuse3 === true) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(' refuses oral sex! You need to use an oral gag or try to persuade her later.');
              });
              html('<br><br>');
            }
            text(' ');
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
              delete s.beltaway;
              text(' ');
              s.take = 1;
              text(' ');
            }
            text(' ');
            if (t.npc.belted >= 1) {
              text(' You need to remove ');
              show(t.girlnames, '_girlnames');
              text(' ');
              el('strong', {}, () => {
                if (t.npc.belted === 1) {
                  text('Chastity');
                } else {
                  text('Dildo');
                }
                text(' belt');
              });
              html(' to enable anal and vaginal sex. <br><br>');
              t.belton = true;
            }
            text(' ');
          }
          text(' ');
          include('BondSexEngine');
          text(' ');
          if (s.action4 === true) {
            text(' ');
            include('BondCum');
            text(' ');
            t.nodesc = true;
            text(' ');
          }
          text(' ');
          if (s.bondsexrounds >= 3 && s.action4 === false && t.nodesc !== true) {
            text(' ');
            if (s.pussynow === true) {
              include('BondPussy');
            }
            text(' ');
            if (s.oralnow === true) {
              include('BondOral');
            }
            text(' ');
            if (s.analnow === true) {
              include('BondAnal');
            }
            text(' ');
            t.jadechance = random(1, 10);
            text(' ');
            if (t.npc.age <= 21) {
              t.jadechance -= 1;
            }
            text(' ');
            if (t.npc.kind >= 60) {
              t.jadechance -= 1;
            }
            text(' ');
            if (t.npc.battles >= 100) {
              t.jadechance += 1;
            }
            text(' ');
            if (t.npc.traitpure >= 75) {
              t.jadechance -= 1;
            }
            text(' ');
            if (s.arousal <= -16 && t.jadechance <= 2 && t.npc.traitjaded <= 99) {
              html('<br><br>');
              show(t.girlnames, '_girlnames');
              html(' <strong>Jaded Trait Value (+1)</strong> has increased! ');
              t.npc.traitjaded += 1;
              text(' ');
            }
            text(' ');
            if (s.hatemod === true) {
              text(' ');
              t.hateran = random(1, 5);
              text(' ');
              if (t.npc.traitsub >= 90) {
                t.hateran += 1;
              }
              text(' ');
              if (s.arousal <= -5 && t.npc.likesadist <= 69 && t.npc.masterlove <= 19) {
                text(' ');
                if (t.hateran <= 2) {
                  t.npc.hate += 1;
                }
                text(' ');
                if (s.arousal <= -20 && t.npc.hate <= 69) {
                  t.npc.hate += 1;
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.action14 === true && s.bondsexrounds === 1) {
            html('<br><br> Where do you want to penetrate her? ');
          }
          text(' ');
          if (s.stampoints <= 0) {
            html("<br><br><strong>You're exhausted and have to rest!</strong> ");
          }
          text(' ');
          if (s.tempstamina <= 0) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(' has fallen unconscious!');
            });
            text(' ');
          }
          text('  ');
          if (s.bondsexrounds >= 3 && s.bondfollower >= 1) {
            html('<br><br>');
            t.nufol = 0;
            for (t.bondf of values(s.npc)) {
              text(' ');
              t.randinc = random(1, 1);
              text('  ');
              if (
                t.bondf.dayblock === 999 &&
                t.bondf.bondage <= 0 &&
                t.bondf.health >= 1 &&
                t.bondf.tempstamina >= 5 &&
                s.bondsexrounds >= 3 &&
                t.bondf.age >= 18
              ) {
                text(' ');
                t.nufol += 1;
                text(' ');
                t.rant = random(1, 10);
                text(' ');
                t.rant2 = random(1, 10);
                text(' ');
                delete t.autodis;
                text(' ');
                if (t.bondf.girlid === 23 && t.npc.girlid === 218) {
                  t.autodis = true;
                }
                text(' ');
                if (t.randinc <= 1) {
                  html(' <strong>Spectator:</strong> ');
                  show(t.bondf.girlname, '_bondf.girlname');
                  text(' ');
                  show(t.bondf.last, '_bondf.last');
                  html('<br><strong>Effect:</strong>   ');
                  if (t.bondf.likesadist <= 9 || t.autodis === true) {
                    html('<div class="red">Disgusted!</div><br>');
                    if (t.bondf.arousal >= -5) {
                      html('<strong>Arousal:</strong> -1.<br>');
                      t.bondf.arousal -= 1;
                    }
                    text(' ');
                    if (t.bondf.masterlove >= 40) {
                      html('<strong>Affection:</strong> -1.<br>');
                      t.bondf.masterlove -= 1;
                    }
                    text(' ');
                    if (t.bondf.willpower >= 15 && t.bondf.afraid <= 7) {
                      text(' ');
                      el('strong', {}, () => {
                        show(t.bondf.girlname, '_bondf.girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text(' ');
                        if (t.bondf.sex === 0) {
                          text(' ');
                          if (t.rant === 1) {
                            text('What the hell... Why are you making me watch this?');
                          }
                          text(' ');
                          if (t.rant === 2) {
                            text('I am not enjoying this, okay?');
                          }
                          text(' ');
                          if (t.rant === 3) {
                            text('Fuck, this is just... wrong.');
                          }
                          text(' ');
                          if (t.rant === 4) {
                            text("Aww, come on. Don't do that to the poor girl. ");
                            if (t.npc.arousal >= 8) {
                              text('She must be faking it.');
                            }
                          }
                          text(' ');
                          if (t.rant === 5) {
                            text('(Shakes her head in disgust)');
                          }
                          text(' ');
                          if (t.rant === 6) {
                            text('(Mumbles) I would never accept getting treated like this.');
                          }
                          text(' ');
                          if (t.rant === 7) {
                            text('(Shakes her head and turns away)');
                          }
                          text(' ');
                          if (t.rant === 8) {
                            if (t.npc.arousal >= 2) {
                              text('Just because the two of you are enjoying yourselves doesn’t mean I am.');
                            } else {
                              text("I've had enough. Please, release the poor girl.");
                            }
                          }
                          text(' ');
                          if (t.rant === 9) {
                            text('Please. This is way too sloppy for my taste.');
                          }
                          text(' ');
                          if (t.rant === 10) {
                            text("I don't understand why I must watch this?");
                          }
                          text(' ');
                        } else {
                          text(' ');
                          if (t.rant === 1) {
                            text('This is not a proper way to make love to a lady.');
                          }
                          text(' ');
                          if (t.rant === 2) {
                            text('(Shakes his head) Whatever happened to wholesome dates and beautiful flowers?');
                          }
                          text(' ');
                          if (t.rant === 3) {
                            text('This is not... right...');
                          }
                          text(' ');
                          if (t.rant === 4) {
                            text('(Shakes his head and mumbles) I prefer good old vanilla sex in a proper bed.');
                          }
                          text(' ');
                          if (t.rant === 5) {
                            text("I think I'm done here. Got other things to do.");
                          }
                          text(' ');
                          if (t.rant === 6) {
                            text('Are you trying to prove yourself, Commander?');
                          }
                          text(' ');
                          if (t.rant === 7) {
                            text('(Mutters and shakes his head)');
                          }
                          text(' ');
                          if (t.rant === 8) {
                            text("I've never understood how someone gets hard by doing things like this.");
                          }
                          text(' ');
                          if (t.rant === 9) {
                            text("Why am I down here? I don't want to watch this.");
                          }
                          text(' ');
                          if (t.rant === 10) {
                            text("This doesn't feel right...");
                          }
                          text(' ');
                        }
                        text(' ');
                      });
                      html('<br><br>');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (
                    t.bondf.likesadist <= 39 &&
                    t.bondf.kind >= 60 &&
                    t.bondf.likesadist >= 10 &&
                    t.autodis !== true
                  ) {
                    html('<div class="red">Displeased!</div><br>');
                    if (t.bondf.masterlove >= 40) {
                      html('<strong>Affection:</strong> -1.<br>');
                      t.bondf.masterlove -= 1;
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.bondf.likesadist <= 39 && t.bondf.kind <= 59 && t.bondf.likesadist >= 10) {
                    html(' Indifferent.<br><br>');
                  }
                  text('  ');
                  if (
                    t.bondf.likesadist <= 39 &&
                    t.bondf.willpower <= 39 &&
                    t.bondf.sex === 0 &&
                    t.npc.arousal <= 2 &&
                    t.bondf.afraid <= 9 &&
                    t.bondf.traitpure >= 25 &&
                    t.bondf.kind >= 10 &&
                    t.rant2 <= 4
                  ) {
                    text(' Watching the session has instilled ');
                    show(t.bondf.girlname, '_bondf.girlname');
                    html(' with <strong>Fear (+1)</strong>! ');
                    t.bondf.afraid += 1;
                    html('<br><br>');
                  }
                  text('  ');
                  if (
                    t.bondf.likesadist <= 39 &&
                    s.bondskill >= 80 &&
                    s.fuckskill >= 80 &&
                    t.rant2 <= 3 &&
                    t.autodis !== true
                  ) {
                    text(' Despite ');
                    if (t.bondf.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' negative attitude toward the spectacle, something primal stirs inside ');
                    show(t.bondf.girlnames, '_bondf.girlnames');
                    text(' body. ');
                    if (t.bondf.sex === 0) {
                      text('Her');
                    } else {
                      text('His');
                    }
                    html(' <strong>Corruption: (+1)</strong> has increased!');
                    t.bondf.likesadist += 1;
                    html('<br><br>');
                  }
                  text('  ');
                  if (t.bondf.likesadist >= 40 && t.bondf.likesadist <= 59 && t.autodis !== true) {
                    html('<div class="green">Aroused!</div><br>');
                    if (t.bondf.arousal <= 8) {
                      html('<strong>Arosual:</strong> +1.<br>');
                      t.bondf.arousal += 1;
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.bondf.likesadist >= 60 && t.autodis !== true) {
                    html('<div class="green">Very aroused!</div><br>');
                    if (t.bondf.arousal <= 13) {
                      html('<strong>Arosual:</strong> +1.<br>');
                      t.bondf.arousal += 1;
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.bondf.likesadist >= 40 && t.autodis !== true) {
                    text(' ');
                    el('strong', {}, () => {
                      show(t.bondf.girlname, '_bondf.girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text(' ');
                      if (t.rant === 1) {
                        text('Oww, yeah. Screw her really good.');
                      }
                      text(' ');
                      if (t.rant === 2) {
                        text('(Genuine smile) ');
                        if (t.bondf.sex === 1) {
                          text('Damn, my shaft is hard as a rock right now.');
                        } else {
                          text('This is making me so wet right now.');
                        }
                      }
                      text(' ');
                      if (t.rant === 3) {
                        text('Mmh... She deserves getting treated like that.');
                      }
                      text(' ');
                      if (t.rant === 4) {
                        text('(Smiles and leans back toward the wall)');
                      }
                      text(' ');
                      if (t.rant === 5) {
                        text('(Moans silently, clearly aroused)');
                      }
                      text(' ');
                      if (t.rant === 6) {
                        text('Yeah. Fuck her really good!');
                      }
                      text(' ');
                      if (t.rant === 7) {
                        text('Damn, this is better than any Ensys unit.');
                      }
                      text(' ');
                      if (t.rant === 8) {
                        text('(Smiles) I could be down here the whole day watching this.');
                      }
                      text(' ');
                      if (t.rant === 9) {
                        text("That's it. Make her feel it!");
                      }
                      text(' ');
                      if (t.rant === 10) {
                        text("(Smiles) Don't leave any of her holes untouched, ");
                        show(t.bondf.callname, '_bondf.callname');
                        text('.');
                      }
                      text(' ');
                    });
                    html('<br><br>');
                  }
                  text(' ');
                  t.humeffect = true;
                  text(' ');
                  t.exeeffect = true;
                  text(' ');
                }
                text('  ');
              }
              text(' ');
            }
            text(' ');
            if (t.nufol >= 1 && t.humeffect === true && s.humiliation <= 13 && s.likesadist <= 39) {
              text(' ');
              show(t.npc.girlnames, '_npc.girlnames');
              text(' ');
              el('strong', {}, () => {
                text('Humiliation (+');
                show(t.nufol, '_nufol');
                text(')');
              });
              text(' has increased! ');
              s.humiliation += t.nufol;
              text(' ');
            }
            text(' ');
            t.exee = random(1, 3);
            text(' ');
            if (
              t.nufol >= 1 &&
              t.exeeffect === true &&
              s.arousal >= 6 &&
              s.likesadist >= 75 &&
              t.npc.traitshame >= 5 &&
              t.exee === 2 &&
              s.happiness >= 75
            ) {
              text(' ');
              show(t.npc.girlnames, '_npc.girlnames');
              html(' <strong>Exhibitionist Trait Value (+1)</strong> has increased! ');
              t.npc.traitshame -= 1;
              text(' ');
            }
            text(' ');
            if (
              t.nufol >= 1 &&
              t.exeeffect === true &&
              s.arousal <= 12 &&
              s.likesadist >= 60 &&
              t.npc.traitshame <= 24 &&
              t.exee === 1
            ) {
              html(' <strong>Exhibition Trait Effect!</strong><br>');
              show(t.npc.girlnames, '_npc.girlnames');
              html(' <strong>Arousal (+1)</strong> has increased! ');
              s.arousal += 1;
              text(' ');
            }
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
            if (s.bondsexrounds === 0) {
              text(' ');
              if (s.bondage !== 3 && t.npc.belted !== 1 && t.npc.belted !== 2) {
                link('Initiate sex', 'Bondsex', () => {
                  s.action14 = true;
                  s.bondsexrounds += 1;
                });
              } else {
                html('<p class="usedpass">Initiate sex</p>');
              }
              text(' ');
              if (s.ballgag === false && s.bondage !== 2 && s.refuse3 === false) {
                link('Initiate oral sex', 'Bondsex', () => {
                  s.action15 = true;
                  s.bondsexrounds += 1;
                });
              } else {
                html('<p class="usedpass">Initiate oral sex</p>');
              }
              text(' ');
              if (t.npc.belted >= 1) {
                text(' ');
                link('remove belt', 'Bondsex', () => {
                  s.beltaway = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.bondsexrounds === 1) {
              text(' ');
              if (s.action14 === true) {
                text(' ');
                if (s.analhook === false) {
                  link('Her ass!', 'Bondsex', () => {
                    s.analnow = true;
                    s.bondsexrounds += 1;
                    s.action14 = false;
                    s.pic = 63;
                  });
                } else {
                  html('<p class="usedpass">Her ass!</p>');
                }
                text(' ');
                link('Her pussy!', 'Bondsex', () => {
                  s.pussynow = true;
                  s.bondsexrounds += 1;
                  s.action14 = false;
                  s.pic = 63;
                });
                text(' ');
              }
              text(' ');
              if (s.action15 === true) {
                text(' ');
                if (s.refuse3 === false) {
                  link('Impale mouth', 'Bondsex', () => {
                    s.oralnow = true;
                    s.bondsexrounds += 1;
                    s.action15 = false;
                    s.pic = 62;
                  });
                }
                text(' ');
                if (s.refuse3 === true && s.oralgag === true) {
                  link('Impale mouth', 'Bondsex', () => {
                    s.oralnow = true;
                    s.bondsexrounds += 1;
                    s.action15 = false;
                    s.pic = 62;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.bondsexrounds >= 2 && s.fuckcount >= 1 && s.stampoints >= 1 && s.tempstamina >= 1) {
              text(' ');
              if (s.pussynow === true || s.analnow === true) {
                text(' ');
                link('Continue', 'Bondsex', () => {
                  s.promisedoral = false;
                  s.action14 = false;
                  s.action15 = false;
                  s.refuse3b = false;
                  s.action1 = true;
                  s.action2 = false;
                  s.actway = 2;
                });
                text(' ');
                link('Continue (Hard!)', 'Bondsex', () => {
                  s.promisedoral = false;
                  s.action14 = false;
                  s.action15 = false;
                  s.refuse3b = false;
                  s.action1 = false;
                  s.action2 = true;
                  s.actway = 3;
                });
                text(' ');
                s.bondsexrounds = 3;
                text(' ');
              }
              text(' ');
              if (s.oralnow === true && s.refuse3 === false) {
                text(' ');
                link('Continue blowjob', 'Bondsex', () => {
                  s.action14 = false;
                  s.action15 = false;
                  s.refuse3b = false;
                  s.action1 = true;
                  s.action2 = false;
                  s.bondsexrounds += 1;
                });
                text(' ');
                link('Deepthroat', 'Bondsex', () => {
                  s.action14 = false;
                  s.action15 = false;
                  s.refuse3b = false;
                  s.action1 = false;
                  s.action2 = true;
                  s.bondsexrounds += 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.fuckcount <= 0 && s.action4 === false) {
              text(' ');
              if (s.analnow === true) {
                text(' ');
                link('Cum in ass!', 'Bondsex', () => {
                  s.action4 = true;
                  s.event1 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.pussynow === true) {
                text(' ');
                link('Cum in pussy!', 'Bondsex', () => {
                  s.action4 = true;
                  s.event2 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.pussynow === true || s.analnow === true) {
                text(' ');
                link('Cum on buttocks', 'Bondsex', () => {
                  s.action4 = true;
                  s.event3 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.oralnow === true) {
                text(' ');
                link('Cum in mouth!', 'Bondsex', () => {
                  s.action4 = true;
                  s.event4 = true;
                });
                text(' ');
                if (s.oralgag === true) {
                  link('Cum in throat!', 'Bondsex', () => {
                    s.action4 = true;
                    s.event4b = true;
                  });
                } else {
                  html('<p class="usedpass">Cum in throat!</p>');
                }
                text(' ');
                link('Cum on face!', 'Bondsex', () => {
                  s.action4 = true;
                  s.event5 = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.tempstamina <= 0 || s.stampoints <= 0) {
              text(' ');
              link('Free girl', 'Interact', () => {
                s.tied = false;
                s.oralgag = false;
                s.gagged = false;
                s.ballgag = false;
                s.bondage = 0;
                s.clamped = false;
                s.analhook = false;
              });
              text(' ');
              link('Leave girl', 'Interact');
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (
              s.bondsexrounds >= 2 &&
              s.fuckcount >= 1 &&
              s.stampoints >= 1 &&
              s.tempstamina >= 1 &&
              s.refuse3 === false
            ) {
              text('  ');
            }
            text(' ');
            if (s.fuckcount >= 1 && s.stampoints >= 1 && s.tempstamina >= 1) {
              text(' ');
              if (s.refuse3b === false) {
                link('Cancel sex', 'Bondagemaster', () => {
                  s.action2 = false;
                  s.action1 = false;
                  s.action14 = false;
                  s.action15 = false;
                  s.action16 = false;
                  s.bondsexrounds = 0;
                  s.oralnow = false;
                  s.analnow = false;
                  s.pussynow = false;
                });
                text(' ');
              } else {
                text(' ');
                link('Cancel sex', 'Bondagemaster', () => {
                  s.action2 = false;
                  s.action1 = false;
                  s.action14 = false;
                  s.action15 = false;
                  s.action16 = false;
                  s.bondsexrounds = 0;
                  s.willpower += 1;
                  s.refuse3b = false;
                  s.oralnow = false;
                  s.analnow = false;
                  s.pussynow = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.hascummed === true && s.stampoints >= 1 && s.tempstamina >= 1) {
              text(' ');
              link('back', 'Bondagemaster', () => {
                s.action1 = false;
                s.action2 = false;
                s.action4 = false;
                s.action14 = false;
                s.action15 = false;
                s.action16 = false;
                s.bondsexrounds = 0;
                s.refuse3b = false;
                s.oralnow = false;
                s.analnow = false;
                s.pussynow = false;
              });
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
      });
    });
  });
}
