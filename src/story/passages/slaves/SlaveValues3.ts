// Migrated from Twine passage "SlaveValues3" (tags: nobr).
import {
  action,
  capture,
  el,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  popup,
  print,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';

export const meta = { name: 'SlaveValues3', tags: ['nobr'] };

export default function p_SlaveValues3() {
  if (t.npc.health > t.npc.toughness) {
    t.npc.health = t.npc.toughness;
  }
  include('EscCalc');
  text(' ');
  s.equipped = t.npc.weapon;
  text(' ');
  include('GenComb');
  if (s.statpage === undefined) {
    s.statpage = 1;
  }
  el('div', { class: 'headsign' }, () => {
    el('div', { class: 'uppernocut' }, () => {
      show(t.npc.girlname, '_npc.girlname');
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
  if (t.noswitch !== true) {
    el('div', { class: 'shownum3 lighthover' }, () => {
      if (s.shownum !== true) {
        text(' ');
        imageLink(s.imgpath + 'Butt/changer.png', 'SMenu2', () => {
          s.shownum = true;
        });
        text(' ');
      } else {
        text(' ');
        imageLink(s.imgpath + 'Butt/changer2.png', 'SMenu2', () => {
          s.shownum = false;
        });
        text(' ');
      }
    });
  }
  text(' ');
  if (s.statpage === 1) {
    if (t.av_str <= 15) {
      t.str = 'Feeble';
    }
    if (t.av_str >= 16 && t.av_str <= 29) {
      t.str = 'Weak';
    }
    if (t.av_str >= 30 && t.av_str <= 49) {
      t.str = 'Normal';
    }
    if (t.av_str >= 50 && t.av_str <= 69) {
      t.str = 'Toned';
      if (t.age >= 50) {
        t.str = 'Husky';
      }
    }
    if (t.av_str >= 70 && t.npc.sex === 0) {
      t.str = 'Amazonian';
    }
    if (t.av_str >= 70 && t.npc.str <= 89 && t.npc.sex === 1) {
      t.str = 'Muscular';
    }
    if (t.av_str >= 90 && t.npc.sex === 1) {
      t.str = 'Herculean';
    }
    if (t.maxstamina <= 15) {
      t.stam = 'Meager';
    }
    if (t.maxstamina >= 16 && t.maxstamina <= 29) {
      t.stam = 'Untrained';
    }
    if (t.maxstamina >= 30 && t.maxstamina <= 49) {
      t.stam = 'Normal';
    }
    if (t.maxstamina >= 50 && t.maxstamina <= 69) {
      t.stam = 'Good';
    }
    if (t.maxstamina >= 70) {
      t.stam = 'Inexhaustible';
    }
    if (t.av_dex <= 15) {
      t.dex = 'Handicapped';
    }
    if (t.av_dex >= 16 && t.av_dex <= 29) {
      t.dex = 'Clumsy';
    }
    if (t.av_dex >= 30 && t.av_dex <= 49) {
      t.dex = 'Normal';
    }
    if (t.av_dex >= 50 && t.av_dex <= 69) {
      t.dex = 'Flexible';
    }
    if (t.av_dex >= 70 && t.av_dex <= 89) {
      t.dex = 'Gymnast';
    }
    if (t.av_dex >= 90) {
      t.dex = 'Elite';
    }
    if (t.willpower <= -11) {
      text(' ');
      if (t.npc.sex === 0) {
        text(' ');
        t.will = 'Cum-slave';
        text(' ');
      } else if (t.npc.sex === 1) {
        text(' ');
        t.will = 'Drone';
        text(' ');
      }
      text(' ');
    }
    if (t.willpower >= -10 && t.willpower <= 0) {
      if (s.happiness <= 34) {
        t.will = 'Broken';
      } else {
        t.will = 'Devoted';
      }
    }
    if (t.willpower >= 1 && t.willpower <= 9) {
      t.will = 'Inferior';
    }
    if (t.willpower >= 10 && t.willpower <= 19) {
      t.will = 'Poor';
    }
    if (t.willpower >= 20 && t.willpower <= 29) {
      t.will = 'Weak';
    }
    if (t.willpower >= 30 && t.willpower <= 39) {
      t.will = 'Normal';
    }
    if (t.willpower >= 40 && t.willpower <= 59) {
      t.will = 'Feisty';
    }
    if (t.willpower >= 60 && t.willpower <= 79) {
      t.will = 'Strong';
    }
    if (t.willpower >= 80 && t.willpower <= 89) {
      t.will = 'Adamant';
    }
    if (t.willpower >= 90) {
      t.will = 'Unbreakable';
    }
    if (t.av_int <= 15) {
      t.int = 'Stupid';
    }
    if (t.av_int >= 16 && t.av_int <= 29) {
      t.int = 'Poor';
    }
    if (t.av_int >= 30 && t.av_int <= 49) {
      t.int = 'Normal';
    }
    if (t.av_int >= 50 && t.av_int <= 69) {
      t.int = 'Gifted';
    }
    if (t.av_int >= 70) {
      t.int = 'Genius';
    }
    if (t.discipline <= 10) {
      t.dic = 'Procrastinator';
    }
    if (t.discipline >= 11 && t.discipline <= 39) {
      t.dic = 'Lazy';
    }
    if (t.discipline >= 40 && t.discipline <= 59) {
      t.dic = 'Normal';
    }
    if (t.discipline >= 60 && t.discipline <= 74) {
      t.dic = 'Efficient';
    }
    if (t.discipline >= 75 && t.discipline <= 89) {
      t.dic = 'Military';
    }
    if (t.discipline >= 90) {
      t.dic = 'Gulag';
    }
    if (t.kind <= 10) {
      t.kindy = 'Nasty';
    }
    if (t.kind >= 11 && t.kind <= 39) {
      t.kindy = 'Uncaring';
    }
    if (t.kind >= 40 && t.kind <= 59) {
      t.kindy = 'Normal';
    }
    if (t.kind >= 60 && t.kind <= 74) {
      t.kindy = 'Caring';
    }
    if (t.kind >= 75 && t.kind <= 89) {
      t.kindy = 'Attentive';
    }
    if (t.kind >= 90) {
      t.kindy = 'Motherly';
    }
    if (t.happiness <= 0) {
      t.hap = 'Depressed';
    }
    if (t.happiness <= 9 && t.happiness >= 1) {
      t.hap = 'Miserable';
    }
    if (t.happiness >= 10 && t.happiness <= 19) {
      t.hap = 'Sad';
    }
    if (t.happiness >= 20 && t.happiness <= 34) {
      t.hap = 'Low';
    }
    if (t.happiness >= 35 && t.happiness <= 59) {
      t.hap = 'Normal';
    }
    if (t.happiness >= 60 && t.happiness <= 69) {
      t.hap = 'Happy';
    }
    if (t.happiness >= 70 && t.happiness <= 89) {
      t.hap = 'Amazing';
    }
    if (t.happiness >= 90 && t.happiness <= 110) {
      t.hap = 'Ecstatic';
    }
    if (t.happiness >= 111) {
      t.hap = 'Godly';
    }
    if (t.beauty <= 10) {
      t.bea = 'Ugly';
    }
    if (t.beauty >= 11 && t.beauty <= 39) {
      t.bea = 'Unattractive';
    }
    if (t.beauty >= 40 && t.beauty <= 49) {
      t.bea = 'Plain';
    }
    if (t.beauty >= 50 && t.beauty <= 74) {
      t.bea = 'Pretty';
    }
    if (t.beauty >= 75 && t.beauty <= 89) {
      t.bea = 'Alluring';
    }
    if (t.beauty >= 90 && t.beauty <= 119) {
      t.bea = 'Dazzling';
    }
    if (t.beauty >= 120 && t.beauty <= 199) {
      t.bea = 'Breathtaking';
    }
    if (t.beauty >= 200) {
      if (t.npc.sex === 0) {
        t.bea = 'Goddess';
      } else {
        t.bea = 'Godly';
      }
    }
    if (t.charisma <= 10) {
      t.cha = 'Appalling';
    }
    if (t.charisma >= 11 && t.charisma <= 39) {
      t.cha = 'Boring';
    }
    if (t.charisma >= 40 && t.charisma <= 59) {
      t.cha = 'Normal';
    }
    if (t.charisma >= 60 && t.charisma <= 74) {
      t.cha = 'Likeable';
    }
    if (t.charisma >= 75 && t.charisma <= 89) {
      t.cha = 'Charming';
    }
    if (t.charisma >= 90 && t.charisma <= 119) {
      t.cha = 'Loveable';
    }
    if (t.charisma >= 120) {
      t.cha = 'Fabulous';
    }
    if (t.masterlove <= 4) {
      t.aff = 'Venomous';
    }
    if (t.masterlove >= 5 && t.masterlove <= 9) {
      t.aff = 'Abhorred';
    }
    if (t.masterlove >= 10 && t.masterlove <= 14) {
      t.aff = 'Despising';
    }
    if (t.masterlove >= 15 && t.masterlove <= 19) {
      t.aff = 'Unfriendly';
    }
    if (t.masterlove >= 20 && t.masterlove <= 29) {
      t.aff = 'Uninterested';
    }
    if (t.masterlove >= 30 && t.masterlove <= 49) {
      t.aff = 'Neutral';
    }
    if (t.masterlove >= 50 && t.masterlove <= 59) {
      t.aff = 'Friendly';
    }
    if (t.masterlove >= 60 && t.masterlove <= 74) {
      t.aff = 'Amiable';
    }
    if (t.masterlove >= 75 && t.masterlove <= 89) {
      t.aff = 'Loving';
    }
    if (t.masterlove >= 90 && t.masterlove <= 109) {
      t.aff = 'Soulmate';
    }
    if (t.masterlove >= 110) {
      t.aff = 'Undying';
    }
    if (t.likesadist <= 0 || t.likesadist === 1) {
      t.bdsm = 'Pure';
    }
    if (t.likesadist >= 2 && t.likesadist <= 5) {
      t.bdsm = 'None';
    }
    if (t.likesadist >= 6 && t.likesadist <= 9) {
      t.bdsm = 'Minimal';
    }
    if (t.likesadist >= 10 && t.likesadist <= 19) {
      t.bdsm = 'Neutral';
    }
    if (t.likesadist >= 20 && t.likesadist <= 39) {
      t.bdsm = 'Wavering';
    }
    if (t.likesadist >= 40 && t.likesadist <= 59) {
      t.bdsm = 'Substantial';
    }
    if (t.likesadist >= 60 && t.likesadist <= 79) {
      t.bdsm = 'Large';
    }
    if (t.likesadist >= 80 && t.likesadist <= 99) {
      t.bdsm = 'Massive';
    }
    if (t.likesadist >= 100 && t.likesadist <= 129) {
      t.bdsm = 'Demonic';
    }
    if (t.likesadist >= 130) {
      t.bdsm = 'Unfathomable';
    }
    if (t.traitrel <= 1) {
      t.rel = 'Atheist';
    }
    if (t.traitrel === 2 || t.traitrel === 3) {
      t.rel = 'CTM';
    }
    if (t.traitrel === 4) {
      t.rel = 'Aesir';
    }
    if (t.traitrel === 5) {
      t.rel = 'Christian';
    }
    if (t.traitrel === 6) {
      t.rel = 'Elder Cult';
    }
    if (t.traitrel === 7) {
      t.rel = 'Buddhist';
    }
    if (t.traitrel === 8) {
      t.rel = 'Muslim';
    }
    if (t.traitrel === 9) {
      t.rel = 'Red Tide';
    }
    if (t.traitrel === 10) {
      t.rel = 'Hindu';
    }
    if (t.traitrel === 11) {
      t.rel = 'Dagosa';
    }
    if (t.traitrel === 12) {
      t.rel = 'Hellenist';
    }
    if (t.traitrel === 55) {
      t.rel = 'R. of Adem';
    }
    if (t.traitrel === 66) {
      if (t.npc.raanaFirstTitan === true && t.masterlove >= 20) {
        t.rel = 'The Yellow Queen';
      } else {
        t.rel = 'Unknown';
      }
    }
    if (t.likeoral <= 4) {
      text(' ');
      t.oraldisp = 'Utterly Disgusted';
      text(' ');
    } else if (t.likeoral <= 9) {
      text(' ');
      t.oraldisp = 'Disgusted';
      text(' ');
    } else if (t.likeoral <= 14) {
      text(' ');
      t.oraldisp = 'Loathing';
      text(' ');
    } else if (t.likeoral <= 24) {
      text(' ');
      t.oraldisp = 'Uninterested';
      text(' ');
    } else if (t.likeoral <= 49) {
      text(' ');
      t.oraldisp = 'Neutral';
      text(' ');
    } else if (t.likeoral <= 74) {
      text(' ');
      t.oraldisp = 'curious';
      text(' ');
    } else if (t.likeoral <= 99) {
      text(' ');
      t.oraldisp = 'delighted';
      text(' ');
    } else if (t.likeoral <= 119) {
      text(' ');
      t.oraldisp = 'enraptured';
      text(' ');
    } else {
      text(' ');
      t.oraldisp = 'ecstatic';
      text(' ');
    }
    if (t.likepussy <= 4) {
      text(' ');
      t.pussydisp = 'Utterly Disgusted';
      text(' ');
    } else if (t.likepussy <= 9) {
      text(' ');
      t.pussydisp = 'Disgusted';
      text(' ');
    } else if (t.likepussy <= 14) {
      text(' ');
      t.pussydisp = 'Loathing';
      text(' ');
    } else if (t.likepussy <= 24) {
      text(' ');
      t.pussydisp = 'Uninterested';
      text(' ');
    } else if (t.likepussy <= 49) {
      text(' ');
      t.pussydisp = 'Neutral';
      text(' ');
    } else if (t.likepussy <= 74) {
      text(' ');
      t.pussydisp = 'curious';
      text(' ');
    } else if (t.likepussy <= 99) {
      text(' ');
      t.pussydisp = 'delighted';
      text(' ');
    } else if (t.likepussy <= 119) {
      text(' ');
      t.pussydisp = 'enraptured';
      text(' ');
    } else {
      text(' ');
      t.pussydisp = 'ecstatic';
      text(' ');
    }
    if (t.likeanal <= 4) {
      text(' ');
      t.analdisp = 'Utterly Disgusted';
      text(' ');
    } else if (t.likeanal <= 9) {
      text(' ');
      t.analdisp = 'Disgusted';
      text(' ');
    } else if (t.likeanal <= 14) {
      text(' ');
      t.analdisp = 'Loathing';
      text(' ');
    } else if (t.likeanal <= 24) {
      text(' ');
      t.analdisp = 'Uninterested';
      text(' ');
    } else if (t.likeanal <= 49) {
      text(' ');
      t.analdisp = 'Neutral';
      text(' ');
    } else if (t.likeanal <= 74) {
      text(' ');
      t.analdisp = 'curious';
      text(' ');
    } else if (t.likeanal <= 99) {
      text(' ');
      t.analdisp = 'delighted';
      text(' ');
    } else if (t.likeanal <= 119) {
      text(' ');
      t.analdisp = 'enraptured';
      text(' ');
    } else {
      text(' ');
      t.analdisp = 'ecstatic';
      text(' ');
    }
    t.shownum = true;
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        html('<div class="signvendor">ATTRIBUTES</div>');
        el('div', { class: 'row left padd40left' }, () => {
          html(
            '<div class="nameholder1"> Strength:<br> Dexterity:<br> Intelligence:<br> Willpower:<br>' +
              ' Discipline:<br> Kindness:<br> Happiness:<br> Beauty:<br> Charisma:<br>  Health:<br> Stamina:<br>' +
              ' Affection:<br> </div>',
          );
          if (s.shownum !== true) {
            el('div', { class: 'valueholder' }, () => {
              show(t.str, '_str');
              html('<br>');
              show(t.dex, '_dex');
              html('<br>');
              show(t.int, '_int');
              html('<br>');
              show(t.will, '_will');
              html('<br>');
              show(t.dic, '_dic');
              html('<br>');
              show(t.kindy, '_kindy');
              html('<br>');
              show(t.hap, '_hap');
              html('<br>');
              show(t.bea, '_bea');
              html('<br>');
              show(t.cha, '_cha');
              html('<br>');
              if (t.health >= 10) {
                show(t.health, '_health');
                text('/');
                show(t.toughness, '_toughness');
              }
              if (t.health <= 9) {
                el('div', { class: 'red' }, () => {
                  show(t.health, '_health');
                  text('/');
                  show(t.toughness, '_toughness');
                });
              }
              html('<br>');
              if (t.tempstamina >= 10) {
                show(t.tempstamina, '_tempstamina');
                text('/');
                show(t.maxstamina, '_maxstamina');
              }
              if (t.tempstamina <= 9) {
                el('div', { class: 'red' }, () => {
                  show(t.tempstamina, '_tempstamina');
                  text('/');
                  show(t.maxstamina, '_maxstamina');
                });
              }
              html('<br>');
              show(t.aff, '_aff');
              html('<br>');
            });
          } else {
            el('div', { class: 'valueholder padd40right right' }, () => {
              show(t.av_str, '_av_str');
              html('<br>');
              show(t.av_dex, '_av_dex');
              html('<br>');
              show(t.av_int, '_av_int');
              html('<br>');
              show(t.willpower, '_willpower');
              html('<br>');
              show(t.discipline, '_discipline');
              html('<br>');
              show(t.kind, '_kind');
              html('<br>');
              show(t.happiness, '_happiness');
              html('<br>');
              t.showbe = t.beauty;
              t.showchar = t.charisma;
              if (t.beamod <= 0) {
                show(t.beauty, '_beauty');
              } else {
                el('div', { class: 'green' }, () => {
                  show(t.beauty, '_beauty');
                  text(' (+');
                  show(t.beamod, '_beamod');
                  text(')');
                });
              }
              html('<br>');
              if (t.charmod <= 0) {
                show(t.charisma, '_charisma');
              } else {
                el('div', { class: 'green' }, () => {
                  show(t.charisma, '_charisma');
                  text(' (+');
                  show(t.charmod, '_charmod');
                  text(')');
                });
              }
              html('<br>');
              if (t.health >= 10) {
                show(t.health, '_health');
                text('/');
                show(t.toughness, '_toughness');
              }
              if (t.health <= 9) {
                el('div', { class: 'red' }, () => {
                  show(t.health, '_health');
                  text('/');
                  show(t.toughness, '_toughness');
                });
              }
              html('<br>');
              if (t.tempstamina >= 10) {
                show(t.tempstamina, '_tempstamina');
                text('/');
                show(t.maxstamina, '_maxstamina');
              }
              if (t.tempstamina <= 9) {
                el('div', { class: 'red' }, () => {
                  show(t.tempstamina, '_tempstamina');
                  text('/');
                  show(t.maxstamina, '_maxstamina');
                });
              }
              html('<br>');
              show(t.aff, '_aff');
              html('<br>');
            });
          }
        });
        html('<br>');
        el('div', { class: 'signvendor' }, () => {
          text('STATES ');
          if (s.statespagenpc === 1) {
            text(' (I)');
          } else {
            text('(II)');
          }
        });
        if (s.statespagenpc === undefined) {
          s.statespagenpc = 1;
        }
        if (t.isinmenu === true) {
          el('div', { class: 'stateholdernpc' }, () => {
            el('div', { class: 'row scale70 padd20right' }, () => {
              el('div', { class: 'resholder right' }, () => {
                html('<div class="tex5px"><br></div>');
                if (s.statespagenpc >= 2) {
                  el('div', { class: 'lighthover' }, () => {
                    imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                      s.statespagenpc -= 1;
                    });
                  });
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/carrowleft.png');
                  });
                }
              });
              html('<div class="tex4px"><br></div>');
              el('div', { class: 'resholder left' }, () => {
                html('<div class="tex5px"><br></div>');
                if (s.statespagenpc <= 1) {
                  el('div', { class: 'lighthover' }, () => {
                    imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                      s.statespagenpc += 1;
                    });
                  });
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/carrowright.png');
                  });
                }
              });
            });
          });
        }
        el('div', { class: 'row left padd40left' }, () => {
          el('div', { class: 'nameholder1' }, () => {
            if (s.statespagenpc === 1) {
              text(' ');
              if (t.npc.status <= 2) {
                text('Escape');
              } else {
                text('Withdrawal');
              }
              html(' risk:<br> Hunger:<br> Fear:<br> Respect:<br> Corruption:<br>');
              if (s.shownum !== true) {
                text('Religion:');
              } else {
                text('Devotion:');
              }
              text(' ');
            }
            text(' ');
            if (s.statespagenpc === 2) {
              html(' Humiliation:<br> Anger:<br> Defiance:<br> Pain:<br> Stress:<br> Arousal: ');
            }
          });
          el('div', { class: 'valueholder' }, () => {
            if (s.statespagenpc === 1) {
              text(' ');
              if (s.shownum !== true) {
                text(' ');
                if (t.esc1 >= 10) {
                  el('div', { class: 'red' }, () => {
                    show(t.esc1, '_esc1');
                    text('%');
                  });
                } else {
                  show(t.esc1, '_esc1');
                  text('%');
                }
                html('<br>');
                if (t.hunger >= 86) {
                  html('<div class="red">Glutted!</div>');
                }
                text(' ');
                if (t.hunger >= 70 && t.hunger <= 85) {
                  html('<div class="green">Stuffed</div>');
                }
                text(' ');
                if (t.hunger >= 35 && t.hunger <= 69) {
                  html('<div class="green">Well-fed</div>');
                }
                text(' ');
                if (t.hunger >= 20 && t.hunger <= 34) {
                  text('Peckish');
                }
                text(' ');
                if (t.hunger >= 1 && t.hunger <= 19) {
                  text('Hungry!');
                }
                text(' ');
                if (t.hunger <= 0) {
                  html('<div class="red">Starving!</div>');
                }
                html('<br>');
                show(t.afraid, '_afraid');
                html('/100<br>');
                show(t.npc.respect, '_npc.respect');
                html('<br>');
                show(t.bdsm, '_bdsm');
                html('<br>');
                show(t.rel, '_rel');
                text(' ');
              } else {
                el('div', { class: 'valueholder padd40right right' }, () => {
                  if (t.esc1 >= 10) {
                    el('div', { class: 'red' }, () => {
                      show(t.esc1, '_esc1');
                      text('%');
                    });
                  } else {
                    show(t.esc1, '_esc1');
                    text('%');
                  }
                  html('<br>');
                  if (t.hunger >= 86) {
                    html('<div class="red">Glutted!</div>');
                  }
                  text(' ');
                  if (t.hunger >= 70 && t.hunger <= 85) {
                    html('<div class="green">Stuffed</div>');
                  }
                  text(' ');
                  if (t.hunger >= 35 && t.hunger <= 69) {
                    html('<div class="green">Well-fed</div>');
                  }
                  text(' ');
                  if (t.hunger >= 20 && t.hunger <= 34) {
                    text('Peckish');
                  }
                  text(' ');
                  if (t.hunger >= 1 && t.hunger <= 19) {
                    text('Hungry!');
                  }
                  text(' ');
                  if (t.hunger <= 0) {
                    html('<div class="red">Starving!</div>');
                  }
                  html('<br>');
                  show(t.afraid, '_afraid');
                  html('/100<br>');
                  show(t.npc.respect, '_npc.respect');
                  html('<br>');
                  show(t.likesadist, '_likesadist');
                  html('<br>');
                  show(t.npc.devotion, '_npc.devotion');
                });
              }
              text(' ');
            }
            text(' ');
            if (s.statespagenpc === 2) {
              text(' ');
              if (s.shownum !== true) {
                text(' ');
                show(t.npc.humiliation, '_npc.humiliation');
                html('/15<br>');
                show(t.npc.scarefactor, '_npc.scarefactor');
                html('/30<br>');
                show(t.defcount, '_defcount');
                html('/50<br>');
                show(t.npc.pain, '_npc.pain');
                html('/30<br>');
                show(t.npc.stress, '_npc.stress');
                html('<br>');
                show(t.npc.arousal, '_npc.arousal');
                text(' ');
              } else {
                el('div', { class: 'valueholder padd40right right' }, () => {
                  show(t.npc.humiliation, '_npc.humiliation');
                  html('/15<br>');
                  show(t.npc.scarefactor, '_npc.scarefactor');
                  html('/30<br>');
                  show(t.defcount, '_defcount');
                  html('/50<br>');
                  show(t.npc.pain, '_npc.pain');
                  html('/30<br>');
                  show(t.npc.stress, '_npc.stress');
                  html('<br>');
                  show(t.npc.arousal, '_npc.arousal');
                });
              }
              text(' ');
            }
          });
        });
        html('<br>');
      });
      el('div', { class: 'vendorleft' }, () => {
        html('<div class="signvendor">GENERAL SKILLS</div>');
        el('div', { class: 'row left padd40left' }, () => {
          html(
            '<div class="nameholder1"> Academics:<br> Administration:<br> Medicine:<br> Science:<br> Occult: <br>' +
              ' Melee combat:<br> Ranged combat:<br> Domestic:<br> Acrobatics:<br> Dancing:<br> Performance:<br>' +
              ' Singing:<br> Gardening:<br> Survival:<br> </div>',
          );
          el('div', { class: 'valueholder padd40right right' }, () => {
            show(t.av_aca, '_av_aca');
            html('<br>');
            show(t.npc.admin, '_npc.admin');
            html('<br>');
            show(t.av_med, '_av_med');
            html('<br>');
            show(t.av_tech, '_av_tech');
            html('<br>');
            show(t.npc.occult, '_npc.occult');
            html('<br>');
            show(t.av_melee, '_av_melee');
            html('<br>');
            show(t.av_ranged, '_av_ranged');
            html('<br>');
            show(t.av_domestic, '_av_domestic');
            html('<br>');
            show(t.av_acro, '_av_acro');
            html('<br>');
            show(t.av_dancing, '_av_dancing');
            html('<br>');
            show(t.av_per, '_av_per');
            html('<br>');
            show(t.npc.singing, '_npc.singing');
            html('<br>');
            show(t.av_garden, '_av_garden');
            html('<br>');
            show(t.av_survival, '_av_survival');
            html('<br>');
          });
        });
        html('<div class="tex10px"><br></div>');
        el('div', { class: 'row left padd40left' }, () => {
          el('div', { class: 'nameholder1' }, () => {
            if (t.npc.sex === 0) {
              text('Vaginal skill:');
            } else {
              text('Copulation:');
            }
            html('<br> Oral skill:<br> Deepthroat skill:<br> Anal proficiency:<br> Kissing skill:<br>');
            if (t.npc.sex === 0) {
              text('Lesbian devotion:');
            } else {
              text('Homosexuality:');
            }
            html('<br>');
          });
          el('div', { class: 'valueholder padd40right right' }, () => {
            hovertip(
              () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- Disposition (');
                    show(t.likepussy, '_likepussy');
                    text('/130) -');
                  });
                  html('<br>');
                  if (t.npc.virgin === true) {
                    text('Undecided');
                  } else {
                    show(t.pussydisp, '_pussydisp');
                  }
                });
              },
              () => {
                show(t.pussyxp, '_pussyxp');
              },
            );
            html('<br>');
            hovertip(
              () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- Disposition (');
                    show(t.likeoral, '_likeoral');
                    text('/130) -');
                  });
                  html('<br>');
                  show(t.oraldisp, '_oraldisp');
                  if (t.npc.sex === 1) {
                    text(' (Cunnilingus)');
                  }
                });
              },
              () => {
                show(t.oralxp, '_oralxp');
              },
            );
            html('<br>');
            if (t.npc.deepxp === undefined) {
              text('0');
            } else {
              show(t.npc.deepxp, '_npc.deepxp');
            }
            html('<br>');
            hovertip(
              () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- Disposition (');
                    show(t.likeanal, '_likeanal');
                    text('/130) -');
                  });
                  html('<br>');
                  if (t.npc.analvirgin === true) {
                    text('Undecided');
                  } else {
                    show(t.analdisp, '_analdisp');
                  }
                });
              },
              () => {
                show(t.analxp, '_analxp');
              },
            );
            html('<br>');
            show(t.kissingxp, '_kissingxp');
            html('<br>');
            show(t.npc.lesbian, '_npc.lesbian');
            html('<br>');
          });
        });
      });
    });
  }
  text('  ');
  if (s.statpage === 2) {
    el('div', { class: 'viewtraits lighthover higher' }, () => {
      action(
        () => {
          image(s.imgpath + 'Butt/question.png');
        },
        () => {
          text(' ');
          s.tutorial = 208;
          text('      ');
          popup('QuestTexts');
          text(' ');
        },
      );
    });
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        html('<div class="signvendor">Traits</div>');
        if (s.traitspagenpc === undefined) {
          s.traitspagenpc = 1;
        }
        t.traitperpage = 13;
        t.traitList = [];
        include('AvTraitsNew');
        text(' ');
        t.totalPages = Math.ceil(t.traitList.length / t.traitperpage);
        text(' ');
        if (s.traitspagenpc > t.totalPages) {
          s.traitspagenpc = t.totalPages;
        }
        text(' ');
        if (s.traitspagenpc < 1) {
          s.traitspagenpc = 1;
        }
        text(' ');
        if (t.isinmenu === true) {
          text(' ');
          if (t.totalPages > 1) {
            el('div', { class: 'traitholdernpc' }, () => {
              el('div', { class: 'row scale70 padd20right' }, () => {
                el('div', { class: 'resholder right padd20right' }, () => {
                  html('<div class="tex5px"><br></div>');
                  if (s.traitspagenpc > 1) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                        s.traitspagenpc -= 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/carrowleft.png');
                    });
                  }
                });
                html('<div class="tex4px"><br></div>');
                el('div', { class: 'resholder left' }, () => {
                  html('<div class="tex5px"><br></div>');
                  if (s.traitspagenpc < t.totalPages) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                        s.traitspagenpc += 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/carrowright.png');
                    });
                  }
                });
              });
            });
          }
          text(' ');
        }
        t.start = (s.traitspagenpc - 1) * t.traitperpage;
        t.end = Math.min(s.traitspagenpc * t.traitperpage - 1, t.traitList.length - 1);
        el('div', { class: 'ulsmall' }, () => {
          for (t.i = t.start; t.i <= t.end; t.i++) {
            text('     ');
            t.trait = t.traitList[t.i];
            text('     ');
            capture(['trait'], () => {
              text('         ');
              action(
                () => show(t.trait.name),
                () => {
                  text('             ');
                  if (t.trait.raanaLaraUnknownV1699 === true) {
                    text(' ');
                  } else {
                    text('                 ');
                    s.tutorial = t.trait.tutorial;
                    text('                 ');
                    popup('QuestTexts');
                    text('             ');
                  }
                  text('         ');
                },
              );
              text('     ');
            });
            html('<div class="tex3px"><br></div>');
          }
          text('     ');
          t.shown = t.end - t.start + 1;
          text('     ');
          if (t.shown < 6) {
            text('         ');
            for (t.j = 0; t.j < 6 - t.shown; t.j++) {
              html('<p class="ulsmallused">Vacant slot</p><div class="tex3px"><br></div>');
            }
            text('     ');
          }
        });
      });
      el('div', { class: 'vendorleft' }, () => {
        html('<div class="signvendor">Information</div>');
        t.birth = 365;
        t.birth -= t.agedays;
        el('div', { class: 'row left padd40left' }, () => {
          el('div', { class: 'nameholder1' }, () => {
            html(' Days in household:<br> Days until birthday:<br> Mother:<br>');
            if (setup.raanaModuleEnabledV16146('genealogy')) {
              html('Father:<br>');
            }
            html(' Status:<br> Cybernetics:<br>');
          });
          el('div', { class: 'valueholder padd40right right' }, () => {
            print(setup.formatNumber(t.npc.daysa));
            html('<br>');
            show(t.birth, '_birth');
            html('<br>');
            show(t.npc.mother, '_npc.mother');
            html('<br>');
            if (setup.raanaModuleEnabledV16146('genealogy')) {
              print(setup.raanaAncestryFatherV16137(t.npc));
              html('<br>');
            }
            text(' ');
            if (t.status === 1) {
              t.state2 = 'Convict';
            }
            text(' ');
            if (t.status === 2) {
              t.state2 = 'Slave';
            }
            text(' ');
            if (t.status === 3) {
              t.state2 = 'Servant';
            }
            text(' ');
            if (t.status === 4) {
              t.state2 = 'Mercenary';
            }
            text(' ');
            if (t.status === 5) {
              t.state2 = 'Paragon';
            }
            text(' ');
            if (t.status === 6) {
              t.state2 = 'Legendary hero';
            }
            text(' ');
            if (t.status === 7) {
              t.state2 = 'Friend';
            }
            text(' ');
            if (t.status === 9) {
              t.state2 = 'Family';
            }
            text(' ');
            if (t.status === 10) {
              t.state2 = 'Wife';
            }
            text(' ');
            if (t.status === 10 && t.npc.actnpc === s.firstwife) {
              t.state2 = 'First Wife';
            }
            text(' ');
            if (t.status === 10 && t.sex === 1) {
              t.state2 = 'Partner';
            }
            text(' ');
            if (t.npc.buyprice >= 1 || (t.npc.marrieddays >= 1 && t.npc.status === 10)) {
              hovertip(
                () => {
                  if (t.npc.buyprice >= 1) {
                    html('<strong>Bought for:</strong> $');
                    print(setup.formatNumber(t.npc.buyprice));
                    html('<br>');
                  }
                  text(' ');
                  if (t.npc.marrieddays >= 1) {
                    html('<strong>Married for:</strong> ');
                    print(setup.formatNumber(t.npc.marrieddays));
                    text(' days. ');
                  }
                  text(' ');
                },
                () => {
                  show(t.state2, '_state2');
                },
              );
            } else {
              show(t.state2, '_state2');
            }
            if (setup.raanaModuleEnabledV16146('genealogy')) {
              el('span', { class: 'raana-ancestry-help-v16137' }, () => {
                capture(['npc'], () => {
                  action('?', () => {
                    setup.raanaAncestryOpenV16137(t.npc);
                  });
                });
              });
            }
            html('<br>');
            if (s.viewimps === true) {
              link('Hide', 'SMenu2', () => {
                s.viewimps = false;
              });
            } else {
              link('Show', 'SMenu2', () => {
                s.viewimps = true;
              });
            }
          });
        });
        html('<br>');
        if (s.viewimps !== true) {
          html('<div class="signvendor">Status</div>');
          el('div', { class: 'row left padd40left' }, () => {
            el('div', { class: 'nameholder1' }, () => {
              hovertip('Battles and adventures', () => {
                text(' Fame: ');
              });
              html('<br>');
              hovertip('civilian accomplishments', () => {
                text(' Prestige: ');
              });
              html('<br>');
              hovertip('Sexual deeds', () => {
                text(' Notoriety: ');
              });
              html('<br>');
              if (t.npc.status === 10) {
                html(' Married (days): <br>');
              }
              text(' ');
              hovertip('As Follower or in the Arena', () => {
                text(' Battles fought: ');
              });
              html('<br>');
              hovertip('Killed/incapped enemies - As Follower', () => {
                text(' Downed enemies: ');
              });
              html('<br>');
              hovertip('Corrupted by esoteric forces', () => {
                text(' Taint: ');
              });
              html('<br>');
              hovertip('Applied to all combat rolls', () => {
                text(' Combat modifier: ');
              });
            });
            el('div', { class: 'valueholder padd40right right' }, () => {
              print(setup.formatNumber(t.npc.warfame));
              html('<br>');
              print(setup.formatNumber(t.npc.prest));
              html('<br>');
              print(setup.formatNumber(t.npc.prostscore));
              html('<br>');
              if (t.npc.status === 10) {
                print(setup.formatNumber(t.npc.mardays));
                html('<br>');
              }
              text(' ');
              print(setup.formatNumber(t.npc.battles));
              html('<br>');
              print(setup.formatNumber(t.npc.killed));
              html('<br>');
              print(setup.formatNumber(t.npc.taint));
              html('<br>');
              hovertip(
                () => {
                  html('<center><strong>- ACTIVE MODIFIERS -</strong></center>');
                  if (t.cch_trad !== 0) {
                    show(t.cch_trad, '_cch_trad');
                    html(' (Traditionalist trait)<br>');
                  }
                  text(' ');
                  if (t.cch_aff !== 0) {
                    if (t.cch_aff >= 1) {
                      text('+');
                    }
                    show(t.cch_aff, '_cch_aff');
                    html(' (Affection)<br>');
                  }
                  text(' ');
                  if (t.cch_belt !== 0) {
                    show(t.cch_belt, '_cch_belt');
                    html(' (Wears a dildo belt)<br>');
                  }
                  text(' ');
                  if (t.cch_plug !== 0) {
                    show(t.cch_plug, '_cch_plug');
                    html(' (Wears a large butt plug)<br>');
                  }
                  text(' ');
                  if (t.cch_nerve !== 0) {
                    show(t.cch_nerve, '_cch_nerve');
                    html(' (Battle nervousness)<br>');
                  }
                  text(' ');
                  if (t.cch_addict >= 1) {
                    text('+');
                    show(t.cch_addict, '_cch_addict');
                    html(' (Focused from drug effects)<br>');
                  }
                  text(' ');
                  if (t.cch_addict < 0) {
                    show(t.cch_addict, '_cch_addict');
                    html(' (Withdrawal effects)<br>');
                  }
                  text(' ');
                  if (t.cch_preg !== 0) {
                    show(t.cch_preg, '_cch_preg');
                    html(' (late term pregnancy)<br>');
                  }
                  text(' ');
                  if (t.cch_whip !== 0) {
                    show(t.cch_whip, '_cch_whip');
                    html(' (Whipmarks)<br>');
                  }
                  text(' ');
                  if (t.cch_wear !== 0) {
                    show(t.cch_wear, '_cch_wear');
                    html(' (Sexual wear)<br>');
                  }
                  text(' ');
                  if (t.cch_mis !== 0) {
                    show(t.cch_mis, '_cch_mis');
                    html(' (Misandrist trait effect)<br>');
                  }
                  text(' ');
                  if (t.cch_stamina !== 0) {
                    show(t.cch_stamina, '_cch_stamina');
                    html(' (Low Stamina)<br>');
                  }
                  text(' ');
                  if (t.cch_wrongweapon !== 0) {
                    show(t.cch_wrongweapon, '_cch_wrongweapon');
                    html(' (Wrong weapon)<br>');
                  }
                  text(' ');
                  if (t.cch_happiness !== 0) {
                    show(t.cch_happiness, '_cch_happiness');
                    html(' (Depressed)<br>');
                  }
                  text(' ');
                  if (t.cch_convict !== 0) {
                    show(t.cch_convict, '_cch_convict');
                    html(' (Convict aff. penalty)<br>');
                  }
                  text(' ');
                  if (t.cch_crip !== 0) {
                    show(t.cch_crip, '_cch_crip');
                    html(' (Crippled!)<br>');
                  }
                  text(' ');
                  if (t.cch_iron !== 0) {
                    text('+');
                    show(t.cch_iron, '_cch_iron');
                    html(' (Iron order devotion effect)<br>');
                  }
                  text(' ');
                  if (t.cch_traitcompany !== 0) {
                    text('+');
                    show(t.cch_traitcompany, '_cch_traitcompany');
                    html(' (company/family bonus)<br>');
                  }
                  text(' ');
                },
                () => {
                  if (t.cch >= 0) {
                    el('div', { class: 'green' }, () => {
                      text('+');
                      show(t.cch, '_cch');
                    });
                  } else {
                    el('div', { class: 'red' }, () => {
                      show(t.cch, '_cch');
                    });
                  }
                },
              );
              html('<br>');
            });
          });
        } else {
          html('<div class="signvendor">Implants &amp; Mods</div>');
          t.npcread = true;
          html('<br>');
          el('div', { class: 'implantholder' }, () => {
            el('div', { class: 'row center' }, () => {
              el('div', { class: 'resholder0h' }, () => {
                if (t.npc.headimp === 1) {
                  text(' ');
                  hovertip('cerebrocore', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/cogimp.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 391;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/buttsmall2.png');
                  });
                }
              });
              el('div', { class: 'resholder0h' }, () => {
                if (t.npc.eyeimp <= 0) {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/buttsmall2.png');
                  });
                } else if (t.npc.eyeimp === 1) {
                  text(' ');
                  hovertip('sureshot implant', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/sureimp.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 180;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text('  ');
                } else if (t.npc.eyeimp === 2) {
                  text(' ');
                  hovertip('predator lens', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/sureimp.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 390;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                }
              });
              el('div', { class: 'resholder0h opac' }, () => {
                image(s.imgpath + 'Butt/buttsmall2.png');
              });
            });
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder0h opac' }, () => {
                image(s.imgpath + 'Butt/buttsmall2.png');
              });
              el('div', { class: 'resholder0h' }, () => {
                if (t.npc.himp >= 1) {
                  text(' ');
                  hovertip('health implant', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/healthimp.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 175;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/buttsmall2.png');
                  });
                }
              });
              el('div', { class: 'resholder0h' }, () => {
                if (t.npc.armimp === undefined) {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/buttsmall2.png');
                  });
                } else {
                  text(' ');
                  hovertip('Stryker V3 implant', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/s3implant.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 392;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                }
              });
            });
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder0h' }, () => {
                if (t.npc.seximp <= 0 || t.npc.seximp === undefined) {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/buttsmall2.png');
                  });
                } else if (t.npc.seximp === 1) {
                  text(' ');
                  hovertip('Evercock implant', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/everimplant.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 178;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                } else if (t.npc.seximp === 2) {
                  text(' ');
                  hovertip('Erosyn', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/erosynimplant.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 393;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                }
              });
              el('div', { class: 'resholder0h' }, () => {
                if (t.npc.healimp >= 1) {
                  text(' ');
                  hovertip('healing implant', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/healimp.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 174;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/buttsmall2.png');
                  });
                }
              });
              el('div', { class: 'resholder0h opac' }, () => {
                image(s.imgpath + 'Butt/buttsmall2.png');
              });
            });
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder0h opac' }, () => {
                image(s.imgpath + 'Butt/buttsmall2.png');
              });
              el('div', { class: 'resholder0h opac' }, () => {
                image(s.imgpath + 'Butt/buttsmall2.png');
              });
              el('div', { class: 'resholder0h' }, () => {
                if (t.npc.legimp === 1) {
                  text(' ');
                  hovertip('neurostride implant', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/neuroimp.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 394;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                } else if (t.npc.legimp === 2) {
                  text(' ');
                  hovertip('shockframe implant', () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/shockframeimp.png');
                        },
                        () => {
                          text(' ');
                          s.tutorial = 395;
                          text('      ');
                          popup('QuestTexts');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/buttsmall2.png');
                  });
                }
              });
            });
          });
        }
      });
    });
  }
  delete s.equipped;
}
