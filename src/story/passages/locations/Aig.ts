// Migrated from Twine passage "Aig" (tags: no-transition gray).
import { action, el, goto, html, image, include, link, print, s, setup, show, t, text, timed } from '../../api';

export const meta = { name: 'Aig', tags: ['no-transition', 'gray'] };

export default function p_Aig() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 72;
          html('<div class="headsign">AIMEE\'S GOODS</div>');
          if (s.aimstore === undefined) {
            text(' ');
            s.aimstore = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            text(
              ' You decide to enter the newly opened general store located in the southern parts of Stokke Hills.  ',
            );
            if (s.aimstore[0] === 0) {
              html(
                '<br><br>' +
                  " You're able to hear upset voices coming from an adjacent room - it sounds like a woman arguing with a younger girl. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.upgradecommand === 1) {
            text(' ');
            s.aimstore[2] += 1;
            text(' ');
            if (s.aimstore[2] === 1) {
              s.cash -= 300;
            }
            text(' ');
            if (s.aimstore[2] === 2) {
              s.cash -= 600;
            }
            text(' ');
            if (s.aimstore[2] === 3) {
              s.cash -= 1200;
            }
            text(' ');
            s.removebutt = true;
            text(' ');
            s.noclick = true;
            text(' ');
            delete s.upgradecommand;
            text(' ');
            s.refresh = true;
            text(' ');
            s.aimstore[0] += 1;
            text(' ');
            s.aimstore[1] += 3;
            text(' ');
          }
          text(' ');
          if (s.upgradecommand === 2) {
            text(' ');
            s.aimstore[3] += 1;
            text(' ');
            if (s.aimstore[3] === 1) {
              s.cash -= 800;
            }
            text(' ');
            if (s.aimstore[3] === 2) {
              s.cash -= 1200;
            }
            text(' ');
            if (s.aimstore[3] === 3) {
              s.cash -= 2000;
            }
            text(' ');
            delete s.upgradecommand;
            text(' ');
            s.removebutt = true;
            text(' ');
            s.noclick = true;
            text(' ');
            s.refresh = true;
            text(' ');
            s.aimstore[0] += 1;
            text(' ');
            s.aimstore[1] += 1;
            text(' ');
          }
          text(' ');
          if (s.upgradecommand === 3) {
            text(' ');
            s.aimstore[4] += 1;
            text(' ');
            if (s.aimstore[4] === 1) {
              s.cash -= 1500;
            }
            text(' ');
            if (s.aimstore[4] === 2) {
              s.cash -= 7500;
            }
            text(' ');
            if (s.aimstore[4] === 3) {
              s.cash -= 12500;
            }
            text(' ');
            if (s.aimstore[4] === 4) {
              s.cash -= 25000;
            }
            text(' ');
            delete s.upgradecommand;
            text(' ');
            s.removebutt = true;
            text(' ');
            s.noclick = true;
            text(' ');
            s.refresh = true;
            text(' ');
            s.aimstore[0] += 3;
            text(' ');
          }
          text(' ');
          if (s.upgradecommand === 4) {
            text(' ');
            s.aimstore[5] += 1;
            text(' ');
            if (s.aimstore[5] === 1) {
              s.cash -= 5000;
            }
            text(' ');
            if (s.aimstore[5] === 2) {
              s.cash -= 15000;
            }
            text(' ');
            if (s.aimstore[5] === 3) {
              s.cash -= 25000;
            }
            text(' ');
            if (s.aimstore[5] === 4) {
              s.cash -= 50000;
            }
            text(' ');
            delete s.upgradecommand;
            text(' ');
            s.removebutt = true;
            text(' ');
            s.noclick = true;
            text(' ');
            s.refresh = true;
            text(' ');
            s.aimstore[0] += 3;
            text(' ');
          }
          text(' ');
          t.aimaff = s.aimstore[0];
          text(' ');
          t.dakaff = s.aimstore[1];
          text(' ');
          t.declevel = s.aimstore[2];
          text(' ');
          t.seclevel = s.aimstore[3];
          text(' ');
          t.merclevel = s.aimstore[4];
          text(' ');
          t.craftlevel = s.aimstore[5];
          text(' ');
          t.aimcor = s.aimstore[7];
          text(' ');
          t.aimbus = 0;
          text(' ');
          if (s.aimstore[2] === 3) {
            t.aimbus += 10;
          }
          text(' ');
          if (s.aimstore[3] === 1 || s.aimstore[3] === 2) {
            t.aimbus += 10;
          }
          text(' ');
          if (s.aimstore[3] === 3) {
            t.aimbus += 25;
          }
          text(' ');
          if (s.aimstore[4] === 1) {
            t.aimbus += 15;
          }
          text(' ');
          if (s.aimstore[4] === 2) {
            t.aimbus += 25;
          }
          text(' ');
          if (s.aimstore[4] === 3) {
            t.aimbus += 50;
          }
          text(' ');
          if (s.aimstore[4] === 4) {
            t.aimbus += 100;
          }
          text(' ');
          if (s.aimstore[5] >= 1) {
            t.aimbus += 15;
          }
          text(' ');
          if (s.aimstore[5] >= 3) {
            t.aimbus += 75;
          }
          text(' ');
          if (s.intalk === true) {
            text('  ');
            if (t.dakaff === 2 && s.adpos === 0) {
              text(' ');
              s.pic = 2;
              text(' ');
              t.noleave = true;
              html(
                ' <strong>Aimee:</strong> <em>' +
                  'Hey. I noticed that incident out there, with my sister. I saw it from the attic window. Thank you for stepping in. Okay? You seem like an alright guy after all.</em>' +
                  '<br><br><strong>You:</strong> <em>' +
                  "Yeah. Just trying to help. The good of others is the good of everyone. That's my philosophy.</em>" +
                  '<br><br><strong>Aimee:</strong> <em>Well. Thank you. Again.</em> ',
              );
            }
            text(' ');
            if (t.dakaff === 2 && s.adpos === 1) {
              text(' ');
              t.noleave = true;
              html(
                ' <strong>You:</strong> <em>' +
                  "So... About that help you're obviously in need of... I'm still here, okay?</em><br><br><strong>" +
                  'Aimee:</strong> <em>' +
                  'Well... I guess.... We could discuss it. No contracts or anything. If you help us out, I could let you in on the profits. But nothing more. Okay? No strings attached.</em>' +
                  '<br><br><div class="blink_me"> <strong>Location Menu unlocked!</strong> </div>',
              );
            }
            text(' ');
            if (t.dakaff === 2 && s.adpos === 2) {
              html(
                " <strong>You:</strong> <em>Thank you, Aimee. You'll not regret this. I promise.</em><br><br><strong>" +
                  'Aimee:</strong> <em>' +
                  'Haha. Well, I hope so. Okay, got some stuff to fix around here. Holler if you wonder about anything, okay!</em>' +
                  '<br>',
              );
              s.pic = 0;
              s.adpos = 0;
              s.intalk = false;
              s.action = 0;
              s.aimstore[1] = 3;
              s.aimstore[0] = 4;
              t.aimaff = 4;
            }
            text(' ');
            if (s.intalk === true && t.aimaff >= 4) {
              text('  ');
              s.pic = 2;
              text(' ');
              if (s.quest_aim >= 5) {
                html(' <strong>Aimee:</strong> ');
                el('em', {}, () => {
                  text('Thank you so much for everything, Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text(". I owe you my life for what you've done.");
                });
                text(' ');
                if (s.owndak === 1) {
                  html(
                    ' <em>' +
                      "Oh, and I hope Dakota isn't causing you too much trouble. I know she can be a nuisance sometimes. </em>" +
                      ' ',
                  );
                }
                text(' ');
              } else {
                html(' <strong>Aimee:</strong> <em>How can I help you, Sir?</em> ');
              }
              text(' ');
            }
            text(' ');
            if (s.aimstore[0] <= 0) {
              text(' ');
              t.noleave = true;
              text(' ');
              s.pic = 1;
              html(
                " You enter the adjacent room through an open passage, where you see a woman in her early 20s scolding a younger girl in her late teens. The girl has dressed herself in a standard-issue leather armor from Westside Assembly plant, looking like she's off to fight a war.   <br>" +
                  '<br><strong>Woman:</strong> <em>' +
                  "Dakota. I'm not telling you again. Get out there and sweep the freaking floor! If you wanna continue staying in that room upstairs, you better start earning your upkeep! Enough with all this craziness.</em>" +
                  '<br><br><strong>Young girl:</strong> <em>' +
                  "Fuck you. Okay. Who told you to be the mother around here? I'm no... </em><br><br>" +
                  " The young girl suddently notices that they're no longer alone. After giving you a short, cocky glance, she bolts out to the streets through a nearby backside door. <br>" +
                  '<br> The grown woman sighs and looks up at you. <br><br><strong>Woman:</strong> ',
              );
              el('em', {}, () => {
                text("I have to apologize for my sister. She's... in a phase. ");
                if (s.credit >= 15000 || s.arenascore >= 100) {
                  text('Oh. Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text(". I recognize you. How come you're here, all the way from Redhaven?");
                } else {
                  text('How can I help you?');
                }
              });
              text(' ');
              s.aimstore[0] = 1;
              text(' ');
            }
            text(' ');
            if (s.aimstore[0] === 1) {
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                t.noleave = true;
                html(
                  ' <strong>You:</strong> <em>' +
                    "Ah. No worries. Kids, right? So... What is this place? I've not noticed it before.</em><br><br>" +
                    '<strong>Aimee:</strong> <em>' +
                    "Haha. You wouldn't have. Welcome to Aimee's goods. That's me. Aimee. I'm part of the new drive of Stokke Hills locals who want to take back control over this neighborhood. It's time for a change down here. The entire Marston Avenue-Stokke Hills industrial belt must be reclaimed from squatters and raiders.</em>" +
                    ' ',
                );
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                t.noleave = true;
                html(
                  ' <strong>You:</strong> <em>' +
                    "Ah. I see. That's really brave of you. These parts are... complicated, to use a fancy word for it.</em>" +
                    "<br><br><strong>Aimee:</strong> <em>Yeah. I know. But that's about to change around here.</em><br>" +
                    '<br>',
                );
              }
              text(' ');
              if (s.adpos === 3) {
                html(
                  ' <strong>You:</strong> <em>You looking for investors? Maybe I could help?</em><br><br><strong>' +
                    'Aimee:</strong> <em>' +
                    "Nah. We're fine. Got enough of good people around here and inviting strangers usually means trouble.</em>" +
                    '<br><br><strong>You:</strong> <em>' +
                    "Alright. Understandable. Well. I won't occupy you any more. Looks like you got some sweeping to do (smile).</em>" +
                    '<br><br><strong>Aimee:</strong> <em>' +
                    'Yeah, the curse of the bigger sister, right? Anyway. Catch you later.</em> ',
                );
                s.aimstore[0] = 3;
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html(
                  ' <strong>You:</strong> <em>' +
                    "Haha. You'll never make it here alone. Trust me. I've travelled these parts of years and it's only getting worse.</em>" +
                    '<br><br><strong>Aimee:</strong> <em>' +
                    'As I said, Sir, all that is about to change. Anyway... I have some stuff to do. Please look around. And take care! Watch your step when you leave this place (sarcastic wink).</em>' +
                    ' ',
                );
                s.aimstore[0] = 2;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.action === 2) {
            el('div', { class: 'row ulvendor' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<strong>DECORATIONS</strong><br>');
                if (t.declevel <= 99) {
                  if (s.event !== 1) {
                    link('Upgrade', 'Aig', () => {
                      s.event = 1;
                    });
                  } else {
                    html('<p class="ulvendorown">Upgrade</p>');
                  }
                } else {
                  html('<p class="ulvendoriown">Max level</p>');
                }
                html('<br><strong>SECURITY</strong><br>');
                if (t.seclevel <= 99) {
                  if (s.event !== 2) {
                    link('Upgrade', 'Aig', () => {
                      s.event = 2;
                    });
                  } else {
                    html('<p class="ulvendorown">Upgrade</p>');
                  }
                } else {
                  html('<p class="ulvendoriown">Max level</p>');
                }
                html('<br><strong>MERCHANDISE</strong><br>');
                if (t.merclevel <= 99) {
                  if (s.event !== 3) {
                    link('Upgrade', 'Aig', () => {
                      s.event = 3;
                    });
                  } else {
                    html('<p class="ulvendorown">Upgrade</p>');
                  }
                } else {
                  html('<p class="ulvendoriown">Max level</p>');
                }
                html('<br><strong>CRAFTING</strong><br>');
                if (t.craftlevel <= 99) {
                  if (s.event !== 4) {
                    link('Upgrade', 'Aig', () => {
                      s.event = 4;
                    });
                  } else {
                    html('<p class="ulvendorown">Upgrade</p>');
                  }
                } else {
                  html('<p class="ulvendoriown">Max level</p>');
                }
              });
              el('div', { class: 'vendorleft' }, () => {
                html('<div class="signvendor">STATS</div><br><strong>Aimee\'s Affection:</strong> ');
                show(t.aimaff, '_aimaff');
                html("/100<br><strong>Aimee's Corruption:</strong> ");
                show(t.aimcor, '_aimcor');
                html('/100<br>');
                if (s.owndak !== 1) {
                  html("<strong>Dakota's Affection:</strong> ");
                  show(t.dakaff, '_dakaff');
                  text('/100');
                }
                html('<br><br><strong>Business yield:</strong> +$');
                show(t.aimbus, '_aimbus');
              });
            });
          }
          text(' ');
          if (s.action === 3) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/steelbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Aig');
                      text(' \t');
                      s.event = 4;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/connectbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Aig');
                      text(' \t');
                      s.event = 5;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/woodbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Aig');
                      text(' \t');
                      s.event = 6;
                      text(' ');
                    },
                  );
                });
                if (t.merclevel >= 3) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/durasteelbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Aig');
                        text(' \t');
                        s.event = 7;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/buttempty.png');
                  });
                }
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                if (t.merclevel >= 2) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Weapons/9mmbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Aig');
                        text(' \t');
                        s.event = 90;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/buttempty.png');
                  });
                }
                text(' ');
                if (t.merclevel >= 2) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Weapons/306butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Aig');
                        text(' \t');
                        s.event = 91;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/buttempty.png');
                  });
                }
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                if (t.craftlevel >= 4) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/tendcratebutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Aig');
                        text(' \t');
                        s.event = 11;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/buttempty.png');
                  });
                }
                text(' ');
                if (t.craftlevel >= 4) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/doctorsbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Aig');
                        text(' \t');
                        s.event = 12;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/buttempty.png');
                  });
                }
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 3) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
          text(' ');
          if (s.action === 2 && s.event >= 1) {
            el('div', { class: 'headsign' }, () => {
              if (s.event === 1) {
                text('Decorations');
              }
              text(' ');
              if (s.event === 2) {
                text('Security');
              }
              text(' ');
              if (s.event === 3) {
                text('Merchandise');
              }
              text(' ');
              if (s.event === 4) {
                text('Crafting tools');
              }
            });
            el('div', { class: 'padd70left padd70right' }, () => {
              if (s.event === 1) {
                html(
                  " Upgrading DECORATIONS will alter Aimee and Dakota's display pics and change some dialogues. The highest level also increases your business yield from this location. <br>" +
                    '<br>',
                );
                el('center', {}, () => {
                  el('strong', {}, () => {
                    if (t.declevel === 0) {
                      text('NONE');
                    }
                    if (t.declevel === 1) {
                      text('SIMPLE');
                    }
                    if (t.declevel === 2) {
                      text('GOOD');
                    }
                    if (t.declevel === 3) {
                      text('AFFLUENT');
                    }
                  });
                  html('<br>');
                  if (t.declevel === 0) {
                    text('Nothing worth mentioning.');
                    t.next = 300;
                    t.nextl = 'Simple';
                  }
                  text(' ');
                  if (t.declevel === 1) {
                    html(
                      'Fancy store clothes, a nice carpet and a couple of <br>' +
                        'yucca palm trees standing next to the entrance.',
                    );
                    t.next = 600;
                    t.nextl = 'Good';
                  }
                  text(' ');
                  if (t.declevel === 2) {
                    html(
                      'Paintings, expensive rugs, a gilded store crest on the entrance<br>' +
                        ' door and a pavilion on the street outside.',
                    );
                    t.next = 1200;
                    t.nextl = 'Affluent';
                  }
                  text(' ');
                  if (t.declevel === 3) {
                    html('Expensive paintings, Lake City rugs, wall hangings <br>and refreshments for all customers.');
                    t.max = true;
                    text(' ');
                  }
                });
              }
              text(' ');
              if (s.event === 2) {
                html(
                  " Upgrading SECURITY will greatly lessen shoplifting, theft and other bad elements that'll negatively affect Aimee's business venture. <br>" +
                    '<br>',
                );
                el('center', {}, () => {
                  el('strong', {}, () => {
                    if (t.seclevel === 0) {
                      text('NONE');
                    }
                    if (t.seclevel === 1) {
                      text('HOODLUMS');
                    }
                    if (t.seclevel === 2) {
                      text('GUARDSMAN');
                    }
                    if (t.seclevel === 3) {
                      text('SOLDIER');
                    }
                  });
                  html('<br>');
                  if (t.seclevel === 0) {
                    text("Aimee will have to rely on Dakota's leather armor and her own broomstick.");
                    t.next = 800;
                    t.nextl = 'Hoodlums';
                  }
                  text(' ');
                  if (t.seclevel === 1) {
                    text(
                      "Two hoodlums are currently guarding this store. They are good, wholesome Stokke Hills' sons. Sexual harassment against owner and customers will be kept at reasonable levels.",
                    );
                    t.next = 1200;
                    t.nextl = 'Guardsman';
                  }
                  text(' ');
                  if (t.seclevel === 2) {
                    text(
                      'A professional guardsman is currently keeping this store under his watch. The guardsman carries an impressive 9mm pistol.',
                    );
                    t.next = 2000;
                    t.nextl = 'Soldier';
                  }
                  text(' ');
                  if (t.seclevel === 3) {
                    text(
                      "A professional soldier is currently guarding this store. He's armed in heavy leather armor and carries a 30-06 rifle. ",
                    );
                    t.max = true;
                  }
                });
              }
              text(' ');
              if (s.event === 3) {
                html(
                  ' Upgrading MERCHANDISE will allow Aimee to offer more materials and items to her customers. This will in turn greatly increase your business yield from her store. <br>' +
                    '<br>',
                );
                el('center', {}, () => {
                  el('strong', {}, () => {
                    if (t.merclevel === 0) {
                      text('BASIC');
                    }
                    if (t.merclevel === 1) {
                      text('LOCAL STORE');
                    }
                    if (t.merclevel === 2) {
                      text('GENERAL STORE');
                    }
                    if (t.merclevel === 3) {
                      text('GREAT STORE');
                    }
                    if (t.merclevel === 4) {
                      text('MALL');
                    }
                  });
                  html('<br>');
                  if (t.merclevel === 0) {
                    text('Just a few necessities.');
                    t.next = 1500;
                    t.nextl = 'Local Store';
                  }
                  text(' ');
                  if (t.merclevel === 1) {
                    text(
                      'Aimee is able to provide crafting materials, foodstuffs and candy to the locals of Stokke Hills.',
                    );
                    t.next = 7500;
                    t.nextl = 'General store';
                  }
                  text(' ');
                  if (t.merclevel === 2) {
                    text(
                      "Aimee is able to provide most merchandise to customers - as long as they're not too advanced or too expensive.",
                    );
                    t.next = 12500;
                    t.nextl = 'Great store';
                  }
                  text(' ');
                  if (t.merclevel === 3) {
                    text('Aimee can provide merchandise in all sorts of categories, even in bulk offers.');
                    t.next = 25000;
                    t.nextl = 'Mall';
                  }
                  text(' ');
                  if (t.merclevel === 4) {
                    text("Aimee's stock is comparable to the stores of Redhaven and Hamilton Square.");
                    t.max = true;
                  }
                });
              }
              text(' ');
              if (s.event === 4) {
                html(
                  ' Upgrading CRAFTING TOOLS will allow Aimee to offer more wares at discount prices. The highest level also enables her to sell tendstims.  <br>' +
                    '<br>',
                );
                el('center', {}, () => {
                  el('strong', {}, () => {
                    if (t.craftlevel === 0) {
                      text('NONE');
                    }
                    if (t.craftlevel === 1) {
                      text('WORK BENCHES');
                    }
                    if (t.craftlevel === 2) {
                      text('SMITHERY');
                    }
                    if (t.craftlevel === 3) {
                      text('LABORATORY');
                    }
                    if (t.craftlevel === 4) {
                      text('NANITE TUBES');
                    }
                  });
                  html('<br>');
                  if (t.craftlevel === 0) {
                    text('Aimee uses her lap or the kitchen table as a crafting bench.');
                    t.next = 5000;
                    t.nextl = 'Work benches';
                  }
                  text(' ');
                  if (t.craftlevel === 1) {
                    text("Aimee's store has several crafting benches and simpler apothecary tables. ");
                    t.next = 15000;
                    t.nextl = 'Smithery';
                  }
                  text(' ');
                  if (t.craftlevel === 2) {
                    text(
                      'Aimee has a real smithery with a set of three different anvil - as well as over 1,000 lbs of available steel. ',
                    );
                    t.next = 25000;
                    t.nextl = 'Laboratory';
                  }
                  text(' ');
                  if (t.craftlevel === 3) {
                    text(
                      'Aimee has begun experimenting with producing tendstims, disease blockers and anti-cancer nanite injectors.',
                    );
                    t.next = 50000;
                    t.nextl = 'Nanite tubes';
                  }
                  text(' ');
                  if (t.craftlevel === 4) {
                    text('Aimee has enough materials to produce Doctor kits, tendstims and other advanced equipment.');
                    t.max = true;
                  }
                });
              }
            });
            if (t.max !== true) {
              text(' ');
              if (s.refresh !== true) {
                el('div', { class: 'storybottom ulvendor' }, () => {
                  el('div', { class: 'tex16px center' }, () => {
                    el('strong', {}, () => {
                      text('NEXT LEVEL (');
                      show(t.nextl, '_nextl');
                      text('):');
                    });
                    text(' $');
                    print(setup.formatNumber(t.next));
                  });
                  html('<br>');
                  if (s.cash >= t.next) {
                    text(' ');
                    link('Upgrade!', 'Aig', () => {
                      s.upgradecommand = s.event;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (t.max !== true) {
                      html('<p class="ulvendorown">No cash!</p>');
                    } else {
                      html('<p class="ulvendoriown">Max level!</p>');
                    }
                    text(' ');
                  }
                });
              }
              text(' ');
            }
            text(' ');
            if (t.max === true) {
              html('<div class="storybottom"> <p class="ulvendoriown">Max level!</p> </div>');
            }
            text(' ');
            if (s.refresh === true) {
              text(' ');
              delete s.refresh;
              text(' ');
              timed('1s', () => {
                text(' ');
                goto('Aig');
                text(' ');
                s.noclick = true;
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.intalk !== true && s.action === 0) {
            text(' ');
            if (s.aimstore[4] >= 3) {
              text(' ');
              image(s.imgpath + 'Interiors/aime99.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/aime.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.intalk !== true && s.action === 2 && s.event <= 0) {
            text(' ');
            image(s.imgpath + 'Interiors/aime99.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 1) {
            text(' ');
            image(s.imgpath + 'Interiors/aime2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 2) {
            text(' ');
            if (t.declevel <= 0) {
              text(' ');
              image(s.imgpath + 'Interiors/aime3.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/aime4.jpg');
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action === 0 && s.event === 0 && s.intalk !== true && s.aimstore[0] !== 0) {
              text(' ');
              link('Browse wares', 'Aig', () => {
                s.action = 3;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 3) {
              html('<p class="usedpass">Browse wares</p>');
            }
            text(' ');
            if (s.aimstore[0] === 0 && s.intalk === false) {
              text(' ');
              link('Investigate voices', 'Aig', () => {
                s.intalk = true;
                s.event = 0;
                s.adpos = 0;
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 0 && s.aimstore[0] <= 1) {
              text(' ');
              link("What's this place?", 'Aig', () => {
                s.adpos = 1;
                s.pic = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && t.dakaff <= 0) {
              text(' ');
              link('Sounds like a challenge', 'Aig', () => {
                s.adpos = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              link('I might be able to help', 'Aig', () => {
                s.adpos = 3;
              });
              text(' ');
              link("You'll never succeed down here", 'Aig', () => {
                s.adpos = 4;
              });
              text(' ');
            }
            text(' ');
            if (s.intalk === true && t.dakaff === 2) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Regarding that investment', 'Aig', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link("Alright. You won't regret this", 'Aig', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            if (s.intalk === true && t.aimaff >= 4) {
              text('  ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action === 2 || s.action === 3) {
              text(' ');
              link('Back', 'Aig', () => {
                s.action = 0;
                s.event = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.intalk === true && t.noleave !== true) {
              text(' ');
              link('End conversation', 'Aig', () => {
                s.adpos = 0;
                s.intalk = false;
                s.pic = 0;
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_aim >= 1 && s.quest_aim <= 3) {
              t.daktaken = true;
            }
            text(' ');
            if (s.intalk !== true && s.aimstore[1] >= 1 && s.action === 0) {
              text(' ');
              link('Talk to owner', 'Aig', () => {
                s.action = 1;
                s.intalk = true;
                s.adpos = 0;
              });
              text(' ');
              if (t.dakaff >= 3 && t.daktaken !== true && s.owndak !== 1 && s.owndak !== 99) {
                link('Talk to Dakota', 'Scaving', () => {
                  s.adpos = 0;
                  s.scaving = 52;
                });
              }
              text(' ');
              if (t.aimaff >= 4 || t.dakaff >= 4) {
                link('Location menu', 'Aig', () => {
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">Location menu</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 0 && s.intalk !== true && s.dakbirth <= 0) {
              text(' ');
              link('Join birthday!', 'Scaving', () => {
                s.scaving = 56;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.ver >= 10830) {
              text(' ');
              if (s.owndak >= 1) {
                text(' ');
                if (s.npc.av16.state === 0) {
                  text(' ');
                  link('Dakota (interact)', 'RoamAdd', () => {
                    s.c_npc = 'av16';
                    s.pic = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
        delete s.removebutt;
      });
    });
  });
}
