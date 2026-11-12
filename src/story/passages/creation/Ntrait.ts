// Migrated from Twine passage "Ntrait" (tags: gray no-transition nobr).
import { action, capture, el, goto, hovertip, html, image, imageLink, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Ntrait', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Ntrait() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      t.newcre = true;
      if (s.ranna === true) {
        text(' ');
        include('RanMale');
        text(' ');
        s.pcFirstName = t.name;
        text(' ');
        s.pcLastName = t.surname;
        text(' ');
        delete s.changename;
        text(' ');
        delete s.ranna;
        text(' ');
      }
      text(' ');
      if (s.enhfix === true) {
        text(' ');
      } else {
        text(' ');
        if (s.enhanced === true) {
          s.crepoints = -999;
          t.opaci = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.action5 !== true) {
        text(' ');
        s.missiontake = true;
        text(' ');
        s.action5 = true;
        text(' ');
      }
      text(' ');
      if (s.mctraitspage === undefined) {
        s.mctraitspage = 1;
      }
      text(' ');
      include('Chini');
      el('div', { class: 'chcorr' }, () => {
        el('center', {}, () => {
          el('h2', {}, () => {
            text('- ');
            if (s.crepage === 3) {
              text('TRAITS (PAGE ');
              show(s.mctraitspage, '$mctraitspage');
              text(')');
            } else if (s.crepage === 2) {
              text('ATTRIBUTES AND SKILLS');
            } else if (s.crepage === 1) {
              text('SKILL CLASSES');
            } else if (s.crepage === 4) {
              text('BIOGRAPHY ');
              el('div', { class: 'uppernocut' }, () => {
                text('(');
                show(s.pcFirstName, '$pcFirstName');
                text(' ');
                show(s.pcLastName, '$pcLastName');
                text(')');
              });
            } else {
              text('GAME SETTINGS');
            }
            text(' - ');
          });
        });
      });
      html('<div class="tex5px"><br></div>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'introbox padd40right' }, () => {
          if (s.crepage === 3) {
            el('center', {}, () => {
              el('div', { class: 'traitz' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholder right' }, () => {
                    html('<div class="tex5px"><br></div>');
                    if (s.mctraitspage >= 2) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/carrowleft.png', 'Ntrait', () => {
                          s.mctraitspage -= 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/carrowleft.png');
                      });
                    }
                  });
                  el('div', { class: 'resholder left' }, () => {
                    html('<div class="tex5px"><br></div>');
                    if (s.mctraitspage <= 3) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/carrowright.png', 'Ntrait', () => {
                          s.mctraitspage += 1;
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
            });
          }
          html('<div class="tex5px"><br></div>');
          if (s.crepage === 1) {
            text(' ');
            include('Social');
            text(' ');
          }
          text(' ');
          if (s.crepage === 2) {
            text(' ');
            include('Attri');
            text(' ');
          }
          text(' ');
          if (s.crepage === 4) {
            text(' ');
            include('Bio');
            text(' ');
          }
          text(' ');
          if (s.crepage === 5) {
            text(' ');
            include('Gset');
            text(' ');
          }
          text('  ');
          if (s.crepage === 3) {
            text(' ');
            if (s.mctraitspage === 1) {
              t.enhanced = true;
              el('div', { class: 'row' }, () => {
                t.traitname = 'attractive';
                t.trait = 1;
                t.traitid = s.traits.t1;
                t.cost = 30;
                t.beauty = 65;
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'brainy';
                text(' ');
                t.traitid = s.traits.t2;
                text(' ');
                t.trait = 2;
                text(' ');
                t.cost = 20;
                text(' ');
                t.masterint = 40;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'crackshot';
                text(' ');
                t.traitid = s.traits.t3;
                text(' ');
                t.trait = 3;
                text(' ');
                t.ranged = 40;
                text(' ');
                t.cost = 50;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'crafter';
                text(' ');
                t.traitid = s.traits.t4;
                text(' ');
                t.trait = 4;
                text(' ');
                t.artisan = 20;
                text(' ');
                t.cost = 10;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'deadly strike';
                text(' ');
                t.traitid = s.traits.t5;
                text(' ');
                t.trait = 5;
                text(' ');
                t.cost = 50;
                text(' ');
                t.melee = 40;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'disciplined';
                t.trait = 6;
                t.traitid = s.traits.t6;
                t.cost = 30;
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'engineer';
                text(' ');
                t.traitid = s.traits.t7;
                text(' ');
                t.trait = 7;
                text(' ');
                t.cost = 10;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'gunslinger';
                text(' ');
                t.traitid = s.traits.t8;
                text(' ');
                t.trait = 8;
                text(' ');
                t.cost = 10;
                text(' ');
                t.ranged = 35;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'well-hung';
                text(' ');
                t.traitid = s.traits.t9;
                text(' ');
                t.trait = 9;
                text(' ');
                t.cost = 5;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'massive load';
                text(' ');
                t.traitid = s.traits.t10;
                text(' ');
                t.trait = 10;
                text(' ');
                t.cost = 0;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'techie';
                t.traitid = s.traits.t11;
                t.trait = 11;
                t.cost = 10;
                t.tech = 30;
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'tough';
                text(' ');
                t.traitid = s.traits.t12;
                text(' ');
                t.trait = 12;
                text(' ');
                t.cost = 30;
                text(' ');
                t.masterstamina = 30;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Preacher';
                text(' ');
                t.traitid = s.traits.t13;
                text(' ');
                t.trait = 13;
                text(' ');
                t.cost = 15;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'sharpshooter';
                text(' ');
                t.traitid = s.traits.t14;
                text(' ');
                t.trait = 14;
                text(' ');
                t.cost = 10;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'manhunter';
                text(' ');
                t.traitid = s.traits.t15;
                text(' ');
                t.trait = 15;
                text(' ');
                t.cost = 15;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'teen subduer';
                t.trait = 16;
                t.traitid = s.traits.t16;
                t.cost = 20;
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'wealthy';
                text(' ');
                t.traitid = s.traits.t17;
                text(' ');
                t.trait = 17;
                text(' ');
                t.cost = 25;
                text(' ');
                t.lvl2 = 1;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'wildborn';
                text(' ');
                t.traitid = s.traits.t18;
                text(' ');
                t.trait = 18;
                text(' ');
                t.cost = 10;
                text(' ');
                t.survival = 20;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                  include('skillres');
                  text(' ');
                });
                text(' ');
                t.traitname = 'party animal';
                text(' ');
                t.traitid = s.traits.t19;
                text(' ');
                t.trait = 19;
                text(' ');
                t.cost = 15;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Z-mark';
                text(' ');
                t.traitid = s.traits.t20;
                text(' ');
                t.trait = 20;
                text(' ');
                t.cost = 50;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
            }
            text('  ');
            if (s.mctraitspage === 2) {
              t.enhanced = true;
              el('div', { class: 'row' }, () => {
                t.traitname = 'adora sanor';
                t.traitid = s.traits.t41;
                t.trait = 41;
                t.cost = 50;
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'mountain man';
                text(' ');
                t.traitid = s.traits.t42;
                text(' ');
                t.trait = 42;
                text(' ');
                t.cost = 50;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'tavern owner';
                text(' ');
                t.traitid = s.traits.t43;
                text(' ');
                t.trait = 43;
                text(' ');
                t.cost = 45;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'educator';
                text(' ');
                t.traitid = s.traits.t44;
                text(' ');
                t.trait = 44;
                text(' ');
                t.cost = 50;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Occultist';
                text(' ');
                t.traitid = s.traits.t45;
                text(' ');
                t.trait = 45;
                text(' ');
                t.cost = 15;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'taskmaster';
                t.traitid = s.traits.t46;
                t.trait = 46;
                t.cost = 20;
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'kingpin';
                text(' ');
                t.traitid = s.traits.t47;
                text(' ');
                t.trait = 47;
                text(' ');
                t.cost = 50;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Pharmacist';
                text(' ');
                t.traitid = s.traits.t48;
                text(' ');
                t.trait = 48;
                text(' ');
                t.cost = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = "God's chosen";
                text(' ');
                t.traitid = s.traits.t49;
                text(' ');
                t.trait = 49;
                text(' ');
                t.cost = 30;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Oathsworn';
                text(' ');
                t.traitid = s.traits.t50;
                text(' ');
                t.trait = 50;
                text(' ');
                t.cost = 30;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.mctraitspage === 3) {
              t.enhanced = true;
              el('div', { class: 'row' }, () => {
                t.traitname = 'body odor';
                t.trait = 21;
                t.traitid = s.traits.t21;
                t.points = 10;
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'near-sighted';
                text(' ');
                t.traitid = s.traits.t22;
                text(' ');
                t.trait = 22;
                text(' ');
                t.points = 15;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'debt';
                text(' ');
                t.traitid = s.traits.t23;
                text(' ');
                t.trait = 23;
                text(' ');
                t.points = 15;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'gluttonous';
                text(' ');
                t.traitid = s.traits.t24;
                text(' ');
                t.trait = 24;
                text(' ');
                t.points = 15;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'limp';
                text(' ');
                t.traitid = s.traits.t25;
                text(' ');
                t.trait = 25;
                text(' ');
                t.points = 15;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'pacifist';
                t.trait = 26;
                t.traitid = s.traits.t26;
                t.points = 120;
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'stiffness';
                text(' ');
                t.traitid = s.traits.t27;
                text(' ');
                t.trait = 27;
                text(' ');
                t.points = 25;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'unlucky';
                text(' ');
                t.traitid = s.traits.t28;
                text(' ');
                t.trait = 28;
                text(' ');
                t.points = 20;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'weak-boned';
                text(' ');
                t.traitid = s.traits.t29;
                text(' ');
                t.trait = 29;
                text(' ');
                t.points = 25;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'weak-willed';
                text(' ');
                t.traitid = s.traits.t30;
                text(' ');
                t.trait = 30;
                text(' ');
                t.points = 25;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'lawful';
                t.trait = 60;
                t.traitid = s.traits.t60;
                t.points = 30;
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'stim allergy';
                text(' ');
                t.traitid = s.traits.t61;
                text(' ');
                t.trait = 61;
                text(' ');
                t.points = 70;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'sex addict';
                text(' ');
                t.traitid = s.traits.t62;
                text(' ');
                t.trait = 62;
                text(' ');
                t.points = 25;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'haunted';
                text(' ');
                t.traitid = s.traits.t63;
                text(' ');
                t.trait = 63;
                text(' ');
                t.points = 5;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'lone wolf';
                text(' ');
                t.traitid = s.traits.t64;
                text(' ');
                t.trait = 64;
                text(' ');
                t.points = 20;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'ordinary';
                t.trait = 51;
                t.traitid = s.traits.t51;
                t.points = 70;
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'ugly';
                text(' ');
                t.trait = 52;
                text(' ');
                t.traitid = s.traits.t52;
                text(' ');
                t.points = 40;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'misandrist';
                text(' ');
                t.trait = 53;
                text(' ');
                t.traitid = s.traits.t53;
                text(' ');
                t.points = 30;
                text(' ');
                capture(['traitid _trait _traitname _points'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
            }
            text('  ');
            if (s.mctraitspage === 4) {
              el('div', { class: 'row' }, () => {
                t.traitname = 'Adonis';
                t.trait = 31;
                t.traitid = s.traits.t31;
                t.enh = 25;
                t.cost = 40;
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Superb';
                text(' ');
                t.traitid = s.traits.t32;
                text(' ');
                t.trait = 32;
                text(' ');
                t.cost = 50;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Stryker V3';
                text(' ');
                t.traitid = s.traits.t33;
                text(' ');
                t.trait = 33;
                text(' ');
                t.cost = 75;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'inheritance';
                text(' ');
                t.traitid = s.traits.t34;
                text(' ');
                t.trait = 34;
                text(' ');
                t.cost = 30;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = '$750,000';
                text(' ');
                t.traitid = s.traits.t35;
                text(' ');
                t.trait = 35;
                text(' ');
                t.cost = 60;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                t.traitname = 'Coilgun';
                t.trait = 36;
                t.traitid = s.traits.t36;
                t.enh = 25;
                t.cost = 5;
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'great sword';
                text(' ');
                t.traitid = s.traits.t37;
                text(' ');
                t.trait = 37;
                text(' ');
                t.cost = 5;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'skillbooks';
                text(' ');
                t.traitid = s.traits.t38;
                text(' ');
                t.trait = 38;
                text(' ');
                t.cost = 10;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'Duraplate';
                text(' ');
                t.traitid = s.traits.t39;
                text(' ');
                t.trait = 39;
                text(' ');
                t.cost = 10;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = '25k Influence';
                text(' ');
                t.traitid = s.traits.t40;
                text(' ');
                t.trait = 40;
                text(' ');
                t.cost = 20;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
              html('<div class="tex5px"><br></div>');
              t.test1 = t.enhanced;
              el('div', { class: 'row' }, () => {
                t.traitname = 'Family man';
                t.trait = 55;
                t.traitid = s.traits.t55;
                t.enh = 25;
                t.enhanced = true;
                t.cost = 90;
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.enhanced = s.enhanced;
                text(' ');
                t.traitname = 'Old stash';
                text(' ');
                t.traitid = s.traits.t56;
                text(' ');
                t.trait = 56;
                text(' ');
                t.cost = 70;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'master sniper';
                text(' ');
                t.traitid = s.traits.t57;
                text(' ');
                t.trait = 57;
                text(' ');
                t.cost = 75;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = 'H.U.L.C. armor';
                text(' ');
                t.traitid = s.traits.t58;
                text(' ');
                t.trait = 58;
                text(' ');
                t.cost = 100;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
                text(' ');
                t.traitname = '$5,000,000';
                text(' ');
                t.traitid = s.traits.t59;
                text(' ');
                t.trait = 59;
                text(' ');
                t.cost = 200;
                text(' ');
                t.enh = 25;
                text(' ');
                capture(['traitid _trait _traitname _cost _enh'], () => {
                  text(' ');
                  include('ntraitlook');
                  text(' ');
                });
              });
            }
            text('  ');
          }
        });
        el('div', { class: 'pholder center tex17px' }, () => {
          html('<div class="tex12px"><strong>REMAINING POINTS</strong></div>');
          show(s.crepoints, '$crepoints');
        });
        el('div', { class: 'vendorleft' }, () => {
          el('div', { class: 'tinfoholder' }, () => {
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'signvendor' }, () => {
              if (s.shownum !== true) {
                text('character stats');
              } else {
                text('Traits');
              }
            });
            el('div', { class: 'shownum3 lighthover' }, () => {
              hovertip(
                () => {
                  if (s.shownum !== true) {
                    text('Show traits');
                  } else {
                    text('Show skills');
                  }
                },
                () => {
                  text(' ');
                  if (s.shownum !== true) {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/changer.png', 'Ntrait', () => {
                      s.shownum = true;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/changer2.png', 'Ntrait', () => {
                      s.shownum = false;
                    });
                    text(' ');
                  }
                  text(' ');
                },
              );
            });
            html('<div class="tex1px"><br></div>');
            if (s.shownum !== true) {
              el('div', { class: 'left padd10left' }, () => {
                if (s.masterstrength_cr >= -40) {
                  el('div', { class: 'row left' }, () => {
                    html('<div class="nameholder2"> <strong>STRENGTH:</strong>  </div>');
                    el('div', { class: 'valueholder2' }, () => {
                      if (s.masterstrength >= t.atricap) {
                        hovertip('cap reached!', () => {
                          el('div', { class: 'red' }, () => {
                            show(s.masterstrength, '$masterstrength');
                          });
                        });
                      } else {
                        text(' ');
                        show(s.masterstrength, '$masterstrength');
                      }
                      text(' ');
                      if (s.masterstrength_cr >= 1) {
                        el('div', { class: 'green' }, () => {
                          text('(+');
                          show(s.masterstrength_cr, '$masterstrength_cr');
                          text(')');
                        });
                      } else if (s.masterstrength_cr <= -1) {
                        el('div', { class: 'red' }, () => {
                          text('(');
                          show(s.masterstrength_cr, '$masterstrength_cr');
                          text(')');
                        });
                      }
                    });
                  });
                }
                text(' ');
                if (s.masterdex_cr >= -40) {
                  el('div', { class: 'row left' }, () => {
                    html('<div class="nameholder2"> <strong>DEXTERITY:</strong>  </div>');
                    el('div', { class: 'valueholder2' }, () => {
                      if (s.masterdex >= t.atricapdex) {
                        hovertip('cap reached!', () => {
                          el('div', { class: 'red' }, () => {
                            show(s.masterdex, '$masterdex');
                          });
                        });
                      } else {
                        text(' ');
                        show(s.masterdex, '$masterdex');
                      }
                      text(' ');
                      if (s.masterdex_cr >= 1) {
                        el('div', { class: 'green' }, () => {
                          text('(+');
                          show(s.masterdex_cr, '$masterdex_cr');
                          text(')');
                        });
                      } else if (s.masterdex_cr <= -1) {
                        el('div', { class: 'red' }, () => {
                          text('(');
                          show(s.masterdex_cr, '$masterdex_cr');
                          text(')');
                        });
                      }
                    });
                  });
                }
                text(' ');
                if (s.masterstamina_cr >= -40) {
                  el('div', { class: 'row left' }, () => {
                    html('<div class="nameholder2"> <strong>STAMINA:</strong>  </div>');
                    el('div', { class: 'valueholder2' }, () => {
                      if (s.masterstamina >= t.atricap) {
                        hovertip('cap reached!', () => {
                          el('div', { class: 'red' }, () => {
                            show(s.masterstamina, '$masterstamina');
                          });
                        });
                      } else {
                        text(' ');
                        show(s.masterstamina, '$masterstamina');
                      }
                      text(' ');
                      if (s.masterstamina_cr >= 1) {
                        el('div', { class: 'green' }, () => {
                          text('(+');
                          show(s.masterstamina_cr, '$masterstamina_cr');
                          text(')');
                        });
                      } else if (s.masterstamina_cr <= -1) {
                        el('div', { class: 'red' }, () => {
                          text('(');
                          show(s.masterstamina_cr, '$masterstamina_cr');
                          text(')');
                        });
                      }
                    });
                  });
                }
                text(' ');
                if (s.masterint_cr >= -40) {
                  el('div', { class: 'row' }, () => {
                    html('<div class="nameholder2"> <strong>INTELLIGENCE:</strong>  </div>');
                    el('div', { class: 'valueholder2 ' }, () => {
                      if (s.masterint >= t.atricap) {
                        hovertip('cap reached!', () => {
                          el('div', { class: 'red' }, () => {
                            show(s.masterint, '$masterint');
                          });
                        });
                      } else {
                        text(' ');
                        show(s.masterint, '$masterint');
                      }
                      text(' ');
                      if (s.masterint_cr >= 1) {
                        el('div', { class: 'green' }, () => {
                          text('(+');
                          show(s.masterint_cr, '$masterint_cr');
                          text(')');
                        });
                      } else if (s.masterint_cr <= -1) {
                        el('div', { class: 'red' }, () => {
                          text('(');
                          show(s.masterint_cr, '$masterint_cr');
                          text(')');
                        });
                      }
                    });
                  });
                }
                text(' ');
                if (s.masterwill_cr >= -40) {
                  el('div', { class: 'row' }, () => {
                    html('<div class="nameholder2"> <strong>WILLPOWER:</strong>  </div>');
                    el('div', { class: 'valueholder2' }, () => {
                      if (s.masterwill >= t.atricap) {
                        hovertip('cap reached!', () => {
                          el('div', { class: 'red' }, () => {
                            show(s.masterwill, '$masterwill');
                          });
                        });
                      } else {
                        text(' ');
                        show(s.masterwill, '$masterwill');
                      }
                      text(' ');
                      if (s.masterwill_cr >= 1) {
                        el('div', { class: 'green' }, () => {
                          text('(+');
                          show(s.masterwill_cr, '$masterwill_cr');
                          text(')');
                        });
                      } else if (s.masterwill_cr <= -1) {
                        el('div', { class: 'red' }, () => {
                          text('(');
                          show(s.masterwill_cr, '$masterwill_cr');
                          text(')');
                        });
                      }
                    });
                  });
                }
                text(' ');
                if (s.mastercharm_cr >= -40) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'nameholder2' }, () => {
                      hovertip(
                        () => {
                          html('Your Charm and personal appeal <br>when interacting with others.');
                        },
                        () => {
                          html('<strong>CHARISMA:</strong> ');
                        },
                      );
                    });
                    el('div', { class: 'valueholder2' }, () => {
                      if (s.mastercharm >= t.atricap) {
                        hovertip('cap reached!', () => {
                          el('div', { class: 'red' }, () => {
                            show(s.mastercharm, '$mastercharm');
                          });
                        });
                      } else {
                        text(' ');
                        show(s.mastercharm, '$mastercharm');
                      }
                      text(' ');
                      if (s.mastercharm_cr >= 1) {
                        el('div', { class: 'green' }, () => {
                          text('(+');
                          show(s.mastercharm_cr, '$mastercharm_cr');
                          text(')');
                        });
                      } else if (s.mastercharm_cr <= -1) {
                        el('div', { class: 'red' }, () => {
                          text('(');
                          show(s.mastercharm_cr, '$mastercharm_cr');
                          text(')');
                        });
                      }
                    });
                  });
                }
                text(' ');
                if (s.masterbeauty_cr >= -90) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'nameholder2' }, () => {
                      hovertip(
                        () => {
                          html('Your physical appearance and <br> attractiveness.');
                        },
                        () => {
                          html('<strong>BEAUTY:</strong> ');
                        },
                      );
                    });
                    el('div', { class: 'valueholder2' }, () => {
                      if (s.masterbeauty >= t.atricap) {
                        hovertip('cap reached!', () => {
                          el('div', { class: 'red' }, () => {
                            show(s.masterbeauty, '$masterbeauty');
                          });
                        });
                      } else {
                        text(' ');
                        show(s.masterbeauty, '$masterbeauty');
                      }
                      text(' ');
                      if (s.masterbeauty_cr >= 1) {
                        el('div', { class: 'green' }, () => {
                          text('(+');
                          show(s.masterbeauty_cr, '$masterbeauty_cr');
                          text(')');
                        });
                      } else if (s.masterbeauty_cr <= -1) {
                        el('div', { class: 'red' }, () => {
                          text('(');
                          show(s.masterbeauty_cr, '$masterbeauty_cr');
                          text(')');
                        });
                      }
                    });
                  });
                }
                el('div', { class: 'tex13px' }, () => {
                  if (s.aca_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'nameholder2' }, () => {
                        hovertip('History, demography and geography.', () => {
                          html('<strong>Academics:</strong> ');
                        });
                      });
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.aca, '$aca');
                        text(' ');
                        if (s.aca_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.aca_cr, '$aca_cr');
                            text(')');
                          });
                        } else if (s.aca_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.aca_cr, '$aca_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.medicine_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'nameholder2' }, () => {
                        hovertip(
                          () => {
                            html('Healing, recovery and<br> curing diseases.');
                          },
                          () => {
                            html('<strong>Medicine:</strong> ');
                          },
                        );
                      });
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.medicine, '$medicine');
                        text(' ');
                        if (s.medicine_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.medicine_cr, '$medicine_cr');
                            text(')');
                          });
                        } else if (s.medicine_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.medicine_cr, '$medicine_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.tech_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'nameholder2' }, () => {
                        hovertip(
                          () => {
                            html('Physics, computer knowledge<br> and technology.');
                          },
                          () => {
                            html('<strong>Science:</strong> ');
                          },
                        );
                      });
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.tech, '$tech');
                        text(' ');
                        if (s.tech_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.tech_cr, '$tech_cr');
                            text(')');
                          });
                        } else if (s.tech_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.tech_cr, '$tech_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.melee_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'nameholder2' }, () => {
                        hovertip(
                          () => {
                            html('Fighting unarmed or with<br> close combat weapons.');
                          },
                          () => {
                            html('<strong>Melee combat:</strong> ');
                          },
                        );
                      });
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.melee, '$melee');
                        text(' ');
                        if (s.melee_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.melee_cr, '$melee_cr');
                            text(')');
                          });
                        } else if (s.melee_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.melee_cr, '$melee_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.ranged_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Ranged combat:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.ranged, '$ranged');
                        text(' ');
                        if (s.ranged_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.ranged_cr, '$ranged_cr');
                            text(')');
                          });
                        } else if (s.ranged_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.ranged_cr, '$ranged_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.masterstealth_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Stealth:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.masterstealth, '$masterstealth');
                        text(' ');
                        if (s.masterstealth_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.masterstealth_cr, '$masterstealth_cr');
                            text(')');
                          });
                        } else if (s.masterstealth_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.masterstealth_cr, '$masterstealth_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.survival_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Survival:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.survival, '$survival');
                        text(' ');
                        if (s.survival_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.survival_cr, '$survival_cr');
                            text(')');
                          });
                        } else if (s.survival_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.survival_cr, '$survival_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.gambling_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Gambling:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        if (s.gambling >= t.atricap) {
                          hovertip('cap reached!', () => {
                            el('div', { class: 'red' }, () => {
                              show(s.gambling, '$gambling');
                            });
                          });
                        } else {
                          text(' ');
                          show(s.gambling, '$gambling');
                        }
                        text(' ');
                        if (s.gambling_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.gambling_cr, '$gambling_cr');
                            text(')');
                          });
                        } else if (s.gambling_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.gambling_cr, '$gambling_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.artisan_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Artisan:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.artisan, '$artisan');
                        text(' ');
                        if (s.artisan_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.artisan_cr, '$artisan_cr');
                            text(')');
                          });
                        } else if (s.artisan_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.artisan_cr, '$artisan_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.blacksmith_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Blacksmithing:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.blacksmith, '$blacksmith');
                        text(' ');
                        if (s.blacksmith_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.blacksmith_cr, '$blacksmith_cr');
                            text(')');
                          });
                        } else if (s.blacksmith_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.blacksmith_cr, '$blacksmith_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.manipulate_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'nameholder2' }, () => {
                        hovertip(
                          () => {
                            html('The skill of persuading NPCs<br>and make slaves more obedient.');
                          },
                          () => {
                            html('<strong>Manipulate:</strong>');
                          },
                        );
                      });
                      el('div', { class: 'valueholder2' }, () => {
                        if (s.manipulate >= t.atricap) {
                          hovertip('cap reached!', () => {
                            el('div', { class: 'red' }, () => {
                              show(s.manipulate, '$manipulate');
                            });
                          });
                        } else {
                          text(' ');
                          show(s.manipulate, '$manipulate');
                        }
                        text(' ');
                        if (s.manipulate_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.manipulate_cr, '$manipulate_cr');
                            text(')');
                          });
                        } else if (s.manipulate_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.manipulate_cr, '$manipulate_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.fuckskill_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Copulation:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        if (s.fuckskill >= t.atricap) {
                          hovertip('cap reached!', () => {
                            el('div', { class: 'red' }, () => {
                              show(s.fuckskill, '$fuckskill');
                            });
                          });
                        } else {
                          text(' ');
                          show(s.fuckskill, '$fuckskill');
                        }
                        text(' ');
                        if (s.fuckskill_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.fuckskill_cr, '$fuckskill_cr');
                            text(')');
                          });
                        } else if (s.fuckskill_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.fuckskill_cr, '$fuckskill_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.bondskill_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Bondage:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.bondskill, '$bondskill');
                        text(' ');
                        if (s.bondskill_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.bondskill_cr, '$bondskill_cr');
                            text(')');
                          });
                        } else if (s.bondskill_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.bondskill_cr, '$bondskill_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.whipskill_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Flagellation:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        show(s.whipskill, '$whipskill');
                        text(' ');
                        if (s.whipskill_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.whipskill_cr, '$whipskill_cr');
                            text(')');
                          });
                        } else if (s.whipskill_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.whipskill_cr, '$whipskill_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                  text(' ');
                  if (s.lickskill_cr >= -40) {
                    el('div', { class: 'row' }, () => {
                      html('<div class="nameholder2"> <strong>Kissing:</strong>  </div>');
                      el('div', { class: 'valueholder2' }, () => {
                        if (s.kisskill >= t.atricap) {
                          hovertip('cap reached!', () => {
                            el('div', { class: 'red' }, () => {
                              show(s.kisskill, '$kisskill');
                            });
                          });
                        } else {
                          text(' ');
                          show(s.kisskill, '$kisskill');
                        }
                        text(' ');
                        if (s.kisskill_cr >= 1) {
                          el('div', { class: 'green' }, () => {
                            text('(+');
                            show(s.kisskill_cr, '$kisskill_cr');
                            text(')');
                          });
                        } else if (s.kisskill_cr <= -1) {
                          el('div', { class: 'red' }, () => {
                            text('(');
                            show(s.kisskill_cr, '$kisskill_cr');
                            text(')');
                          });
                        }
                      });
                    });
                  }
                });
              });
            } else {
              el('div', { class: 'left padd50left' }, () => {
                el('div', { class: 'left tex17px bold uppernocut' }, () => {
                  if (s.traits.t1.state === 1) {
                    html('Attractive<br>');
                  }
                  text(' ');
                  if (s.traits.t2.state === 1) {
                    html('Brainy<br>');
                  }
                  text(' ');
                  if (s.traits.t3.state === 1) {
                    html('Crackshot<br>');
                  }
                  text(' ');
                  if (s.traits.t4.state === 1) {
                    html('Crafter<br>');
                  }
                  text(' ');
                  if (s.traits.t5.state === 1) {
                    html('Deadly strike<br>');
                  }
                  text(' ');
                  if (s.traits.t6.state === 1) {
                    html('Disciplined<br>');
                  }
                  text(' ');
                  if (s.traits.t7.state === 1) {
                    html('Engineer<br>');
                  }
                  text(' ');
                  if (s.traits.t8.state === 1) {
                    html('Gunslinger<br>');
                  }
                  text(' ');
                  if (s.traits.t9.state === 1) {
                    html('Well-hung<br>');
                  }
                  text(' ');
                  if (s.traits.t10.state === 1) {
                    html('Massive load<br>');
                  }
                  text(' ');
                  if (s.traits.t11.state === 1) {
                    html('Techie<br>');
                  }
                  text(' ');
                  if (s.traits.t12.state === 1) {
                    html('Tough<br>');
                  }
                  text(' ');
                  if (s.traits.t13.state === 1) {
                    html('Preacher<br>');
                  }
                  text(' ');
                  if (s.traits.t14.state === 1) {
                    html('Sharpshooter<br>');
                  }
                  text(' ');
                  if (s.traits.t15.state === 1) {
                    html('Manhunter<br>');
                  }
                  text(' ');
                  if (s.traits.t16.state === 1) {
                    html('Teen subduer<br>');
                  }
                  text(' ');
                  if (s.traits.t17.state === 1) {
                    html('Wealthy<br>');
                  }
                  text(' ');
                  if (s.traits.t18.state === 1) {
                    html('Wildborn<br>');
                  }
                  text(' ');
                  if (s.traits.t19.state === 1) {
                    html('Party Animal<br>');
                  }
                  text(' ');
                  if (s.traits.t20.state === 1) {
                    html('Z-mark<br>');
                  }
                  text(' ');
                  if (s.traits.t42.state === 1) {
                    html('Mountain man<br>');
                  }
                  text(' ');
                  if (s.traits.t43.state === 1) {
                    html('Tavern owner<br>');
                  }
                  text(' ');
                  if (s.traits.t44.state === 1) {
                    html('Educator<br>');
                  }
                  text(' ');
                  if (s.traits.t45.state === 1) {
                    html('Occultist<br>');
                  }
                  text(' ');
                  if (s.traits.t46.state === 1) {
                    html('Taskmaster<br>');
                  }
                  text(' ');
                  if (s.traits.t47.state === 1) {
                    html('Kingpin<br>');
                  }
                  text(' ');
                  if (s.traits.t48.state === 1) {
                    html('Pharmacist<br>');
                  }
                  text(' ');
                  if (s.traits.t49.state === 1) {
                    html("God's Chosen<br>");
                  }
                  text(' ');
                  if (s.traits.t50.state === 1) {
                    html('Oathsworn<br>');
                  }
                  text(' ');
                  if (s.traits.t21.state === 1) {
                    html('Body odor<br>');
                  }
                  text(' ');
                  if (s.traits.t22.state === 1) {
                    html('Near-sighted<br>');
                  }
                  text(' ');
                  if (s.traits.t23.state === 1) {
                    html('Debt<br>');
                  }
                  text(' ');
                  if (s.traits.t24.state === 1) {
                    html('Gluttonous<br>');
                  }
                  text(' ');
                  if (s.traits.t25.state === 1) {
                    html('Limp<br>');
                  }
                  text(' ');
                  if (s.traits.t26.state === 1) {
                    html('Pacifist<br>');
                  }
                  text(' ');
                  if (s.traits.t27.state === 1) {
                    html('Stiffness<br>');
                  }
                  text(' ');
                  if (s.traits.t28.state === 1) {
                    html('Unlucky<br>');
                  }
                  text(' ');
                  if (s.traits.t29.state === 1) {
                    html('Weak-boned<br>');
                  }
                  text(' ');
                  if (s.traits.t30.state === 1) {
                    html('Weak-willed<br>');
                  }
                  text(' ');
                  if (s.traits.t60.state === 1) {
                    html('Lawful<br>');
                  }
                  text(' ');
                  if (s.traits.t61.state === 1) {
                    html('Stimpack allergy<br>');
                  }
                  text(' ');
                  if (s.traits.t62.state === 1) {
                    html('Sex addict<br>');
                  }
                  text(' ');
                  if (s.traits.t63.state === 1) {
                    html('Haunted<br>');
                  }
                  text(' ');
                  if (s.traits.t64.state === 1) {
                    html('Lone wolf<br>');
                  }
                });
              });
            }
            html('<br><br>');
          });
        });
      });
      el('div', { class: 'traitbot' }, () => {
        el('div', { class: 'row ulvendor' }, () => {
          el('div', { class: 'resholder' }, () => {
            if (s.crepage !== 4 && s.postcre === undefined) {
              link('biography', 'Ntrait', () => {
                s.crepage = 4;
              });
            } else {
              html('<p class="ulvendoriown">biography</p>');
            }
          });
          el('div', { class: 'resholder' }, () => {
            if (s.crepage !== 1 && s.postcre === undefined) {
              link('Skill classes', 'Ntrait', () => {
                s.crepage = 1;
              });
            } else {
              html('<p class="ulvendoriown">skill classes</p>');
            }
          });
          el('div', { class: 'resholder' }, () => {
            if (s.crepage !== 2 && s.postcre === undefined) {
              link('Attributes', 'Ntrait', () => {
                s.crepage = 2;
              });
            } else {
              html('<p class="ulvendoriown">Attributes</p>');
            }
          });
          el('div', { class: 'resholder' }, () => {
            if (s.crepage !== 3) {
              link('Traits', 'Ntrait', () => {
                s.crepage = 3;
              });
            } else {
              html('<p class="ulvendoriown">Traits</p>');
            }
          });
          el('div', { class: 'resholder' }, () => {
            if (s.crepage !== 5 && s.postcre === undefined) {
              link('game settings', 'Ntrait', () => {
                s.crepage = 5;
              });
            } else {
              html('<p class="ulvendoriown">game settings</p>');
            }
          });
        });
      });
      el('div', { class: 'traitbot2' }, () => {
        el('div', { class: 'ulvendor' }, () => {
          if (s.changename !== true) {
            text(' ');
            if (s.postcre === undefined) {
              text(' ');
              link('Start game!', 'Creation4', () => {
                s.postcre = 1;
              });
              text(' ');
            } else {
              text(' ');
              action('start game!', () => {
                text(' ');
                goto('Home');
                text(' ');
                s.masterstamina += s.masterstamina_cr;
                text(' ');
                s.masterstrength += s.masterstrength_cr;
                text(' ');
                s.masterdex += s.masterdex_cr;
                text(' ');
                s.masterint += s.masterint_cr;
                text(' ');
                s.masterwill += s.masterwill_cr;
                text(' ');
                s.aca += s.aca_cr;
                text(' ');
                s.medicine += s.medicine_cr;
                text(' ');
                s.tech += s.tech_cr;
                text(' ');
                s.melee += s.melee_cr;
                text(' ');
                s.ranged += s.ranged_cr;
                text(' ');
                s.masterstealth += s.masterstealth_cr;
                text(' ');
                s.survival += s.survival_cr;
                text(' ');
                s.gambling += s.gambling_cr;
                text(' ');
                s.performance += s.performance_cr;
                text(' ');
                s.artisan += s.artisan_cr;
                text(' ');
                s.blacksmith += s.blacksmith_cr;
                text(' ');
                s.manipulcre += s.manipulcre_cr;
                text(' ');
                s.mastercharm += s.mastercharm_cr;
                text(' ');
                s.fuckskill += s.fuckskill_cr;
                text(' ');
                s.kisskill += s.kisskill_cr;
                text(' ');
                s.lickskill += s.lickskill_cr;
                text(' ');
                s.bondskill += s.bondskill_cr;
                text(' ');
                s.whipskill += s.whipskill_cr;
                text(' ');
              });
              text(' ');
            }
            text(' ');
          } else {
            html('<p class="ulvendorown">Start game!</p>');
          }
        });
      });
      if (s.changename === true) {
        html('<div class="contholder"> <em><strong>ENTER YOUR NAME TO CONTINUE!</strong></em> </div>');
      }
      text('  ');
      include('NewSounds');
    });
  });
}
