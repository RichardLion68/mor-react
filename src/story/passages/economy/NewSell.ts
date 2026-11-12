// Migrated from Twine passage "NewSell".
import { action, el, goto, html, s, show, text } from '../../api';

export const meta = { name: 'NewSell', tags: [] };

export default function p_NewSell() {
  el('div', { class: 'row ul' }, () => {
    el('div', { class: 'vendorleft left' }, () => {
      if (s.action === 1) {
        html('<div class="signvendor">Ranged weapons</div><br>');
        if (s.owncrossbow >= 1) {
          action(
            () => {
              text('Crossbow ');
              if (s.owncrossbow >= 2) {
                text('(x');
                show(s.owncrossbow, '$owncrossbow');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 1;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownpistol >= 1) {
          action(
            () => {
              text('9mm pistol ');
              if (s.ownpistol >= 2) {
                text('(x');
                show(s.ownpistol, '$ownpistol');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 2;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownshotgun >= 1) {
          action(
            () => {
              text('Shotgun ');
              if (s.ownshotgun >= 2) {
                text('(x');
                show(s.ownshotgun, '$ownshotgun');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 3;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownprifle >= 1) {
          action(
            () => {
              text('Pipe Gun ');
              if (s.ownprifle >= 2) {
                text('(x');
                show(s.ownprifle, '$ownprifle');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 15;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownrifle >= 1) {
          action(
            () => {
              text('.30-06 Rifle ');
              if (s.ownrifle >= 2) {
                text('(x');
                show(s.ownrifle, '$ownrifle');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 4;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownautorifle >= 1) {
          action(
            () => {
              text('Auto Rifle ');
              if (s.ownautorifle >= 2) {
                text('(x');
                show(s.ownautorifle, '$ownautorifle');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 5;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.own50c >= 1) {
          action(
            () => {
              text('.50 cal Rifle ');
              if (s.own50c >= 2) {
                text('(x');
                show(s.own50c, '$own50c');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 16;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owncoil >= 1) {
          action(
            () => {
              text('Coilgun ');
              if (s.owncoil >= 2) {
                text('(x');
                show(s.owncoil, '$owncoil');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 6;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownr55 >= 1) {
          action(
            () => {
              text('R-55 Revolver ');
              if (s.ownr55 >= 2) {
                text('(x');
                show(s.ownr55, '$ownr55');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 123;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownrevolver >= 1) {
          action(
            () => {
              text('.45 Revolver ');
              if (s.ownrevolver >= 2) {
                text('(x');
                show(s.ownrevolver, '$ownrevolver');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 124;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owngl >= 1) {
          action(
            () => {
              text('G. LAUNCHER ');
              if (s.owngl >= 2) {
                text('(x');
                show(s.owngl, '$owngl');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 19;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownplasma >= 1) {
          action(
            () => {
              text('Plasma Rifle ');
              if (s.ownplasma >= 2) {
                text('(x');
                show(s.ownplasma, '$ownplasma');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 7;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownminigun >= 1) {
          action(
            () => {
              text('Minigun ');
              if (s.ownminigun >= 2) {
                text('(x');
                show(s.ownminigun, '$ownminigun');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 20;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        html('<div class="signvendor">armor</div><br>');
        if (s.ownpadded === true) {
          action('Padded armor', () => {
            goto(s.passa);
            s.event = 21;
          });
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownleather === true) {
          action('leather armor', () => {
            goto(s.passa);
            s.event = 22;
          });
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownhleather === true) {
          action('heavy leather', () => {
            goto(s.passa);
            s.event = 23;
          });
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owncombat === true) {
          action('combat armor', () => {
            goto(s.passa);
            s.event = 24;
          });
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownweave === true) {
          action('combat weave', () => {
            goto(s.passa);
            s.event = 25;
          });
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownduraplate === true) {
          action('Duraplate', () => {
            goto(s.passa);
            s.event = 26;
          });
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownwega === true) {
          action('WEGA armor', () => {
            goto(s.passa);
            s.event = 127;
          });
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        html('<div class="signvendor">gear</div><br>');
        if (s.ownrope >= 1) {
          action(
            () => {
              text('Rope ');
              if (s.ownrope >= 2) {
                text('(x');
                show(s.ownrope, '$ownrope');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 41;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownhandcomp1 >= 1) {
          action(
            () => {
              text('computer (M. I) ');
              if (s.ownhandcomp1 >= 2) {
                text('(x');
                show(s.ownhandcomp1, '$ownhandcomp1');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 42;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownhandcomp2 >= 1) {
          action(
            () => {
              text('computer (M. II) ');
              if (s.ownhandcomp2 >= 2) {
                text('(x');
                show(s.ownhandcomp2, '$ownhandcomp2');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 43;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownhandcomp3 >= 1) {
          action(
            () => {
              text('computer (M. III) ');
              if (s.ownhandcomp3 >= 2) {
                text('(x');
                show(s.ownhandcomp3, '$ownhandcomp3');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 126;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownstimb >= 1) {
          action(
            () => {
              text('TENDSTIM ');
              if (s.ownstimb >= 2) {
                text('(x');
                show(s.ownstimb, '$ownstimb');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 85;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.pcores >= 1) {
          action(
            () => {
              text('Power core ');
              if (s.pcores >= 2) {
                text('(x');
                show(s.pcores, '$pcores');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 86;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        html('<div class="signvendor">materials</div><br>');
        if (s.foodstuff >= 1) {
          action(
            () => {
              text('Rations ');
              if (s.foodstuff >= 2) {
                text('(x');
                show(s.foodstuff, '$foodstuff');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 80;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.tailmeat >= 1) {
          action(
            () => {
              text('Tail meat ');
              if (s.tailmeat >= 2) {
                text('(x');
                show(s.tailmeat, '$tailmeat');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 98;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.nstalon >= 1) {
          action(
            () => {
              text('N. S. Talon ');
              if (s.nstalon >= 2) {
                text('(x');
                show(s.nstalon, '$nstalon');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 130;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.wine >= 1) {
          action(
            () => {
              text('wine ');
              if (s.wine >= 2) {
                text('(x');
                show(s.wine, '$wine');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 125;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.swag >= 1) {
          action(
            () => {
              text('Merchandise ');
              if (s.swag >= 2) {
                text('(x');
                show(s.swag, '$swag');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 81;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.scrap >= 1) {
          action(
            () => {
              text('Scrap Metal ');
              if (s.scrap >= 2) {
                text('(x');
                show(s.scrap, '$scrap');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 131;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.wood >= 1) {
          action(
            () => {
              text('wood ');
              if (s.wood >= 2) {
                text('(x');
                show(s.wood, '$wood');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 120;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.gpow >= 1) {
          action(
            () => {
              text('gunpowder ');
              if (s.gpow >= 2) {
                text('(x');
                show(s.gpow, '$gpow');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 121;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.durasteel >= 1) {
          action(
            () => {
              text('Durasteel ');
              if (s.durasteel >= 2) {
                text('(x');
                show(s.durasteel, '$durasteel');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 82;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownimpflowers >= 1) {
          action(
            () => {
              text('Imp. flowers ');
              if (s.ownimpflowers >= 2) {
                text('(x');
                show(s.ownimpflowers, '$ownimpflowers');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 87;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.silver >= 1) {
          action(
            () => {
              text('Silver ');
              if (s.silver >= 2) {
                text('(x');
                show(s.silver, '$silver');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 88;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.gold >= 1) {
          action(
            () => {
              text('Gold ');
              if (s.gold >= 2) {
                text('(x');
                show(s.gold, '$gold');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 83;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.emerald >= 1) {
          action(
            () => {
              text('Emeralds ');
              if (s.emerald >= 2) {
                text('(x');
                show(s.emerald, '$emerald');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 89;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.diamond >= 1) {
          action(
            () => {
              text('diamonds ');
              if (s.diamond >= 2) {
                text('(x');
                show(s.diamond, '$diamond');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 90;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.embryl >= 1) {
          action(
            () => {
              text('embryl ');
              if (s.embryl >= 2) {
                text('(x');
                show(s.embryl, '$embryl');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 91;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.pelts >= 1) {
          action(
            () => {
              text('Pelts ');
              if (s.pelts >= 2) {
                text('(x');
                show(s.pelts, '$pelts');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 84;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownfelani >= 1) {
          action(
            () => {
              text('Felani fungus ');
              if (s.ownfelani >= 2) {
                text('(x');
                show(s.ownfelani, '$ownfelani');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 48;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.tobacco >= 1) {
          action(
            () => {
              text('tobacco ');
              if (s.tobacco >= 2) {
                text('(x');
                show(s.tobacco, '$tobacco');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 122;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 5) {
        html('<div class="signvendor">artifacts</div><br>');
        if (s.ownartifact >= 1) {
          action(
            () => {
              text('Common artifact ');
              if (s.ownartifact >= 2) {
                text('(x');
                show(s.ownartifact, '$ownartifact');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 45;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownartifact2 >= 1) {
          action(
            () => {
              text('uncommon artifact ');
              if (s.ownartifact2 >= 2) {
                text('(x');
                show(s.ownartifact2, '$ownartifact2');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 46;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownartifact3 >= 1) {
          action(
            () => {
              text('unique artifact ');
              if (s.ownartifact3 >= 2) {
                text('(x');
                show(s.ownartifact3, '$ownartifact3');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 47;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
    });
    el('div', { class: 'vendorleft' }, () => {
      if (s.action === 1) {
        html('<div class="signvendor">Melee weapons</div><br>');
        if (s.ownknife >= 1) {
          action(
            () => {
              text('Combat knife ');
              if (s.ownknife >= 2) {
                text('(x');
                show(s.ownknife, '$ownknife');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 8;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownstaff >= 1) {
          action(
            () => {
              text('Combat staff ');
              if (s.ownstaff >= 2) {
                text('(x');
                show(s.ownstaff, '$ownstaff');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 9;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownsledge >= 1) {
          action(
            () => {
              text('Sledgehammer ');
              if (s.ownsledge >= 2) {
                text('(x');
                show(s.ownsledge, '$ownsledge');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 10;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownsword >= 1) {
          action(
            () => {
              text('Steel sword ');
              if (s.ownsword >= 2) {
                text('(x');
                show(s.ownsword, '$ownsword');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 11;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownpowerkatana >= 1) {
          action(
            () => {
              text('Power katana ');
              if (s.ownpowerkatana >= 2) {
                text('(x');
                show(s.ownpowerkatana, '$ownpowerkatana');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 12;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owngsword >= 1) {
          action(
            () => {
              text('Great Sword ');
              if (s.owngsword >= 2) {
                text('(x');
                show(s.owngsword, '$owngsword');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 14;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owngaxe >= 1) {
          action(
            () => {
              text('Great axe ');
              if (s.owngaxe >= 2) {
                text('(x');
                show(s.owngaxe, '$owngaxe');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 96;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownwaki >= 1) {
          action(
            () => {
              text('Wakizashi ');
              if (s.ownwaki >= 2) {
                text('(x');
                show(s.ownwaki, '$ownwaki');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 17;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownspear >= 1) {
          action(
            () => {
              text('Spear ');
              if (s.ownspear >= 2) {
                text('(x');
                show(s.ownspear, '$ownspear');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 18;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownwhipstick >= 1) {
          action(
            () => {
              text('Whipping cane ');
              if (s.ownwhipstick >= 2) {
                text('(x');
                show(s.ownwhipstick, '$ownwhipstick');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 13;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        html('<div class="signvendor">Wearables (NPCs)</div><br>');
        if (s.ownslpadded >= 1) {
          action(
            () => {
              text('Padded armor ');
              if (s.ownslpadded >= 2) {
                text('(x');
                show(s.ownslpadded, '$ownslpadded');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 27;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslleather >= 1) {
          action(
            () => {
              text('Leather armor ');
              if (s.ownslleather >= 2) {
                text('(x');
                show(s.ownslleather, '$ownslleather');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 28;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslhleather >= 1) {
          action(
            () => {
              text('Heavy Leather ');
              if (s.ownslhleather >= 2) {
                text('(x');
                show(s.ownslhleather, '$ownslhleather');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 29;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslcombat >= 1) {
          action(
            () => {
              text('Combat armor ');
              if (s.ownslcombat >= 2) {
                text('(x');
                show(s.ownslcombat, '$ownslcombat');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 30;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslweave >= 1) {
          action(
            () => {
              text('Combat weave ');
              if (s.ownslweave >= 2) {
                text('(x');
                show(s.ownslweave, '$ownslweave');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 31;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslduraplate >= 1) {
          action(
            () => {
              text('Duraplate ');
              if (s.ownslduraplate >= 2) {
                text('(x');
                show(s.ownslduraplate, '$ownslduraplate');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 32;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslstealth >= 1) {
          action(
            () => {
              text('Stealth armor ');
              if (s.ownslstealth >= 2) {
                text('(x');
                show(s.ownslstealth, '$ownslstealth');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 33;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslwega >= 1) {
          action(
            () => {
              text('WEGA Armor ');
              if (s.ownslwega >= 2) {
                text('(x');
                show(s.ownslwega, '$ownslwega');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 128;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownslhulc >= 1) {
          action(
            () => {
              text('H.U.L.C. Armor ');
              if (s.ownslhulc >= 2) {
                text('(x');
                show(s.ownslhulc, '$ownslhulc');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 50;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owngown >= 1) {
          action(
            () => {
              text('Wrap dress ');
              if (s.owngown >= 2) {
                text('(x');
                show(s.owngown, '$owngown');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 35;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owngown2 >= 1) {
          action(
            () => {
              text('Loin dress ');
              if (s.owngown2 >= 2) {
                text('(x');
                show(s.owngown2, '$owngown2');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 34;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownlace >= 1) {
          action(
            () => {
              text('String bikini ');
              if (s.ownlace >= 2) {
                text('(x');
                show(s.ownlace, '$ownlace');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 36;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownstring >= 1) {
          action(
            () => {
              text('Latex bikini ');
              if (s.ownstring >= 2) {
                text('(x');
                show(s.ownstring, '$ownstring');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 37;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owneden >= 1) {
          action(
            () => {
              text('New Eden Dress ');
              if (s.owneden >= 2) {
                text('(x');
                show(s.owneden, '$owneden');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 38;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownharness2 >= 1) {
          action(
            () => {
              text('Slave harness ');
              if (s.ownharness2 >= 2) {
                text('(x');
                show(s.ownharness2, '$ownharness2');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 39;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownnecklace1 >= 1) {
          action(
            () => {
              text('Common necklace ');
              if (s.ownnecklace1 >= 2) {
                text('(x');
                show(s.ownnecklace1, '$ownnecklace1');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 40;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownnecklace3 >= 1) {
          action(
            () => {
              text('Gold necklace ');
              if (s.ownnecklace3 >= 2) {
                text('(x');
                show(s.ownnecklace3, '$ownnecklace3');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 44;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownaplug4 >= 1) {
          action(
            () => {
              text('embryl butt plug ');
              if (s.ownaplug4 >= 2) {
                text('(x');
                show(s.ownaplug4, '$ownaplug4');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 129;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        html('<div class="signvendor">Ammo</div><br>');
        if (s.bolts >= 1) {
          action(
            () => {
              text('Bolts ');
              if (s.bolts >= 2) {
                text('(x');
                show(s.bolts, '$bolts');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 60;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.a9mm >= 1) {
          action(
            () => {
              text('9mm ');
              if (s.a9mm >= 2) {
                text('(x');
                show(s.a9mm, '$a9mm');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 61;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.a12g >= 1) {
          action(
            () => {
              text('Shells ');
              if (s.a12g >= 2) {
                text('(x');
                show(s.a12g, '$a12g');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 62;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.a306 >= 1) {
          action(
            () => {
              text('.30-06 ');
              if (s.a306 >= 2) {
                text('(x');
                show(s.a306, '$a306');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 63;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.a556 >= 1) {
          action(
            () => {
              text('7.62 ');
              if (s.a556 >= 2) {
                text('(x');
                show(s.a556, '$a556');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 64;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.a45 >= 1) {
          action(
            () => {
              text('.45 COLT ');
              if (s.a45 >= 2) {
                text('(x');
                show(s.a45, '$a45');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 65;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.a50 >= 1) {
          action(
            () => {
              text('.50 cal ');
              if (s.a50 >= 2) {
                text('(x');
                show(s.a50, '$a50');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 68;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.acoil >= 1) {
          action(
            () => {
              text('MAG ');
              if (s.acoil >= 2) {
                text('(x');
                show(s.acoil, '$acoil');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 66;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.agl >= 1) {
          action(
            () => {
              text('GRENADES ');
              if (s.agl >= 2) {
                text('(x');
                show(s.agl, '$agl');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 69;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.aenergy >= 1) {
          action(
            () => {
              text('ENERGY CELLS ');
              if (s.aenergy >= 2) {
                text('(x');
                show(s.aenergy, '$aenergy');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 67;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 5) {
        html('<div class="signvendor">Furniture</div><br>');
        if (s.sellfurn >= 1) {
          text(' ');
          if (s.event === 101) {
            s.owngchair -= s.sellfurn;
          }
          text(' ');
          if (s.event === 102) {
            s.ownbed1 -= s.sellfurn;
          }
          text(' ');
          if (s.event === 103) {
            s.ownbed2 -= s.sellfurn;
          }
          text(' ');
          if (s.event === 104) {
            s.ownmegabed -= s.sellfurn;
          }
          text(' ');
          if (s.event === 105) {
            s.ownshelf -= s.sellfurn;
          }
          text(' ');
          if (s.event === 106) {
            s.owndinnerset -= s.sellfurn;
          }
          text(' ');
          if (s.event === 107) {
            s.ownsofa1 -= s.sellfurn;
          }
          text(' ');
          if (s.event === 108) {
            s.ownsofa2 -= s.sellfurn;
          }
          text(' ');
          if (s.event === 109) {
            s.owndesk -= s.sellfurn;
          }
          text(' ');
          delete s.sellfurn;
          text(' ');
        }
        if (s.owngchair >= 1) {
          action(
            () => {
              text('Armchair ');
              if (s.owngchair >= 2) {
                text('(x');
                show(s.owngchair, '$owngchair');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 101;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownbed1 >= 1) {
          action(
            () => {
              text('Single bed ');
              if (s.ownbed1 >= 2) {
                text('(x');
                show(s.ownbed1, '$ownbed1');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 102;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownbed2 >= 1) {
          action(
            () => {
              text('double bed ');
              if (s.ownbed2 >= 2) {
                text('(x');
                show(s.ownbed2, '$ownbed2');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 103;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownmegabed >= 1) {
          action(
            () => {
              text('mega bed ');
              if (s.ownmegabed >= 2) {
                text('(x');
                show(s.ownmegabed, '$ownmegabed');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 104;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownshelf >= 1) {
          action(
            () => {
              text('book shelf ');
              if (s.ownshelf >= 2) {
                text('(x');
                show(s.ownshelf, '$ownshelf');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 105;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owndinnerset >= 1) {
          action(
            () => {
              text('dinner set ');
              if (s.owndinnerset >= 2) {
                text('(x');
                show(s.owndinnerset, '$owndinnerset');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 106;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownsofa1 >= 1) {
          action(
            () => {
              text('sofa ');
              if (s.ownsofa1 >= 2) {
                text('(x');
                show(s.ownsofa1, '$ownsofa1');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 107;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.ownsofa2 >= 1) {
          action(
            () => {
              text('luxurious sofa ');
              if (s.ownsofa2 >= 2) {
                text('(x');
                show(s.ownsofa2, '$ownsofa2');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 108;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
        if (s.owndesk >= 1) {
          action(
            () => {
              text('work desk ');
              if (s.owndesk >= 2) {
                text('(x');
                show(s.owndesk, '$owndesk');
                text(')');
              }
            },
            () => {
              goto(s.passa);
              s.event = 109;
            },
          );
          html('<div class="tex5px"><br></div>');
        }
        text(' ');
      }
    });
  });
}
