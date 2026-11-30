// Migrated from Twine passage "Tutor" (tags: gray no-transition).
import { el, hovertip, html, image, include, link, s, setup, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Tutor', tags: ['gray', 'no-transition'] };

export default function p_Tutor() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      s.statpage = 1;
      include('NewLoad');
      if (t.npc.wear === 'naked') {
        s.edunaked = true;
      }
      t.img = s.imgpath + 'Av' + s.girlid + '/';
      if (s.girlid >= 100) {
        text(' ');
        t.img = s.imgpath + 'AvRan/Av' + s.girlid + '/';
        text(' ');
      }
      if (s.girlid <= 90 && s.girlid >= 18) {
        t.onetrain = true;
      }
      if (s.girlid === 9 || s.girlid === 12 || s.girlid === 4) {
        t.onetrain = true;
      }
      if (s.girlid === 42) {
        delete t.onetrain;
      }
      if (
        t.npc.girlid <= 17 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 212 ||
        t.npc.girlid === 215
      ) {
        text(' ');
        t.newedu = true;
        text('  ');
        if (
          t.npc.girlid === 2 ||
          t.npc.girlid === 3 ||
          t.npc.girlid === 4 ||
          t.npc.girlid === 7 ||
          t.npc.girlid === 8 ||
          t.npc.girlid === 9 ||
          t.npc.girlid === 12 ||
          t.npc.girlid === 15 ||
          t.npc.girlid === 17 ||
          t.npc.girlid === 45 ||
          t.npc.girlid === 56 ||
          t.npc.girlid === 215
        ) {
          text(' ');
          t.simp = true;
          text(' ');
        }
        text(' ');
      }
      el('div', { class: 'row' }, () => {
        t.intutor = true;
        el('div', { class: 'introleft' }, () => {
          if (s.action1 === false) {
            html('<div class="leftcorrector"> <div class="headsign">AVAILABLE CLASSES</div></div>');
            el('div', { class: 'padd10' }, () => {
              if (s.lessons >= 2 || s.daycount >= 191) {
                html(
                  '<br><br><center><h3><em>You cannot initiate any more lessons today. Try again tomorrow!</em></h3>' +
                    '</center><br><br>',
                );
              } else {
                text(' ');
                t.maxc = 'two';
                text(' ');
                if (s.masterwill <= 79 && s.masterint <= 79) {
                  t.maxc = 'two';
                }
                text(' ');
                if (s.masterwill <= 79 && s.masterint >= 80) {
                  t.maxc = 'three';
                }
                text(' ');
                if (s.masterwill >= 80 && s.masterint <= 79) {
                  t.maxc = 'three';
                }
                text(' ');
                if (s.masterwill >= 80 && s.masterint >= 80) {
                  t.maxc = 'four';
                }
                text(' ');
                el('em', {}, () => {
                  text('A homeschooling class takes around three hours to complete and you can tutor a maximum of ');
                  show(t.maxc, '_maxc');
                  text(' classes each day if you start the first class before 12:00 PM.');
                });
                text(' ');
              }
            });
            html('<br><div class="tex12px"><br></div>');
            if (s.lessons <= 1 && s.daycount <= 190) {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'nopright' }, () => {
                  html('<div class="signvendor">scholar</div><br>');
                  if (s.action1 === false) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Academics', 'Tutor', () => {
                        s.action1 = true;
                        s.event = 1;
                      });
                      html('<div class="tex7px"><br></div>');
                      link('administration', 'Tutor', () => {
                        s.action1 = true;
                        s.event = 7;
                      });
                      html('<div class="tex7px"><br></div>');
                      if (s.medicine >= 40) {
                        link('Medicine', 'Tutor', () => {
                          s.action1 = true;
                          s.event = 2;
                        });
                      } else {
                        html('<p class="ulvendorown">Medicine (40+)</p>');
                      }
                      html('<div class="tex7px"><br></div>');
                      link('science', 'Tutor', () => {
                        s.action1 = true;
                        s.event = 3;
                      });
                      html('<div class="tex7px"><br></div>');
                      if (s.occult >= 20) {
                        link('Occult', 'Tutor', () => {
                          s.action1 = true;
                          s.event = 8;
                        });
                      } else {
                        html('<p class="ulvendorown">Occult (20+)</p>');
                      }
                      html('<div class="tex7px"><br></div>');
                      link('domestic', 'Tutor', () => {
                        s.action1 = true;
                        s.event = 4;
                      });
                      html('<div class="tex7px"><br></div>');
                    });
                  }
                });
                el('div', { class: 'nopleft' }, () => {
                  html('<div class="signvendor">gymnastics</div><br>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('acrobatics', 'Tutor', () => {
                      s.action1 = true;
                      s.event = 5;
                    });
                    html('<div class="tex7px"><br></div>');
                    link('dancing', 'Tutor', () => {
                      s.action1 = true;
                      s.event = 6;
                    });
                    html('<div class="tex11px"><br></div>');
                  });
                });
              });
            }
            el('div', { class: 'lowbottom' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                link('back', 'Interact');
              });
            });
          }
          text(' ');
          if (s.action2 === true || s.action1 === true) {
            text(' ');
            t.bookgive = 0;
            text(' ');
            if (s.event === 1) {
              text(' ');
              t.skillqu = t.npc.aca;
              text(' ');
              if (s.acabook1 >= 1) {
                t.bookgive += 10;
              }
              text(' ');
              if (s.acabook2 >= 1) {
                t.bookgive += 10;
              }
              text(' ');
              if (s.acabook3 >= 1) {
                t.bookgive += 15;
              }
              text(' ');
            }
            text(' ');
            if (s.event === 2) {
              text(' ');
              t.skillqu = t.npc.med;
              text(' ');
              if (s.chembook1 >= 1) {
                t.bookgive += 10;
              }
              text(' ');
              if (s.chembook2 >= 1) {
                t.bookgive += 10;
              }
              text(' ');
              if (s.chembook3 >= 1) {
                t.bookgive += 15;
              }
              text(' ');
              if (s.chembook4 >= 1) {
                t.bookgive += 10;
              }
              text(' ');
            }
            text(' ');
            if (s.event === 3) {
              text(' ');
              t.skillqu = t.npc.tech;
              text(' ');
              if (s.techbook1 >= 1) {
                t.bookgive += 10;
              }
              text(' ');
              if (s.techbook2 >= 1) {
                t.bookgive += 10;
              }
              text(' ');
              if (s.techbook3 >= 1) {
                t.bookgive += 15;
              }
              text(' ');
            }
            text(' ');
            if (s.event === 4) {
              text(' ');
              t.skillqu = t.npc.domestic;
              text(' ');
            }
            text(' ');
            if (s.event === 5) {
              text(' ');
              t.skillqu = t.npc.acro;
              text(' ');
            }
            text(' ');
            if (s.event === 6) {
              text(' ');
              t.skillqu = t.npc.dancing;
              text(' ');
            }
            text(' ');
            if (s.event === 7) {
              text(' ');
              t.skillqu = t.npc.admin;
              text(' ');
            }
            text(' ');
            if (s.event === 8) {
              text(' ');
              t.skillqu = t.npc.occult;
              text(' ');
            }
            text(' ');
            t.focusgive = 0;
            text(' ');
            t.fgive = 0;
            text('  ');
            t.fmen = 0;
            text('  ');
            t.fnpc = 0;
            text('  ');
            t.fsub = 0;
            text('  ');
            t.fnerd = 0;
            text('  ');
            t.ftech = 0;
            text('  ');
            t.fwear = 0;
            text('  ');
            t.ftask = 0;
            text('  ');
            t.fsloppy = 0;
            text('  ');
            t.fbrat = 0;
            text('  ');
            t.skillgive = 0;
            text('  ');
            t.mcintgive = 0;
            text('  ');
            t.intgive = 0;
            text('  ');
            t.raregive = 0;
            text('  ');
            if (s.event !== 5 && s.event !== 6) {
              text(' ');
              if (s.masterint <= 29) {
                t.mcintgive -= 5;
              }
              text(' ');
              if (s.masterint <= 39) {
                t.mcintgive -= 5;
              }
              text(' ');
              if (s.masterint >= 80) {
                t.mcintgive += 5;
              }
              text(' ');
              if (s.masterint >= 100) {
                t.mcintgive += 5;
              }
              text(' ');
              if (s.masterint >= 120) {
                t.mcintgive += 10;
              }
              text(' ');
              if (s.masterint >= 130) {
                t.mcintgive += 15;
              }
              text(' ');
              if (t.npc.int <= 29) {
                t.intgive -= 5;
              }
              text(' ');
              if (t.npc.int <= 39) {
                t.intgive -= 5;
              }
              text(' ');
              if (t.npc.int >= 80) {
                t.intgive += 2;
              }
              text(' ');
              if (t.npc.int >= 100) {
                t.intgive += 3;
              }
              text(' ');
              if (t.npc.int >= 120) {
                t.intgive += 5;
              }
              text(' ');
              if (t.npc.int >= 130) {
                t.intgive += 5;
              }
              text(' ');
            }
            text('  ');
            if (s.event === 8) {
              text('  ');
              if (t.npc.occult > s.occult) {
                text('  ');
                t.skillqu += t.npc.occult * 10;
                text(' ');
              }
              text('  ');
              if (t.npc.occult >= 15) {
                t.skillgive -= 30;
              }
              text(' ');
              if (t.npc.occult >= 30) {
                t.skillgive -= 30;
              }
              text(' ');
              if (t.npc.occult >= 60) {
                t.skillgive -= 30;
              }
              text(' ');
              if (t.npc.occult >= 80) {
                t.skillgive -= 40;
              }
              text(' ');
            }
            text(' ');
            if (t.skillqu >= 80) {
              t.skillgive -= 10;
            }
            text(' ');
            if (t.skillqu >= 100) {
              t.skillgive -= 15;
            }
            text(' ');
            if (t.skillqu >= 120) {
              t.skillgive -= 40;
            }
            text(' ');
            if (t.skillqu >= 130) {
              t.skillgive -= 200;
            }
            text(' ');
            t.focusgive += t.bookgive;
            text(' ');
            t.focusgive += t.skillgive;
            text(' ');
            t.focusgive += t.mcintgive;
            text(' ');
            t.focusgive += t.intgive;
            text('  ');
            if (s.girlid === 3 && t.npc.masterlove >= 60 && t.npc.happiness >= 25 && t.npc.willpower >= 20) {
              t.focusgive += 15;
              t.fnpc += 15;
            }
            text('  ');
            if (
              s.girlid === 14 &&
              t.npc.masterlove >= 20 &&
              t.npc.happiness >= 20 &&
              t.npc.scarefactor <= 0 &&
              s.broway === 13
            ) {
              t.focusgive += 20;
              t.fnpc += 20;
            }
            text(' ');
            if (s.girlid === 201) {
              t.focusgive += 15;
              t.fnpc += 15;
            }
            text(' ');
            if (s.girlid === 218 && s.event === 5) {
              t.focusgive += 5;
              t.fnpc += 5;
            }
            text(' ');
            if (t.npc.traitmental >= 70) {
              text(' ');
              if (s.event === 1 || s.event === 3 || s.event === 7) {
                t.focusgive -= 85;
                t.fmen -= 85;
              }
              text(' ');
            }
            text(' ');
            if (s.focus === 2 && s.event === 1) {
              t.focusgive += 15;
              t.fgive += 15;
            }
            text(' ');
            if (s.focus === 3 && s.event === 2) {
              t.focusgive += 15;
              t.fgive += 15;
            }
            text('  ');
            if (s.focus === 4 && s.event === 4) {
              t.focusgive += 15;
              t.fgive += 15;
            }
            text(' ');
            if (s.focus === 5 && s.event === 5) {
              t.focusgive += 15;
              t.fgive += 15;
            }
            text(' ');
            if (s.focus === 5 && s.event === 6) {
              t.focusgive += 15;
              t.fgive += 15;
            }
            text(' ');
            if (s.traitsub >= 50 && s.willpower >= 10) {
              t.focusgive -= 15;
              t.fsub -= 15;
            }
            text(' ');
            if (s.traitsub >= 50 && s.naked === true) {
              t.focusgive += 30;
              t.fsub += 30;
            }
            text(' ');
            if (s.traitnerd >= 75 && (s.event === 1 || s.event === 2 || s.event === 3 || s.event === 7)) {
              t.focusgive += 30;
              t.fnerd += 30;
            }
            text(' ');
            if (s.traittech >= 90 && s.techmod >= 2 && s.event === 3) {
              t.focusgive += 20;
              t.ftech += 20;
            }
            text(' ');
            if (s.traittech >= 90 && s.event === 3) {
              t.focusgive += 15;
              t.ftech += 15;
            }
            text(' ');
            if (s.event === 5 || s.event === 6) {
              text(' ');
              if (t.npc.wear === 'riding') {
                t.focusgive += 2;
                t.fwear += 2;
              }
              text(' ');
              if (t.npc.wear === 'naked' && t.npc.likesadist >= 60) {
                t.focusgive += 5;
                t.fwear += 5;
              }
              text(' ');
            }
            text('  ');
            if (s.event === 6) {
              text(' ');
              if (s.girlid === 54) {
                t.rheadance = -20;
                t.focusgive -= 20;
              }
              text(' ');
            }
            text(' ');
            if (s.mctraittask >= 100) {
              t.focusgive += 15;
              t.ftask += 15;
            }
            text(' ');
            if (s.mctraittask >= 100 && s.action5 === true) {
              t.focusgive += 15;
              t.ftask += 15;
            }
            text(' ');
            if (t.npc.likesadist <= 19 && (t.npc.wear === 'naked' || s.edunaked === true)) {
              t.focusgive -= 15;
              t.fwear -= 15;
            }
            text(' ');
            t.dicigive = 0;
            text(' ');
            if (s.discipline <= 19) {
              t.dicigive -= 10;
            }
            text(' ');
            if (s.discipline >= 40) {
              t.dicigive += 10;
            }
            text(' ');
            if (s.discipline >= 60) {
              t.dicigive += 10;
            }
            text(' ');
            if (s.discipline >= 80) {
              t.dicigive += 10;
            }
            text(' ');
            if (s.ownhorse === 1) {
              t.dicigive += 5;
            }
            text(' ');
            if (s.ownhorse === 2) {
              t.dicigive += 10;
            }
            text(' ');
            if (s.ownhorse === 3) {
              t.dicigive += 15;
            }
            text(' ');
            if (s.ownhorse === 4) {
              t.dicigive += 5;
            }
            text(' ');
            if (s.ownhorse === 5) {
              t.dicigive += 10;
            }
            text(' ');
            if (s.stable >= 1) {
              t.dicigive += 5;
            }
            text(' ');
            t.focusgive += t.dicigive;
            text(' ');
            t.happygive = 0;
            text(' ');
            if (s.happiness <= 9) {
              t.happygive -= 10;
            }
            text(' ');
            if (s.happiness <= 19) {
              t.happygive -= 10;
            }
            text(' ');
            if (s.happiness >= 40) {
              t.happygive += 3;
            }
            text(' ');
            if (s.happiness >= 60) {
              t.happygive += 7;
            }
            text(' ');
            if (s.happiness >= 80) {
              t.happygive += 10;
            }
            text(' ');
            t.focusgive += t.happygive;
            text(' ');
            t.relgive = 0;
            text(' ');
            if (s.back_bus >= 3 && s.event === 7) {
              t.relgive += 20;
            }
            text(' ');
            if (s.masterlove <= 0) {
              t.relgive -= 20;
            }
            text(' ');
            if (s.masterlove <= 9) {
              t.relgive -= 10;
            }
            text(' ');
            if (s.masterlove <= 19) {
              t.relgive -= 10;
            }
            text(' ');
            if (s.masterlove >= 40) {
              t.relgive += 5;
            }
            text(' ');
            if (s.masterlove >= 60) {
              t.relgive += 5;
            }
            text(' ');
            if (s.masterlove >= 75) {
              t.relgive += 10;
            }
            text(' ');
            if (s.masterlove >= 110) {
              t.relgive += 15;
            }
            text(' ');
            if (s.scarefactor >= 1) {
              t.relgive -= 10;
            }
            text(' ');
            if (s.scarefactor >= 2) {
              t.relgive -= 10;
            }
            text(' ');
            if (s.scarefactor >= 4) {
              t.relgive -= 10;
            }
            text(' ');
            if (s.scarefactor >= 6) {
              t.relgive -= 10;
            }
            text(' ');
            if (s.scarefactor <= 1 && s.masterlove >= 30 && s.happiness >= 30 && s.willpower >= 30) {
              t.relgive += 10;
            }
            text(' ');
            if (t.npc.traitvestal >= 1 && t.npc.virgin === true) {
              t.relgive += 15;
            }
            text(' ');
            if (s.mctraitsex >= 100 && s.mctraitsexp >= 1) {
              t.relgive -= s.mctraitsexp;
            }
            text(' ');
            t.focusgive += t.relgive;
            text(' ');
          }
          text(' ');
          t.abusegive = 0;
          text(' ');
          if (s.nightblock === 2 && s.analxp <= 69) {
            t.abusegive -= 10;
          }
          text(' ');
          if (s.nightblock === 3 && s.analxp <= 89) {
            t.abusegive -= 25;
          }
          text(' ');
          if (s.analwear >= 50) {
            t.abusegive -= 15;
          }
          text(' ');
          if (s.oralwear >= 50) {
            t.abusegive -= 10;
          }
          text(' ');
          if (s.pussywear >= 50) {
            t.abusegive -= 10;
          }
          text(' ');
          if (s.health <= 19) {
            t.abusegive -= 10;
          }
          text(' ');
          if (s.whipmarks >= 3 || s.spankmarks >= 10) {
            t.abusegive -= 10;
          }
          text(' ');
          if (s.whipmarks >= 35) {
            t.abusegive -= 10;
          }
          text(' ');
          t.focusgive += t.abusegive;
          text('  ');
          if (t.npc.traitperf <= 24) {
            t.fsloppy += 20;
            t.focusgive -= 20;
          }
          text(' ');
          if (t.npc.traitbrat >= 51 && s.action5 !== true) {
            t.fbrat += 20;
            t.focusgive -= 20;
          }
          text(' ');
          if (s.action1 === true && s.action2 === false) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'introrightupperpic' }, () => {
                html('<br>');
                if (s.girlid <= 17) {
                  text(' ');
                  if (s.masterlove >= 15 && s.scarefactor <= 1 && s.happiness >= 10) {
                    text(' ');
                    image(setup.raanaLaraPortraitV1691(t.img + 'edu_good.png', t.npc));
                    text(' ');
                  } else {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.img, 'edu_bad.png', t.npc));
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.age <= 14) {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.img, 'edu_good_kid.png', t.npc));
                    text(' ');
                  } else {
                    text(' ');
                    image(setup.raanaLaraPortraitV1691(t.img + 'edu_good.png', t.npc));
                    text(' ');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'introrightupperinfo' }, () => {
                html('<br>');
                el('div', { class: 'padd30left' }, () => {
                  html('<div class="signvendor">MODIFIERS</div>');
                  el('div', { class: 'padd10right' }, () => {
                    html('<br>');
                    el('center', {}, () => {
                      el('div', { class: 'tex16px uppernocut' }, () => {
                        html("<strong>MC's skill</strong><br>");
                        el('div', { class: 'green' }, () => {
                          text('+');
                          if (s.event === 1) {
                            show(s.aca, '$aca');
                          }
                          if (s.event === 2) {
                            show(s.medicine, '$medicine');
                          }
                          if (s.event === 3) {
                            show(s.tech, '$tech');
                          }
                          if (s.event === 4) {
                            show(s.aca, '$aca');
                          }
                          if (s.event === 5) {
                            text('40');
                          }
                          if (s.event === 6) {
                            text('40');
                          }
                          if (s.event === 7) {
                            show(s.masteradmin, '$masteradmin');
                          }
                          if (s.event === 8) {
                            show(s.occult, '$occult');
                          }
                        });
                        html('<br><div class="tex10px"><br></div>');
                        el('strong', {}, () => {
                          show(s.girlnames, '$girlnames');
                          text(' skill');
                        });
                        html('<br>');
                        el('div', { class: 'red' }, () => {
                          text('-');
                          if (s.event === 1) {
                            show(s.av_aca, '$av_aca');
                          }
                          if (s.event === 2) {
                            show(s.av_med, '$av_med');
                          }
                          if (s.event === 3) {
                            show(s.av_tech, '$av_tech');
                          }
                          if (s.event === 4) {
                            show(s.av_domestic, '$av_domestic');
                          }
                          if (s.event === 5) {
                            show(s.av_acro, '$av_acro');
                          }
                          if (s.event === 6) {
                            show(s.av_dancing, '$av_dancing');
                          }
                          if (s.event === 7) {
                            show(t.npc.admin, '_npc.admin');
                          }
                          if (s.event === 8) {
                            show(t.npc.occult, '_npc.occult');
                          }
                        });
                        html('<br><div class="tex10px"><br></div><strong>OTHER MODIFIERS</strong><br>');
                        hovertip(
                          () => {
                            text('  ');
                            if (t.fgive !== 0) {
                              el('li', {}, () => {
                                html('<strong>Focus:</strong> +');
                                show(t.fgive, '_fgive');
                              });
                            }
                            text(' ');
                            if (t.happygive !== 0) {
                              el('li', {}, () => {
                                html('<strong>Happiness:</strong> ');
                                if (t.happygive >= 1) {
                                  text('+');
                                }
                                show(t.happygive, '_happygive');
                              });
                            }
                            text(' ');
                            if (t.dicigive !== 0) {
                              el('li', {}, () => {
                                html('<strong>Discipline:</strong> ');
                                if (t.dicigive >= 1) {
                                  text('+');
                                }
                                show(t.dicigive, '_dicigive');
                              });
                            }
                            text(' ');
                            if (t.mcintgive !== 0) {
                              el('li', {}, () => {
                                html('<strong>Intelligence (you):</strong> ');
                                if (t.mcintgive >= 1) {
                                  text('+');
                                }
                                show(t.mcintgive, '_mcintgive');
                              });
                            }
                            text(' ');
                            if (t.intgive !== 0) {
                              el('li', {}, () => {
                                el('strong', {}, () => {
                                  text('Intelligence (');
                                  show(t.npc.girlname, '_npc.girlname');
                                  text('):');
                                });
                                text(' ');
                                if (t.intgive >= 1) {
                                  text('+');
                                }
                                show(t.intgive, '_intgive');
                              });
                            }
                            text(' ');
                            if (t.fnpc !== 0) {
                              el('li', {}, () => {
                                html('<strong>Unique NPC mod:</strong> +');
                                show(t.fnpc, '_fnpc');
                              });
                            }
                            text(' ');
                            if (t.fwear !== 0) {
                              el('li', {}, () => {
                                html('<strong>Apparel:</strong> ');
                                if (t.fwear >= 1) {
                                  text('+');
                                }
                                show(t.fwear, '_fwear');
                              });
                            }
                            text(' ');
                            if (t.bookgive !== 0) {
                              el('li', {}, () => {
                                html('<strong>From books:</strong> +');
                                show(t.bookgive, '_bookgive');
                              });
                            }
                            text(' ');
                            if (t.fsub !== 0) {
                              el('li', {}, () => {
                                html('<strong>Submissive trait:</strong> ');
                                if (t.fsub >= 1) {
                                  text('+');
                                }
                                show(t.fsub, '_fsub');
                              });
                            }
                            text(' ');
                            if (t.fmen !== 0) {
                              el('li', {}, () => {
                                html('<strong>M. Challenged:</strong> ');
                                show(t.fmen, '_fmen');
                              });
                            }
                            text(' ');
                            if (t.ftech !== 0) {
                              el('li', {}, () => {
                                html('<strong>Techie trait:</strong> +');
                                show(t.ftech, '_ftech');
                              });
                            }
                            text(' ');
                            if (t.fnerd !== 0) {
                              el('li', {}, () => {
                                html('<strong>Nerd trait:</strong> +');
                                show(t.fnerd, '_fnerd');
                              });
                            }
                            text(' ');
                            if (t.ftask !== 0) {
                              el('li', {}, () => {
                                html('<strong>Taskmaster:</strong> +');
                                show(t.ftask, '_ftask');
                              });
                            }
                            text(' ');
                            if (t.abusegive !== 0) {
                              el('li', {}, () => {
                                html('<strong>Injuries and wear:</strong> ');
                                if (t.abusegive >= 1) {
                                  text('+');
                                }
                                show(t.abusegive, '_abusegive');
                              });
                            }
                            text(' ');
                            if (t.relgive !== 0) {
                              el('li', {}, () => {
                                html('<strong>Relationship mod:</strong> ');
                                if (t.relgive >= 1) {
                                  text('+');
                                }
                                show(t.relgive, '_relgive');
                              });
                            }
                            text(' ');
                            if (t.skillgive !== 0) {
                              el('li', {}, () => {
                                html('<strong>Obtained expertise:</strong> ');
                                show(t.skillgive, '_skillgive');
                              });
                            }
                            text(' ');
                            if (t.fsloppy !== 0) {
                              el('li', {}, () => {
                                html('<strong>Sloppy trait:</strong> -');
                                show(t.fsloppy, '_fsloppy');
                              });
                            }
                            text(' ');
                            if (t.fbrat !== 0) {
                              el('li', {}, () => {
                                html('<strong>Bratty trait:</strong> -');
                                show(t.fbrat, '_fbrat');
                              });
                            }
                            text(' ');
                            if (t.rheadance >= -50) {
                              el('li', {}, () => {
                                html('<strong>Hates dancing:</strong> ');
                                show(t.rheadance, '_rheadance');
                              });
                            }
                            text(' ');
                          },
                          () => {
                            if (t.focusgive < 0) {
                              el('div', { class: 'red' }, () => {
                                show(t.focusgive, '_focusgive');
                              });
                            } else {
                              el('div', { class: 'green' }, () => {
                                text('+');
                                show(t.focusgive, '_focusgive');
                              });
                            }
                          },
                        );
                        html('<br>');
                      });
                    });
                  });
                });
              });
            });
            el('div', { class: 'introrighttextblock' }, () => {
              el('div', { class: 'text10' }, () => {
                el('div', { class: 'padd10' }, () => {
                  if (s.tempstamina <= 0) {
                    el('div', { class: 'red' }, () => {
                      show(s.girlname, '$girlname');
                      text(' is unconscious!');
                    });
                    t.block = true;
                  }
                  text(' ');
                  if (t.block !== true) {
                    text(' ');
                    include('TutorText');
                    text(' ');
                  }
                });
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'introrightchoise' }, () => {
                html('<br>');
                if (
                  s.action4 === false &&
                  s.edunaked !== true &&
                  s.refuseclass === false &&
                  t.blocksex !== true &&
                  t.mychild !== true &&
                  t.sex === 0 &&
                  t.block !== true
                ) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Get naked', 'Tutor', () => {
                      s.action4 = true;
                    });
                  });
                } else {
                  html('<p class="ulsmallused">Get naked</p>');
                }
                text(' ');
                if (s.refuseclass === true) {
                  html('<p class="ulsmallused">Use discipline!</p>');
                }
                text(' ');
                if (
                  s.action5 === false &&
                  s.refuseclass === false &&
                  t.blocksex !== true &&
                  (t.status <= 3 || t.status === 10)
                ) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Use discipline!', 'Tutor', () => {
                      s.action5 = true;
                    });
                  });
                }
                text(' ');
                if (s.action5 === true && s.refuseclass === false) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Normal class', 'Tutor', () => {
                      s.action5 = false;
                    });
                  });
                }
                el('div', { class: 'ulsmall' }, () => {
                  link('Cancel', 'Interact');
                });
              });
              el('div', { class: 'introrightchoise' }, () => {
                html('<br><br>');
                if (s.refuseclass === false && s.lessons <= 1 && s.tempstamina >= 1) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Begin!', 'Tutor', () => {
                      s.action2 = true;
                      s.action = 1;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Begin!</p>');
                }
              });
            });
          }
          text(' ');
          if (s.action2 === true) {
            html('<br>');
            if (t.newedu === true || s.event === 8) {
              el('div', { class: 'educorrector' }, () => {
                if (s.event <= 4 || s.event === 7 || s.event === 8) {
                  text(' ');
                  if (t.newedu === true) {
                    text(' ');
                    if (s.edunaked === true && s.nsfw === undefined) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'nakedstudy.jpg', t.npc));
                      text(' ');
                    } else {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'normalstudy.jpg', t.npc));
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event === 5) {
                  text(' ');
                  if (s.edunaked === true && s.nsfw === undefined) {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.img, 'nakedacro.jpg', t.npc));
                    text(' ');
                  } else {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.img, 'normalacro.jpg', t.npc));
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event === 6) {
                  text(' ');
                  if (t.simp === true) {
                    text(' ');
                    if (s.edunaked === true && s.nsfw === undefined) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'nakedacro.jpg', t.npc));
                      text(' ');
                    } else {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'normalacro.jpg', t.npc));
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.edunaked === true && s.nsfw === undefined) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'nakeddancing.jpg', t.npc));
                      text(' ');
                    } else {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'normaldancing.jpg', t.npc));
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'eduline' }, () => {
                image(s.imgpath + 'line.png');
              });
            } else {
              el('div', { class: 'introrightbigpic padd10right' }, () => {
                if (s.edunaked === true && s.nsfw === undefined) {
                  text(' ');
                  if (s.girlid >= 100 || t.onetrain === true) {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
                    text(' ');
                  } else {
                    text(' ');
                    if (s.event <= 4 || s.event === 7) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'nakedstudy.png', t.npc));
                      text(' ');
                    }
                    text(' ');
                    if (s.event === 5) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'nakedacro.png', t.npc));
                      text(' ');
                    }
                    text(' ');
                    if (s.event === 6) {
                      text(' ');
                      if (s.girlid === 1 && s.collared >= 1) {
                        text(' ');
                        t.collardance = true;
                        text(' ');
                      }
                      text(' ');
                      if (t.collardance !== true) {
                        text(' ');
                        image(setup.raanaLaraAvAPicV1690(t.img, 'nakeddancing.png', t.npc));
                        text(' ');
                      } else {
                        text(' ');
                        image(setup.raanaLaraAvAPicV1690(t.img, 'nakeddancingcollar.png', t.npc));
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.edunaked !== true) {
                  text(' ');
                  if (s.girlid >= 100 || t.onetrain === true) {
                    text(' ');
                    if (t.age <= 14) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'inter_undies_kid.png', t.npc));
                      text(' ');
                    } else {
                      text(' ');
                      if (t.npc.sex === 0) {
                        text(' ');
                        image(setup.raanaLaraAvAPicV1690(t.img, 'inter_riding.png', t.npc));
                        text(' ');
                      } else {
                        text(' ');
                        image(setup.raanaLaraAvAPicV1690(t.img, 'inter_undies.png', t.npc));
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.event <= 4 || s.event === 7) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'normalstudy.png', t.npc));
                      text(' ');
                    }
                    text(' ');
                    if (s.event === 5) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'normalacro.png', t.npc));
                      text(' ');
                    }
                    text(' ');
                    if (s.event === 6) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.img, 'normaldancing.png', t.npc));
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
              });
            }
            el('div', { class: 'text10 padd10top' }, () => {
              include('TutorText');
            });
            el('center', {}, () => {
              el('div', { class: 'lowbottom' }, () => {
                if (s.action7 === false) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Continue', 'Tutor', () => {
                      s.action7 = true;
                    });
                  });
                }
                text(' ');
                if (s.action7 === true) {
                  el('div', { class: 'ulsmall' }, () => {
                    if (s.lessons <= 0) {
                      text(' ');
                      link('Repeat', 'Tutor', () => {
                        s.action2 = true;
                        s.action = 1;
                        s.action7 = false;
                        s.lessons += 1;
                      });
                      text(' ');
                    }
                    text(' ');
                    link('Finish', 'Tutor', () => {
                      s.action7 = false;
                      s.action1 = false;
                      s.action1b = false;
                      s.action2 = false;
                      s.event = 0;
                      s.action3 = false;
                      s.action3b = false;
                      s.action4 = false;
                      s.action4b = false;
                      s.action5 = false;
                      s.action5b = false;
                      s.action = 0;
                      s.lessons += 1;
                    });
                  });
                }
              });
            });
          }
        });
        el('div', { class: 'introright' }, () => {
          include('Checker');
          text(' ');
          s.noshow = true;
          text(' ');
          if (s.action7 === true) {
            text(' ');
            addhours(2);
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 20;
            text(' ');
            s.daycount += 5;
            text(' ');
          }
          text(' ');
          if (s.ver >= 10830) {
            t.notraits = true;
            t.noswitch = true;
            html('<br>');
            el('div', { class: 'valuecorrector' }, () => {
              include('SlaveValues3');
            });
          } else {
            el('div', { class: 'headsign uppercase2' }, () => {
              show(s.girlname, '$girlname');
              text(' ');
              show(s.last, '$last');
            });
            el('div', { class: 'tutortitle' }, () => {
              el('p', { class: 'uppercase' }, () => {
                el('em', {}, () => {
                  el('strong', {}, () => {
                    include('SlaveTitle');
                  });
                });
              });
            });
            html('<br><div class="tex10px"><br></div>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'nopright' }, () => {
                el('div', { class: 'padd80left' }, () => {
                  html('<b>Age:</b> ');
                  show(s.age, '$age');
                  html('<br><b>Focus:</b> ');
                  if (s.focus === 0) {
                    text('None');
                  }
                  if (s.focus === 1) {
                    text('Martial');
                  }
                  if (s.focus === 2) {
                    text('Academics');
                  }
                  if (s.focus === 3) {
                    text('Tech');
                  }
                  if (s.focus === 4) {
                    text('Domestic');
                  }
                  if (s.focus === 5) {
                    text('Agility');
                  }
                  if (s.focus === 6) {
                    text('Survival');
                  }
                  html('<br>');
                });
              });
              el('div', { class: 'nopleft' }, () => {
                el('div', { class: 'padd30left' }, () => {
                  html('<b>Interests:</b>  ');
                  if (s.girlid === 1) {
                    text('Medieval history, drawing');
                  }
                  text(' ');
                  if (s.girlid === 2) {
                    text('Drugs, spending money');
                  }
                  text(' ');
                  if (s.girlid === 3) {
                    text('Entertainment systems, clothes');
                  }
                  text(' ');
                  if (s.girlid === 4) {
                    text('Business, mathematics, long walks');
                  }
                  text(' ');
                  if (s.girlid === 5) {
                    text('Acrobatics, dancing');
                  }
                  text(' ');
                  if (s.girlid === 6) {
                    text('Entertainment systems, movies, friends');
                  }
                  text(' ');
                  if (s.girlid === 7) {
                    text('Communications, academics');
                  }
                  text(' ');
                  if (s.girlid === 8) {
                    text('Singing, fashion');
                  }
                  text(' ');
                  if (s.girlid === 9) {
                    text('Candy, money, slacking');
                  }
                  text(' ');
                  if (s.girlid === 10) {
                    text('Academics, natural science');
                  }
                  text(' ');
                  if (s.girlid === 11) {
                    text('History, politics');
                  }
                  text(' ');
                  if (s.girlid === 12) {
                    text('Gardening, singing');
                  }
                  text(' ');
                  if (s.girlid === 13) {
                    text('Medicine, natural history');
                  }
                  text(' ');
                  if (s.girlid === 14) {
                    text('Enjoying life');
                  }
                  text(' ');
                  if (s.girlid === 15) {
                    text('Sex, money and freedom');
                  }
                  text(' ');
                  if (s.girlid === 16) {
                    text('Academics and ');
                    if (s.oralxp <= 40 && s.pussyxp <= 40) {
                      text('sex');
                    } else {
                      text('science');
                    }
                  }
                  text(' ');
                  if (s.girlid >= 100) {
                    text('Enjoying life');
                  }
                });
              });
            });
            include('WeatherTimeEffect');
            text(' ');
            include('Checker');
            html('<div class="tex14px"><br></div>');
            include('SlaveValues');
            html('<div class="lowbottom">  </div>');
          }
        });
        if (t.checkstats === true) {
          text(' ');
          include('EndExe');
          text(' ');
        }
      });
    });
  });
}
