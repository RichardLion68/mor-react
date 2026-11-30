// Migrated from Twine passage "SlaveInventory" (tags: no-transition gray menu).
import {
  action,
  capture,
  el,
  goto,
  hovertip,
  html,
  image,
  include,
  link,
  passage,
  random,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'SlaveInventory', tags: ['no-transition', 'gray', 'menu'] };

export default function p_SlaveInventory() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'centerinv' }, () => {
        el('div', { class: 'row' }, () => {
          if (s.otherp === true) {
            text(' ');
            s.asking = 0;
            text(' ');
            delete s.harnessattempt;
            text(' ');
            delete s.nakedattempt;
            text(' ');
            delete s.otherp;
            text(' ');
          }
          include('NewLoad');
          t.rand = random(1, 10);
          if (s.revitaltake === true) {
            text(' ');
            if (t.npc.realage === undefined) {
              text(' ');
              t.npc.realage = t.npc.age;
              text(' ');
            }
            text(' ');
            if (t.npc.revitaluses === undefined) {
              t.npc.revitaluses = 0;
            }
            text(' ');
            if (t.npc.realagedays === undefined) {
              t.npc.realagedays = t.npc.agedays;
            }
            text(' ');
            t.npc.revitaluses += 365;
            text('  ');
            if (t.npc.agedays === 0) {
              t.npc.agedays = 1;
            }
            text(' ');
            delete s.revitaltake;
            text(' ');
          }
          t.nowininv = true;
          if (s.showea === undefined) {
            s.showea = 1;
          }
          if (s.showapp === undefined) {
            s.showapp = 1;
          }
          el('div', { class: 'invtop' }, () => {
            if (s.newweapons === true) {
              text(' ');
              t.owncheck = true;
              text(' ');
            }
            if (t.npc.traitrel === 9 && t.npc.sex === 1) {
              text(' ');
              t.paddonly = true;
              text('  ');
              t.meleeonly = true;
              text(' ');
              s.showea = 2;
              text('  ');
              if (t.npc.girlid === 356) {
                delete t.paddonly;
                delete t.noarmor;
              }
              text(' ');
            }
            if (t.npc.girlid === 49) {
              text(' ');
              t.mecha = 1;
              text(' ');
              t.noarmor = true;
              text(' ');
              s.action = 0;
              text(' ');
            }
            if (t.npc.status === 5) {
              text(' ');
              if (
                t.npc.sex === 0 &&
                t.npc.willpower >= 5 &&
                t.npc.likesadist <= 59 &&
                t.npc.masterlove <= 74 &&
                t.npc.traitperv <= 50
              ) {
                text(' ');
                t.lewdblock = true;
                text(' ');
              }
              text(' ');
            }
            html('<div class="headsign">INFORMATION</div>');
          });
          el('div', { class: 'invtopmid' }, () => {
            el('div', { class: 'headsign uppercase2' }, () => {
              show(s.girlname, '$girlname');
              text(' ');
              if (t.npc.status === 10) {
                show(s.pcLastName, '$pcLastName');
              } else {
                show(t.npc.last, '_npc.last');
              }
              if (setup.raanaUniqueNpcRememberV16136(t.npc) && setup.raanaModuleEnabledV16146('unique_indicator')) {
                html('<span class="raana-unique-star-v16136" title="Unique NPC" aria-label="Unique NPC">★</span>');
              }
            });
          });
          html('<div class="invtop"> <div class="headsign"> EQUIPMENT  </div> </div>');
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'slinleft' }, () => {
            el('div', { class: 'padd30' }, () => {
              if (s.firstinv === undefined) {
                text(' ');
                t.in = 5;
                text(' ');
                el('strong', {}, () => {
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    include('SexDesc');
                    text(' ');
                  });
                  text(' ');
                });
                text(' ');
                if (t.lewdblock === true) {
                  html('<br>');
                  el('div', { class: 'padd10left padd10right' }, () => {
                    el('em', {}, () => {
                      text(' ');
                      el('strong', {}, () => {
                        text(' ');
                        show(t.npc.girlname, '_npc.girlname');
                        text(
                          ' will not accept wearing anything revealing unless her WILLPOWER drops below 5, she is Perverted, her Affection is Loving+ or her Corruption is 60+. ',
                        );
                      });
                      text(' ');
                    });
                  });
                }
                text(' ');
                s.firstinv = true;
                text(' ');
              }
              text(' ');
              if (s.trycha === true) {
                text(' ');
                if (
                  s.willpower <= 19 ||
                  s.likesadist >= 40 ||
                  t.npc.traitsub >= 51 ||
                  t.npc.masterlove >= 75 ||
                  t.npc.afraid >= 4
                ) {
                  html('<br> You place a chastity belt around ');
                  show(s.girlnames, '$girlnames');
                  text(' waist and secure the durasteel lock with your unique key. ');
                  if (t.npc.hate >= 2 || t.npc.scarefactor >= 3 || t.npc.masterlove <= 29) {
                    html('<br><br> She accepts it, although reluctantly.  ');
                  }
                  text(' ');
                  s.belton = 1;
                  text('  ');
                  t.npc.belted = 1;
                  text(' ');
                  s.owncha -= 1;
                  text(' ');
                } else {
                  html('<br><div class="red">FAILED ATTEMPT!</div><br>');
                  show(s.girlname, '$girlname');
                  html(
                    ' refuses to wear a chastity belt. <br><br> One of the following conditions must be met:<br>' +
                      '<div class="tex5px"><br></div><strong>- Affection:</strong> Loving+.<br><strong>' +
                      '- Willpower:</strong> below 20.<br><strong>- Fear:</strong> 4+.<br><strong>- Corruption:</strong>' +
                      ' 40+. <br><br>',
                  );
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (t.rand === 1) {
                      text("I won't wear that. Sorry.");
                    }
                    text(' ');
                    if (t.rand === 2) {
                      text("Why? What were you thinking? I won't wear that.");
                    }
                    text(' ');
                    if (t.rand === 3) {
                      text('No. Looks really uncomfortable.');
                    }
                    text(' ');
                    if (t.rand === 4) {
                      text("No. I don't want to wear that.");
                    }
                    text(' ');
                    if (t.rand === 5) {
                      text('Please, take that thing away.');
                    }
                    text(' ');
                    if (t.rand === 6) {
                      text("You'll have to find someone else to put that on.");
                    }
                    text(' ');
                    if (t.rand === 7) {
                      if (t.npc.girlid === 1) {
                        text("Mr. Robert tried that on me once. Very, very uncomfortable. I can't put it on, sorry.");
                      } else {
                        text("You won't get that thing on me.");
                      }
                    }
                    text(' ');
                    if (t.rand === 8) {
                      text('Not gonna happen.');
                    }
                    text(' ');
                    if (t.rand >= 9) {
                      text("I... Don't think so...");
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                delete s.trycha;
                text(' ');
              }
              text(' ');
              if (s.failedbelt === true) {
                html('<br><div class="red">FAILED ATTEMPT!</div><br>');
                show(t.npc.girlname, '_npc.girlname');
                html(
                  ' refuses to wear a dildo belt. <br><br> One of the following conditions must be met:<br>' +
                    '<div class="tex5px"><br></div><strong>- Affection:</strong> Undying+.<br><strong>' +
                    '- Willpower:</strong> below 15.<br><strong>- Fear:</strong> 6+.<br><strong>- Corruption:</strong>' +
                    ' 60+. <br><br>',
                );
                el('strong', {}, () => {
                  show(t.girlname, '_girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.npc.girlid === 13) {
                    text(' ');
                    if (t.rand === 1) {
                      text('I know about our agreement, but I refuse the wear that thing, Sir.');
                    }
                    text(' ');
                    if (t.rand === 2) {
                      text("This? That's nothing I agreed upon when entering your household.");
                    }
                    text(' ');
                    if (t.rand === 3) {
                      text('Pathetic. I will not wear that thing. I hope you understand.');
                    }
                    text(' ');
                    if (t.rand === 4) {
                      text(
                        'I agreed to have sex with you, wake you up with a blowjob and even share your shower. But this? No, not part of my chores.',
                      );
                    }
                    text(' ');
                    if (t.rand === 5) {
                      text("Sorry, I won't wear that.");
                    }
                    text(' ');
                    if (t.rand === 6) {
                      text('Not going to happen, ');
                      show(s.callname, '$callname');
                      text('. How would I be able to work as a nurse with two rods penetrating me?');
                    }
                    text(' ');
                    if (t.rand === 7) {
                      text("It's better if you put that on a broken sex slave. I am not going to wear it.");
                    }
                    text(' ');
                    if (t.rand >= 8) {
                      text("Wearing that awful thing wasn't part of our agreement. ");
                    }
                    text(' ');
                  } else if (t.npc.willpower <= 39) {
                    text(' ');
                    if (t.rand === 1) {
                      text("Sorry, but... No, I won't. I refuse.");
                    }
                    text(' ');
                    if (t.rand === 2) {
                      text("Please, don't force me to wear that.");
                    }
                    text(' ');
                    if (t.rand === 3) {
                      text('(Shivering voice) I will not put that on, sorry.');
                    }
                    text(' ');
                    if (t.rand === 4) {
                      text('(Shivering voice) Please, no. I... I refuse.');
                    }
                    text(' ');
                    if (t.rand === 5) {
                      text("(Tearful eyes) You can't be serious, ");
                      show(s.callname, '$callname');
                      text(". I won't, okay?");
                    }
                    text(' ');
                    if (t.rand === 6) {
                      text("No... I won't wear that. Please.");
                    }
                    text(' ');
                    if (t.rand === 7) {
                      text('Please, no, that thing would only hurt me.');
                    }
                    text(' ');
                    if (t.rand === 8) {
                      text(
                        "I don't think you understand how it would feel like. Who would ever create such an awful device?",
                      );
                    }
                    text(' ');
                    if (t.rand === 9) {
                      text("No! Please. I won't wear that awful device!");
                    }
                    text(' ');
                    if (t.rand === 10) {
                      text("I... I have to... I refuse. I won't put it on.");
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.rand === 1) {
                      text('(Laughs) No fucking way.');
                    }
                    text(' ');
                    if (t.rand === 2) {
                      text('Are you fucking serious?');
                    }
                    text(' ');
                    if (t.rand === 3) {
                      text("You can't be serious?");
                    }
                    text(' ');
                    if (t.rand === 4) {
                      text("I'm NOT gonna wear that, okay?");
                    }
                    text(' ');
                    if (t.rand === 5) {
                      text('(Laughs) Guys are such perverts. Put that thing away.');
                    }
                    text(' ');
                    if (t.rand === 6) {
                      text("You actually thought I'd wear that?");
                    }
                    text(' ');
                    if (t.rand === 7) {
                      text('(Laughs) Put that awful thing away.');
                    }
                    text(' ');
                    if (t.rand === 8) {
                      text("Are you serious? I'll never wear that.");
                    }
                    text(' ');
                    if (t.rand === 9) {
                      text("Who invented that stupid thing? I'm not putting it on. No way.");
                    }
                    text(' ');
                    if (t.rand === 10) {
                      text("Pervert... (Laughs) You can try, but I won't put it on.");
                    }
                    text(' ');
                  }
                  text(' ');
                });
                text(' ');
                if (t.npc.willpower >= 40 && t.npc.masterlove >= 40) {
                  html('<br><br> Your attempt has decreased ');
                  show(s.girlnames, '$girlnames');
                  html(' <strong>Affection (-1)</strong> toward you! ');
                  s.masterlove -= 1;
                  text(' ');
                }
                text(' ');
                delete s.failedbelt;
                text(' ');
              }
              text(' ');
              if (s.belton >= 1) {
                html('<br>');
                if (s.belton === 1) {
                  text(' ');
                }
                if (s.belton === 2) {
                  text(' ');
                  addmins(6);
                  text(' ');
                  s.daycount += 1;
                  text(' ');
                  if (t.rand <= 2) {
                    text(' ');
                    show(t.girlname, '_girlname');
                    text(
                      ' gives a small nod and bends over at your command, allowing you to insert the dildos into her cavities. After fitting the belt around her waist, you fasten the heavy durasteel lock into place with a sharp metallic click. ',
                    );
                  } else if (t.rand <= 4) {
                    text(' At your command, ');
                    show(t.girlname, '_girlname');
                    text(
                      ' spreads her legs and raises her arms, allowing you to insert the dildos into her cavities before securing the durasteel lock. Only your key, or an explosive device, will now be able to set her free.  ',
                    );
                  } else if (t.rand <= 6) {
                    text(' ');
                    show(t.girlname, '_girlname');
                    text(
                      ' spreads her legs and bends over, allowing you to fit the belt tightly around her waist before inserting the two rubber dildos into her cavities. ',
                    );
                  } else if (t.rand <= 8) {
                    text(' ');
                    show(t.girlname, '_girlname');
                    text(
                      ' draws her breath, bends over and spreads her legs wide apart. You apply some lubricants before pushing the two rubber dildos into her bodily cavities. After fitting the belt around her waist, you secure the durasteel lock and place the key in your pocket. ',
                    );
                  } else {
                    text(' ');
                    show(t.girlname, '_girlname');
                    text(' nods ');
                    if (t.npc.likesadist >= 60) {
                      text('and smiles');
                    }
                    text(
                      ' at your command, places herself next to a chair and bends over, allowing you to insert the rubber dildos into her pussy and ',
                    );
                    if (t.npc.analxp <= 29) {
                      text('tight');
                    }
                    text(
                      ' asshole. After tightening the strap around her waist, you secure the belt and turn the durasteel lock. ',
                    );
                  }
                  text(' ');
                  if (t.npc.virgin === true) {
                    html('<br><br><strong>Virginity state removed!</strong> ');
                    s.virgin = false;
                    text(' ');
                    t.npc.virgin = false;
                    text(' ');
                    s.pussyxp += 1;
                    text(' ');
                    t.npc.pussyxp += 1;
                    text(' ');
                    t.npc.likepussy = t.npc.likesadist;
                    text(' ');
                    s.likepussy = s.likesadist;
                    text(' ');
                  }
                  html('<br><br>');
                  el('strong', {}, () => {
                    show(t.girlname, '_girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (t.npc.likesadist <= 59) {
                      text(' ');
                      t.badbelt = true;
                      text(' ');
                      if (t.npc.willpower <= 14) {
                        text(' ');
                        if (t.rand === 1) {
                          text('Ouch... Thank you... ');
                          show(s.callname, '$callname');
                          text('.');
                        }
                        text(' ');
                        if (t.rand === 2) {
                          text('(');
                          if (t.npc.masterlove >= 60) {
                            text('Smiles');
                          } else {
                            text('Fake smile');
                          }
                          text(') Ooow... I... I love you, ');
                          show(s.callname, '$callname');
                          text('.');
                        }
                        text(' ');
                        if (t.rand === 3) {
                          text("Awww! They're so... big.");
                        }
                        text(' ');
                        if (t.rand === 4) {
                          text('(');
                          if (t.npc.masterlove >= 60) {
                            text('Smiles');
                          } else {
                            text('Fake smile');
                          }
                          text(') I am truly... grateful for the opportunity.');
                        }
                        text(' ');
                        if (t.rand === 5) {
                          text('(Body shivers) I love you so much. Thank you, Sir.');
                        }
                        text(' ');
                        if (t.rand === 6) {
                          text('I am honored to wear such an expensive device, ');
                          show(s.callname, '$callname');
                          text('.');
                        }
                        text(' ');
                        if (t.rand === 7) {
                          text('I will do my best to prove worthy of this device, ');
                          show(s.callname, '$callname');
                          text('.');
                        }
                        text(' ');
                        if (t.rand === 8) {
                          text('I will not disappoint you while wearing this sacred device, ');
                          show(s.callname, '$callname');
                          text('.');
                        }
                        text(' ');
                        if (t.rand === 9) {
                          text('Knowing you placed this... device in me fills me with pride, ');
                          show(s.callname, '$callname');
                          text('.');
                        }
                        text(' ');
                        if (t.rand === 10) {
                          text("It's an... honor to wear it, ");
                          show(s.callname, '$callname');
                          text('.');
                        }
                        text(' ');
                      } else {
                        text(' ');
                        if (t.rand === 1) {
                          text('Ouch! Damn...');
                        }
                        text(' ');
                        if (t.rand === 2) {
                          text('H... How long shall I wear this?');
                        }
                        text(' ');
                        if (t.rand === 3) {
                          text('Aww! Fuck...');
                        }
                        text(' ');
                        if (t.rand === 4) {
                          text(
                            "Damn... It's more than I expected... Please, I won’t have to wear it for long, will I??",
                          );
                        }
                        text(' ');
                        if (t.rand === 5) {
                          text('Please tell me this is only temporary, ');
                          show(s.callname, '$callname');
                          text('...');
                        }
                        text(' ');
                        if (t.rand === 6) {
                          text('Damn... I can feel the weight of it every second...');
                        }
                        text(' ');
                        if (t.rand === 7) {
                          text('(Shivers) I’ll wear it if you insist... just not for too long...');
                        }
                        text(' ');
                        if (t.rand === 8) {
                          text(
                            "Gods... they're bigger than what I expected... You’ll remove it eventually, won’t you?",
                          );
                        }
                        text(' ');
                        if (t.rand === 9) {
                          text("Oow.. No, I don't think I can wear this for very long.");
                        }
                        text(' ');
                        if (t.rand === 10) {
                          text('Ouch! Please! Must I?');
                        }
                        text(' ');
                      }
                      text('  ');
                    } else {
                      text(' ');
                      if (t.rand === 1) {
                        text("MMh... I'm already wet...");
                      }
                      text(' ');
                      if (t.rand === 2) {
                        text("Oh Gods! I'll not be able to accomplish anything today (smiles).");
                      }
                      text(' ');
                      if (t.rand === 3) {
                        text('Damn... I like it already.');
                      }
                      text(' ');
                      if (t.rand === 4) {
                        if (t.npc.likesadist >= 80) {
                          text('OH! Yes. Please, please, allow me to wear this all the time.');
                        } else {
                          text('(Smiles genuinely) Mmh...');
                        }
                      }
                      text(' ');
                      if (t.rand === 5) {
                        text('I want this to become part of me… please let me keep it on, ');
                        show(s.callname, '$callname');
                        text('.');
                      }
                      text(' ');
                      if (t.rand === 6) {
                        text('Damn… I’m kind of liking this more than I should (smiles).');
                      }
                      text(' ');
                      if (t.rand === 7) {
                        text('Oh, yes... I think I’m already getting used to it.');
                      }
                      text(' ');
                      if (t.rand === 8) {
                        text('Mmmh... I could get used to this.');
                      }
                      text(' ');
                      if (t.rand === 9) {
                        text('Ouch! It feels so right.');
                      }
                      text(' ');
                      if (t.rand === 10) {
                        text('(Groans) Oooh... Mmh...');
                      }
                      text(' ');
                    }
                    text(' ');
                  });
                  if (t.badbelt === true) {
                    text(' ');
                    s.masterlove -= 1;
                    text(' ');
                    s.scarefactor += 1;
                    text(' ');
                    t.npc.masterlove -= 1;
                    text(' ');
                    t.npc.scarefactor += 1;
                    text(' ');
                  }
                  html(
                    '<br><br><strong>EFFECTS</strong><br><div class="tex14px"> <strong>-</strong>' +
                      ' Increased anal &amp; pussy wear (especially if active assignment).<br> <strong>-</strong> <strong>' +
                      'Escape risk:</strong> -15.<br> <strong>-</strong> <strong>WILLPOWER:</strong>' +
                      ' -1/day (chance: 15%, if Corruption is below 40).<br> <strong>-</strong> <strong>' +
                      'Humiliation:</strong> up to +3/day based on Corruption.<br> <strong>-</strong>' +
                      ' A 30% chance to increase the <strong>Nymphomaniac trait (+1/day)</strong>' +
                      ' if Corruption is 10+, Arousal is 15+ and Happiness is 40+.<br> <strong>-</strong>' +
                      ' A 30% chance to increase the <strong>Jaded trait (+1/day)</strong> if Corruption is below 10 <em>' +
                      'and if</em> Affection is below Loving. </div>',
                  );
                }
                text(' ');
                s.lock = true;
                text(' ');
                delete s.belton;
                text(' ');
              }
              text(' ');
              include('InvCo');
              text(' ');
              if (s.wpchange === true) {
                text(' ');
                if (s.av_weapon === 'automaticrifle' && s.av_ranged <= 69) {
                  t.rec = true;
                }
                text(' ');
                if (s.av_weapon === 'rifle' && s.av_ranged <= 39) {
                  t.rec = true;
                }
                text(' ');
                if (s.av_weapon === 'shotgun' && s.av_ranged <= 69) {
                  t.rec = true;
                }
                text(' ');
                if (s.av_weapon === 'revolver' && s.av_ranged <= 69) {
                  t.rec = true;
                }
                text(' ');
                if (s.av_weapon === 'automaticrifle' && s.av_ranged <= 69) {
                  t.rec = true;
                }
                text(' ');
                if (s.av_weapon === 'coil' && s.av_ranged <= 69) {
                  t.rec = true;
                }
                text(' ');
                if (s.av_weapon === 'rifle50' && s.av_ranged <= 69) {
                  t.rec = true;
                }
                text(' ');
                if (s.av_weapon === 'minigun' && s.av_str <= 99) {
                  t.heavy = 100;
                }
                text(' ');
                if (s.av_meleeweapon === 'gsword' && s.av_str <= 74) {
                  html('<br><br>');
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(' suffers a Damage penalty while using an equipped Great Sword. ');
                      if (t.sex === 0) {
                        text('Her');
                      } else {
                        text('His');
                      }
                      text(' STRENGTH needs to be 75 or higher to fully utilize this weapon!');
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.av_meleeweapon === 'gaxe' && s.av_str <= 99) {
                  html('<br><br>');
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(' suffers a Damage penalty while using an equipped Great Axe. ');
                      if (t.sex === 0) {
                        text('Her');
                      } else {
                        text('His');
                      }
                      text(' STRENGTH needs to be 100 or higher to fully utilize this weapon!');
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.av_meleeweapon === 'mal' && s.av_str <= 99) {
                  html('<br><br>');
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(' suffers a Damage penalty while using the Sacred Mallet. ');
                      if (t.sex === 0) {
                        text('Her');
                      } else {
                        text('His');
                      }
                      text(' STRENGTH needs to be 100 or higher to fully utilize this weapon!');
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.av_meleeweapon === 'azuk' && s.av_str <= 189) {
                  html('<br><br>');
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(' suffers a Damage penalty while using The Sword of Azuk. ');
                      if (t.sex === 0) {
                        text('Her');
                      } else {
                        text('His');
                      }
                      text(' STRENGTH needs to be 190 or higher to fully utilize this weapon!');
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.av_weapon === 'minigun' && s.av_str <= 99) {
                  html('<br><br>');
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(' suffers a Combat chance penalty while using a Minigun. ');
                      if (t.sex === 0) {
                        text('Her');
                      } else {
                        text('His');
                      }
                      text(' STRENGTH needs to be 100 or higher to fully utilize this weapon!');
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (t.rec === true && t.norec !== true) {
                  html('<br><br>');
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      text(' ');
                      show(s.girlnames, '$girlnames');
                      text(" equipped ranged weapon's RECOIL negatively affects ");
                      if (t.sex === 1) {
                        text('his');
                      } else {
                        text('her');
                      }
                      text(' ability to use it. Increase ');
                      if (t.sex === 1) {
                        text('his');
                      } else {
                        text('her');
                      }
                      text(' Ranged combat skill to negate this effect! ');
                    });
                  });
                  text(' ');
                }
                text(' ');
                if (s.diff >= 3) {
                  t.willnerv = 25;
                } else {
                  t.willnerv = 5;
                }
                text(' ');
                if (t.willnerv > t.npc.willpower && t.npc.ranged <= 79 && t.npc.melee <= 79) {
                  html('<br><br><strong>NOTE!</strong><br>');
                  el('em', {}, () => {
                    show(t.girlname, '_girlname');
                    html(' risks being affected by <strong>battle nervousness</strong> due to ');
                    if (t.npc.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    html(
                      ' lacking combat experience and low WILLPOWER. This effect has a 10% risk of inflicting a -50 chance penalty per turn during combat encounters.  <br>' +
                        '<br> This effect becomes dormant if ',
                    );
                    if (t.npc.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' WILLPOWER reaches ');
                    show(t.willnerv, '_willnerv');
                    text('+ or if either ');
                    if (t.npc.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' Ranged or Melee combat skill reach 80+. ');
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 1 && t.noinfo !== true && s.asking !== 1 && s.asking !== 2) {
                text(' ');
              }
              text(' ');
              if (s.inspect === true && t.blocktext !== true) {
                text(' ');
                t.in = 5;
                text(' ');
                el('em', {}, () => {
                  el('strong', {}, () => {
                    text(' ');
                    include('SexDesc');
                    text(' ');
                  });
                  text(' ');
                });
                text(' ');
              }
            });
            if (s.armorchange === true) {
              text(' ');
              s.armorshow = true;
              text(' ');
              s.take = true;
              text(' ');
              if (s.armor_before === 'padded') {
                s.ownslpadded += 1;
              }
              text(' ');
              if (s.armor_before === 'leather') {
                s.ownslleather += 1;
              }
              text(' ');
              if (s.armor_before === 'hleather') {
                s.ownslhleather += 1;
              }
              text(' ');
              if (s.armor_before === 'combat') {
                s.ownslcombat += 1;
              }
              text(' ');
              if (s.armor_before === 'duraplate') {
                s.ownslduraplate += 1;
              }
              text(' ');
              if (s.armor_before === 'weave') {
                s.ownslweave += 1;
              }
              text(' ');
              if (s.armor_before === 'stealth') {
                s.ownslstealth += 1;
              }
              text(' ');
              if (s.armor_before === 'hulc') {
                s.ownslhulc += 1;
              }
              text(' ');
              if (s.armor_before === 'wega') {
                s.ownslwega += 1;
              }
              text(' ');
              if (s.armor_before === 'aet') {
                s.ownslaet += 1;
              }
              text(' ');
              delete s.armorchange;
              text(' ');
            }
            if (s.wpchange === true) {
              text(' ');
              s.gunready = true;
              text(' ');
              if (s.av_wpbefore === 'crossbow') {
                s.owncrossbow += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'pistol') {
                s.ownpistol += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'rifle') {
                s.ownrifle += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'shotgun') {
                s.ownshotgun += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'automaticrifle') {
                s.ownautorifle += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'revolver') {
                s.ownrevolver += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'coil') {
                s.owncoil += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'plasma') {
                s.ownplasma += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'rifle50') {
                s.own50c += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'prifle') {
                s.ownprifle += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'gl') {
                s.owngl += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'cybercannon') {
                s.owncyber += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'minigun') {
                s.ownminigun += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'neme') {
                s.ownneme += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'r55') {
                s.ownr55 += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'knife') {
                s.ownknife += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'sword') {
                s.ownsword += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'staff') {
                s.ownstaff += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'sledge') {
                s.ownsledge += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'powerkatana') {
                s.ownpowerkatana += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'dualpowerkatana') {
                s.owndualpowerkatana += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'whipstick') {
                s.ownwhipstick += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'gsword') {
                s.owngsword += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'waki') {
                s.ownwaki += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'spear') {
                s.ownspear += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'mal') {
                s.ownmal += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'iceblade') {
                s.owniceblade += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'gaxe') {
                s.owngaxe += 1;
              }
              text(' ');
              if (s.av_wpbefore === 'azuk') {
                s.ownazuk += 1;
              }
              text(' ');
              delete s.wpchange;
              text(' ');
              delete s.av_wpbefore;
              text(' ');
            }
            el('div', { class: 'invbutt' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ulsmall padd20right' }, () => {
                  if (t.kidblock !== true) {
                    text(' ');
                    if (s.breaker === undefined) {
                      text(' ');
                      if (t.sex === 0) {
                        text(' ');
                        if (s.asking !== 1) {
                          text(' ');
                          if (s.naked !== true) {
                            text(' ');
                            if (
                              s.willpower >= 5 &&
                              s.girlid !== 4 &&
                              s.traitnymfo <= 50 &&
                              s.likesadist <= 59 &&
                              s.girlid !== 168 &&
                              t.npc.traitshame >= 25
                            ) {
                              text(' ');
                              link('undress', 'SlaveInventory', () => {
                                s.nakedattempt = true;
                                s.asking = 1;
                              });
                              text(' ');
                            } else {
                              text(' ');
                              link('undress', 'SlaveInventory', () => {
                                s.av_before = s.av_wear;
                                s.getnaked = true;
                                s.stripping = 1;
                              });
                              text(' ');
                            }
                            text(' ');
                          } else {
                            html('<p class="ulsmallused">undress</p>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          link('Continue', 'SlaveInventory', () => {
                            s.asking = 2;
                          });
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      link('Inject!', 'SlaveInventory', () => {
                        s.breaker = 2;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'ulsmall padd20left' }, () => {
                  if (s.breaker === undefined) {
                    text(' ');
                    if (s.asking !== 1) {
                      text(' ');
                      if (s.naked === true && s.inspect !== true && t.sex === 0 && t.blocksex !== true) {
                        text(' ');
                        link('Inspect body', 'SlaveInventory', () => {
                          s.action = 99;
                          s.inspect = true;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        if (t.kidblock !== true && t.sex === 0) {
                          html('<p class="ulsmallused">Inspect body</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (s.action11 === false) {
                        link('Normal', 'SlaveInventory', () => {
                          s.action11 = true;
                        });
                      }
                      text(' ');
                      if (s.action11 === true) {
                        link('Dominant', 'SlaveInventory', () => {
                          s.action11 = false;
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    action('cancel', () => {
                      text(' ');
                      goto('SlaveInventory');
                      text(' ');
                      delete s.breaker;
                      text(' ');
                    });
                    text(' ');
                  }
                });
              });
            });
          });
          el('div', { class: 'slinmiddle' }, () => {
            html('<br>');
            include('SlavePics');
            text(' ');
            if (
              t.npc.raanaFirstTitan === true &&
              t.raanaLaraWardrobeV1693 !== undefined &&
              t.raanaLaraWardrobeV1693 !== ''
            ) {
              text(' ');
              capture(['raanaLaraWardrobeV1693'], () => {
                el(
                  'div',
                  {
                    class: 'raana-lara-random-v1694',
                    style:
                      'display:none;text-align:center;position:absolute;top:0;left:0;width:100%;z-index:6;font-size:12px;',
                  },
                  () => {
                    action('Previous', () => {
                      setup.raanaLaraChangeV1693(t.raanaLaraWardrobeV1693, 'previous');
                    });
                    text('   |   ');
                    action('Reset', () => {
                      setup.raanaLaraChangeV1693(t.raanaLaraWardrobeV1693, 'reset');
                    });
                    text('   |   ');
                    action('Next', () => {
                      setup.raanaLaraChangeV1693(t.raanaLaraWardrobeV1693, 'next');
                    });
                  },
                );
              });
              text(' ');
            }
            html('<div class="tex1px"><br></div>');
            el('div', { class: 'bottominvpic2' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.npc.collared >= 1) {
                    text('  ');
                    hovertip('Wears a collar', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallcollar.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.npc.nipir === 1) {
                    text('  ');
                    hovertip('Pierced nipples', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallnipple.png');
                      text('  ');
                    });
                    text(' ');
                  } else if (t.npc.nipchain === 1) {
                    el('div', { class: 'resholdersmall' }, () => {
                      hovertip('Pierced nipples (chain)', () => {
                        text('             ');
                        image(s.imgpath + 'Butt/smallnipplechains.png');
                        text('         ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.npc.clitpir === 1) {
                    text('  ');
                    hovertip('Pierced clitoris', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallclit.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.npc.topir === 1) {
                    text('  ');
                    hovertip('Pierced tongue', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smalltongue.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.npc.nightblock === 1) {
                    text('  ');
                    hovertip('Small butt plug', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallplug1.png');
                      text('  ');
                    });
                    text('  ');
                  } else if (t.npc.nightblock === 2) {
                    text('  ');
                    hovertip('large butt plug', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallplug2.png');
                      text('  ');
                    });
                    text(' ');
                  } else if (t.npc.nightblock === 3) {
                    text(' ');
                    hovertip('The Goliath (butt plug)', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallplug3.png');
                      text('  ');
                    });
                    text('  ');
                  } else if (t.npc.nightblock === 4) {
                    text(' ');
                    hovertip('embryl butt plug', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallplug4.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.isinevent === true || t.naked !== true) {
                    text(' ');
                    t.noinsp = true;
                    text(' ');
                  }
                  if (t.sex === 1) {
                    t.noinsp = true;
                  }
                  if (s.inspectbody !== true && t.noinsp !== true) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Show closeup', () => {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + 'Butt/inspectsmall.png');
                          },
                          () => {
                            text(' ');
                            goto(passage());
                            text(' ');
                            s.inspectbody = true;
                            text(' ');
                            delete s.armorshowing;
                            text(' ');
                          },
                        );
                        text(' ');
                      });
                    });
                  }
                  text(' ');
                  if (t.noinsp === true) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/inspectsmall.png');
                    });
                  }
                  text(' ');
                  if (s.inspectbody === true && t.noinsp !== true) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Hide closeup', () => {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + 'Butt/inspectsmallon.png');
                          },
                          () => {
                            text(' ');
                            goto(passage());
                            text(' ');
                            delete s.inspectbody;
                            text(' ');
                          },
                        );
                        text(' ');
                      });
                    });
                  }
                });
                if (t.armorwear === 'none') {
                  t.noarmor = true;
                }
                el('div', { class: 'resholdersmall higher padd10right' }, () => {
                  if (t.noarmor !== true && t.build !== 1) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Show armor', () => {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + 'Butt/armorsmall.png');
                          },
                          () => {
                            text(' ');
                            goto(passage());
                            text(' ');
                            s.armorshowing = true;
                            text(' ');
                            t.npc.build = 1;
                            text(' ');
                            delete s.inspectbody;
                            text(' ');
                          },
                        );
                        text(' ');
                      });
                    });
                  }
                  text(' ');
                  if (t.noarmor === true) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/armorsmall.png');
                    });
                  }
                  text(' ');
                  if (t.build === 1 && t.noarmor !== true) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Show civilian clothes', () => {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + 'Butt/armorsmallon.png');
                          },
                          () => {
                            text(' ');
                            goto(passage());
                            text(' ');
                            t.npc.build = 0;
                            text(' ');
                            delete s.armorshowing;
                            text(' ');
                          },
                        );
                        text(' ');
                      });
                    });
                  }
                });
              });
              html('<div class="tex7px"><br></div>');
              el('div', { class: 'row padd10right' }, () => {
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.npc.necklace >= 1) {
                    text('  ');
                    hovertip(
                      () => {
                        text('Necklace (');
                        if (t.npc.necklace === 1) {
                          text('Cheap');
                        } else if (t.npc.necklace === 2) {
                          text('silver');
                        } else if (t.npc.necklace === 3) {
                          text('gold');
                        } else if (t.npc.necklace === 4) {
                          text('diamond');
                        } else if (t.npc.necklace === 5) {
                          text('embryl');
                        }
                        text(')');
                      },
                      () => {
                        text('  ');
                        image(s.imgpath + 'Butt/necklace' + t.npc.necklace + '.png');
                        text('  ');
                      },
                    );
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.something === 1) {
                    text('  ');
                    hovertip('Pierced clitoris', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallclit.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.something === 1) {
                    text('  ');
                    hovertip('Pierced clitoris', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallclit.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.something === 1) {
                    text('  ');
                    hovertip('Pierced clitoris', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallclit.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.something === 1) {
                    text('  ');
                    hovertip('Pierced clitoris', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallclit.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.something === 1) {
                    text('  ');
                    hovertip('Pierced clitoris', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallclit.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.something === 1) {
                    text('  ');
                    hovertip('Pierced clitoris', () => {
                      text('  ');
                      image(s.imgpath + 'Butt/smallclit.png');
                      text('  ');
                    });
                    text('  ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1b.png');
                    });
                  }
                });
              });
            });
            html('<br>');
            el('div', { class: 'storybottom ulvendor' }, () => {
              if (s.cityinv === true) {
                text(' ');
                action('Return', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  delete s.wardrobe;
                  text(' ');
                  delete s.asking;
                  text(' ');
                  delete s.nakedattempt;
                  text(' ');
                  delete s.harnessattempt;
                  text(' ');
                  delete s.harnesstry;
                  text(' ');
                  delete s.armorshow;
                  text(' ');
                  delete s.wpshow;
                  text(' ');
                  delete s.inspect;
                  text(' ');
                  delete s.cityinv;
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                if (s.inspect !== true) {
                  text(' ');
                  action('Return', () => {
                    text(' ');
                    if (s.comesfromfollow !== true) {
                      text(' ');
                      if (s.camefrommenu !== true) {
                        text(' ');
                        if (s.testtroop === undefined) {
                          goto('Interact');
                        } else {
                          goto('TestTroop');
                        }
                        text(' ');
                      } else {
                        text(' ');
                        goto('SMenu2');
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      goto('Followers');
                      text(' ');
                    }
                    text(' ');
                    delete s.wardrobe;
                    text(' ');
                    delete s.asking;
                    text(' ');
                    delete s.nakedattempt;
                    text(' ');
                    delete s.harnessattempt;
                    text(' ');
                    delete s.harnesstry;
                    text(' ');
                    delete s.armorshow;
                    text(' ');
                    delete s.wpshow;
                    text(' ');
                    delete s.inspect;
                    text(' ');
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Back', 'SlaveInventory', () => {
                    s.inspect = false;
                    s.action = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
            });
          });
          html('<br><br>');
          el('div', { class: 'slinleft' }, () => {
            html('<br>');
            el('div', { class: 'written bold tex18px blacklink padd30left' }, () => {
              if (s.action === 1) {
                html(
                  '<div class="row"><div class="invvalue"> </div><div class="invnames">CLOTHES</div>' +
                    '<div class="invvalue tex15px">Beauty</div><div class="invvalue tex15px">Charisma</div></div>',
                );
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'invvalue' }, () => {
                    if (s.av_wear === 'casual') {
                      image(s.imgpath + 'Butt/cloth.png');
                    }
                  });
                  el('div', { class: 'invnames' }, () => {
                    link('Casual wear', 'SlaveInventory', () => {
                      s.av_before = s.av_wear;
                      s.av_wear = 'casual';
                    });
                  });
                  html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                });
                if (t.lewdblock !== true) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      if (s.av_wear === 'undies') {
                        image(s.imgpath + 'Butt/cloth.png');
                      }
                    });
                    el('div', { class: 'invnames' }, () => {
                      link('Underwear', 'SlaveInventory', () => {
                        s.av_before = s.av_wear;
                        s.av_wear = 'undies';
                      });
                    });
                    el('div', { class: 'invvalue' }, () => {
                      if (t.npc.girlid === 17) {
                        text('+2');
                      } else {
                        text('+0');
                      }
                    });
                    html('<div class="invvalue">+0</div>');
                  });
                }
                text(' ');
                if (t.npc.sex === 1 && t.npc.age >= 15 && (s.ownsuit >= 1 || s.av_wear === 'maid')) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      if (s.av_wear === 'maid') {
                        image(s.imgpath + 'Butt/cloth.png');
                      }
                    });
                    el('div', { class: 'invnames' }, () => {
                      link('Formal suit', 'SlaveInventory', () => {
                        s.av_before = s.av_wear;
                        s.av_wear = 'maid';
                        s.ownsuit -= 1;
                      });
                    });
                    html('<div class="invvalue">+2</div><div class="invvalue">+2</div>');
                  });
                }
                text(' ');
                if (t.ischild !== true && t.sex === 0) {
                  text('  ');
                  if (t.kidblock !== true && t.lewdblock !== true) {
                    text('  ');
                    if (s.ownlake >= 1 || s.av_wear === 'lake') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_wear === 'lake') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('Lake bikini', 'SlaveInventory', () => {
                            s.av_before = s.av_wear;
                            s.av_wear = 'lake';
                            s.ownlake -= 1;
                          });
                        });
                        html('<div class="invvalue">+2</div><div class="invvalue">+1</div>');
                      });
                    }
                    text(' ');
                    if (s.ownstring >= 1 || s.av_wear === 'string') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_wear === 'string') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('Latex strap bikini', 'SlaveInventory', () => {
                            s.av_before = s.av_wear;
                            s.av_wear = 'string';
                            s.ownstring -= 1;
                          });
                        });
                        html('<div class="invvalue">+2</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                    if (s.ownlace >= 1 || s.av_wear === 'lace') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_wear === 'lace') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('String bikini', 'SlaveInventory', () => {
                            s.av_before = s.av_wear;
                            s.av_wear = 'lace';
                            s.ownlace -= 1;
                          });
                        });
                        html('<div class="invvalue">+2</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                    if (t.revealing === true || s.av_wear === 'reveal') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_wear === 'reveal') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('Revealing outfit', 'SlaveInventory', () => {
                            s.av_before = s.av_wear;
                            s.av_wear = 'reveal';
                          });
                        });
                        html('<div class="invvalue">+2</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.npc.girlid === 218 || s.av_wear === 'templin') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_wear === 'templin') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Templin dress', 'SlaveInventory', () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'templin';
                          s.templin = true;
                        });
                      });
                      html('<div class="invvalue">+3</div><div class="invvalue">+5</div>');
                    });
                  }
                  text(' ');
                  if (s.owneden >= 1 || s.av_wear === 'eden') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_wear === 'eden') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('New Eden gown', 'SlaveInventory', () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'eden';
                          s.owneden -= 1;
                        });
                      });
                      html('<div class="invvalue">+6</div><div class="invvalue">+8</div>');
                    });
                  }
                  text(' ');
                  if (s.owngown2 >= 1 || s.av_wear === 'formal2') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_wear === 'formal2') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Loin dress', 'SlaveInventory', () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'formal2';
                          s.owngown2 -= 1;
                        });
                      });
                      html('<div class="invvalue">+2</div><div class="invvalue">+5</div>');
                    });
                  }
                  text(' ');
                  if (s.owngown >= 1 || s.av_wear === 'formal') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_wear === 'formal') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Wrap dress', 'SlaveInventory', () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'formal';
                          s.owngown -= 1;
                        });
                      });
                      html('<div class="invvalue">+2</div><div class="invvalue">+5</div>');
                    });
                  }
                  text(' ');
                  if (s.ownholiday >= 1 || s.av_wear === 'holiday') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_wear === 'holiday') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Holiday dress', 'SlaveInventory', () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'holiday';
                          s.ownholiday -= 1;
                        });
                      });
                      html('<div class="invvalue">+2</div><div class="invvalue">+0</div>');
                    });
                  }
                  text(' ');
                  if (t.npc.sex === 0 && t.blocksex !== true && (s.ownriding >= 1 || s.av_wear === 'riding')) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_wear === 'riding') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Training clothes', 'SlaveInventory', () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'riding';
                          s.ownriding -= 1;
                        });
                      });
                      html('<div class="invvalue">+1</div><div class="invvalue">+1</div>');
                    });
                  }
                  text(' ');
                  if (s.ownmaid >= 1 || s.av_wear === 'maid') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_wear === 'maid') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Maid dress', 'SlaveInventory', () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'maid';
                          s.ownmaid -= 1;
                        });
                      });
                      html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                    });
                  }
                  text(' ');
                  if (s.avatarunc !== true && t.kidblock !== true && t.lewdblock !== true && t.blocksex3 !== true) {
                    text(' ');
                    if (s.ownharness >= 1 || s.av_wear === 'harness') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_wear === 'harness') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (
                            s.willpower >= 5 &&
                            s.av_wear !== 'harness' &&
                            s.av_wear !== 'harness2' &&
                            t.npc.traitshame >= 25
                          ) {
                            text(' ');
                            link('Karada', 'SlaveInventory', () => {
                              s.harnessattempt = true;
                              s.asking = 1;
                              s.harnesstry = 1;
                            });
                            text(' ');
                          } else {
                            text(' ');
                            link('Karada', 'SlaveInventory', () => {
                              s.av_before = s.av_wear;
                              s.av_wear = 'harness';
                              s.ownharness -= 1;
                            });
                            text(' ');
                          }
                        });
                        html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                    if (s.ownharness2 >= 1 || s.av_wear === 'harness2') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_wear === 'harness2') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (
                            s.willpower >= 5 &&
                            s.av_wear !== 'harness' &&
                            s.av_wear !== 'harness2' &&
                            t.npc.traitshame >= 25
                          ) {
                            text(' ');
                            link('Training harness', 'SlaveInventory', () => {
                              s.harnessattempt = true;
                              s.asking = 1;
                              s.harnesstry = 2;
                            });
                            text(' ');
                          } else {
                            text(' ');
                            link('Training harness', 'SlaveInventory', () => {
                              s.av_before = s.av_wear;
                              s.av_wear = 'harness2';
                              s.ownharness2 -= 1;
                            });
                            text(' ');
                          }
                        });
                        html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.npc.belted <= 0 || t.npc.belted === undefined) {
                    text(' ');
                    if (s.ownhakusan >= 1 || s.av_wear === 'hakusan') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_wear === 'hakusan') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (
                            s.willpower >= 5 &&
                            s.av_wear !== 'harness' &&
                            s.av_wear !== 'harness2' &&
                            t.npc.traitshame >= 25 &&
                            s.av_wear !== 'hakusan'
                          ) {
                            text(' ');
                            link('Hakusan harness', 'SlaveInventory', () => {
                              s.harnessattempt = true;
                              s.asking = 1;
                              s.harnesstry = 3;
                            });
                            text(' ');
                          } else {
                            text(' ');
                            link('Hakusan harness', 'SlaveInventory', () => {
                              s.av_before = s.av_wear;
                              s.av_wear = 'hakusan';
                              s.ownhakusan -= 1;
                            });
                            text(' ');
                          }
                        });
                        html('<div class="invvalue">+4</div><div class="invvalue">+2</div>');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.ownhakusan >= 1 && t.npc.belted >= 1) {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac"> Hakusan harness </div>' +
                        '<div class="invvalue">+4</div><div class="invvalue">+2</div></div>',
                    );
                  }
                  text(' ');
                }
                text('  ');
                if (t.unique === true || s.av_wear === 'unique') {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      if (s.av_wear === 'unique') {
                        image(s.imgpath + 'Butt/cloth.png');
                      }
                    });
                    el('div', { class: 'invnames' }, () => {
                      link(
                        () => show('' + t.uniquename, '""+_uniquename'),
                        'SlaveInventory',
                        () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'unique';
                        },
                      );
                    });
                    html('<div class="invvalue">+2</div><div class="invvalue">+2</div>');
                  });
                }
                text(' ');
                if (t.unique2 === true || s.av_wear === 'unique2') {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      if (s.av_wear === 'unique2') {
                        image(s.imgpath + 'Butt/cloth.png');
                      }
                    });
                    el('div', { class: 'invnames' }, () => {
                      link(
                        () => show('' + t.uniquename2, '""+_uniquename2'),
                        'SlaveInventory',
                        () => {
                          s.av_before = s.av_wear;
                          s.av_wear = 'unique2';
                        },
                      );
                    });
                    html('<div class="invvalue">+2</div><div class="invvalue">+2</div>');
                  });
                }
                text(' ');
              }
              text('  ');
              if (s.action === 2 || s.inspect === true) {
                text(' ');
                if (s.showapp === 1) {
                  html(
                    '<div class="row"><div class="invvalue"> </div><div class="invnames">ACCESSORIES</div>' +
                      '<div class="invvalue tex15px">Beauty</div><div class="invvalue tex15px">Charisma</div></div>',
                  );
                } else {
                  html(
                    '<div class="row"><div class="invvalue"> </div><div class="invnames">APPLICANTS</div>' +
                      '<div class="invvalue tex15px">Effect</div><div class="invvalue tex15px">Current</div></div>',
                  );
                }
                text(' ');
                if (s.showapp === 1) {
                  text(' ');
                  if (s.ver >= 10830) {
                    text(' ');
                    if (t.npc.nipchain === 0) {
                      text(' ');
                      if (
                        t.npc.status <= 2 ||
                        t.npc.masterlove >= 75 ||
                        t.npc.likesadist >= 40 ||
                        t.npc.willpower <= 4
                      ) {
                        text(' ');
                        if (s.owncollar >= 1 || s.collared >= 1) {
                          el('div', { class: 'row' }, () => {
                            el('div', { class: 'invvalue' }, () => {
                              if (s.collared >= 1) {
                                image(s.imgpath + 'Butt/cloth.png');
                              }
                            });
                            el('div', { class: 'invnames' }, () => {
                              if (s.collared <= 0) {
                                link('Leather collar', 'SlaveInventory', () => {
                                  s.collared = 1;
                                  s.owncollar -= 1;
                                });
                                text(' ');
                              } else {
                                text(' ');
                                link('Remove leather collar', 'SlaveInventory', () => {
                                  s.collared = 0;
                                  s.owncollar += 1;
                                });
                                text(' ');
                              }
                            });
                            html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                          });
                        }
                        text(' ');
                      } else {
                        el('div', { class: 'row' }, () => {
                          html('<div class="invvalue"></div>');
                          hovertip(
                            () => {
                              html(
                                '<center>' +
                                  'NPCs with status Servant or higher will only wear Slave Collars and Butt Plugs if their Corruption is 40+, their willpower is below 5 or if their Affection is Loving+.</center>',
                              );
                            },
                            () => {
                              html('<div class="invnames opac"> Leather collar </div>');
                            },
                          );
                          html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                        });
                      }
                      text('  ');
                    }
                    text(' ');
                    if (t.npc.nipchain === 1) {
                      html(
                        '<div class="row"><div class="invvalue"> </div><div class="invnames opac">' +
                          ' Remove leather collar </div><div class="invvalue">+0</div><div class="invvalue">+0</div></div>',
                      );
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.nipchain === 0) {
                      text(' ');
                      if (s.owncollar >= 1 || s.collared >= 1) {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.collared >= 1) {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            if (s.collared <= 0) {
                              link('Leather collar', 'SlaveInventory', () => {
                                s.collared = 1;
                                s.owncollar -= 1;
                              });
                              text(' ');
                            } else {
                              text(' ');
                              link('Remove leather collar', 'SlaveInventory', () => {
                                s.collared = 0;
                                s.owncollar += 1;
                              });
                              text(' ');
                            }
                          });
                          html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.nipchain === 1) {
                      html(
                        '<div class="row"><div class="invvalue"> </div><div class="invnames opac">' +
                          ' Remove leather collar </div><div class="invvalue">+0</div><div class="invvalue">+0</div></div>',
                      );
                    }
                    text('  ');
                  }
                  text(' ');
                  if (s.ver >= 10830) {
                    text(' ');
                    if (s.ownper1 >= 1 || t.npc.per1 >= 1) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (t.npc.per1 >= 1) {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (s.ownper1 >= 1 && t.npc.per1 <= 0 && t.npc.per2 <= 0) {
                            link('DoMe perfume', 'SlaveInventory', () => {
                              t.npc.per1 = 10;
                              s.ownper1 -= 1;
                            });
                            text(' ');
                          } else {
                            text(' DoMe perfume ');
                            if (t.npc.per2 <= 0) {
                              text('(');
                              show(t.npc.per1, '_npc.per1');
                              text(')');
                            }
                          }
                        });
                        html('<div class="invvalue">+0</div><div class="invvalue">+2</div>');
                      });
                    }
                    text(' ');
                    if (s.ownper2 >= 1 || t.npc.per2 >= 1) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (t.npc.per2 >= 1) {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (s.ownper2 >= 1 && t.npc.per2 <= 0 && t.npc.per1 <= 0) {
                            link("Ra's Blance", 'SlaveInventory', () => {
                              t.npc.per2 = 10;
                              s.ownper2 -= 1;
                            });
                            text(' ');
                          } else {
                            text(" Ra's Blance ");
                            if (t.npc.per1 <= 0) {
                              text('(');
                              show(t.npc.per2, '_npc.per2');
                              text(')');
                            }
                          }
                        });
                        html('<div class="invvalue">+2</div><div class="invvalue">+4</div>');
                      });
                    }
                    text('  ');
                    if (t.npc.topir === 1) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (t.npc.topir === 1) {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('Tongue piercing (-)', 'SlaveInventory', () => {
                            t.npc.topir = 2;
                          });
                        });
                        html('<div class="invvalue">+1</div><div class="invvalue">+1</div>');
                      });
                    }
                    text(' ');
                    if (t.npc.topir === 2) {
                      el('div', { class: 'row' }, () => {
                        html('<div class="invvalue"> </div>');
                        el('div', { class: 'invnames' }, () => {
                          link('Tongue piercing (+)', 'SlaveInventory', () => {
                            t.npc.topir = 1;
                          });
                        });
                        html('<div class="invvalue">+1</div><div class="invvalue">+1</div>');
                      });
                    }
                    text('  ');
                  } else {
                    text(' ');
                    if (s.ownper1 >= 1 || s.av_per1 >= 1) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_per1 >= 1) {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (s.ownper1 >= 1 && s.av_per1 <= 0 && s.av_per2 <= 0) {
                            link('DoMe perfume', 'SlaveInventory', () => {
                              s.av_per1 = 10;
                              s.ownper1 -= 1;
                            });
                            text(' ');
                          } else {
                            text(' DoMe perfume ');
                            if (s.av_per2 <= 0) {
                              text('(');
                              show(s.av_per1, '$av_per1');
                              text(')');
                            }
                          }
                        });
                        html('<div class="invvalue">+0</div><div class="invvalue">+2</div>');
                      });
                    }
                    text(' ');
                    if (s.ownper2 >= 1 || s.av_per2 >= 1) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_per2 >= 1) {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (s.ownper2 >= 1 && s.av_per2 <= 0 && s.av_per1 <= 0) {
                            link("Ra's Blanc", 'SlaveInventory', () => {
                              s.av_per2 = 10;
                              s.ownper2 -= 1;
                            });
                            text(' ');
                          } else {
                            text(" Ra's Blanc ");
                            if (s.av_per1 <= 0) {
                              text('(');
                              show(s.av_per2, '$av_per2');
                              text(')');
                            }
                          }
                        });
                        html('<div class="invvalue">+2</div><div class="invvalue">+4</div>');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.nipir === 1) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.nipir === 1) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Nipple piercings (-)', 'SlaveInventory', () => {
                          s.nipir = 2;
                        });
                      });
                      html('<div class="invvalue">+1</div><div class="invvalue">+0</div>');
                    });
                  }
                  text(' ');
                  if (s.nipir === 2 && t.npc.nipchain === 0 && t.kidblock !== true) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        link('Nipple piercings (+)', 'SlaveInventory', () => {
                          s.nipir = 1;
                        });
                      });
                      html('<div class="invvalue">+1</div><div class="invvalue">+0</div>');
                    });
                  }
                  text(' ');
                  if (t.npc.nipchain === 1 && s.nipir === 2) {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac"> Nipple piercings </div>' +
                        '<div class="invvalue">+1</div><div class="invvalue">+0</div></div>',
                    );
                  }
                  text(' ');
                  if (s.clitpir === 1 && t.kidblock !== true && t.sex === 0) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.clitpir === 1) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('L. body piercings (-)', 'SlaveInventory', () => {
                          s.clitpir = 2;
                          s.bellpir = 2;
                        });
                      });
                      html('<div class="invvalue">+3</div><div class="invvalue">+1</div>');
                    });
                  }
                  text(' ');
                  if (s.clitpir === 2 && t.kidblock !== true && t.sex === 0) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        link('L. body piercings (+)', 'SlaveInventory', () => {
                          s.clitpir = 1;
                          s.bellpir = 1;
                        });
                      });
                      html('<div class="invvalue">+3</div><div class="invvalue">+1</div>');
                    });
                  }
                  text(' ');
                  if (t.kidblock !== true && t.sex === 0 && t.blocksex3 !== true) {
                    text(' ');
                    if (s.ver >= 10830) {
                      text(' ');
                      if (s.ownnipplechains >= 1 || t.npc.nipchain === 1) {
                        text(' ');
                        if (t.npc.nipir === 1 || t.npc.collared === 0) {
                          html(
                            '<div class="row"><div class="invvalue"> </div><div class="invnames opac"> Nipple chains </div>' +
                              '<div class="invvalue">+3</div><div class="invvalue">+0</div></div>',
                          );
                        }
                        text(' ');
                        if (t.npc.nipchain === 0 && t.npc.collared === 1 && s.ownnipplechains >= 1) {
                          text(' ');
                          if (t.npc.nipir === 0 || t.npc.nipir === 2) {
                            el('div', { class: 'row' }, () => {
                              html('<div class="invvalue"> </div>');
                              el('div', { class: 'invnames' }, () => {
                                link('Nipple chains (+)', 'SlaveInventory', () => {
                                  t.npc.nipchain = 1;
                                  s.ownnipplechains -= 1;
                                });
                              });
                              html('<div class="invvalue">+3</div><div class="invvalue">+0</div>');
                            });
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.npc.nipchain === 1) {
                          el('div', { class: 'row' }, () => {
                            el('div', { class: 'invvalue' }, () => {
                              image(s.imgpath + 'Butt/cloth.png');
                            });
                            el('div', { class: 'invnames' }, () => {
                              link('Nipple chains (-)', 'SlaveInventory', () => {
                                t.npc.nipchain = 0;
                                s.ownnipplechains += 1;
                              });
                            });
                            html('<div class="invvalue">+3</div><div class="invvalue">+0</div>');
                          });
                        }
                        text(' ');
                      }
                      text('  ');
                    } else {
                      text(' ');
                      if (s.ownnipplechains >= 1 || s.slav[0] === 1) {
                        text(' ');
                        if (s.nipir === 1 || s.collared === 0) {
                          html(
                            '<div class="row"><div class="invvalue"> </div><div class="invnames opac"> Nipple chains </div>' +
                              '<div class="invvalue">+3</div><div class="invvalue">+0</div></div>',
                          );
                        }
                        text(' ');
                        if (t.npc.nipchain === 0 && s.collared === 1 && s.ownnipplechains >= 1) {
                          text(' ');
                          if (s.nipir === 0 || s.nipir === 2) {
                            el('div', { class: 'row' }, () => {
                              html('<div class="invvalue"> </div>');
                              el('div', { class: 'invnames' }, () => {
                                link('Nipple chains (+)', 'SlaveInventory', () => {
                                  s.slav[0] = 1;
                                  s.ownnipplechains -= 1;
                                });
                              });
                              html('<div class="invvalue">+3</div><div class="invvalue">+0</div>');
                            });
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.npc.nipchain === 1) {
                          el('div', { class: 'row' }, () => {
                            el('div', { class: 'invvalue' }, () => {
                              image(s.imgpath + 'Butt/cloth.png');
                            });
                            el('div', { class: 'invnames' }, () => {
                              link('Nipple chains (-)', 'SlaveInventory', () => {
                                s.slav[0] = 0;
                                s.ownnipplechains += 1;
                              });
                            });
                            html('<div class="invvalue">+3</div><div class="invvalue">+0</div>');
                          });
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.tryingplug <= 2 && t.npc.belted !== 2) {
                    text(' ');
                    t.mercok = false;
                    text(' ');
                    if (t.npc.status === 4) {
                      text(' ');
                      if (t.npc.masterlove >= 75 || t.npc.likesadist >= 40) {
                        t.mercok = true;
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.status === 5) {
                      text(' ');
                      if (t.npc.masterlove >= 75 || t.npc.likesadist >= 80) {
                        t.mercok = true;
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.status >= 6) {
                      text(' ');
                      if (t.npc.masterlove >= 75 || t.npc.likesadist >= 60) {
                        t.mercok = true;
                      }
                      text(' ');
                    }
                    text('  ');
                    if (s.nightblock >= 1) {
                      t.mercok = true;
                    }
                    text(' ');
                    if (t.npc.status <= 3 || t.npc.status === 10) {
                      t.mercok = true;
                    }
                    text(' ');
                    if (t.npc.willpower <= 0) {
                      t.mercok = true;
                    }
                    text(' ');
                    if (t.npc.bondage >= 1) {
                      delete t.mercok;
                    }
                    text(' ');
                    if (
                      s.ownaplug1 >= 1 &&
                      t.kidblock !== true &&
                      t.sex === 0 &&
                      t.mercok === true &&
                      t.blocksex2 !== true
                    ) {
                      text(' ');
                      if (s.nightblock === 0 && s.avatarunc !== true) {
                        el('div', { class: 'row' }, () => {
                          html('<div class="invvalue"> </div>');
                          el('div', { class: 'invnames' }, () => {
                            link('Small butt plug (+)', 'SlaveInventory', () => {
                              s.nightblock = 1;
                              s.ownaplug1 -= 1;
                              s.tryplug = 1;
                            });
                          });
                          html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.nightblock === 1 && t.kidblock !== true) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          image(s.imgpath + 'Butt/cloth.png');
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('Small butt plug (-)', 'SlaveInventory', () => {
                            s.nightblock = 0;
                            s.ownaplug1 += 1;
                            s.plop = true;
                            s.noclick = true;
                          });
                        });
                        html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                    if (
                      s.ownaplug2 >= 1 &&
                      t.kidblock !== true &&
                      t.mercok === true &&
                      t.sex === 0 &&
                      t.blocksex2 !== true
                    ) {
                      text(' ');
                      if (s.nightblock === 0 && s.avatarunc !== true) {
                        el('div', { class: 'row' }, () => {
                          html('<div class="invvalue"> </div>');
                          el('div', { class: 'invnames' }, () => {
                            link('Large butt plug (+)', 'SlaveInventory', () => {
                              s.nightblock = 2;
                              s.ownaplug2 -= 1;
                              s.tryplug = 2;
                            });
                          });
                          html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.nightblock === 2) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          image(s.imgpath + 'Butt/cloth.png');
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('Large butt plug (-)', 'SlaveInventory', () => {
                            s.nightblock = 0;
                            s.ownaplug2 += 1;
                            s.plop = true;
                            s.noclick = true;
                          });
                        });
                        html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                    if (
                      s.ownaplug3 >= 1 &&
                      t.kidblock !== true &&
                      t.mercok === true &&
                      t.sex === 0 &&
                      t.blocksex2 !== true
                    ) {
                      text(' ');
                      if (s.nightblock === 0 && s.avatarunc !== true) {
                        el('div', { class: 'row' }, () => {
                          html('<div class="invvalue"> </div>');
                          el('div', { class: 'invnames' }, () => {
                            link('The Goliath (+)', 'SlaveInventory', () => {
                              s.nightblock = 3;
                              s.ownaplug3 -= 1;
                              s.tryplug = 3;
                            });
                          });
                          html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.nightblock === 3) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          image(s.imgpath + 'Butt/cloth.png');
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('The Goliath (-)', 'SlaveInventory', () => {
                            s.nightblock = 0;
                            s.ownaplug3 += 1;
                            s.plop = true;
                            s.ouch1 = true;
                            s.noclick = true;
                          });
                        });
                        html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                      });
                    }
                    text(' ');
                    if (
                      s.ownaplug4 >= 1 &&
                      t.kidblock !== true &&
                      t.mercok === true &&
                      t.sex === 0 &&
                      t.blocksex2 !== true
                    ) {
                      text(' ');
                      if (s.nightblock === 0 && s.avatarunc !== true) {
                        el('div', { class: 'row' }, () => {
                          html('<div class="invvalue"> </div>');
                          el('div', { class: 'invnames' }, () => {
                            link('Embryl butt plug (+)', 'SlaveInventory', () => {
                              s.nightblock = 4;
                              s.ownaplug4 -= 1;
                              s.tryplug = 4;
                            });
                          });
                          html('<div class="invvalue">(+2)</div><div class="invvalue">(+2)</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.nightblock === 4) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          image(s.imgpath + 'Butt/cloth.png');
                        });
                        el('div', { class: 'invnames' }, () => {
                          link('Embryl butt plug (-)', 'SlaveInventory', () => {
                            s.nightblock = 0;
                            s.ownaplug4 += 1;
                            s.plop = true;
                            s.noclick = true;
                          });
                        });
                        html('<div class="invvalue">(+2)</div><div class="invvalue">(+2)</div>');
                      });
                    }
                    text('  ');
                  }
                  text(' ');
                  if (
                    (s.tryingplug >= 3 &&
                      s.nightblock === 0 &&
                      t.kidblock !== true &&
                      t.mychild !== true &&
                      t.blocksex2 !== true) ||
                    t.npc.belted === 2
                  ) {
                    el('div', { class: 'opac' }, () => {
                      if (s.ownaplug1 >= 1) {
                        html(
                          '<div class="row"><div class="invvalue"> </div><div class="invnames"> Small butt plug </div>' +
                            '<div class="invvalue">+0</div><div class="invvalue">+0</div></div>',
                        );
                      }
                      text(' ');
                      if (s.ownaplug2 >= 1) {
                        html(
                          '<div class="row"><div class="invvalue"> </div><div class="invnames"> Large butt plug </div>' +
                            '<div class="invvalue">+0</div><div class="invvalue">+0</div></div>',
                        );
                      }
                      text(' ');
                      if (s.ownaplug3 >= 1) {
                        html(
                          '<div class="row"><div class="invvalue"> </div><div class="invnames"> The Goliath </div>' +
                            '<div class="invvalue">+0</div><div class="invvalue">+0</div></div>',
                        );
                      }
                      text(' ');
                      if (s.ownaplug4 >= 1) {
                        html(
                          '<div class="row"><div class="invvalue"> </div><div class="invnames"> Embryl butt plug </div>' +
                            '<div class="invvalue">+0</div><div class="invvalue">+0</div></div>',
                        );
                      }
                    });
                  }
                  text(' ');
                  if (t.npc.necklace === undefined) {
                    t.npc.necklace = 0;
                  }
                  text(' ');
                  if (s.ownnecklace3 >= 1 || t.npc.necklace === 3) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (t.npc.necklace === 3) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        if (t.npc.necklace !== 3) {
                          if (t.npc.necklace === 0) {
                            link('Necklace (Gold)', 'SlaveInventory', () => {
                              t.npc.necklace = 3;
                              s.ownnecklace3 -= 1;
                            });
                          } else {
                            html('<div class="opac">Necklace (Gold)</div>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          link('Remove necklace', 'SlaveInventory', () => {
                            t.npc.necklace = 0;
                            s.ownnecklace3 += 1;
                          });
                        }
                      });
                      html('<div class="invvalue">+3</div><div class="invvalue">+3</div>');
                    });
                  }
                  text(' ');
                  if (s.ownnecklace4 >= 1 || t.npc.necklace === 4) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (t.npc.necklace === 4) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        if (t.npc.necklace !== 4) {
                          if (t.npc.necklace === 0) {
                            link('Necklace (Diamond)', 'SlaveInventory', () => {
                              t.npc.necklace = 4;
                              s.ownnecklace4 -= 1;
                            });
                          } else {
                            html('<div class="opac">Necklace (Diamond)</div>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          link('Remove necklace', 'SlaveInventory', () => {
                            t.npc.necklace = 0;
                            s.ownnecklace4 += 1;
                          });
                        }
                      });
                      html('<div class="invvalue">+6</div><div class="invvalue">+6</div>');
                    });
                  }
                  text(' ');
                  if (s.ownnecklace5 >= 1 || t.npc.necklace === 5) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (t.npc.necklace === 5) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        if (t.npc.necklace !== 5) {
                          if (t.npc.necklace === 0) {
                            link('Necklace (Embryl)', 'SlaveInventory', () => {
                              t.npc.necklace = 5;
                              s.ownnecklace5 -= 1;
                              s.embinfo = true;
                            });
                          } else {
                            html('<div class="opac">Necklace (Embryl)</div>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          link('Remove necklace', 'SlaveInventory', () => {
                            t.npc.necklace = 0;
                            s.ownnecklace5 += 1;
                          });
                        }
                      });
                      html('<div class="invvalue">+7</div><div class="invvalue">+7</div>');
                    });
                  }
                  text('  ');
                  if (
                    t.npc.belted !== 2 &&
                    t.npc.age >= 18 &&
                    t.npc.sex === 0 &&
                    (s.owncha >= 1 || t.npc.belted === 1)
                  ) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (t.npc.belted === 1) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        if (t.npc.belted !== 1) {
                          if (t.npc.belted !== 1) {
                            link('Chastity belt', 'SlaveInventory', () => {
                              s.trycha = true;
                            });
                          } else {
                            html('<div class="opac">Chastity belt</div>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          link('Remove chastity belt', 'SlaveInventory', () => {
                            t.npc.belted = 0;
                            s.owncha += 1;
                            s.take = 1;
                          });
                        }
                      });
                      html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                    });
                  }
                  text(' ');
                  if (t.npc.belted === 2 && s.owncha >= 1) {
                    html(
                      '<div class="row"><div class="invvalue"></div><div class="invnames opac"> Chastity belt</div>' +
                        ' <div class="invvalue opac">+0</div><div class="invvalue opac">+0</div></div>',
                    );
                  }
                  text(' ');
                  if (
                    t.npc.belted !== 1 &&
                    t.npc.age >= 18 &&
                    t.npc.sex === 0 &&
                    t.npc.nightblock <= 0 &&
                    (s.owncha2 >= 1 || t.npc.belted === 2)
                  ) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (t.npc.belted === 2) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        if (t.npc.belted !== 2) {
                          if (t.npc.belted !== 2) {
                            if (
                              t.npc.willpower <= 14 ||
                              t.npc.likesadist >= 60 ||
                              t.npc.afraid >= 6 ||
                              t.npc.masterlove >= 110
                            ) {
                              link('Dildo belt', 'SlaveInventory', () => {
                                t.npc.belted = 2;
                                s.owncha2 -= 1;
                                s.belton = 2;
                              });
                            } else {
                              link('Dildo belt', 'SlaveInventory', () => {
                                s.failedbelt = true;
                              });
                            }
                          } else {
                            html('<div class="opac">Dildo belt</div>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          link('Remove dildo belt', 'SlaveInventory', () => {
                            t.npc.belted = 0;
                            s.owncha2 += 1;
                            s.take = 2;
                          });
                        }
                      });
                      html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                    });
                  }
                  text(' ');
                  if (t.npc.belted === 1 && s.owncha2 >= 1 && t.npc.nightblock <= 0) {
                    html(
                      '<div class="row"><div class="invvalue"></div><div class="invnames opac"> Dildo belt</div>' +
                        ' <div class="invvalue opac">+0</div><div class="invvalue opac">+0</div></div>',
                    );
                  }
                  text(' ');
                  if (s.owncha2 >= 1 && t.npc.nightblock >= 1) {
                    html(
                      '<div class="row"><div class="invvalue"></div><div class="invnames opac"> Dildo belt</div>' +
                        ' <div class="invvalue opac">+0</div><div class="invvalue opac">+0</div></div>',
                    );
                  }
                  el('div', { class: 'ul tex14px showea' }, () => {
                    el('center', {}, () => {
                      link('Applicants', 'SlaveInventory', () => {
                        s.showapp = 2;
                      });
                    });
                  });
                }
                text(' ');
                if (s.showapp === 2) {
                  text(' ');
                  if (t.npc.status === 5 || t.npc.ostatus === 5) {
                    text(' ');
                    t.blockmm = true;
                    text(' ');
                  }
                  text(' ');
                  if (t.npc.bondage >= 1 && t.npc.bondage <= 9) {
                    text(' ');
                    delete t.blockmm;
                    text(' ');
                  }
                  text(' ');
                  if (t.npc.girlid === 39) {
                    text(' ');
                    t.blockmm = true;
                    text(' ');
                  }
                  text(' ');
                  if (s.ownbreaker >= 1 && t.blockmm === undefined) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.breaker >= 1) {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Apply Mindmancer', 'SlaveInventory', () => {
                          s.breaker = 1;
                        });
                      });
                      html('<div class="invvalue">-</div><div class="invvalue">-</div>');
                    });
                  } else {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames opac' }, () => {
                        if (t.npc.status === 5 || t.npc.ostatus === 5) {
                          text('Refuses!');
                        } else {
                          text('Empty slot');
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.advocchance === true) {
                    t.ro = random(1, 2);
                    if (t.ro === 1 && s.traitadvoc >= 1) {
                      s.traitadvoc -= 1;
                    }
                    delete s.advocchance;
                  }
                  text(' ');
                  if (s.scarefactor <= 0) {
                    s.scarefactor = 0;
                  }
                  text(' ');
                  if (s.ownadvoc >= 1) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        link('Use elixir of Serenity', 'SlaveInventory', () => {
                          s.ownadvoc -= 1;
                          s.scarefactor -= 2;
                          s.advocchance = true;
                          s.noclick = true;
                          s.take = 1;
                        });
                      });
                      html('<div class="invvalue"><div class="invvalue green">-2</div></div>');
                      el('div', { class: 'invvalue' }, () => {
                        show(s.scarefactor, '$scarefactor');
                      });
                    });
                  } else {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac">Empty slot</div></div>',
                    );
                  }
                  text(' ');
                  if (s.tooklesano === true) {
                    text(' ');
                    if (t.npc.taint <= 65) {
                      t.npc.taint += 8;
                    }
                    text(' ');
                    if (t.npc.likesadist >= 90 || s.likesadist >= 90) {
                      t.npc.likesadist = 90;
                      s.likesadist = 90;
                    }
                    text(' ');
                    delete s.tooklesano;
                    text(' ');
                  }
                  text(' ');
                  if (t.npc.status <= 3 || t.npc.willpower <= 14) {
                    t.lesanook = true;
                  }
                  text(' ');
                  if (t.blocksex === true) {
                    delete t.lesanook;
                  }
                  text(' ');
                  if (s.ownlesano >= 1 && t.lesanook === true && t.npc.likesadist <= 89) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html(
                              '<center><strong>- Effects -</strong></center><li>+30 Corruption (cap: 90).</li><li>+8 Taint.</li>' +
                                '<li>Unconsciousness.</li>',
                            );
                          },
                          () => {
                            text(' ');
                            link('Use elixir of Lesano', 'SlaveInventory', () => {
                              s.ownlesano -= 1;
                              s.likesadist += 30;
                              s.noclick = true;
                              s.take = 1;
                              s.tooklesano = true;
                              s.tempstamina = 0;
                              s.ouch5 = true;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue"><div class="invvalue green">+30</div></div>');
                      el('div', { class: 'invvalue' }, () => {
                        show(s.likesadist, '$likesadist');
                      });
                    });
                  } else {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames opac' }, () => {
                        if (s.ownlesano >= 1) {
                          text('Refuses!');
                        } else {
                          text('Empty slot');
                        }
                      });
                    });
                  }
                  text(' ');
                  if (t.npc.willpower >= 20) {
                    text(' ');
                    if (t.npc.status === 5 || t.npc.ostatus === 5) {
                      t.stat5 = true;
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.owngale >= 1 && t.stat5 !== true) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html(
                              '<center><strong>- Effects -</strong></center><li>+2 Happiness.</li><li>' +
                                '-1 Willpower (33% chance, down to 19).</li>',
                            );
                          },
                          () => {
                            text(' ');
                            link('Use Raikan Gale', 'SlaveInventory', () => {
                              s.owngale -= 1;
                              s.happiness += 2;
                              s.galechance = true;
                              s.noclick = true;
                              s.take = 1;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue"><div class="invvalue green">+2</div></div>');
                      el('div', { class: 'invvalue' }, () => {
                        show(s.happiness, '$happiness');
                      });
                    });
                  } else {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames opac' }, () => {
                        if (t.stat5 === true) {
                          text('Refuses!');
                        } else {
                          text('Empty slot');
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.ownneura >= 1 && t.stat5 !== true) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        link('Use NeuraClean', 'SlaveInventory', () => {
                          s.ownneura -= 1;
                          t.npc.happiness -= 5;
                          s.noclick = true;
                          s.coffeesip = true;
                          t.npc.traitadvoc = 0;
                          t.npc.traitfem = 0;
                          t.npc.traitdaddy = 0;
                          t.npc.traitpure = 50;
                          t.npc.traitnymfo = 0;
                          t.npc.traitoralfix = 0;
                          t.npc.traitvanilla = 0;
                          t.npc.traitshame = 50;
                          t.npc.traitsub = 0;
                          t.npc.traitsize = 0;
                          t.npc.traitperv = 0;
                          t.npc.traitfrigid = 0;
                          t.npc.traitdom = 0;
                          t.npc.traitextro = 30;
                          t.npc.traitperf = 50;
                          t.npc.traitjaded = 0;
                          t.npc.traitnerd = 0;
                          t.npc.traitaggro = 50;
                          t.npc.traitmat = 0;
                          t.npc.traitstarlet = 0;
                          t.npc.traitsweet = 50;
                          t.npc.traittech = 0;
                          t.npc.traitwork = 0;
                          t.npc.traitwild = 0;
                          t.npc.traitatt = 0;
                          t.npc.traitacti = 0;
                          t.npc.traitsu = 50;
                          t.npc.traitbrat = 0;
                          t.npc.traitjester = 0;
                          s.nodel = true;
                        });
                      });
                      el('div', { class: 'invvalue' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          hovertip(
                            () => {
                              html(
                                '<center><strong>- Effects -</strong></center><li>-5 Happiness.</li><li>Removes Advocate trait.</li>' +
                                  '<li>Removes Feminist trait.</li><li>Removes Daddy issues trait.</li><li>Removes Pure trait.</li><li>' +
                                  'Removes Nymphomaniac trait.</li><li>Removes Oral fixation trait.</li><li>Removes Vanilla trait.</li>' +
                                  '<li>Removes Shamefast trait.</li><li>Removes Exhibitionist trait.</li><li>' +
                                  'Removes Submissive trait.</li><li>Removes Superficial trait.</li><li>Removes Sizequeen trait.</li>' +
                                  '<li>Removes Perverted trait.</li><li>Removes Frigid trait.</li><li>Removes Dominant trait.</li><li>' +
                                  'Removes Extroverted trait.</li><li>Removes Sloppy trait.</li><li>Removes Bratty trait.</li><li>' +
                                  'Removes Perfectionist trait.</li><li>Removes Jaded trait.</li><li>Removes Jester trait.</li><li>' +
                                  'Removes Nerd trait.</li><li>Removes Bloodthirsty trait.</li><li>Removes Materialistic trait.</li>' +
                                  '<li>Removes Starlet trait.</li><li>Removes Sweet tooth trait.</li><li>Removes Techie trait.</li><li>' +
                                  'Removes Workaholic trait.</li><li>Removes Wild-born trait.</li><li>' +
                                  'Removes Attention-whore trait.</li><li>Removes Activist trait.</li>',
                              );
                            },
                            () => {
                              html('<div class="red">Spec.</div>');
                            },
                          );
                        });
                      });
                      el('div', { class: 'invvalue' }, () => {
                        show(s.ownneura, '$ownneura');
                      });
                    });
                  } else {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames opac' }, () => {
                        if (t.stat5 === true) {
                          text('Refuses!');
                        } else {
                          text('Empty slot');
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.ownhaze >= 1 && t.stat5 !== true) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html(
                              '<center><strong>- Effects -</strong></center><li>-2 Happiness.</li><li>-2 Willpower.</li>',
                            );
                          },
                          () => {
                            text(' ');
                            link('Use Haze pill', 'SlaveInventory', () => {
                              s.ownhaze -= 1;
                              s.happiness -= 1;
                              s.willpower -= 2;
                              s.noclick = true;
                              s.take = 1;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue"><div class="invvalue green">-2</div></div>');
                      el('div', { class: 'invvalue' }, () => {
                        show(s.willpower, '$willpower');
                      });
                    });
                  } else {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames opac' }, () => {
                        if (t.stat5 === true) {
                          text('Refuses!');
                        } else {
                          text('Empty slot');
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.ownyouth >= 1 && t.npc.age >= 18) {
                    t.birth = 365;
                    t.birth -= t.npc.agedays;
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html('<center><strong>- Effects -</strong></center><li>Halts aging for 365 days.</li>');
                          },
                          () => {
                            text(' ');
                            link('Use Revital', 'SlaveInventory', () => {
                              s.ownyouth -= 1;
                              s.revitaltake = true;
                              s.noclick = true;
                              s.take = 1;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue"><div class="invvalue green">-365</div></div>');
                      el('div', { class: 'invvalue' }, () => {
                        if (t.npc.revitaluses >= 1) {
                          show(t.npc.revitaluses, '_npc.revitaluses');
                        } else {
                          text('0');
                        }
                      });
                    });
                  } else {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac">Empty slot</div></div>',
                    );
                  }
                  text(' ');
                  if (s.analwear >= 1 && s.ownointment >= 1 && t.blocksex !== true && t.npc.sex === 0) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html('<center><strong>- Effects -</strong></center><li>-20 anal wear.</li>');
                          },
                          () => {
                            text(' ');
                            link('Use ointment (anal)', 'SlaveInventory', () => {
                              s.analwear -= 20;
                              s.ownointment -= 1;
                              s.stroke = 1;
                              s.noclick = true;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue green">-20</div>');
                      el('div', { class: 'invvalue red' }, () => {
                        show(s.analwear, '$analwear');
                      });
                    });
                  } else {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac">Empty slot</div></div>',
                    );
                  }
                  text(' ');
                  if (s.nipplewear >= 1 && s.ownointment >= 1 && t.blocksex !== true && t.npc.sex === 0) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html('<center><strong>- Effects -</strong></center><li>-20 nipple wear.</li>');
                          },
                          () => {
                            text(' ');
                            link('Use ointment (nipples)', 'SlaveInventory', () => {
                              s.nipplewear -= 20;
                              s.ownointment -= 1;
                              s.stroke = 2;
                              s.noclick = true;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue green">-20</div>');
                      el('div', { class: 'invvalue red' }, () => {
                        show(s.nipplewear, '$nipplewear');
                      });
                    });
                  } else {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac">Empty slot</div></div>',
                    );
                  }
                  text(' ');
                  if (s.oralwear >= 1 && s.ownointment >= 1 && t.blocksex !== true) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html('<center><strong>- Effects -</strong></center><li>-20 oral wear.</li>');
                          },
                          () => {
                            text(' ');
                            link('Use ointment (oral)', 'SlaveInventory', () => {
                              s.oralwear -= 20;
                              s.ownointment -= 1;
                              s.stroke = 3;
                              s.noclick = true;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue green">-20</div>');
                      el('div', { class: 'invvalue red' }, () => {
                        show(s.oralwear, '$oralwear');
                      });
                    });
                  } else {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac">Empty slot</div></div>',
                    );
                  }
                  text(' ');
                  if (s.pussywear >= 1 && s.ownointment >= 1 && t.blocksex !== true && t.npc.sex === 0) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        hovertip(
                          () => {
                            html('<center><strong>- Effects -</strong></center><li>-20 pussy wear.</li>');
                          },
                          () => {
                            text(' ');
                            link('Use ointment (pussy)', 'SlaveInventory', () => {
                              s.pussywear -= 20;
                              s.ownointment -= 1;
                              s.stroke = 4;
                              s.noclick = true;
                            });
                            text(' ');
                          },
                        );
                      });
                      html('<div class="invvalue green">-20</div>');
                      el('div', { class: 'invvalue red' }, () => {
                        show(s.pussywear, '$pussywear');
                      });
                    });
                  } else {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac">Empty slot</div></div>',
                    );
                  }
                  text('  ');
                  if (t.npc.girlid === 11 && s.quest_aria >= 20) {
                    t.convictblock = true;
                  }
                  text(' ');
                  if (setup.raanaLaraCannotDemoteV1699(t.npc)) {
                    t.convictblock = true;
                  }
                  text(' ');
                  if (s.owncondoc >= 1 && t.convictblock !== true && (t.npc.status === 2 || t.npc.status === 3)) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="invvalue"> </div>');
                      el('div', { class: 'invnames' }, () => {
                        link('Contract (convict)', 'SlaveInventory', () => {
                          t.npc.status = 1;
                          s.noclick = true;
                          s.happiness -= 20;
                          t.npc.happiness -= 20;
                          s.write = true;
                          s.docsigned = true;
                          s.owncondoc -= 1;
                        });
                      });
                      html('<div class="invvalue green">0</div><div class="invvalue red">0</div>');
                    });
                  } else {
                    html(
                      '<div class="row"><div class="invvalue"> </div><div class="invnames opac">Empty slot</div></div>',
                    );
                  }
                  el('div', { class: 'ul tex14px showea' }, () => {
                    el('center', {}, () => {
                      link('Accessories', 'SlaveInventory', () => {
                        s.showapp = 1;
                      });
                    });
                  });
                }
                text(' ');
              }
              text('  ');
              if (s.action === 3) {
                text('  ');
                if (s.showea === 1) {
                  html(
                    '<div class="row"><div class="invvalue"> </div><div class="invnames">RANGED WEAPONS</div>' +
                      '<div class="invvalue tex15px">Damage</div><div class="invvalue tex15px">A.P.</div></div>',
                  );
                  if (s.owncrossbow >= 1 || s.av_weapon === 'crossbow') {
                    text(' ');
                    if (
                      s.owncrossbow >= 2 ||
                      s.activeweapon !== 'crossbow' ||
                      s.av_weapon === 'crossbow' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.crossbowok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownpistol >= 1 || s.av_weapon === 'pistol') {
                    text(' ');
                    if (
                      s.ownpistol >= 2 ||
                      s.activeweapon !== 'pistol' ||
                      s.av_weapon === 'pistol' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.pistolok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownrevolver >= 1 || s.av_weapon === 'revolver') {
                    text(' ');
                    if (
                      s.ownrevolver >= 2 ||
                      s.activeweapon !== 'revolver' ||
                      s.av_weapon === 'revolver' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.revolverok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownrifle >= 1 || s.av_weapon === 'rifle') {
                    text(' ');
                    if (
                      s.ownrifle >= 2 ||
                      s.activeweapon !== 'rifle' ||
                      s.av_weapon === 'rifle' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.rifleok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownshotgun >= 1 || s.av_weapon === 'shotgun') {
                    text(' ');
                    if (
                      s.ownshotgun >= 2 ||
                      s.activeweapon !== 'shotgun' ||
                      s.av_weapon === 'shotgun' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.shotgunok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownautorifle >= 1 || s.av_weapon === 'automaticrifle') {
                    text(' ');
                    if (
                      s.ownautorifle >= 2 ||
                      s.activeweapon !== 'automaticrifle' ||
                      s.av_weapon === 'automaticrifle' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.autook = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.owncoil >= 1 || s.av_weapon === 'coil') {
                    text(' ');
                    if (s.owncoil >= 2 || s.activeweapon !== 'coil' || s.av_weapon === 'coil' || t.owncheck === true) {
                      text(' ');
                      t.coilok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownprifle >= 1 || s.av_weapon === 'prifle') {
                    text(' ');
                    if (
                      s.ownprifle >= 2 ||
                      s.activeweapon !== 'prifle' ||
                      s.av_weapon === 'prifle' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.prifleok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.own50c >= 1 || s.av_weapon === 'rifle50') {
                    text(' ');
                    if (
                      s.own50c >= 2 ||
                      s.activeweapon !== 'rifle50' ||
                      s.av_weapon === 'rifle50' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.rifle50ok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownplasma >= 1 || s.av_weapon === 'plasma') {
                    text(' ');
                    if (
                      s.ownplasma >= 2 ||
                      s.activeweapon !== 'plasma' ||
                      s.av_weapon === 'plasma' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.plasmaok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownr55 >= 1 || s.av_weapon === 'r55') {
                    text(' ');
                    if (s.ownr55 >= 2 || s.activeweapon !== 'r55' || s.av_weapon === 'r55' || t.owncheck === true) {
                      text(' ');
                      t.r55ok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.owngl >= 1 || s.av_weapon === 'gl') {
                    text(' ');
                    if (s.owngl >= 2 || s.activeweapon !== 'gl' || s.av_weapon === 'gl' || t.owncheck === true) {
                      text(' ');
                      t.glok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.owncyber >= 1 || s.av_weapon === 'cybercannon') {
                    text(' ');
                    if (
                      s.owncyber >= 2 ||
                      s.activeweapon !== 'cybercannon' ||
                      s.av_weapon === 'cybercannon' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.cyberok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownminigun >= 1 || s.av_weapon === 'minigun') {
                    text(' ');
                    if (
                      s.ownminigun >= 2 ||
                      s.activeweapon !== 'minigun' ||
                      s.av_weapon === 'ownminigun' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.minigunok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownneme >= 1 || s.av_weapon === 'neme') {
                    text(' ');
                    if (s.ownneme >= 2 || s.activeweapon !== 'neme' || s.av_weapon === 'neme' || t.owncheck === true) {
                      text(' ');
                      t.nemeok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (t.girlid === 27) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        image(s.imgpath + 'Butt/cloth.png');
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Coilgun X7', 'SlaveInventory');
                      });
                      html('<div class="invvalue">45+</div><div class="invvalue">Yes</div>');
                    });
                  } else if (t.girlid === 39) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        image(s.imgpath + 'Butt/cloth.png');
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Nemesis SR-C', 'SlaveInventory');
                      });
                      html('<div class="invvalue">63</div><div class="invvalue">No</div>');
                    });
                  } else if (t.girlid === 48) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        image(s.imgpath + 'Butt/cloth.png');
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Minigun', 'SlaveInventory');
                      });
                      html('<div class="invvalue">85*</div><div class="invvalue">No</div>');
                    });
                  } else {
                    text(' ');
                    if (t.crossbowok === true) {
                      text(' ');
                      if (s.owncrossbow >= 1 || s.av_weapon === 'crossbow') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'crossbow') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Crossbow', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'crossbow';
                              s.owncrossbow -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">11/15</div><div class="invvalue">No</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.pistolok === true) {
                      text(' ');
                      if (s.ownpistol >= 1 || s.av_weapon === 'pistol') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'pistol') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Pistol', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'pistol';
                              s.ownpistol -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">15/18</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.revolverok === true) {
                      text(' ');
                      if (s.ownrevolver >= 1 || s.av_weapon === 'revolver') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'revolver') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('.45 Revolver', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'revolver';
                              s.ownrevolver -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">20/32</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.r55ok === true) {
                      text(' ');
                      if (s.ownr55 >= 1 || s.av_weapon === 'r55') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'r55') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('R-55 Revolver', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'r55';
                              s.ownr55 -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">35/45</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.prifleok === true) {
                      text(' ');
                      if (s.ownprifle >= 1 || s.av_weapon === 'prifle') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'prifle') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Pipe gun', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'prifle';
                              s.ownprifle -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">25/15</div><div class="invvalue">No</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.rifleok === true) {
                      text(' ');
                      if (s.ownrifle >= 1 || s.av_weapon === 'rifle') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'rifle') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Rifle', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'rifle';
                              s.ownrifle -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">30/20</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.shotgunok === true) {
                      text(' ');
                      if (s.ownshotgun >= 1 || s.av_weapon === 'shotgun') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'shotgun') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Shotgun', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'shotgun';
                              s.ownshotgun -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">12/26</div><div class="invvalue">No</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.nemeok === true) {
                      text(' ');
                      if (s.ownneme >= 1 || s.av_weapon === 'neme') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'neme') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Nemesis SR-C', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'neme';
                              s.ownneme -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">63</div><div class="invvalue">No</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.autook === true) {
                      text(' ');
                      if (s.ownautorifle >= 1 || s.av_weapon === 'automaticrifle') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'automaticrifle') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Automatic rifle', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'automaticrifle';
                              s.ownautorifle -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">38</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.glok === true) {
                      text(' ');
                      if (s.owngl >= 1 || s.av_weapon === 'gl') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'gl') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Grenade launcher', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'gl';
                              s.owngl -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">62*</div><div class="invvalue">No</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.rifle50ok === true) {
                      text(' ');
                      if (s.own50c >= 1 || s.av_weapon === 'rifle50') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'rifle50') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('.50 cal Rifle', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'rifle50';
                              s.own50c -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">45/30</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.coilok === true) {
                      text(' ');
                      if (s.owncoil >= 1 || s.av_weapon === 'coil') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'coil') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Coilgun', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'coil';
                              s.owncoil -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">45</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.plasmaok === true) {
                      text(' ');
                      if (s.ownplasma >= 1 || s.av_weapon === 'plasma') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'plasma') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Plasma rifle', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'plasma';
                              s.ownplasma -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">60</div><div class="invvalue">No</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.cyberok === true) {
                      text(' ');
                      if (s.owncyber >= 1 || s.av_weapon === 'cybercannon') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'cybercannon') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Cyber cannon', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'cybercannon';
                              s.owncyber -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">96</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.minigunok === true) {
                      text(' ');
                      if (s.ownminigun >= 1 || s.av_weapon === 'minigun') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_weapon === 'minigun') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Minigun', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_weapon;
                              s.av_weapon = 'minigun';
                              s.ownminigun -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">85*</div><div class="invvalue">Yes</div>');
                        });
                      }
                      text(' ');
                    }
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_weapon === 'none') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Unarmed', 'SlaveInventory', () => {
                          s.av_wpbefore = s.av_weapon;
                          s.av_weapon = 'none';
                          s.wpchange = true;
                        });
                      });
                      html('<div class="invvalue">0</div><div class="invvalue">No</div>');
                    });
                  }
                  el('div', { class: 'ul tex14px showea' }, () => {
                    el('center', {}, () => {
                      link('melee weapons', 'SlaveInventory', () => {
                        s.showea = 2;
                      });
                    });
                  });
                }
                text(' ');
                if (s.showea === 2) {
                  html(
                    '<div class="row"><div class="invvalue"> </div><div class="invnames">MELEE WEAPONS</div>' +
                      '<div class="invvalue tex15px">Damage</div><div class="invvalue tex15px">Speed</div></div>',
                  );
                  if (s.ownknife >= 1 || s.av_meleeweapon === 'knife') {
                    text(' ');
                    if (
                      s.ownknife >= 2 ||
                      s.activeweapon !== 'knife' ||
                      s.av_meleeweapon === 'knife' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.knifeok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownsword >= 1 || s.av_meleeweapon === 'sword') {
                    text(' ');
                    if (
                      s.ownsword >= 2 ||
                      s.activeweapon !== 'sword' ||
                      s.av_meleeweapon === 'sword' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.swordok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.owngsword >= 1 || s.av_meleeweapon === 'gsword') {
                    text(' ');
                    if (
                      s.owngsword >= 2 ||
                      s.activeweapon !== 'gsword' ||
                      s.av_meleeweapon === 'gsword' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.gswordok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.owngaxe >= 1 || s.av_meleeweapon === 'gaxe') {
                    text(' ');
                    if (
                      s.owngaxe >= 2 ||
                      s.activeweapon !== 'gaxe' ||
                      s.av_meleeweapon === 'gaxe' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.gaxeok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.owniceblade >= 1 || s.av_meleeweapon === 'iceblade') {
                    text(' ');
                    if (
                      s.owniceblade >= 2 ||
                      s.activeweapon !== 'iceblade' ||
                      s.av_meleeweapon === 'iceblade' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.icebladeok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownstaff >= 1 || s.av_meleeweapon === 'staff') {
                    text(' ');
                    if (
                      s.ownstaff >= 2 ||
                      s.activeweapon !== 'staff' ||
                      s.av_meleeweapon === 'staff' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.staffok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownsledge >= 1 || s.av_meleeweapon === 'sledge') {
                    text(' ');
                    if (
                      s.ownsledge >= 2 ||
                      s.activeweapon !== 'sledge' ||
                      s.av_meleeweapon === 'sledge' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.sledgeok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownwaki >= 1 || s.av_meleeweapon === 'waki') {
                    text(' ');
                    if (
                      s.ownwaki >= 2 ||
                      s.activeweapon !== 'waki' ||
                      s.av_meleeweapon === 'waki' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.wakiok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownmal >= 1 || s.av_meleeweapon === 'mal') {
                    text(' ');
                    if (
                      s.ownmal >= 2 ||
                      s.activeweapon !== 'mal' ||
                      s.av_meleeweapon === 'mal' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.malok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownazuk >= 1 || s.av_meleeweapon === 'azuk') {
                    text(' ');
                    if (
                      s.ownazuk >= 2 ||
                      s.activeweapon !== 'azuk' ||
                      s.av_meleeweapon === 'azuk' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.azukok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownspear >= 1 || s.av_meleeweapon === 'spear') {
                    text(' ');
                    if (
                      s.ownspear >= 2 ||
                      s.activeweapon !== 'spear' ||
                      s.av_meleeweapon === 'spear' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.spearok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownpowerkatana >= 1 || s.av_meleeweapon === 'powerkatana') {
                    text(' ');
                    if (
                      s.ownpowerkatana >= 2 ||
                      s.activeweapon !== 'powerkatana' ||
                      s.av_meleeweapon === 'powerkatana' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.powerkatanaok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (s.ownwhipstick >= 1 || s.av_meleeweapon === 'whipstick') {
                    text(' ');
                    if (
                      s.ownwhipstick >= 2 ||
                      s.activeweapon !== 'whipstick' ||
                      s.av_meleeweapon === 'whipstick' ||
                      t.owncheck === true
                    ) {
                      text(' ');
                      t.whipstickok = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  if (t.girlid === 39) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_meleeweapon === 'iceblade') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Ice Dragon', 'SlaveInventory', () => {
                          s.av_wpbefore = s.av_meleeweapon;
                          s.av_meleeweapon = 'iceblade';
                          s.owniceblade -= 1;
                          s.wpchange = true;
                        });
                      });
                      html('<div class="invvalue">30</div><div class="invvalue">Fast</div>');
                    });
                  } else {
                    text(' ');
                    if (t.knifeok === true) {
                      text(' ');
                      if (s.ownknife >= 1 || s.av_meleeweapon === 'knife') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'knife') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Combat knife', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'knife';
                              s.ownknife -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">7</div><div class="invvalue">Fast</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.swordok === true) {
                      text(' ');
                      if (s.ownsword >= 1 || s.av_meleeweapon === 'sword') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'sword') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Sword', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'sword';
                              s.ownsword -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">13</div><div class="invvalue">Med.</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.gswordok === true) {
                      text(' ');
                      if (s.owngsword >= 1 || s.av_meleeweapon === 'gsword') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'gsword') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Great sword', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'gsword';
                              s.owngsword -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">38</div><div class="invvalue">Slow</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.azukok === true) {
                      text(' ');
                      if (s.ownazuk >= 1 || s.av_meleeweapon === 'azuk') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'azuk') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Sword of Azuk', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'azuk';
                              s.ownazuk -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">50</div><div class="invvalue">Slow</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.gaxeok === true) {
                      text(' ');
                      if (s.owngaxe >= 1 || s.av_meleeweapon === 'gaxe') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'gaxe') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Great axe', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'gaxe';
                              s.owngaxe -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">40</div><div class="invvalue">Slow</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.icebladeok === true) {
                      text(' ');
                      if (s.owniceblade >= 1 || s.av_meleeweapon === 'iceblade') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'iceblade') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Ice Dragon', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'iceblade';
                              s.owniceblade -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">30</div><div class="invvalue">Fast</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.staffok === true) {
                      text(' ');
                      if (s.ownstaff >= 1 || s.av_meleeweapon === 'staff') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'staff') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Combat staff', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'staff';
                              s.ownstaff -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">9</div><div class="invvalue">Med.</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.sledgeok === true) {
                      text(' ');
                      if (s.ownsledge >= 1 || s.av_meleeweapon === 'sledge') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'sledge') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Sledgehammer', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'sledge';
                              s.ownsledge -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">15</div><div class="invvalue">Slow</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.malok === true) {
                      text(' ');
                      if (s.ownmal >= 1 || s.av_meleeweapon === 'mal') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'mal') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Sacred Mallet', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'mal';
                              s.ownmal -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">30/50</div><div class="invvalue">Slow</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.spearok === true) {
                      text(' ');
                      if (s.ownspear >= 1 || s.av_meleeweapon === 'spear') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'spear') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Spear', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'spear';
                              s.ownspear -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">11</div><div class="invvalue">Med.</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.whipstickok === true) {
                      text(' ');
                      if (s.ownwhipstick >= 1 || s.av_meleeweapon === 'whipstick') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'whipstick') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Whipping cane', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'whipstick';
                              s.ownwhipstick -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">5</div><div class="invvalue">Fast</div>');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.powerkatanaok === true) {
                      text(' ');
                      if (s.ownpowerkatana >= 1 || s.av_meleeweapon === 'powerkatana') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'powerkatana') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Power katana', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'powerkatana';
                              s.ownpowerkatana -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">28</div><div class="invvalue">Med.</div>');
                        });
                      }
                      text(' ');
                    }
                    text('   ');
                    if (
                      setup.raanaExpandedEnabledV1677('katana') &&
                      (s.av_meleeweapon === 'dualpowerkatana' || s.owndualpowerkatana >= 1)
                    ) {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'invvalue' }, () => {
                          if (s.av_meleeweapon === 'dualpowerkatana') {
                            image(s.imgpath + 'Butt/cloth.png');
                          }
                        });
                        el('div', { class: 'invnames' }, () => {
                          if (s.av_meleeweapon === 'dualpowerkatana') {
                            text(' Dual Power Katana ');
                          } else if (t.npc.raanaNitojutsu >= 1 && t.npc.dex >= 80) {
                            text(' ');
                            action(
                              'Dual Power Katana',
                              () => {
                                text(' ');
                                s.av_wpbefore = s.av_meleeweapon;
                                text(' ');
                                if (s.av_armorwear === 'duraplate') {
                                  s.ownslduraplate += 1;
                                  s.av_armorwear = 'none';
                                  s.av_soak = 0;
                                }
                                text(' ');
                                if (s.av_armorwear === 'hulc') {
                                  s.ownslhulc += 1;
                                  s.av_armorwear = 'none';
                                  s.av_soak = 0;
                                }
                                text(' ');
                                if (s.av_armorwear === 'wega') {
                                  s.ownslwega += 1;
                                  s.av_armorwear = 'none';
                                  s.av_soak = 0;
                                }
                                text(' ');
                                s.av_meleeweapon = 'dualpowerkatana';
                                text(' ');
                                s.owndualpowerkatana -= 1;
                                text(' ');
                                s.wpchange = true;
                                text(' ');
                              },
                              'SlaveInventory',
                            );
                            text(' ');
                          } else if (t.npc.raanaNitojutsu >= 1) {
                            html(' <span class="opac">Dual Power Katana</span> ');
                          } else {
                            html(' <span class="opac">Dual Power Katana</span> ');
                          }
                        });
                        html('<div class="invvalue">55</div><div class="invvalue">Med.</div>');
                      });
                    }
                    text(' ');
                    if (t.wakiok === true) {
                      text(' ');
                      if (s.ownwaki >= 1 || s.av_meleeweapon === 'waki') {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'invvalue' }, () => {
                            if (s.av_meleeweapon === 'waki') {
                              image(s.imgpath + 'Butt/cloth.png');
                            }
                          });
                          el('div', { class: 'invnames' }, () => {
                            link('Wakizashi', 'SlaveInventory', () => {
                              s.av_wpbefore = s.av_meleeweapon;
                              s.av_meleeweapon = 'waki';
                              s.ownwaki -= 1;
                              s.wpchange = true;
                            });
                          });
                          html('<div class="invvalue">12</div><div class="invvalue">Fast</div>');
                        });
                      }
                      text(' ');
                    }
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_meleeweapon === 'fists') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Fists', 'SlaveInventory', () => {
                          s.av_wpbefore = s.av_meleeweapon;
                          s.av_meleeweapon = 'fists';
                          s.wpchange = true;
                        });
                      });
                      html('<div class="invvalue">2</div><div class="invvalue">Fast</div>');
                    });
                  }
                  el('div', { class: 'ul tex14px showea' }, () => {
                    el('center', {}, () => {
                      link('ranged weapons', 'SlaveInventory', () => {
                        s.showea = 1;
                      });
                    });
                  });
                }
                text(' ');
              }
              text('  ');
              if (s.action === 4) {
                el('div', { class: 'row' }, () => {
                  html('<div class="invvalue"> </div>');
                  el('div', { class: 'invnames' }, () => {
                    text('ARMOR');
                    if (t.mecha >= 1) {
                      text(' (CREW)');
                    }
                  });
                  html('<div class="invvalue tex15px">Soak</div><div class="invvalue tex15px">Dexterity</div>');
                });
                html('<div class="tex10px"><br></div>');
                if (t.girlid === 27) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      image(s.imgpath + 'Butt/cloth.png');
                    });
                    el('div', { class: 'invnames' }, () => {
                      link('W.E.G.A. armor', 'SlaveInventory');
                    });
                    html('<div class="invvalue">43</div><div class="invvalue">-20</div>');
                  });
                } else if (t.girlid === 39) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      image(s.imgpath + 'Butt/cloth.png');
                    });
                    el('div', { class: 'invnames' }, () => {
                      link('Aetheria armor', 'SlaveInventory');
                    });
                    html('<div class="invvalue">25</div>');
                    el('div', { class: 'invvalue' }, () => {
                      hovertip('Stealth effect', () => {
                        text('+60*');
                      });
                    });
                  });
                } else if (t.paddonly === true) {
                  text(' ');
                  if (s.ownslpadded >= 1 || s.av_armorwear === 'padded') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'padded') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Padded dress', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'padded';
                          s.ownslpadded -= 1;
                          s.armorchange = true;
                          s.av_soak = 5;
                        });
                      });
                      html('<div class="invvalue">5</div><div class="invvalue">-2</div>');
                    });
                  }
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      if (s.av_armorwear === 'none') {
                        image(s.imgpath + 'Butt/cloth.png');
                      }
                    });
                    el('div', { class: 'invnames' }, () => {
                      link('None', 'SlaveInventory', () => {
                        s.armor_before = s.av_armorwear;
                        s.av_armorwear = 'none';
                        s.armorchange = true;
                      });
                    });
                    html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                  });
                } else {
                  text(' ');
                  if (s.ownslpadded >= 1 || s.av_armorwear === 'padded') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'padded') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Padded dress', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'padded';
                          s.ownslpadded -= 1;
                          s.armorchange = true;
                          s.av_soak = 5;
                        });
                      });
                      html('<div class="invvalue">5</div><div class="invvalue">-2</div>');
                    });
                  }
                  text(' ');
                  if (s.ownslleather >= 1 || s.av_armorwear === 'leather') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'leather') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Leather armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'leather';
                          s.ownslleather -= 1;
                          s.armorchange = true;
                          s.av_soak = 10;
                        });
                      });
                      html('<div class="invvalue">10</div><div class="invvalue">-8</div>');
                    });
                  }
                  text(' ');
                  if (s.ownslhleather >= 1 || s.av_armorwear === 'hleather') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'hleather') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Heavy leather armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'hleather';
                          s.ownslhleather -= 1;
                          s.armorchange = true;
                          s.av_soak = 14;
                        });
                      });
                      html('<div class="invvalue">14</div><div class="invvalue">-15</div>');
                    });
                  }
                  text(' ');
                  if (s.ownslcombat >= 1 || s.av_armorwear === 'combat') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'combat') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Combat armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'combat';
                          s.ownslcombat -= 1;
                          s.armorchange = true;
                          s.av_soak = 21;
                        });
                      });
                      html('<div class="invvalue">21</div><div class="invvalue">-30</div>');
                    });
                  }
                  text(' ');
                  if (
                    (s.ownslduraplate >= 1 || s.av_armorwear === 'duraplate') &&
                    s.av_meleeweapon !== 'dualpowerkatana'
                  ) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'duraplate') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('DuraPlate armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'duraplate';
                          s.ownslduraplate -= 1;
                          s.armorchange = true;
                          s.av_soak = 35;
                        });
                      });
                      html('<div class="invvalue">35</div><div class="invvalue">-36</div>');
                    });
                  }
                  text(' ');
                  if ((s.ownslhulc >= 1 || s.av_armorwear === 'hulc') && s.av_meleeweapon !== 'dualpowerkatana') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'hulc') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('H.U.L.C. armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'hulc';
                          s.ownslhulc -= 1;
                          s.armorchange = true;
                          s.av_soak = 50;
                        });
                      });
                      html('<div class="invvalue">50</div><div class="invvalue">-25</div>');
                    });
                  }
                  text(' ');
                  if ((s.ownslwega >= 1 || s.av_armorwear === 'wega') && s.av_meleeweapon !== 'dualpowerkatana') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'wega') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('W.E.G.A. armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'wega';
                          s.ownslwega -= 1;
                          s.armorchange = true;
                          s.av_soak = 43;
                        });
                      });
                      html('<div class="invvalue">43</div><div class="invvalue">-20</div>');
                    });
                  }
                  text(' ');
                  if (s.ownslweave >= 1 || s.av_armorwear === 'weave') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'weave') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Combat Weave armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'weave';
                          s.ownslweave -= 1;
                          s.armorchange = true;
                          s.av_soak = 23;
                        });
                      });
                      html('<div class="invvalue">23</div><div class="invvalue">-3</div>');
                    });
                  }
                  text(' ');
                  if (s.ownslstealth >= 1 || s.av_armorwear === 'stealth') {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'invvalue' }, () => {
                        if (s.av_armorwear === 'stealth') {
                          image(s.imgpath + 'Butt/cloth.png');
                        }
                      });
                      el('div', { class: 'invnames' }, () => {
                        link('Stealth armor', 'SlaveInventory', () => {
                          s.armor_before = s.av_armorwear;
                          s.av_armorwear = 'stealth';
                          s.ownslstealth -= 1;
                          s.armorchange = true;
                          s.av_soak = 17;
                        });
                      });
                      html('<div class="invvalue">17</div><div class="invvalue">0</div>');
                    });
                  }
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'invvalue' }, () => {
                      if (s.av_armorwear === 'none') {
                        image(s.imgpath + 'Butt/cloth.png');
                      }
                    });
                    el('div', { class: 'invnames' }, () => {
                      link('None', 'SlaveInventory', () => {
                        s.armor_before = s.av_armorwear;
                        s.av_armorwear = 'none';
                        s.armorchange = true;
                      });
                    });
                    html('<div class="invvalue">+0</div><div class="invvalue">+0</div>');
                  });
                }
                text(' ');
              }
            });
            el('div', { class: 'invbutt2' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ulsmall padd20right' }, () => {
                  if (s.action !== 1 && s.inspect !== true && t.mecha === undefined) {
                    link('Clothes', 'SlaveInventory', () => {
                      s.action = 1;
                      s.armorshow = false;
                      s.otherp = true;
                    });
                  } else {
                    html('<p class="ulsmallused">Clothes</p>');
                  }
                });
                el('div', { class: 'ulsmall padd20left' }, () => {
                  if (s.action !== 2 && s.inspect !== true && t.mecha === undefined) {
                    link('accessories', 'SlaveInventory', () => {
                      s.action = 2;
                      s.otherp = true;
                    });
                  } else {
                    html('<p class="ulsmallused">accessories</p>');
                  }
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ulsmall padd20right' }, () => {
                  if (s.action !== 3 && s.inspect !== true && t.girlid !== 353 && t.mecha === undefined) {
                    link('weapons', 'SlaveInventory', () => {
                      s.action = 3;
                      s.wpshow = true;
                      s.otherp = true;
                    });
                  } else {
                    html('<p class="ulsmallused">weapons</p>');
                  }
                });
                el('div', { class: 'ulsmall padd20left' }, () => {
                  if (s.action !== 4 && s.inspect !== true && t.mecha === undefined) {
                    link('armor', 'SlaveInventory', () => {
                      s.action = 4;
                      s.armorshow = true;
                      s.otherp = true;
                    });
                  } else {
                    html('<p class="ulsmallused">armor</p>');
                  }
                });
              });
            });
          });
        });
      });
    });
  });
  if (s.ver >= 10830) {
    text(' ');
    include('EndExe');
    text(' ');
  }
  text(' ');
  delete s.breaker;
  text(' ');
  include('NewSounds');
  text(' ');
  delete s.stroke;
}
