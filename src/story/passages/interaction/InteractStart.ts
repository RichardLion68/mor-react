// Migrated from Twine passage "InteractStart" (tags: nobr).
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
  popup,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';

export const meta = { name: 'InteractStart', tags: ['nobr'] };

export default function p_InteractStart() {
  t.smallcall = true;
  t.naked = s.naked;
  el('div', { class: 'interactbox' }, () => {
    if (s.interacting !== true) {
      if (s.favbox === undefined) {
        text(' ');
        s.favbox = [-1, 0, 'Empty', -1, 0, 'Empty', -1, 0, 'Empty', -1, 0, 'Empty', 18, 18, 18];
        text(' ');
      }
      html(
        '<center><div class="tex17px"><strong>- FAVORITE NPCS -</strong></div></center><div class="tex7px">' +
          '<br></div>',
      );
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholder' }, () => {
          if (s.favbox[0] === -1) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'AvGen/edu_goodsmall.png');
            });
          } else {
            t.callid = s.favbox[0];
            t.callid2 = s.favbox[1];
            t.calln = s.favbox[2];
            t.callage = s.favbox[12];
            capture(['callid _callid2'], () => {
              t.raanaLaraCallPicOwner = setup.raanaAppearancePortraitFavoriteV16171(
                s.npc,
                t.callid,
                t.callid2,
                t.calln,
              );
              text(' ');
              include('CallPic');
              text(' ');
              delete t.raanaLaraCallPicOwner;
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.favbox[3] === -1) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'AvGen/edu_goodsmall.png');
            });
          } else {
            t.callid = s.favbox[3];
            t.callid2 = s.favbox[4];
            t.calln = s.favbox[5];
            t.callage = s.favbox[13];
            capture(['callid _callid2'], () => {
              t.raanaLaraCallPicOwner = setup.raanaAppearancePortraitFavoriteV16171(
                s.npc,
                t.callid,
                t.callid2,
                t.calln,
              );
              text(' ');
              include('CallPic');
              text(' ');
              delete t.raanaLaraCallPicOwner;
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.favbox[6] === -1) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'AvGen/edu_goodsmall.png');
            });
          } else {
            t.callid = s.favbox[6];
            t.callid2 = s.favbox[7];
            t.calln = s.favbox[8];
            t.callage = s.favbox[14];
            capture(['callid _callid2'], () => {
              t.raanaLaraCallPicOwner = setup.raanaAppearancePortraitFavoriteV16171(
                s.npc,
                t.callid,
                t.callid2,
                t.calln,
              );
              text(' ');
              include('CallPic');
              text(' ');
              delete t.raanaLaraCallPicOwner;
            });
          }
        });
      });
      html('<br>');
      if (s.wopos === 1 && t.nomenu !== true) {
        if (s.activenpc === undefined) {
          text(' ');
          delete s.activeslot;
          text(' ');
        }
        html('<div class="tex7px"><br></div>');
        if (s.warning !== true) {
          el('div', { class: 'ulsmall' }, () => {
            link('npc Menu', 'SMenu2');
          });
        }
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.oldint !== 1) {
        text('  ');
        if (t.endok === true && t.genquestion === undefined) {
          el('div', { class: 'ul' }, () => {
            link('End interaction', 'Home');
          });
        } else {
          html('<p class="usedpass">End interaction</p>');
        }
        text(' ');
      } else {
        html('<br>');
        if (t.endok === true && t.genquestion === undefined) {
          el('div', { class: 'ulvendor' }, () => {
            link('End interaction', 'Home');
          });
        } else {
          html('<p class="ulvendorown">End interaction</p>');
        }
        text(' ');
      }
      text('  ');
      t.health = s.health;
      text(' ');
      if (s.oldint !== 1) {
        html('<div class="tex7px"><br></div>');
      } else {
        html('<br>');
      }
      el('div', { class: 'padd5left padd20left padd30right' }, () => {
        if (s.oldint !== 1) {
          text(' ');
          include('NewInt');
          html('<div class="tex9px"><br></div>');
        }
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholdersmall' }, () => {
            if (s.ver >= 10830 && t.npc !== undefined && t.stopall !== true) {
              text(' ');
              hovertip(
                () => {
                  html('<center><strong>- Use tendstim -</strong></center> Health: ');
                  show(t.npc.health, '_npc.health');
                  text('/');
                  show(t.npc.toughness, '_npc.toughness');
                  html('. <br>');
                  if (t.sex === 0 && t.blocksex !== true) {
                    text(' Anal wear: ');
                    show(t.npc.analwear, '_npc.analwear');
                    html('.<br> Pussy wear: ');
                    show(t.npc.pussywear, '_npc.pussywear');
                    html('.<br> Oral wear: ');
                    show(t.npc.oralwear, '_npc.oralwear');
                    html('.<br>');
                    if (t.npc.whipmarks >= 1) {
                      text('Whipmarks: ');
                      show(t.npc.whipmarks, '_npc.whipmarks');
                      html('.<br>');
                    }
                    text(' ');
                  }
                  text(' ');
                },
                () => {
                  text(' ');
                  if (
                    t.npc.health < t.npc.toughness &&
                    s.ownstimb >= 1 &&
                    s.intalk !== true &&
                    t.isinevent !== true &&
                    t.npc.traitstima !== 100
                  ) {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/tendsmall.png');
                        },
                        () => {
                          text(' ');
                          goto(passage());
                          text(' ');
                          s.stimcheck2 = t.stimcheck;
                          text(' ');
                          if (s.medicine <= 35) {
                            text(' ');
                            t.npc.health += 20;
                            text(' ');
                          } else {
                            text(' ');
                            t.npc.health += 30;
                            text(' ');
                          }
                          text(' ');
                          s.nodel = true;
                          text(' ');
                          s.ownstimb -= 1;
                          text(' ');
                          s.stimmed = true;
                          text(' ');
                          s.noclick = true;
                          text(' ');
                        },
                      );
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/tendsmall.png');
                    });
                  }
                  text(' ');
                },
              );
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/tendsmall.png');
              });
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (t.stopall === true || t.isinevent === true || t.naked !== true) {
              text(' ');
              t.noinsp = true;
              text(' ');
            }
            if (t.onlychange !== true || t.sex === 1) {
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
                      s.showethnu = true;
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
                      s.showethnu = true;
                      text(' ');
                    },
                  );
                  text(' ');
                });
              });
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (t.armorwear === 'none') {
              t.noarmor = true;
            }
            if (t.noarmor !== true && t.build !== 1 && t.onlychange === true && t.stopall !== true) {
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
                      s.showethnu = true;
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
            if (t.noarmor === true || t.onlychange !== true || t.stopall === true) {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/armorsmall.png');
              });
            }
            text(' ');
            if (t.build === 1 && t.noarmor !== true && t.onlychange === true && t.stopall !== true) {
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
                      s.showethnu = true;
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
          el('div', { class: 'resholdersmall' }, () => {
            if (s.sandman2 === 1) {
              text(' ');
              if (
                t.isinarena !== true &&
                t.npc !== undefined &&
                t.service !== true &&
                s.wopos <= 1 &&
                t.bofors === undefined &&
                t.stopall !== true
              ) {
                text(' ');
                if (t.npc.sandman !== 1) {
                  el('div', { class: 'lighthover' }, () => {
                    hovertip('show Sandman alternative', () => {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + 'Butt/sandman.png');
                        },
                        () => {
                          text(' ');
                          goto(passage());
                          text(' ');
                          t.npc.sandman = 1;
                          text(' ');
                          s.showethnu = true;
                          text(' ');
                        },
                      );
                      text(' ');
                    });
                  });
                }
                text(' ');
                if (t.npc.sandman === 1) {
                  el('div', { class: 'lighthover' }, () => {
                    hovertip('show Original set', () => {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + 'Butt/sandmanon.png');
                        },
                        () => {
                          text(' ');
                          goto(passage());
                          text(' ');
                          t.npc.sandman = 0;
                          text(' ');
                          s.showethnu = true;
                          text(' ');
                        },
                      );
                      text(' ');
                    });
                  });
                }
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/sandman.png');
                });
              }
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/slbutt1b.png');
              });
            }
          });
          t.av_wear = s.av_wear;
          t.busy = s.busy;
          t.avatarunc = s.avatarunc;
          t.bondage = s.bondage;
          if (
            t.av_wear === 'naked' &&
            t.busy === 0 &&
            t.avatarunc !== true &&
            t.bondage === 0 &&
            s.interacting === true
          ) {
            el('div', { class: 'resholdersmall opac' }, () => {
              image(s.imgpath + 'Butt/undressmall.png');
            });
          } else {
            text(' ');
            if (t.npc !== undefined) {
              text(' ');
              if (t.npc.status === 5 && t.npc.masterlove <= 74 && t.npc.likesadist <= 79) {
                t.blockstrip = true;
              }
              text(' ');
            }
            text(' ');
            if (
              t.onlychange === true &&
              t.av_wear !== 'naked' &&
              t.busy === 0 &&
              t.bondage === 0 &&
              t.age >= 18 &&
              t.blockstrip !== true &&
              t.npc.girlid !== 353 &&
              t.transformed !== 1 &&
              t.blocksex !== true &&
              t.stopall !== true
            ) {
              el('div', { class: 'resholdersmall lighthover' }, () => {
                hovertip('Strip!', () => {
                  text(' ');
                  action(
                    () => {
                      image(s.imgpath + 'Butt/undressmall.png');
                    },
                    () => {
                      text(' ');
                      goto(passage());
                      text(' ');
                      s.getnaked = true;
                      text(' ');
                      s.noclick = true;
                      text(' ');
                      s.strippedsl = true;
                      text(' ');
                      s.interdress = true;
                      text(' ');
                      include('NewCloth');
                      text(' ');
                    },
                  );
                  text(' ');
                });
              });
            } else {
              el('div', { class: 'resholdersmall opac' }, () => {
                image(s.imgpath + 'Butt/undressmall.png');
              });
            }
            text(' ');
          }
          text(' ');
          if (s.nathen === true) {
            el('div', { class: 'resholdersmall' }, () => {
              if (s.relations === undefined) {
                text('   ');
                s.relations = [
                  ['title', 1, 5, 'HOUSE STAFF REPORT'],
                  ['dayblock', 17, 16, 'GUARD CAPTAIN REPORT'],
                  ['dayblock', 19, 'assigned', 'EDUCATOR REPORT'],
                ];
                text(' ');
              }
              t.superiors = [];
              t.jobs = [];
              for (t.relation of values(s.relations)) {
                text('     ');
                if (t.relation[0] === 'title') {
                  text('         ');
                  t.superiors.push(t.relation[1]);
                  text('     ');
                } else {
                  text('         ');
                  t.jobs.push(t.relation[1]);
                  text('     ');
                }
                text('  ');
              }
              text('  ');
              if (t.npc && t.npc.reports && (t.superiors.includes(t.npc.title) || t.jobs.includes(t.npc.dayblock))) {
                el('div', { class: 'lighthover higher' }, () => {
                  hovertip('Report on Subordinates', () => {
                    text(' ');
                    action(
                      () => {
                        image(s.imgpath + 'Butt/manbuttreport.png');
                      },
                      () => {
                        text(' ');
                        s.report_npc = t.npc;
                        text(' ');
                        s.superior = true;
                        text(' ');
                        popup('ShowReport');
                        text(' ');
                      },
                    );
                    text(' ');
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/manbuttreport.png');
                });
              }
            });
          }
        });
      });
    }
    text(' ');
    if (s.interacting === true && t.endok === true && s.stampoints >= 1 && t.genquestion === undefined) {
      el('div', { class: 'ulsmall' }, () => {
        html('<br>');
        el('center', {}, () => {
          link('NPC Menu', 'SMenu2', () => {
            s.cprem = s.c_npc;
            s.cprem2 = t.npc.actnpc;
          });
        });
      });
    }
  });
}
