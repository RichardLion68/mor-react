// Migrated from Twine passage "Ach" (tags: nobr gray no-transition).
import { el, hovertip, html, image, link, s, text } from '../../api';

export const meta = { name: 'Ach', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_Ach() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      html('<div class="headsign">achievements</div><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach1 === true) {
            text(' ');
            hovertip('Has accumulated $10,000+', () => {
              text(' ');
              image(s.imgpath + 'Player/ach1.png');
              text(' ');
            });
            html('<br><div class="bigtex">COFFER HUGGER</div>');
          } else {
            text(' ');
            hovertip('Has accumulated $10,000+', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach1.png');
              });
            });
            html('<div class="bigtex opac">COFFER HUGGER</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach2 === true) {
            text(' ');
            hovertip('Has accumulated $25,000+', () => {
              text(' ');
              image(s.imgpath + 'Player/ach2.png');
              text(' ');
            });
            html('<br><div class="bigtex">COFFER FILLER</div>');
          } else {
            text(' ');
            hovertip('Has accumulated $25,000+', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach2.png');
              });
            });
            html('<div class="bigtex opac">COFFER FILLER</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach3 === true) {
            text(' ');
            hovertip('Has accumulated $100,000+', () => {
              text(' ');
              image(s.imgpath + 'Player/ach3.png');
              text(' ');
            });
            html('<br><div class="bigtex">MASTER OF COINS</div>');
          } else {
            text(' ');
            hovertip('Has accumulated $100,000+', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach3.png');
              });
            });
            html('<div class="bigtex opac">MASTER OF COINS</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach4 === true) {
            text(' ');
            hovertip('Has accumulated $1,000,000+', () => {
              text(' ');
              image(s.imgpath + 'Player/ach4.png');
              text(' ');
            });
            html('<br><div class="bigtex">AFFLUENT</div>');
          } else {
            text(' ');
            hovertip('Has accumulated $1,000,000+', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach4.png');
              });
            });
            html('<div class="bigtex opac">AFFLUENT</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach5 === true) {
            text(' ');
            hovertip('Has accumulated $25,000,000+', () => {
              text(' ');
              image(s.imgpath + 'Player/ach5.png');
              text(' ');
            });
            html('<br><div class="bigtex">PLUTOCRAT</div>');
          } else {
            text(' ');
            hovertip('Has accumulated $25,000,000+', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach5.png');
              });
            });
            html('<div class="bigtex opac">PLUTOCRAT</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach6 === true) {
            text(' ');
            hovertip('Has earned 10,000+ Influence', () => {
              text(' ');
              image(s.imgpath + 'Player/ach6.png');
              text(' ');
            });
            html('<br><div class="bigtex">LESSER NOBILITY</div>');
          } else {
            text(' ');
            hovertip('Has earned 10,000+ Influence', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach6.png');
              });
            });
            html('<div class="bigtex opac">LESSER NOBILITY</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach7 === true) {
            text(' ');
            hovertip('Has earned 50,000+ Influence', () => {
              text(' ');
              image(s.imgpath + 'Player/ach7.png');
              text(' ');
            });
            html('<br><div class="bigtex">HIGH NOBILITY</div>');
          } else {
            text(' ');
            hovertip('Has earned 50,000+ Influence', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach7.png');
              });
            });
            html('<div class="bigtex opac">HIGH NOBILITY</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach8 === true) {
            text(' ');
            hovertip('Has earned 100,000+ Influence', () => {
              text(' ');
              image(s.imgpath + 'Player/ach8.png');
              text(' ');
            });
            html('<br><div class="bigtex">SPHEREMASTER</div>');
          } else {
            text(' ');
            hovertip('Has earned 100,000+ Influence', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach8.png');
              });
            });
            html('<div class="bigtex opac">SPHEREMASTER</div>');
          }
        });
      });
      html('<br><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach13 === true) {
            text(' ');
            hovertip('Has reached 90+ in all Attributes', () => {
              text(' ');
              image(s.imgpath + 'Player/ach9.png');
              text(' ');
            });
            html('<br><div class="bigtex">MASTER</div>');
          } else {
            text(' ');
            hovertip('Has reached 90+ in all Attributes', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach9.png');
              });
            });
            html('<div class="bigtex opac">MASTER</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach9 === true) {
            text(' ');
            hovertip('Has reached 130+ in all Attributes', () => {
              text(' ');
              image(s.imgpath + 'Player/ach13.png');
              text(' ');
            });
            html('<br><div class="bigtex">UBERMENSCH</div>');
          } else {
            text(' ');
            hovertip('Has reached 130+ in all Attributes', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach13.png');
              });
            });
            html('<div class="bigtex opac">UBERMENSCH</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach10 === true) {
            text(' ');
            hovertip('Has reached 75+ in Occult', () => {
              text(' ');
              image(s.imgpath + 'Player/ach10.png');
              text(' ');
            });
            html('<br><div class="bigtex">MAGUS</div>');
          } else {
            text(' ');
            hovertip('Has reached 75+ in Occult', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach10.png');
              });
            });
            html('<div class="bigtex opac">MAGUS</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach15 === true) {
            text(' ');
            hovertip('Has reached 150+ in Ranged combat', () => {
              text(' ');
              image(s.imgpath + 'Player/ach15.png');
              text(' ');
            });
            html('<br><div class="bigtex">MARKSMAN</div>');
          } else {
            text(' ');
            hovertip('Has reached 150+ in Ranged combat', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach15.png');
              });
            });
            html('<div class="bigtex opac">MARKSMAN</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach16 === true) {
            text(' ');
            hovertip('Has reached 150+ in Melee combat', () => {
              text(' ');
              image(s.imgpath + 'Player/ach16.png');
              text(' ');
            });
            html('<br><div class="bigtex">MARTIAL ARTIST</div>');
          } else {
            text(' ');
            hovertip('Has reached 150+ in Melee combat', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach16.png');
              });
            });
            html('<div class="bigtex opac">MARTIAL ARTIST</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach11 === true) {
            text(' ');
            hovertip('Has reached 500+ Power value', () => {
              text(' ');
              image(s.imgpath + 'Player/ach11.png');
              text(' ');
            });
            html('<br><div class="bigtex">KNIGHT OF IKAANOS</div>');
          } else {
            text(' ');
            hovertip('Has reached 500+ Power value', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach11.png');
              });
            });
            html('<div class="bigtex opac">KNIGHT OF IKAANOS</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach12 === true) {
            text(' ');
            hovertip('Has reached 2,000+ Power value', () => {
              text(' ');
              image(s.imgpath + 'Player/ach12.png');
              text(' ');
            });
            html('<br><div class="bigtex">WARLORD</div>');
          } else {
            text(' ');
            hovertip('Has reached 2,000+ Power value', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach12.png');
              });
            });
            html('<div class="bigtex opac">WARLORD</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach14 === true) {
            text(' ');
            hovertip('Has reached 10,000+ Power value', () => {
              text(' ');
              image(s.imgpath + 'Player/ach14.png');
              text(' ');
            });
            html('<br><div class="bigtex">MASTER OF RAANA</div>');
          } else {
            text(' ');
            hovertip('Has reached 10,000+ Power value', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach14.png');
              });
            });
            html('<div class="bigtex opac">MASTER OF RAANA</div>');
          }
        });
      });
      html('<br><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach40 === true) {
            text(' ');
            hovertip('Has 4+ active factories', () => {
              text(' ');
              image(s.imgpath + 'Player/ach40.png');
              text(' ');
            });
            html('<br><div class="bigtex">INDUSTRY LORD</div>');
          } else {
            text(' ');
            hovertip('Has 4+ active factories', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach40.png');
              });
            });
            html('<div class="bigtex opac">INDUSTRY LORD</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach20 === true) {
            text(' ');
            hovertip('Has defeated The Terror From The Deep', () => {
              text(' ');
              image(s.imgpath + 'Player/ach20.png');
              text(' ');
            });
            html('<br><div class="bigtex">MONSTER SLAYER</div>');
          } else {
            text(' ');
            hovertip('Has defeated The Terror From The Deep', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach20.png');
              });
            });
            html('<div class="bigtex opac">MONSTER SLAYER</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach21 === true) {
            text(' ');
            hovertip('Has defeated The Void Beast', () => {
              text(' ');
              image(s.imgpath + 'Player/ach21.png');
              text(' ');
            });
            html('<br><div class="bigtex">VOID GUARDIAN</div>');
          } else {
            text(' ');
            hovertip('Has defeated The Void Beast', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach21.png');
              });
            });
            html('<div class="bigtex opac">VOID GUARDIAN</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach39 === true) {
            text(' ');
            hovertip('Has defeated the Urban titans', () => {
              text(' ');
              image(s.imgpath + 'Player/ach39.png');
              text(' ');
            });
            html('<br><div class="bigtex">ENFORCER</div>');
          } else {
            text(' ');
            hovertip('Has defeated the Urban titans', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach39.png');
              });
            });
            html('<div class="bigtex opac">ENFORCER</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach32 === true) {
            text(' ');
            hovertip("Has defeated the HULK in Kasey's park", () => {
              text(' ');
              image(s.imgpath + 'Player/ach32.png');
              text(' ');
            });
            html('<br><div class="bigtex">HULK DESTROYER</div>');
          } else {
            text(' ');
            hovertip("Has defeated the HULK in Kasey's park", () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach32.png');
              });
            });
            html('<div class="bigtex opac">HULK DESTROYER</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach41 === true) {
            text(' ');
            hovertip('Has defeated the dengi king Azuk', () => {
              text(' ');
              image(s.imgpath + 'Player/ach41.png');
              text(' ');
            });
            html('<br><div class="bigtex">KINGSLAYER</div>');
          } else {
            text(' ');
            hovertip('Has defeated the dengi king Azuk', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach41.png');
              });
            });
            html('<div class="bigtex opac">KINGSLAYER</div>');
          }
        });
      });
      html('<br><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach33 === true) {
            text(' ');
            hovertip('has 50+ household NPCs', () => {
              text(' ');
              image(s.imgpath + 'Player/ach33.png');
              text(' ');
            });
            html('<br><div class="bigtex">PEOPLE PERSON</div>');
          } else {
            text(' ');
            hovertip('has 50+ household NPCs', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach33.png');
              });
            });
            html('<div class="bigtex opac">PEOPLE PERSON</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach34 === true) {
            text(' ');
            hovertip('Has completed 250+ bounties', () => {
              text(' ');
              image(s.imgpath + 'Player/ach34.png');
              text(' ');
            });
            html('<br><div class="bigtex">BOUNTY HUNTER</div>');
          } else {
            text(' ');
            hovertip('Has completed 250+ bounties', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach34.png');
              });
            });
            html('<div class="bigtex opac">BOUNTY HUNTER</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach35 === true) {
            text(' ');
            hovertip('Has 10+ wives', () => {
              text(' ');
              image(s.imgpath + 'Player/ach35.png');
              text(' ');
            });
            html('<br><div class="bigtex">WIFE COLLECTOR</div>');
          } else {
            text(' ');
            hovertip('Has 10+ wives', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach35.png');
              });
            });
            html('<div class="bigtex opac">WIFE COLLECTOR</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach36 === true) {
            text(' ');
            hovertip('Has reached 100+ in Copulation', () => {
              text(' ');
              image(s.imgpath + 'Player/ach36.png');
              text(' ');
            });
            html('<br><div class="bigtex">COPULATOR</div>');
          } else {
            text(' ');
            hovertip('Has reached 100+ in Copulation', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach36.png');
              });
            });
            html('<div class="bigtex opac">COPULATOR</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach38 === true) {
            text(' ');
            hovertip('Has 10+ NPCs with Corruption 100+', () => {
              text(' ');
              image(s.imgpath + 'Player/ach38.png');
              text(' ');
            });
            html('<br><div class="bigtex">CORRUPTOR</div>');
          } else {
            text(' ');
            hovertip('Has 10+ NPCs with Corruption 100+', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach38.png');
              });
            });
            html('<div class="bigtex opac">CORRUPTOR</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach37 === true) {
            text(' ');
            hovertip(
              () => {
                html('<center>At least One NPC has swallowed <br>10+ liters (338+ ounces) of semen</center>');
              },
              () => {
                text(' ');
                image(s.imgpath + 'Player/ach37.png');
                text(' ');
              },
            );
            html('<br><div class="bigtex">WELL-FILLED</div>');
          } else {
            text(' ');
            hovertip(
              () => {
                html('<center>At least One NPC has swallowed <br> 10+ liters (338+ ounces) of semen</center>');
              },
              () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Player/ach37.png');
                });
              },
            );
            html('<div class="bigtex opac">WELL-FILLED</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach31 === true) {
            text(' ');
            hovertip('Invested in Walton and Abbot Roo', () => {
              text(' ');
              image(s.imgpath + 'Player/ach31.png');
              text(' ');
            });
            html('<br><div class="bigtex">KING OF REDHAVEN</div>');
          } else {
            text(' ');
            hovertip('Invested in Walton and Abbot Roo', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach31.png');
              });
            });
            html('<div class="bigtex opac">KING OF REDHAVEN</div>');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          if (s.ach30 === true) {
            text(' ');
            hovertip('Has completed New World Order', () => {
              text(' ');
              image(s.imgpath + 'Player/ach30.png');
              text(' ');
            });
            html('<br><div class="bigtex">THE SWALLOW</div>');
          } else {
            text(' ');
            hovertip('Has completed New World Order', () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Player/ach30.png');
              });
            });
            html('<div class="bigtex opac">THE SWALLOW</div>');
          }
        });
      });
      el('div', { class: 'storybottomlow ulsmall' }, () => {
        link('Return', 'EcoList');
      });
    });
  });
}
