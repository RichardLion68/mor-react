// Migrated from Twine passage "SlaveValues".
import { el, html, imageLink, s, show, t, text } from '../../api';

export const meta = { name: 'SlaveValues', tags: [] };

export default function p_SlaveValues() {
  if (s.traittough <= 24) {
    text(' ');
    t.maxh = 25;
    text(' ');
  }
  if (s.traittough >= 25 && s.traittough <= 74) {
    text(' ');
    t.maxh = 50;
    text(' ');
  }
  if (s.traittough >= 75 && s.traittough <= 89) {
    text(' ');
    t.maxh = 75;
    text(' ');
  }
  if (s.traittough >= 90) {
    text(' ');
    t.maxh = 100;
    text(' ');
  }
  if (s.ver >= 10830) {
    text(' ');
    t.maxh = t.npc.toughness;
    text(' ');
  }
  if (s.av_str <= 15) {
    t.str = 'Feeble';
  }
  if (s.av_str >= 16 && s.av_str <= 29) {
    t.str = 'Weak';
  }
  if (s.av_str >= 30 && s.av_str <= 49) {
    t.str = 'Normal';
  }
  if (s.av_str >= 50 && s.av_str <= 69) {
    t.str = 'Muscular';
  }
  if (s.av_str >= 70) {
    t.str = 'Amazonian';
  }
  if (s.maxstamina <= 15) {
    t.stam = 'Meager';
  }
  if (s.maxstamina >= 16 && s.maxstamina <= 29) {
    t.stam = 'Untrained';
  }
  if (s.maxstamina >= 30 && s.maxstamina <= 49) {
    t.stam = 'Normal';
  }
  if (s.maxstamina >= 50 && s.maxstamina <= 69) {
    t.stam = 'Good';
  }
  if (s.maxstamina >= 70) {
    t.stam = 'Inexhaustible';
  }
  if (s.av_dex <= 15) {
    t.dex = 'Handicapped';
  }
  if (s.av_dex >= 16 && s.av_dex <= 29) {
    t.dex = 'Clumsy';
  }
  if (s.av_dex >= 30 && s.av_dex <= 49) {
    t.dex = 'Normal';
  }
  if (s.av_dex >= 50 && s.av_dex <= 69) {
    t.dex = 'Flexible';
  }
  if (s.av_dex >= 70 && s.av_dex <= 89) {
    t.dex = 'Gymnast';
  }
  if (s.av_dex >= 90) {
    t.dex = 'Elite';
  }
  if (s.willpower <= -11) {
    t.will = 'Cum-slave';
  }
  if (s.willpower >= -10 && s.willpower <= 0) {
    if (s.happiness <= 34) {
      t.will = 'Broken';
    } else {
      t.will = 'Devoted';
    }
  }
  if (s.willpower >= 1 && s.willpower <= 9) {
    t.will = 'Inferior';
  }
  if (s.willpower >= 10 && s.willpower <= 19) {
    t.will = 'Poor';
  }
  if (s.willpower >= 20 && s.willpower <= 29) {
    t.will = 'Weak';
  }
  if (s.willpower >= 30 && s.willpower <= 39) {
    t.will = 'Normal';
  }
  if (s.willpower >= 40 && s.willpower <= 59) {
    t.will = 'Feisty';
  }
  if (s.willpower >= 60 && s.willpower <= 79) {
    t.will = 'Strong';
  }
  if (s.willpower >= 80 && s.willpower <= 89) {
    t.will = 'Adamant';
  }
  if (s.willpower >= 90) {
    t.will = 'Unbreakable';
  }
  if (s.av_int <= 15) {
    t.int = 'Stupid';
  }
  if (s.av_int >= 16 && s.av_int <= 29) {
    t.int = 'Poor';
  }
  if (s.av_int >= 30 && s.av_int <= 49) {
    t.int = 'Normal';
  }
  if (s.av_int >= 50 && s.av_int <= 69) {
    t.int = 'Gifted';
  }
  if (s.av_int >= 70) {
    t.int = 'Genius';
  }
  if (s.discipline <= 10) {
    t.dic = 'Procrastinator';
  }
  if (s.discipline >= 11 && s.discipline <= 39) {
    t.dic = 'Lazy';
  }
  if (s.discipline >= 40 && s.discipline <= 59) {
    t.dic = 'Normal';
  }
  if (s.discipline >= 60 && s.discipline <= 74) {
    t.dic = 'Efficient';
  }
  if (s.discipline >= 75 && s.discipline <= 89) {
    t.dic = 'Military';
  }
  if (s.discipline >= 90) {
    t.dic = 'Gulag';
  }
  if (s.kind <= 10) {
    t.kind = 'Black';
  }
  if (s.kind >= 11 && s.kind <= 39) {
    t.kind = 'Uncaring';
  }
  if (s.kind >= 40 && s.kind <= 59) {
    t.kind = 'Normal';
  }
  if (s.kind >= 60 && s.kind <= 74) {
    t.kind = 'Caring';
  }
  if (s.kind >= 75 && s.kind <= 89) {
    t.kind = 'Attentive';
  }
  if (s.kind >= 90) {
    t.kind = 'Motherly';
  }
  if (s.happiness <= 0) {
    t.hap = 'Depressed';
  }
  if (s.happiness <= 9 && s.happiness >= 1) {
    t.hap = 'Miserable';
  }
  if (s.happiness >= 10 && s.happiness <= 19) {
    t.hap = 'Sad';
  }
  if (s.happiness >= 20 && s.happiness <= 34) {
    t.hap = 'Low';
  }
  if (s.happiness >= 35 && s.happiness <= 59) {
    t.hap = 'Normal';
  }
  if (s.happiness >= 50 && s.happiness <= 69) {
    t.hap = 'Happy';
  }
  if (s.happiness >= 70 && s.happiness <= 89) {
    t.hap = 'Amazing';
  }
  if (s.happiness >= 90 && s.happiness <= 110) {
    t.hap = 'Ecstatic';
  }
  if (s.happiness >= 111) {
    t.hap = 'Godly';
  }
  if (s.beauty <= 10) {
    t.bea = 'Ugly';
  }
  if (s.beauty >= 11 && s.beauty <= 39) {
    t.bea = 'Unattractive';
  }
  if (s.beauty >= 40 && s.beauty <= 49) {
    t.bea = 'Plain';
  }
  if (s.beauty >= 50 && s.beauty <= 74) {
    t.bea = 'Pretty';
  }
  if (s.beauty >= 75 && s.beauty <= 89) {
    t.bea = 'Alluring';
  }
  if (s.beauty >= 90) {
    t.bea = 'Dazzling!';
  }
  if (s.charisma <= 10) {
    t.cha = 'Appalling';
  }
  if (s.charisma >= 11 && s.charisma <= 39) {
    t.cha = 'Boring';
  }
  if (s.charisma >= 40 && s.charisma <= 59) {
    t.cha = 'Normal';
  }
  if (s.charisma >= 60 && s.charisma <= 74) {
    t.cha = 'Likeable';
  }
  if (s.charisma >= 75 && s.charisma <= 89) {
    t.cha = 'Charming';
  }
  if (s.charisma >= 90) {
    t.cha = 'Fabulous';
  }
  if (s.masterlove <= 4) {
    t.aff = 'Venomous';
  }
  if (s.masterlove >= 5 && s.masterlove <= 9) {
    t.aff = 'Abhorred';
  }
  if (s.masterlove >= 10 && s.masterlove <= 14) {
    t.aff = 'Despising';
  }
  if (s.masterlove >= 15 && s.masterlove <= 19) {
    t.aff = 'Unfriendly';
  }
  if (s.masterlove >= 20 && s.masterlove <= 29) {
    t.aff = 'Uninterested';
  }
  if (s.masterlove >= 30 && s.masterlove <= 49) {
    t.aff = 'Neutral';
  }
  if (s.masterlove >= 50 && s.masterlove <= 59) {
    t.aff = 'Friendly';
  }
  if (s.masterlove >= 60 && s.masterlove <= 74) {
    t.aff = 'Amiable';
  }
  if (s.masterlove >= 75 && s.masterlove <= 89) {
    t.aff = 'Loving';
  }
  if (s.masterlove >= 90 && s.masterlove <= 109) {
    t.aff = 'Soulmate';
  }
  if (s.masterlove >= 110) {
    t.aff = 'Undying';
  }
  if (s.likesadist <= 0 || s.likesadist === 1) {
    t.bdsm = 'Pure';
  }
  if (s.likesadist >= 2 && s.likesadist <= 5) {
    t.bdsm = 'None';
  }
  if (s.likesadist >= 6 && s.likesadist <= 9) {
    t.bdsm = 'Minimal';
  }
  if (s.likesadist >= 10 && s.likesadist <= 19) {
    t.bdsm = 'Neutral';
  }
  if (s.likesadist >= 20 && s.likesadist <= 29) {
    t.bdsm = 'Wavering';
  }
  if (s.likesadist >= 30 && s.likesadist <= 39) {
    t.bdsm = 'Substantial';
  }
  if (s.likesadist >= 40 && s.likesadist <= 49) {
    t.bdsm = 'Large';
  }
  if (s.likesadist >= 50 && s.likesadist <= 69) {
    t.bdsm = 'Massive';
  }
  if (s.likesadist >= 70) {
    t.bdsm = 'Demonic';
  }
  t.shownum = true;
  el('div', { class: 'row' }, () => {
    el('div', { class: 'nopleft' }, () => {
      html('<div class="signvendor">ATTRIBUTES</div>');
      el('div', { class: 'row' }, () => {
        html(
          '<div class="nameholder1"> Strength:<br> Dexterity:<br> Intelligence:<br> Willpower:<br>' +
            ' Discipline:<br> Kindness:<br> Happiness:<br> Fear:<br> Defiance:<br> Health:<br> Stamina:<br>' +
            ' </div>',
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
            show(t.kind, '_kind');
            html('<br>');
            show(t.hap, '_hap');
            html('<br>');
            show(s.afraid, '$afraid');
            html('/100<br>');
            show(s.defcount, '$defcount');
            html('/100<br>');
            if (s.health >= 10) {
              show(s.health, '$health');
              text('/');
              show(t.maxh, '_maxh');
            }
            if (s.health <= 9) {
              el('div', { class: 'red' }, () => {
                show(s.health, '$health');
                text('/');
                show(t.maxh, '_maxh');
              });
            }
            html('<br>');
            if (s.tempstamina >= 10) {
              show(s.tempstamina, '$tempstamina');
              text('/');
              show(s.maxstamina, '$maxstamina');
            }
            if (s.tempstamina <= 9) {
              el('div', { class: 'red' }, () => {
                show(s.tempstamina, '$tempstamina');
                text('/');
                show(s.maxstamina, '$maxstamina');
              });
            }
            html('<br>');
          });
        } else {
          el('div', { class: 'valueholder padd30right right' }, () => {
            show(s.av_str, '$av_str');
            html('<br>');
            show(s.av_dex, '$av_dex');
            html('<br>');
            show(s.av_int, '$av_int');
            html('<br>');
            show(s.willpower, '$willpower');
            html('<br>');
            show(s.discipline, '$discipline');
            html('<br>');
            show(s.kind, '$kind');
            html('<br>');
            show(s.happiness, '$happiness');
            html('<br>');
            show(s.afraid, '$afraid');
            html('/100<br>');
            show(s.defcount, '$defcount');
            html('/100<br>');
            if (s.health >= 10) {
              show(s.health, '$health');
              text('/');
              show(t.maxh, '_maxh');
            }
            if (s.health <= 9) {
              el('div', { class: 'red' }, () => {
                show(s.health, '$health');
                text('/');
                show(t.maxh, '_maxh');
              });
            }
            html('<br>');
            if (s.tempstamina >= 10) {
              show(s.tempstamina, '$tempstamina');
              text('/');
              show(s.maxstamina, '$maxstamina');
            }
            if (s.tempstamina <= 9) {
              el('div', { class: 'red' }, () => {
                show(s.tempstamina, '$tempstamina');
                text('/');
                show(s.maxstamina, '$maxstamina');
              });
            }
            html('<br>');
          });
        }
      });
      html('<br><div class="signvendor">STATES</div>');
      el('div', { class: 'row' }, () => {
        html('<div class="nameholder1"> Beauty:<br> Charisma:<br> Affection:<br> Corruption: </div>');
        el('div', { class: 'valueholder' }, () => {
          if (s.shownum !== true) {
            text(' ');
            show(t.bea, '_bea');
            html('<br>');
            show(t.cha, '_cha');
            html('<br>');
            show(t.aff, '_aff');
            html('<br>');
            show(t.bdsm, '_bdsm');
            text(' ');
          } else {
            el('div', { class: 'valueholder padd30right right' }, () => {
              t.showbe = s.beauty;
              t.showchar = s.charisma;
              if (s.av_per1 >= 1) {
                text(' ');
                t.showbe += 5;
                t.showchar += 10;
                text(' ');
              }
              if (s.av_per2 >= 1) {
                text(' ');
                t.showbe += 8;
                t.showchar += 18;
                text(' ');
              }
              if (s.av_wear === 'string' || s.av_wear === 'lace') {
                t.showbe += 2;
              }
              if (s.av_wear === 'formal' || s.av_wear === 'formal2') {
                t.showbe += 2;
                t.showchar += 5;
              }
              if (s.av_wear === 'holiday') {
                t.showbe += 2;
              }
              show(t.showbe, '_showbe');
              html('<br>');
              show(t.showchar, '_showchar');
              html('<br>');
              show(t.aff, '_aff');
              html('<br>');
              show(s.likesadist, '$likesadist');
            });
          }
        });
      });
      html('<br>');
    });
    el('div', { class: 'nopright' }, () => {
      html('<div class="signvendor">GENERAL SKILLS</div>');
      el('div', { class: 'row' }, () => {
        html(
          '<div class="nameholder1"> Academics:<br> Medicine:<br> Science:<br> Melee combat:<br>' +
            ' Ranged combat:<br> Domestic:<br> Acrobatics:<br> Performance:<br> Dancing:<br> Gardening:<br>' +
            ' Survival:<br> </div>',
        );
        el('div', { class: 'valueholder padd30right right' }, () => {
          show(s.av_aca, '$av_aca');
          html('<br>');
          show(s.av_med, '$av_med');
          html('<br>');
          show(s.av_tech, '$av_tech');
          html('<br>');
          show(s.av_melee, '$av_melee');
          html('<br>');
          show(s.av_ranged, '$av_ranged');
          html('<br>');
          show(s.av_domestic, '$av_domestic');
          html('<br>');
          show(s.av_acro, '$av_acro');
          html('<br>');
          show(s.av_per, '$av_per');
          html('<br>');
          show(s.av_dancing, '$av_dancing');
          html('<br>');
          show(s.av_garden, '$av_garden');
          html('<br>');
          show(s.av_survival, '$av_survival');
          html('<br>');
        });
      });
      html('<br><div class="signvendor">SEXUAL SKILLS</div>');
      el('div', { class: 'row' }, () => {
        html(
          '<div class="nameholder1"> Vaginal skill:<br> Oral skill:<br> Anal proficiency:<br>' +
            ' Kissing skill:<br> </div>',
        );
        el('div', { class: 'valueholder padd30right right' }, () => {
          show(s.pussyxp, '$pussyxp');
          html('<br>');
          show(s.oralxp, '$oralxp');
          html('<br>');
          show(s.analxp, '$analxp');
          html('<br>');
          show(s.kissingxp, '$kissingxp');
          html('<br>');
        });
      });
      el('div', { class: 'lowbottom2' }, () => {
        if (s.action2 !== true && s.diff !== 3) {
          el('div', { class: 'lighthover' }, () => {
            if (s.shownum !== true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/changer.png', 'Tutor', () => {
                s.shownum = true;
              });
              text(' ');
            } else {
              text(' ');
              imageLink(s.imgpath + 'Butt/changer2.png', 'Tutor', () => {
                s.shownum = false;
              });
              text(' ');
            }
          });
        }
      });
    });
  });
}
