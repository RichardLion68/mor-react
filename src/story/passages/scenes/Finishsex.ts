// Migrated from Twine passage "Finishsex" (tags: no-transition gray).
import { action, el, goto, html, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Finishsex', tags: ['no-transition', 'gray'] };

export default function p_Finishsex() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          if (s.arousal >= 2 && s.sexfeel <= -2) {
            s.sexfeel = -1;
          }
          text(' ');
          if (s.arousal >= 5 && s.sexfeel <= -1) {
            s.sexfeel = 0;
          }
          text(' ');
          if (s.stampoints <= 0) {
            s.stampoints = 2;
          }
          text(' ');
          delete s.goingtooff;
          text(' ');
          delete s.oralsp1;
          text(' ');
          delete s.oralsp2;
          text(' ');
          delete s.oralsp3;
          text(' ');
          delete s.keepdown;
          text(' ');
          delete s.oralwhip;
          text(' ');
          delete s.oralwhips;
          text(' ');
          delete s.oralstate;
          text(' ');
          delete s.betterblow;
          text(' ');
          delete s.oralsp5;
          text(' ');
          delete s.cumsave;
          text(' ');
          delete s.undressbug;
          text(' ');
          delete s.actway;
          text(' ');
          delete s.preoraltime;
          text(' ');
          delete s.washtimetotal;
          text(' ');
          delete s.washcancel;
          text(' ');
          delete s.iswashingcock;
          text(' ');
          delete s.hardanal;
          text(' ');
          delete s.isjerking;
          text(' ');
          delete s.pleadingfear;
          text(' ');
          delete s.toldjerk;
          text(' ');
          delete s.officenow;
          text(' ');
          delete s.deeprounds;
          text(' ');
          delete s.beltnote;
          text(' ');
          delete s.stoporg;
          text(' ');
          delete s.stoporgrounds;
          text(' ');
          delete s.passmake;
          text(' ');
          delete s.dommake;
          text(' ');
          if (s.analxp >= 90 && s.pussyxp >= 90 && s.traitdelicate >= 51) {
            s.traitdelicate = 0;
          }
          text(' ');
          s.descroll = random(1, 5);
          text(' ');
          include('Checker');
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.hascummed === false && s.cancelact === false && s.washcockrounds === 0) {
            text(' ');
            if (s.hadanal) {
              text(' You pull out your penis from ');
              show(s.girlnames, '$girlnames');
              text(' ass and cancel the anal session you had with her.');
            }
            text(' ');
            if (s.hadpussy) {
              text(' You immediately pull out your cock from ');
              show(s.girlnames, '$girlnames');
              text(' pussy and cancel the sex immediately.');
            }
            text(' ');
            if (s.hadoral === true) {
              text('You pull out your penis from ');
              show(s.girlnames, '$girlnames');
              text(' ');
              if (s.avatarunc === true) {
                text('unresponsive');
                t.throatunc = true;
              }
              text(' mouth, cancelling the oral act you just had with her. ');
              if (s.gotunc === true) {
                text('The session obviously became too much for her to endure. ');
                delete s.gounc;
              }
            }
            html('<br><br>');
          }
          text(' ');
          if (t.throatunc === true) {
            html(' <strong>The girl is unconscious from a lack of oxygen but will recover shortly.</strong> ');
            if (s.likesadist <= 39 && s.arousal <= 6) {
              html(
                '<br><br> Her <strong>Defiance (-1)</strong> has decreased!<br>  Her <strong>Fear (+1)</strong>' +
                  ' toward you has increased! ',
              );
              s.defcount -= 1;
              s.afraid += 1;
              html('<br><br>');
            }
            text(' ');
            if (s.tempstamina <= 0) {
              text(' ');
              s.tempstamina = 3;
              text(' ');
              s.avatarunc = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.cancelact === true && s.washcockrounds === 0 && t.throatunc !== true) {
            text(' ');
            if (s.action6 === true) {
              text(' ');
              if (s.arousal >= 1) {
                s.arousal = 0;
              }
              text(' ');
              if (s.masterlove >= 15) {
                s.descroll -= 1;
              }
              text(' ');
              if (s.descroll <= 1) {
                show(s.girlname, '$girlname');
                text(
                  " releases your cock immediately. Her bite was only a signal that you've crossed a line. The pain quickly subsides and you're not injured in any way.",
                );
              }
              text(' ');
              if (s.descroll === 2) {
                show(s.girlname, '$girlname');
                text(
                  " bit you really hard and you're feeling a tremendous pain in your lower areas. You avoid permanent injuries but will have a lingering soreness for the rest of the day. ",
                );
                s.masterhealth -= 1;
              }
              text(' ');
              if (s.descroll === 3) {
                text('The bite clips your penis really hard, causing severe tenderness to your genital area.');
                s.masterhealth -= 2;
              }
              text(' ');
              if (s.descroll === 4) {
                text(
                  'The bite is really painful - and she keeps her teeth clamped together for several seconds before letting go, causing bloodied scrapes on your penis.',
                );
                s.masterhealth -= 3;
              }
              text(' ');
              if (s.descroll >= 5) {
                text('The bite is extremely painful and ');
                show(s.girlname, '$girlname');
                text(
                  ' jerks her head from side to side while still clamping your cock - causing blood to gush out from her mouth before letting go.',
                );
                s.masterhealth -= 10;
              }
              text(' ');
              if (s.descroll >= 2) {
                html('<br><br><strong>Your Health has decreased!</strong> ');
                if (s.descroll >= 5) {
                  html('<br><p style="color:red;">You\'re bleeding from a deep wound! You need medical attention!</p>');
                }
                text(' ');
              }
              html('<br><br>');
              t.bite = true;
            }
            text(' ');
            if (s.hadoral === true) {
              text(' ');
              if (s.descroll === 1) {
                show(s.girlname, '$girlname');
                text(' has cancelled your oral session, obviously disgusted by something that happened.');
              }
              text(' ');
              if (s.descroll === 2) {
                show(s.girlname, '$girlname');
                text(
                  ' aborted your oral session after becoming disgusted about something that happened during the act.',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                show(s.girlname, '$girlname');
                text(
                  ' has just cancelled the blowjob. She stands with her back against you, obviously disgusted by something that happened during the act.',
                );
              }
              text(' ');
              if (s.descroll >= 4) {
                text('The girl quit the blowjob she performed on you after becoming repulsed by the act.');
              }
              s.nooralday = true;
              html('<br><br>');
            }
            text(' ');
            if (s.hadanal === true) {
              text(' The girl has cancelled your anal session after feeling too much pain and discomfort. ');
              s.noanalday = true;
              html('<br><br>');
            }
            text(' ');
            if (s.hadpussy === true) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' has cancelled your sexual intercourse. She was feeling too uncomfortable! ');
              s.nopussyday = true;
              html('<br><br>');
            }
            text(' ');
            if (s.event1 === true) {
              text(' The act has been cancelled because of ');
              show(s.girlnames, '$girlnames');
              text(' petulance! ');
              s.event1 = false;
              t.nogoodsex = true;
              html('<br><br>');
            }
            text(' ');
          }
          text(' ');
          if (s.event6 === false && s.event5 === true && s.washcockrounds === 0 && s.arousal <= 2 && s.sexfeel <= 1) {
            text(' ');
            show(s.girlname, '$girlname');
            html(
              " begged you to stop but you didn't listen. Her <strong>Affection (-2)</strong>" +
                ' toward you has decreased!<br><br>',
            );
            s.masterlove -= 2;
          }
          text(' ');
          if (s.event6 === true && s.event5 === true && s.hascummed === false && s.washcockrounds === 0) {
            text(' ');
            t.nocom = true;
            text(' ');
            el('strong', {}, () => {
              el('em', {}, () => {
                text('You have cancelled the intercourse after ');
                show(s.girlnames, '$girlnames');
                text(' asked you to stop.');
              });
            });
            text(' ');
            if (s.descroll >= 3) {
              text(' ');
              if (s.masterlove <= 40 && s.scarefactor <= 3) {
                html(' Her <strong>Affection (+1)</strong> toward you has increased!');
                s.masterlove += 1;
              }
            }
            html('<br><br>');
          }
          text(' ');
          if (s.hascummed === true && s.washcockrounds === 0 && t.throatunc !== true) {
            text(' ');
            include('FinishDescs');
            html('<br><br>');
          }
          text(' ');
          if (t.throatunc !== true) {
            text(' ');
            include('GirlAboutSex');
            html('<br><br>');
          }
          text(' ');
          if (s.nightblock >= 1 && s.hadanal === true) {
            text(' ');
            el('em', {}, () => {
              el('strong', {}, () => {
                show(s.girlnames, '$girlnames');
                text(' butt plug has been re-equipped!');
              });
            });
            html('<br><br>');
          }
          text(' ');
          if (s.event4 === true) {
            text(' ');
            t.skillcaplow = 99;
            text(' ');
            t.skillcap = 119;
            text(' ');
            if (t.npc.traitsmr >= 1) {
              text(' ');
              t.skillcaplow = 149;
              text(' ');
              t.skillcap = 179;
              text(' ');
            }
            text(' ');
            t.oralx = 0;
            text(' ');
            t.analx = 0;
            text(' ');
            t.pussyx = 0;
            text(' ');
            if (s.oraltimetotal >= 15 && s.oralxp <= 59) {
              t.oralx += 1;
            }
            text(' ');
            if (s.analtimetotal >= 15 && s.analxp <= 59) {
              t.analx += 1;
            }
            text(' ');
            if (s.pussytimetotal >= 15 && s.pussyxp <= 59) {
              t.pussyx += 1;
            }
            text(' ');
            if (s.oraltimetotal >= 25 && s.oralxp <= 99) {
              text(' ');
              t.oralx += 1;
              text(' ');
              if (s.masterlove >= 80 && s.happiness >= 60 && s.oralxp <= 39) {
                t.oralx += 1;
              }
              text(' ');
              if (s.oralxp <= 39 && s.traitoralfix >= 50) {
                t.oralx += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.oraltimetotal >= 15 && s.oralxp <= 119 && t.npc.topir === 1) {
              t.oralx += 1;
            }
            text(' ');
            if (s.analtimetotal >= 25 && s.analxp <= 99) {
              text(' ');
              t.analx += 1;
              text(' ');
              if (s.fuckskill >= 75 && s.analxp <= 49) {
                t.analx += 1;
              }
              text(' ');
              if (s.traitnymfo >= 51 && s.analxp <= 39) {
                t.analx += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.pussytimetotal >= 25 && s.pussyxp <= 99) {
              text(' ');
              t.pussyx += 1;
              text(' ');
              if (s.fuckskill >= 75 && s.pussyxp <= 49) {
                t.pussyx += 1;
              }
              text(' ');
              if (s.traitnymfo >= 51 && s.pussyxp <= 39) {
                t.pussyx += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.oraltimetotal >= 40 && s.oralxp <= t.skillcaplow) {
              t.oralx += 1;
            }
            text(' ');
            if (s.analtimetotal >= 45 && s.analxp <= t.skillcaplow) {
              t.analx += 1;
            }
            text(' ');
            if (s.pussytimetotal >= 45 && s.pussyxp <= t.skillcaplow) {
              t.pussyx += 1;
            }
            text(' ');
            if (s.oraltimetotal >= 90 && s.oralxp <= t.skillcap) {
              t.oralx += 1;
            }
            text(' ');
            if (s.analtimetotal >= 90 && s.analxp <= t.skillcap) {
              t.analx += 1;
            }
            text(' ');
            if (s.pussytimetotal >= 90 && s.pussyxp <= t.skillcap) {
              t.pussyx += 1;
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
              if (s.arousal <= -10 && t.npc.likesadist <= 69 && t.npc.masterlove <= 19) {
                text(' ');
                t.hatefactor = s.oraltimetotal;
                text(' ');
                t.hatefactor += s.analtimetotal;
                text(' ');
                t.hatefactor += s.pussytimetotal;
                text(' ');
                if (t.hatefactor >= 45 && t.hateran <= 2) {
                  t.npc.hate += 1;
                }
                text(' ');
                if (t.hatefactor >= 150) {
                  t.npc.hate += 1;
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.mctraitharem >= 100) {
              text(' ');
              if (t.oralx >= 1) {
                t.oralx *= 2;
              }
              text(' ');
              if (t.analx >= 1) {
                t.analx *= 2;
              }
              text(' ');
              if (t.pussyx >= 1) {
                t.pussyx *= 2;
              }
              text(' ');
            }
            text(' ');
            if (t.oralx >= 1) {
              show(s.girlnames, '$girlnames');
              text(' ');
              el('strong', {}, () => {
                text('Oral skill (+');
                show(t.oralx, '_oralx');
                text(')');
              });
              text(' has increased!');
              s.oralxp += t.oralx;
              html('<br>');
            }
            text(' ');
            if (t.analx >= 1) {
              show(s.girlnames, '$girlnames');
              text(' ');
              el('strong', {}, () => {
                text('Anal Proficiency (+');
                show(t.analx, '_analx');
                text(')');
              });
              text(' has increased!');
              s.analxp += t.analx;
              html('<br>');
            }
            text(' ');
            if (t.pussyx >= 1) {
              show(s.girlnames, '$girlnames');
              text(' ');
              el('strong', {}, () => {
                text('Vaginal skill (+');
                show(t.pussyx, '_pussyx');
                text(')');
              });
              text(' has increased!');
              s.pussyxp += t.pussyx;
              html('<br>');
            }
            text(' ');
            s.event4 = false;
            text(' ');
          }
          s.event5 = false;
          s.event6 = false;
        });
        el('div', { class: 'pic' }, () => {
          if (s.washcockrounds <= 0) {
            text(' ');
            if (s.sexfeel <= -3) {
              s.pic = 42;
            }
            text(' ');
            if (s.sexfeel >= -2 && s.sexfeel <= 2) {
              s.pic = 41;
            }
            text(' ');
            if (s.sexfeel >= 3) {
              s.pic = 40;
            }
            text(' ');
          }
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            action('Finish', () => {
              text(' ');
              goto('Interact');
              text(' ');
              s.returned = 14;
              text(' ');
              delete s.oralrounds;
              text(' ');
              delete s.analrounds;
              text(' ');
              delete s.pussyrounds;
              text(' ');
              delete s.pussynow;
              text(' ');
              delete s.oralnow;
              text(' ');
              delete s.analnow;
              text(' ');
              delete s.comesfrom;
              text(' ');
              delete s.master_lfactor;
              text(' ');
              delete s.fingerinbutt;
              text(' ');
              delete s.gotooral;
              text(' ');
              delete s.gotoanal;
              text(' ');
              delete s.gotopussy;
              text(' ');
              delete s.poutass;
              text(' ');
              delete s.deepcum;
              text(' ');
              delete s.gaveoralcred_once;
              text(' ');
              delete s.gaveanalcred_once;
              text(' ');
              delete s.gavepusycred_once;
              text(' ');
              delete s.passionsex;
              text(' ');
              delete s.penetrateanal;
              text(' ');
              delete s.penetratepussy;
              text(' ');
              delete s.putin;
              text(' ');
              delete s.washmaster;
              text(' ');
              delete s.scene;
              text(' ');
              delete s.sexscene;
              text(' ');
              delete s.buttcum;
              text(' ');
              delete s.asscum;
              text(' ');
              delete s.throatcum;
              text(' ');
              delete s.othercum;
              text(' ');
              delete s.pussycum;
              text(' ');
              delete s.mouthcum;
              text(' ');
              delete s.facecum;
              text(' ');
              delete s.timeheldroll;
              text(' ');
              delete s.timeheld;
              text(' ');
              delete s.pussyscene1;
              text(' ');
              delete s.pussyscene2;
              text(' ');
              delete s.pussyscene3;
              text(' ');
              delete s.refuse1;
              text(' ');
              delete s.refuse2;
              text(' ');
              delete s.refuse3;
              text(' ');
              delete s.refuse4;
              text(' ');
              delete s.refuse6;
              text(' ');
              delete s.refuse6b;
              text(' ');
              delete s.refuse7;
              text(' ');
              delete s.refuse7b;
              text(' ');
              delete s.refuse7c;
              text(' ');
              delete s.refuse8a;
              text(' ');
              delete s.refuse8;
              text(' ');
              delete s.refuse9;
              text(' ');
              delete s.refuse10;
              text(' ');
              delete s.refuse11;
              text(' ');
              delete s.bodykissround;
              text(' ');
              delete s.kissround;
              text(' ');
              delete s.caressround;
              text(' ');
              delete s.massageround;
              text(' ');
              delete s.boobfondleround;
              text(' ');
              delete s.lickround;
              text(' ');
              delete s.aggroround;
              text(' ');
              delete s.talkround;
              text(' ');
              delete s.analfinger;
              text(' ');
              delete s.undressed;
              text(' ');
            });
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text('  ');
            if (s.action3 === true) {
              html('<p class="usedpass">Give cigarette</p>');
            }
            text(' ');
            if (s.tempstamina >= 1 && s.action3 === false && s.washcockrounds === 0 && t.throatunc !== true) {
              link('Clean my balls', 'Finishsex', () => {
                s.action1 = true;
                s.washcockrounds += 1;
              });
            }
            text(' ');
            if (s.washcockrounds === 1 && s.chance >= 1 && s.willpower >= 1) {
              link('Continue!', 'Finishsex', () => {
                s.washcockrounds += 1;
              });
            }
            text(' ');
            if (s.washcockrounds === 1 && s.willpower <= 0) {
              link('Work it more!', 'Finishsex', () => {
                s.washcockrounds += 1;
              });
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
