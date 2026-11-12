// Migrated from Twine passage "Sextime" (tags: gray no-transition).
import { el, goto, html, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Sextime', tags: ['gray', 'no-transition'] };

export default function p_Sextime() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.sextime = true;
          text(' ');
          s.pic = 1;
          text(' ');
          include('ResetAllValues');
          s.action10b = false;
          s.gotooral = false;
          s.gotopussy = false;
          s.gotoanal = false;
          s.pussynow = false;
          s.oralnow = false;
          s.analnow = false;
          s.hadoral = false;
          s.hadanal = false;
          s.hadpussy = false;
          s.normsuggest = false;
          s.domsuggest = false;
          s.sadisuggest = false;
          s.poutass = false;
          s.morepout = false;
          s.poutpussy = false;
          s.poutmorepussy = false;
          s.poutanal = false;
          s.morepoutanal = false;
          s.actsugg = false;
          s.comesfromchange = false;
          s.persuadeagainsuccess = false;
          s.othercum = false;
          s.deepcum = false;
          s.iswashingcock = false;
          s.washtimetotal = 0;
          s.gaveinicred = false;
          s.drool = 0;
          s.gaveoralcred_once = false;
          s.gaveanalcred_once = false;
          s.gavepussycred_once = false;
          s.suggestdone = false;
          s.suggestcon = false;
          s.analvirgincancel = false;
          s.virgincancel = false;
          s.virgintimetotal = 0;
          s.virginrounds = 0;
          s.hadanalvirgin = false;
          s.hadvirgin = false;
          s.gotoanalvirgin = false;
          s.gotovirgin = false;
          s.cumscene1 = true;
          s.throatcum = false;
          s.oraltimetotal = 0;
          s.pussytimetotal = 0;
          s.analtimetotal = 0;
          s.putin = false;
          s.washcancel = false;
          s.holdrounds = 0;
          s.sexfeel = 0;
          s.washcockrounds = 0;
          s.event4 = true;
          s.sexscene = 0;
          s.poutnow = false;
          s.jumpup = 0;
          s.sofafinger = 0;
          s.action5 = false;
          s.oralwhip = 0;
          s.isjerking = 0;
          s.analfinger = 0;
          delete s.gounc;
          delete s.goingtooff;
          s.adpos = 0;
          if (s.cumbuild <= 3) {
            s.fuckcount = 10;
          }
          if (s.cumbuild >= 4 && s.cumbuild <= 8) {
            s.fuckcount = 8;
          }
          if (s.cumbuild >= 9 && s.cumbuild <= 12) {
            text(' ');
            s.fuckcount = 7;
          }
          if (s.cumbuild >= 13 && s.cumbuild <= 18) {
            s.fuckcount = 6;
          }
          if (s.cumbuild >= 19 && s.cumbuild <= 24) {
            text(' ');
            s.fuckcount = 5;
          }
          if (s.cumbuild >= 25 && s.cumbuild <= 29) {
            s.fuckcount = 4;
          }
          if (s.cumbuild >= 30) {
            s.fuckcount = 3;
          }
          if (s.masterstamina >= 80) {
            s.fuckcount += 1;
          }
          if (s.fuckskill >= 80) {
            s.fuckcount += 1;
          }
          if (s.likeoral <= -10) {
            s.likeoral = -10;
          }
          if (s.likepussy <= -10) {
            s.likepussy = -10;
          }
          if (s.likeanal <= -10) {
            s.likeanal = -10;
          }
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.quickbj === true) {
            text(' ');
            include('RoomGo2');
            text(' ');
            goto('Oralini');
            text(' ');
            s.oralnow = true;
            text(' ');
            s.washcockrounds = 0;
            text(' ');
            s.action12 = false;
            s.action6 = false;
            text(' ');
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
            t.blockbelow = true;
            text(' ');
            s.take = 1;
            text(' ');
          }
          text(' ');
          if (t.blockbelow === undefined) {
            text(' ');
            if (s.cancelmakeout === true && s.bondage <= 0) {
              text(' ');
              el('b', {}, () => {
                el('em', {}, () => {
                  text(" You've turned off ");
                  show(s.girlname, '$girlname');
                  html(
                    ' while attempting to seduce her, which makes all persuasion attempts harder to perform. <br><br>',
                  );
                });
              });
              text(' ');
            }
            text(' ');
            include('Fuckcount');
            html('<br><br> What type of sex did you have in mind? ');
            if (t.npc.belted >= 1) {
              html('<br><br> You need to remove ');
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
              text(' to enable anal and vaginal sex. ');
              t.belton = true;
              text(' ');
            }
            text(' ');
            if (s.masterfilth >= 50 && s.refuseoral === true) {
              s.refuseoral = false;
            }
            text(' ');
            if (s.noanalday === true || s.refusedanalvirgin === true) {
              html('<br><br>');
              show(s.girlname, '$girlname');
              text(' refuses to have anal sex with you! ');
              t.tempsay = true;
              text(' ');
            }
            text(' ');
            if (t.cumaddict === true) {
              text(' ');
              s.nooralday = false;
              text(' ');
              s.refuseoral = false;
              text(' ');
            }
            text(' ');
            if (s.nooralday === true || s.refuseoral === true) {
              html("<br><br> She's not interested in giving you a blowjob today. ");
              t.tempsay = true;
              text(' ');
              if (s.refuseoral === true) {
                html(' Things might change if you <strong>take a shower!</strong>');
              }
            }
            text(' ');
            if (s.nopussyday === true || s.refusedvirgin === true) {
              html('<br><br> The girl refuses to have vaginal sex with you!  ');
              t.tempsay = true;
              text(' ');
            }
            text(' ');
            if (t.tempsay === true) {
              html("<br><br> You're not able to persuade her again until some time has passed. ");
            }
            text(' ');
            if (s.scarefactor >= 1 && t.npc.willpower >= 5) {
              html('<br><br>');
              el('strong', {}, () => {
                el('em', {}, () => {
                  text('All persuasion attempts concerning sex and intimacy are noticably affected until ');
                  show(s.girlnames, '$girlnames');
                  text(' Anger effect clears.');
                });
              });
              text(' ');
            }
            text(' ');
            if (t.npc.traitpain >= 75) {
              html('<br><br><strong>Painbound Trait Effect!</strong><br>');
              show(s.girlname, '$girlname');
              text(' has a reduced chance of initiating an orgasm (-90%) unless her Pain is 6+. ');
            }
            text(' ');
            if (t.npc.traitsu >= 75 && s.mctraitugly) {
              html('<br><br><strong>Superficial + Ugly Trait Combination Effect!</strong><br>');
              if (s.willpower <= 4) {
                text("Even if she doesn't show it, you");
              } else {
                text('You');
              }
              text(' notice that ');
              show(s.girlname, '$girlname');
              text(
                ' is utterly disgusted by your physical appearance. All sexual interactions receive a -20 chance modifier in addition to her standard Superficial penalties. ',
              );
              if (t.npc.willpower >= 20 && t.npc.masterlove <= 59) {
                html('<br><br>');
                t.ranug = random(1, 10);
                el('strong', {}, () => {
                  show(t.girlname, '_girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ranug === 1) {
                    text('(Long silence) Eh... Yes?');
                  }
                  text(' ');
                  if (t.ranug === 2) {
                    text('(Gulps) Hey... Sir. What... did you have in mind?');
                  }
                  text(' ');
                  if (t.ranug === 3) {
                    text('(Squints her eyes) Eh. Yeah?');
                  }
                  text(' ');
                  if (t.ranug === 4) {
                    text('(Takes a slow step backwards)...');
                  }
                  text(' ');
                  if (t.ranug === 5) {
                    text('Anything... in mind?');
                  }
                  text(' ');
                  if (t.ranug === 6) {
                    text('(Long sigh) So... I think I should get going.');
                  }
                  text(' ');
                  if (t.ranug === 7) {
                    text('(Awkward silence)...');
                  }
                  text(' ');
                  if (t.ranug === 8) {
                    text('Eh.. Yeah?');
                  }
                  text(' ');
                  if (t.ranug === 9) {
                    text('(Fake smile) Yeah?');
                  }
                  text(' ');
                  if (t.ranug === 10) {
                    text('(Takes a deep breath)... So, did you have anything in mind or may I go?');
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.hunger <= 9) {
              html('<br><br>');
              el('strong', {}, () => {
                el('em', {}, () => {
                  show(s.girlname, '$girlname');
                  html(
                    ' is hungry! Persuasion attempts regarding oral sex receive a small bonus.<strong><em> </em></strong>',
                  );
                });
              });
            }
            text(' ');
            if (s.girlid === 214 && t.npc.likesadist <= 39) {
              text(' ');
              if (s.npc.av1.state >= 1) {
                text(' ');
                if (
                  s.npc.av1.bondage >= 1 ||
                  s.npc.av1.pussywear >= 50 ||
                  s.npc.av1.analwear >= 50 ||
                  s.npc.av1.oralwear >= 50
                ) {
                  text(' ');
                  t.valchance = true;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.npc.av42.state >= 1) {
                text(' ');
                if (
                  s.npc.av42.bondage >= 1 ||
                  s.npc.av42.pussywear >= 50 ||
                  s.npc.av42.analwear >= 50 ||
                  s.npc.av42.oralwear >= 50
                ) {
                  text(' ');
                  t.valchance = true;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.valchance === true) {
                html(
                  '<br><center> <strong>PROTECTIVE BONUS ACTIVE!</strong> <br>' +
                    ' Valeria is currently much easier to persuade into having sex (+200)! </center><br>',
                );
                t.ran = random(1, 5);
                html('<strong>Valeria:</strong>');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text('Here I am if you want to dump your load somehwere. Stay away from Tori and Lovisa, okay?');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('I\'m the only "Helm girl" you can use for your sexual gratification, okay?');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("Alright, let's get this over with. I'm yours.");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Let me be your cum-dumpster, ');
                    show(s.callname, '$callname');
                    text('.');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text("I'm willing to do anything, okay? Just stay away from my family.");
                  }
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.hascummed === true) {
            html("<br><br><strong>You're sexually depleted and cannot initiate any intimate acts right now.</strong> ");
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
            if (s.noanalday !== true && s.analvirgin !== true && t.belton !== true) {
              text(' ');
              link('Anal sex', 'Currentfeeling', () => {
                s.gotoanal = true;
              });
            }
            text(' ');
            if (s.noanalday === true) {
              html('<p class="usedpass">Anal sex</p>');
            }
            text(' ');
            if (s.analvirgin === true && s.refusedanalvirgin !== true && t.belton !== true) {
              link('Anal sex', 'Virginmaster', () => {
                s.gotoanalvirgin = true;
              });
            }
            text(' ');
            if (s.refusedanalvirgin === true) {
              html('<p class="usedpass">Anal sex</p>');
            }
            text(' ');
            if (s.virgin === true && s.refusedvirgin !== true && t.belton !== true) {
              link('Vaginal sex', 'Virginmaster', () => {
                s.gotovirgin = true;
              });
            }
            text(' ');
            if (s.refusedvirgin === true) {
              html('<p class="usedpass">Vaginal sex</p>');
            }
            text(' ');
            if (s.nooralday === false && s.refuseoral === false) {
              text(' ');
              link('Oral sex', 'Currentfeeling', () => {
                s.gotooral = true;
              });
            } else {
              html('<p class="usedpass">Oral sex</p>');
            }
            text(' ');
            if (s.nopussyday === false && s.virgin !== true && t.belton !== true) {
              text(' ');
              link('Vaginal sex', 'Currentfeeling', () => {
                s.gotopussy = true;
              });
            }
            text(' ');
            if (s.nopussyday === true) {
              html('<p class="usedpass">Vaginal sex</p>');
            }
            text(' ');
            if (t.belton === true) {
              text(' ');
              link('remove belt', 'Sextime', () => {
                s.beltaway = true;
              });
              text(' ');
            }
            text(' ');
            if (s.joyaddict >= 1) {
              text(' ');
              if (s.ownjoyaddict >= 1) {
                text(' ');
                link('joycum upgrade: active', 'Sextime', () => {
                  s.ownjoyaddict = 0;
                });
                text(' ');
              } else {
                text(' ');
                link('joycum upgrade: inactive', 'Sextime', () => {
                  s.ownjoyaddict = 1;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.comesfromsed === true) {
              link('back', 'Makeoutsimulator');
            }
            text(' ');
            if (s.comesfromint === true) {
              link('back', 'Interact');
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
