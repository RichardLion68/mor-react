// Migrated from Twine passage "SlHolder2" (tags: nobr).
import { capture, el, hovertip, html, image, imageLink, include, link, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'SlHolder2', tags: ['nobr'] };

export default function p_SlHolder2() {
  if (s.slot[t.call] === 0) {
    text(' ');
    t.vac = true;
    text(' ');
  } else {
    text(' ');
    t.vac = false;
    text(' ');
    t.call2 = s.slot[t.call];
    text(' ');
    t.call2 -= 1;
    text(' ');
    t.skeys = Object.keys(s.npc);
    text(' ');
    s.c2_npc = t.skeys[t.call2];
    text(' ');
    t.npc2 = s.npc[s.c2_npc];
    text('  ');
    t.girlid = t.npc2.girlid;
    text(' ');
    t.title = t.npc2.title;
    text(' ');
    t.girlname = t.npc2.girlname;
    text(' ');
    t.actnpc = t.npc2.actnpc;
    text(' ');
    t.traitrel = t.npc2.traitrel;
    text(' ');
    t.day = t.npc2.dayblock;
    text(' ');
    t.prostloc = t.npc2.prostloc;
    text(' ');
    t.devotion = t.npc2.devotion;
    text(' ');
    t.sex = t.npc2.sex;
    text(' ');
    t.bondage = t.npc2.bondage;
    text(' ');
    t.prostring = t.npc2.prostring;
    text(' ');
    t.bondage = t.npc2.bondage;
    text(' ');
    t.transformed = t.npc2.transformed;
    text(' ');
    t.activity = t.npc2.activityblock;
    text(' ');
    t.busy = t.npc2.busy;
    text(' ');
    t.program = t.npc2.program;
    text(' ');
    t.teacher = t.npc2.teacher;
    text(' ');
    t.reserved1 = t.npc2.reserved1;
    text(' ');
    t.age = t.npc2.age;
    text(' ');
    t.aff = t.npc2.masterlove;
    text(' ');
    t.willy = t.npc2.willpower;
    text(' ');
    t.program2 = t.npc2.program;
    text(' ');
    t.teacher2 = t.npc2.teacher;
    text(' ');
    t.assigned = t.npc2.assigned;
    text(' ');
    t.fohealth = t.npc2.health;
    text(' ');
    t.busy = t.npc2.busy;
    text(' ');
    if (t.assigned >= 0) {
      text(' ');
      for (t.assi of values(s.npc)) {
        text(' ');
        if (t.assi.actnpc === t.assigned) {
          t.educator = t.assi.girlname;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc2.dayoff >= 1) {
      t.dayoff = 1;
    } else {
      delete t.dayoff;
    }
    text(' ');
    if (s.daycount >= 90 && s.daycount <= 155 && s.diff >= 3) {
      text(' ');
      if (
        t.day >= 1 &&
        t.day !== 5 &&
        t.day !== 8 &&
        t.day !== 12 &&
        t.day !== 14 &&
        t.day !== 15 &&
        t.day !== 16 &&
        t.day !== 19
      ) {
        t.away = 1;
      } else {
        delete t.away;
      }
      text(' ');
    }
    text(' ');
    delete t.chancellor2;
    text(' ');
    if (t.npc2.girlid === 11 && s.quest_aria >= 20 && s.quest_aria <= 98) {
      t.chancellor2 = true;
    }
    text(' ');
    t.status = t.npc2.status;
    text(' ');
    if (t.status === 1) {
      t.state = 'Convict';
    }
    text(' ');
    if (t.status === 2) {
      t.state = 'Slave';
    }
    text(' ');
    if (t.status === 3) {
      t.state = 'Servant';
    }
    text(' ');
    if (t.status === 4) {
      t.state = 'Mercenary';
    }
    text(' ');
    if (t.status === 5) {
      t.state = 'Paragon';
    }
    text(' ');
    if (t.status === 6) {
      t.state = 'Legendary hero';
    }
    text(' ');
    if (t.status === 7) {
      t.state = 'Friend';
    }
    text(' ');
    if (t.status === 9) {
      t.state = 'Family';
    }
    text(' ');
    if (t.status === 10) {
      t.state = 'Wife';
    }
    text(' ');
    if (t.status === 10 && t.actnpc === s.firstwife) {
      t.state = 'first Wife';
    }
    text(' ');
    if (t.status === 10 && t.sex === 1) {
      t.state = 'Partner';
    }
    text(' ');
    if (t.status === 4 && t.npc2.traitiron >= 1 && t.npc2.sex === 0) {
      t.state = 'iron squire';
    }
    text(' ');
    if (t.status >= 4 && t.npc2.traitiron >= 1 && t.npc2.sex === 1) {
      t.state = 'iron knight';
    }
    text(' ');
  }
  text(' ');
  if (t.transformed >= 1) {
    t.girlid = 353;
  }
  text(' ');
  if (t.title === 0) {
    t.title = 'No title';
    text(' ');
    if (t.actnpc === s.bedslave) {
      t.title = 'Bed partner';
    }
    text(' ');
  }
  text(' ');
  if (t.title === 1 && t.sex === 0) {
    t.title = 'Head maid';
  }
  text(' ');
  if (t.title === 1 && t.sex === 1) {
    t.title = 'butler';
  }
  text(' ');
  if (t.title === 2) {
    t.title = 'Pantry girl';
  }
  text(' ');
  if (t.title === 3) {
    if (t.npc2.sex === 0) {
      t.title = 'Quartermistress';
    } else {
      t.title = 'Quartermaster';
    }
  }
  text(' ');
  if (t.title === 4) {
    if (t.npc2.sex === 1) {
      t.title = 'Manny';
    } else {
      t.title = 'Nanny';
    }
  }
  text(' ');
  if (t.title === 5) {
    t.title = 'Floor crawler';
  }
  text(' ');
  if (t.title === 6) {
    t.title = 'skulduggerist';
  }
  text(' ');
  if (t.title === 7) {
    t.title = 'head chef';
  }
  text(' ');
  if (t.title === 8) {
    t.title = 'nurse';
  }
  text(' ');
  if (t.title === 901) {
    t.title = 'Heir';
  }
  text(' ');
  if (t.vac !== true && t.npc2.raanaTitanKidnapped === true) {
    el('div', { class: 'slaveholder opac' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slholderpic' }, () => {
          html('<div class="tex7px"><br></div>');
          el('div', { class: 'uppernocut' }, () => {
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
            });
          });
          html('<br><div class="tex7px"><br></div>');
          t.raanaLaraCallPicOwner = t.npc2;
          include('CallPic');
          delete t.raanaLaraCallPicOwner;
        });
        el('div', { class: 'slholderbody' }, () => {
          html(
            '<center><div class="paddslnik"><div class="slnick"><div class="padd10top tex13px">Kidnapped</div>' +
              '</div></div></center><div class="tex8px"><br></div><center>Urban Titans</center><div class="tex8px">' +
              '<br></div>',
          );
          el('div', { class: 'ulsmall lighthover' }, () => {
            link('Tasks & locations', 'RaanaTitanKidnapped', () => {
              s.raanaKidnapNpcKey = s.c2_npc;
              s.raanaKidnapSlot = t.call;
            });
          });
        });
      });
    });
  } else if (t.vac !== true) {
    el('div', { class: 'slaveholder' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slholderpic' }, () => {
          if (t.assigned >= 0) {
            el('div', { class: 'eduassigned highest' }, () => {
              hovertip(
                () => {
                  el('center', {}, () => {
                    text('Assigned to ');
                    show(t.educator, '_educator');
                    if (t.day >= 1 && t.day !== 999) {
                      html('<br>');
                      if (t.day !== 25 && t.day !== 26 && t.day <= 650) {
                        text('Active day job (educator modifier: -20)');
                      } else {
                        text('Away (educator modifier: -999)');
                      }
                      text('!');
                    }
                  });
                },
                () => {
                  text(' ');
                  image(s.imgpath + 'Butt/eduassigned.png');
                  text(' ');
                },
              );
            });
          }
          html('<div class="tex7px"><br></div>');
          if (t.status === 10 && t.bondage === 0) {
            el('div', { class: 'ringholder' }, () => {
              if (s.firstwife === t.actnpc) {
                image(s.imgpath + 'Butt/married_fw.png');
              } else {
                image(s.imgpath + 'Butt/married.png');
              }
            });
          }
          text(' ');
          if (t.bondage >= 1 && t.bondage <= 9) {
            el('div', { class: 'ringholder' }, () => {
              hovertip('ongoing bondage session!', () => {
                image(s.imgpath + 'Butt/bonded2.png');
              });
            });
          }
          text(' ');
          if (t.bondage >= 10) {
            el('div', { class: 'ringholder' }, () => {
              hovertip('Imprisoned!', () => {
                image(s.imgpath + 'Butt/imprisoned.png');
              });
            });
          }
          el('div', { class: 'uppernocut' }, () => {
            hovertip(
              () => {
                show(t.state, '_state');
              },
              () => {
                el('strong', {}, () => {
                  show(t.girlname, '_girlname');
                });
              },
            );
          });
          html('<br><div class="tex7px"><br></div>');
          t.raanaLaraCallPicOwner = t.npc2;
          include('CallPic');
          delete t.raanaLaraCallPicOwner;
          el('div', { class: 'lighthover' }, () => {
            if (s.state === 0) {
              text(' ');
              if (t.girlid <= 99) {
                text(' ');
                t.img = 'C:/Telsior/Pics/Av' + t.girlid + '/';
                text(' ');
              } else {
                text(' ');
                t.img = 'C:/Telsior/Pics/AvRan/Av' + t.girlid + '/';
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.girlid <= 99) {
                text(' ');
                t.img = 'Pics/Av' + t.girlid + '/';
                text(' ');
              } else {
                text(' ');
                t.img = 'Pics/AvRan/Av' + t.girlid + '/';
                text(' ');
              }
              text(' ');
            }
            capture(['call'], () => {
              text(' ');
              capture(['actnpc'], () => {
                text(' ');
                if (t.age >= 15) {
                  text(' ');
                  imageLink(setup.raanaLaraPortraitV1691(t.img + 'edu_goodsmall.png', t.npc2), 'SMenu2', () => {
                    s.activenpc = t.actnpc;
                    s.activeslot = t.call;
                    s.pnewnpc = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(
                    setup.raanaInheritedGraphicV16171(t.img + 'edu_goodsmall_kid.png', t.npc2, false),
                    'SMenu2',
                    () => {
                      s.activenpc = t.actnpc;
                      s.activeslot = t.call;
                      s.pnewnpc = true;
                    },
                  );
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            });
          });
        });
        el('div', { class: 'slholderbody' }, () => {
          el('center', {}, () => {
            el('div', { class: 'paddslnik' }, () => {
              el('div', { class: 'slnick' }, () => {
                el('div', { class: 'padd10top tex13px' }, () => {
                  show(t.title, '_title');
                });
              });
            });
          });
          html('<div class="tex4px"><br></div>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'homebutt padd5right' }, () => {
              if (t.day === 0 && t.teacher === 0 && t.program === 0 && t.chancellor2 !== true) {
                text(' ');
                hovertip('Unemployed', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt10.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.chancellor2 === true && t.day === 0 && t.teacher === 0 && t.program === 0) {
                text(' ');
                hovertip('Chancellor of Ikaanos', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt42.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 1) {
                t.whe = 'General store';
              }
              text(' ');
              if (t.day === 3) {
                t.whe = 'Secret garden';
              }
              text(' ');
              if (t.day === 4) {
                t.whe = "Walton's";
              }
              text(' ');
              if (t.day === 9) {
                t.whe = "Nika's";
              }
              text(' ');
              if (t.day === 1 || t.day === 3 || t.day === 4 || t.day === 9) {
                text(' ');
                hovertip(
                  () => {
                    text('Store clerk (');
                    show(t.whe, '_whe');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt2.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.day === 8) {
                text(' ');
                hovertip('News reporter', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt2.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 2) {
                text(' ');
                hovertip(
                  () => {
                    html('<center>Devious tools<br>(Fuck Toy)</center>');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt7.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.sex === 0) {
                t.sertit2 = 'Maid';
              } else {
                t.sertit2 = 'footman';
              }
              text(' ');
              if (t.day === 5) {
                text(' ');
                hovertip(
                  () => {
                    show(t.sertit2, '_sertit2');
                  },
                  () => {
                    text(' ');
                    if (t.sex === 0) {
                      text(' ');
                      image(s.imgpath + 'Butt/slbutt6.png');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Butt/slbutt50.png');
                      text(' ');
                    }
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.day === 10) {
                text(' ');
                hovertip('Performer', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt8.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 11 || t.day === 20) {
                text(' ');
                hovertip('Whore', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt11.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 12) {
                text(' ');
                hovertip('Gardener', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt9.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 13) {
                text(' ');
                hovertip('Scavenger', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt13.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 14) {
                text(' ');
                hovertip('Janitor', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt14.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 15) {
                text(' ');
                hovertip(
                  () => {
                    text('Accountant (');
                    show(s.accountskill, '$accountskill');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt15.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.day === 16) {
                text(' ');
                hovertip('Guard', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt16.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 17) {
                text(' ');
                hovertip('Captain of the guard', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt17.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 18) {
                text(' ');
                hovertip('Herald', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt35.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 19) {
                text(' ');
                hovertip('educator', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt34.png');
                  text(' ');
                });
                text(' ');
              }
              text('  ');
              if (t.day === 200) {
                text(' ');
                hovertip('Student', () => {
                  html(' <img src="Mods/HouseWars/student.png"> ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 201) {
                text(' ');
                hovertip('Teacher', () => {
                  html(' <img src="Mods/HouseWars/Teacher.png"> ');
                });
                text(' ');
              }
              text(' ');
              if (t.day >= 21 && t.day <= 28 && t.day !== 25 && t.day !== 26) {
                text(' ');
                hovertip('Workshop assignment', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt37.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day >= 210 && t.day <= 280) {
                text(' ');
                hovertip('Foreman', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt38.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 25) {
                text(' ');
                hovertip('Gladiator', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt33.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 26) {
                text(' ');
                hovertip('Westside Abbey', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt49.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 29) {
                text(' ');
                hovertip('Nurse', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt59.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 30) {
                text(' ');
                hovertip("Carpenter's helper", () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt39.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 31) {
                text(' ');
                hovertip('HUNTER', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt52.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 32) {
                text(' ');
                hovertip('Relic hunter', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt51.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 33) {
                text(' ');
                hovertip('Doctor', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt58.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 34) {
                text(' ');
                hovertip('Police Officer', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt53.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 35) {
                text(' ');
                hovertip('Mayor of Ikaanos', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt54.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 36) {
                text(' ');
                hovertip('preacher', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt55.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 37 || t.day === 38) {
                text(' ');
                hovertip('Tavern assignment', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt40.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 370 || t.day === 380) {
                text(' ');
                hovertip('Barkeeper', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt41.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day >= 409 && t.day <= 412) {
                text(' ');
                hovertip('Ranch Master', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt43.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day >= 413 && t.day <= 415) {
                text(' ');
                hovertip('Foreman (mine)', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt47.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 600) {
                text(' ');
                hovertip('Foreman (mill)', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt47.png');
                  text(' ');
                });
                text(' ');
              }
              text('  ');
              if (t.day === 705) {
                hovertip('Outpost Nurse - Stokke Hills Outpost', () => {
                  html('<img src="Mods/HouseWars/Man.out/nurse_icon.png">');
                });
              }
              text('   ');
              if (t.day === 812) {
                el('span', { class: 'raana-garrison-cardjob-v1682' }, () => {
                  hovertip('Training Yard Instructor', () => {
                    html('<img src="Mods/HouseWars/titan/instructor.png">');
                  });
                });
              }
              text(' ');
              if (t.day === 813) {
                el('span', { class: 'raana-garrison-cardjob-v1682' }, () => {
                  hovertip('Training Yard Trainee', () => {
                    html('<img src="Mods/HouseWars/titan/Trainee.png">');
                  });
                });
              }
              text(' ');
              if (t.day === 814) {
                el('span', { class: 'raana-garrison-cardjob-v1682' }, () => {
                  hovertip('Infirmary Medic', () => {
                    html('<img src="Mods/HouseWars/titan/doctor.png">');
                  });
                });
              }
              text('  ');
              if (t.day === 811) {
                hovertip('Garrison Commander', () => {
                  html('<img src="Mods/HouseWars/titan/commander_job_icon.png">');
                });
              }
              text('  ');
              if (setup.raanaModuleEnabledV16146('street_criminal') && t.day === 706) {
                hovertip('Street Criminal - works 20:00-24:00', () => {
                  html('<img src="Mods/HouseWars/thief_icon.png">');
                });
              }
              text('  ');
              if (t.day === 703) {
                hovertip('Manhunter - Stokke Hills Outpost', () => {
                  html('<img src="Mods/HouseWars/Man.out/Mh.png">');
                });
              }
              text(' ');
              if (t.day === 704) {
                hovertip('Manhunter Leader - Stokke Hills Outpost', () => {
                  html('<img src="Mods/HouseWars/Man.out/MhL.png">');
                });
              }
              text(' ');
              if (t.day === 610) {
                text(' ');
                hovertip('Ranch Master (dark.)', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt43.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day === 999) {
                text(' ');
                hovertip('Follower', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt999.png');
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.day !== 999) {
                text(' ');
                if (t.teacher >= 1 || t.program >= 1) {
                  text(' ');
                  if (t.program === 1) {
                    t.what = 'Science & Hardware';
                  }
                  text(' ');
                  if (t.program === 2) {
                    t.what = 'History & Anthropology';
                  }
                  text(' ');
                  if (t.program === 3) {
                    t.what = 'Administration & Domestic';
                  }
                  text(' ');
                  if (t.program === 4) {
                    t.what = 'Gymnastics & Performance';
                  }
                  text(' ');
                  if (t.teacher === 1) {
                    t.what = 'Academics Lecturer';
                  }
                  text(' ');
                  if (t.teacher === 2) {
                    t.what = 'Science Lecturer';
                  }
                  text(' ');
                  if (t.teacher === 3) {
                    t.what = 'Academics Professor';
                  }
                  text(' ');
                  if (t.teacher === 4) {
                    t.what = 'Science Professor';
                  }
                  text(' ');
                  hovertip(
                    () => {
                      el('center', {}, () => {
                        html('Academy assignment <br>(');
                        show(t.what, '_what');
                        text(')');
                      });
                    },
                    () => {
                      text(' ');
                      image(s.imgpath + 'Butt/slbutt5.png');
                      text(' ');
                    },
                  );
                  text(' ');
                }
                text(' ');
              }
            });
            el('div', { class: 'homebutt padd5left' }, () => {
              if (t.prostring >= 1) {
                text(' ');
                hovertip('Prostitution ring', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt4.png');
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Butt/slbutt1.png');
                text(' ');
              }
            });
            el('div', { class: 'homebutt padd5left' }, () => {
              if (t.activity === 1 || t.activity === 2) {
                text(' ');
                hovertip('Stables', () => {
                  text(' ');
                  image(s.imgpath + 'Butt/slbutt3.png');
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Butt/slbutt1.png');
                text(' ');
              }
            });
          });
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'homebutt padd5right' }, () => {
              if (t.traitrel <= 1) {
                text(' ');
                hovertip(
                  () => {
                    text('Atheist (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt20.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 2 || t.traitrel === 3) {
                text(' ');
                hovertip(
                  () => {
                    text('Moon worshipper (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt21.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 4) {
                text(' ');
                hovertip(
                  () => {
                    text('Aesir worshipper (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt24.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 5) {
                text(' ');
                hovertip(
                  () => {
                    text('Christian (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt23.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 6) {
                text(' ');
                hovertip(
                  () => {
                    text('Cult of the elder (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt25.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 7) {
                text(' ');
                hovertip(
                  () => {
                    text('Buddhist (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt26.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 8) {
                text(' ');
                hovertip(
                  () => {
                    text('Muslim (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt27.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 9) {
                text(' ');
                hovertip(
                  () => {
                    text('The Red Tide (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt28.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 10) {
                text(' ');
                hovertip(
                  () => {
                    text('Hindu (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt29.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 11) {
                text(' ');
                hovertip(
                  () => {
                    text('Dagosa cult (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt44.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 12) {
                text(' ');
                hovertip(
                  () => {
                    text('Hellenist (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt48.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text(' ');
              if (t.traitrel === 55) {
                text(' ');
                hovertip(
                  () => {
                    text('Rod of Adem (');
                    show(t.devotion, '_devotion');
                    text(')');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/slbutt57.png');
                    text(' ');
                  },
                );
                text(' ');
              }
              text('  ');
              if (t.traitrel === 66) {
                text(' ');
                if (t.npc2.raanaFirstTitan === true && t.npc2.masterlove >= 20) {
                  text(' ');
                  hovertip(
                    () => {
                      text('The Yellow Queen (');
                      show(t.devotion, '_devotion');
                      text(')');
                    },
                    () => {
                      text(' ');
                      image(s.imgpath + 'Butt/slbutt56.png');
                      text(' ');
                    },
                  );
                  text(' ');
                } else {
                  text(' ');
                  hovertip(
                    () => {
                      text('Unknown (');
                      show(t.devotion, '_devotion');
                      text(')');
                    },
                    () => {
                      text(' ');
                      image(s.imgpath + 'Butt/slbutt56.png');
                      text(' ');
                    },
                  );
                  text(' ');
                }
                text(' ');
              }
            });
            el('div', { class: 'homebutt padd5left' }, () => {
              el('div', { class: 'lighthover' }, () => {
                if (t.anselhead !== true) {
                  text(' ');
                  if (t.day === 999) {
                    text(' ');
                    hovertip('remove follower', () => {
                      text(' ');
                      capture(['actnpc'], () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/slbutt32.png', 'SMenu2', () => {
                          s.delfollowcommand = t.skeys[t.actnpc];
                          s.followers -= 1;
                        });
                        text(' ');
                      });
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text('  ');
                    if (s.wopos >= 10) {
                      t.nopos = true;
                    }
                    text(' ');
                    if (s.diff <= 1) {
                      delete t.nopos;
                    }
                    text(' ');
                    delete t.offblocked;
                    text(' ');
                    delete t.dayblocked;
                    text(' ');
                    delete t.affblock;
                    text(' ');
                    delete t.catbusy2;
                    text(' ');
                    if (t.aff <= 14 && t.willy >= 20) {
                      t.affblock = true;
                    }
                    text(' ');
                    if (t.dayoff >= 1) {
                      t.offblocked = true;
                    }
                    text(' ');
                    if (s.quest_cat >= 15 && s.quest_cat <= 18 && t.girlid === 13) {
                      t.catbusy2 = true;
                    }
                    text(' ');
                    if (s.diff >= 3 && t.busy >= 1 && t.busy !== 4) {
                      text(' ');
                      if (
                        t.day === 1 ||
                        t.day === 2 ||
                        t.day === 3 ||
                        t.day === 4 ||
                        t.day === 7 ||
                        t.day === 6 ||
                        t.day === 9 ||
                        t.day === 10 ||
                        t.day === 11 ||
                        t.day === 13 ||
                        t.day === 18 ||
                        t.day === 29 ||
                        t.day === 30 ||
                        t.day === 31 ||
                        t.day === 33 ||
                        t.day === 34 ||
                        t.day === 36 ||
                        (t.day >= 37 && t.day <= 380)
                      ) {
                        t.dayblocked = true;
                      }
                      text(' ');
                    }
                    text('  ');
                    if (
                      s.followers <= 3 &&
                      t.day !== 25 &&
                      t.day !== 26 &&
                      t.day !== 409 &&
                      t.day !== 410 &&
                      t.day !== 411 &&
                      t.day !== 412 &&
                      t.day !== 413 &&
                      t.day !== 414 &&
                      t.day !== 415 &&
                      t.day !== 600 &&
                      t.day !== 703 &&
                      t.day !== 704 &&
                      t.affblock === undefined &&
                      t.dayblocked === undefined &&
                      t.offblocked === undefined &&
                      t.catbusy2 === undefined &&
                      t.nopos !== true &&
                      t.fohealth >= 1
                    ) {
                      text(' ');
                      capture(['actnpc _bondage _fohealth'], () => {
                        text(' ');
                        if (t.bondage <= 0) {
                          text(' ');
                          hovertip('Add follower ', () => {
                            text(' ');
                            imageLink(s.imgpath + 'Butt/slbutt31.png', 'SMenu2', () => {
                              s.followcommand = t.skeys[t.actnpc];
                              s.followers += 1;
                              s.noclick = true;
                            });
                            text(' ');
                          });
                          text(' ');
                        } else {
                          text(' ');
                          hovertip('Bound!', () => {
                            el('div', { class: 'opac' }, () => {
                              image(s.imgpath + 'Butt/slbutt31.png');
                            });
                          });
                          text(' ');
                        }
                        text(' ');
                      });
                      text(' ');
                    } else {
                      text(' ');
                      if (s.followers <= 3) {
                        text(' ');
                        hovertip(
                          () => {
                            text('Unavailable!');
                            if (t.dayblocked === true) {
                              text(' (');
                              if (s.daycount <= 85 && s.daycount >= 55) {
                                text('Getting ready for');
                              } else {
                                text('At');
                              }
                              text(' work!)');
                            } else if (t.aff <= 14) {
                              text(' (Low Affection!)');
                            } else if (t.offblocked === true) {
                              text(' (day off!)');
                            } else if (t.nopos === true) {
                              text(' (too far away!)');
                            } else if (t.fohealth <= 0) {
                              text(' (Low health)');
                            }
                          },
                          () => {
                            el('div', { class: 'opac' }, () => {
                              image(s.imgpath + 'Butt/slbutt31.png');
                            });
                          },
                        );
                        text(' ');
                      } else {
                        text(' ');
                        hovertip('Group full!', () => {
                          el('div', { class: 'opac' }, () => {
                            image(s.imgpath + 'Butt/slbutt31.png');
                          });
                        });
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.anselhead === true) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt32.png');
                    });
                  }
                  text('  ');
                }
              });
            });
            t.npc = s.npc;
            t.skeys = Object.keys(t.npc);
            if (s.comesfromcity !== true) {
              text(' ');
              capture(['actnpc _call3 _busy'], () => {
                text(' ');
                if (t.day === 703 || t.day === 704) {
                  el('div', { class: 'homebutt padd5left opac' }, () => {
                    hovertip('Stationed at the Manhunter Outpost', () => {
                      image(s.imgpath + 'Butt/slbutt30.png');
                    });
                  });
                } else {
                  el('div', { class: 'homebutt padd5left lighthover' }, () => {
                    if (t.baaaaaa === true) {
                      text(' ');
                      hovertip(
                        () => {
                          el('center', {}, () => {
                            html('Interact <br>(');
                            if (t.busy === 2) {
                              text('At Stables');
                            } else {
                              text('Away');
                            }
                            text(' - home after ');
                            if (t.busy === 2) {
                              text('8');
                            } else {
                              text('4');
                            }
                            text('pm!)');
                          });
                        },
                        () => {},
                      );
                      text(' ');
                    } else {
                      text(' ');
                      hovertip(
                        () => {
                          el('center', {}, () => {
                            text('Interact ');
                            if (t.dayoff >= 1) {
                              html('<br>Unavailable! <br>(Day off)');
                            }
                          });
                        },
                        () => {
                          text(' ');
                          imageLink(s.imgpath + 'Butt/slbutt30.png', 'Interact', () => {
                            s.nodel = true;
                            s.c_npc = t.skeys[t.actnpc];
                            s.activeslot = t.call3;
                          });
                        },
                      );
                      text(' ');
                    }
                  });
                }
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
              hovertip('Inventory', () => {
                text(' ');
                capture(['actnpc'], () => {
                  el('div', { class: 'homebutt padd5left lighthover' }, () => {
                    if (t.girlid !== 49) {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/slbutt36.png', 'SlaveInventory', () => {
                        s.c_npc = t.skeys[t.actnpc];
                        s.cityinv = true;
                      });
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/slbutt1.png');
                      });
                    }
                  });
                });
                text(' ');
              });
              text('  ');
            }
          });
        });
      });
    });
  } else {
    el('div', { class: 'slaveholder' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slholderpic' }, () => {
          html(
            '<div class="tex7px"><br></div><div class="uppernocut"><strong>VACANT</strong></div><br>' +
              '<div class="tex7px"><br></div>',
          );
          delete t.raanaLaraCallPicOwner;
          include('CallPic');
          html('<div class="tex4px"><br></div>');
        });
        el('div', { class: 'slholderbody' }, () => {
          html(
            '<center> <div class="paddslnik"><div class="slnick"><div class="padd10top"></div></div></div>' +
              ' </center><div class="tex4px"><br></div>',
          );
          el('div', { class: 'row' }, () => {
            el('div', { class: 'homebutt padd5right' }, () => {
              image(s.imgpath + 'Butt/slbutt1.png');
            });
            el('div', { class: 'homebutt padd5left' }, () => {
              image(s.imgpath + 'Butt/slbutt1.png');
            });
            el('div', { class: 'homebutt padd5left' }, () => {
              image(s.imgpath + 'Butt/slbutt1.png');
            });
          });
          html('<div class="tex6px"><br></div>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'homebutt padd5right' }, () => {
              image(s.imgpath + 'Butt/slbutt1.png');
            });
            el('div', { class: 'homebutt padd5left' }, () => {
              image(s.imgpath + 'Butt/slbutt1.png');
            });
            el('div', { class: 'homebutt padd5left' }, () => {
              image(s.imgpath + 'Butt/slbutt1.png');
            });
          });
        });
      });
    });
  }
}
