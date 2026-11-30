// Migrated from Twine passage "InvCo".
import { action, audio, el, goto, html, include, link, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'InvCo', tags: [] };

export default function p_InvCo() {
  s.descroll3 = random(1, 6);
  text(' ');
  s.descroll = random(1, 6);
  text(' ');
  s.descroll5 = random(1, 5);
  text(' ');
  if (s.ver >= 10830) {
    text(' ');
    if (s.cityinv777 !== true) {
      text(' ');
      if (t.npc.girlid === 26) {
        text(' ');
        if (s.quest_tut === 4 && t.npc.weapon === 'none') {
          html(
            '<br><br><em><strong>' +
              " Well, hello, brother! This is me. Don't get any ideas! (Laughter) just kidding. I'm a ladies' man and you and I are gonna see a lot of ladies. Trust me. <br>" +
              '<br> Okay, so, we need to gear up.  <br><br>' +
              " Give me a ranged weapon. A crossbow or something else that you don't want to use yourself. </strong>" +
              '</em><br><br><strong>Instructions</strong><br><em>' +
              "Press the Weapons' button in the bottom right corner and assign any ranged weapon to Ansel by clicking on that weapon's name.</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.quest_tut === 4 && t.npc.weapon !== 'none') {
          text(' ');
          t.norec = true;
          text(' ');
          el('em', {}, () => {
            el('div', { class: 'tex13px bold' }, () => {
              s.missiontake = true;
              html(
                '<strong>GREAT!</strong>' +
                  " I'll be a killing machine with this. Alright, so, are you ready for a fight? This place we're goin' to is an excellent opportunity to prove our skills. <br>" +
                  '<br>' +
                  " Okay, so, the story is this… I've been hustled by a gang of raiders in Marston Swamps. There was this young lady who I invited to my tent a month or two ago. Believing she was a former floor crawler from Furry's, we had some fun out by the fire, drinkin', playing cards, and yeah, it eventually ended up inside my chateau. After it was all over, she left, with all my stuff! 50 rounds of 9mm ammo and 20 golden dollars I'd just scored as a prospector out in the Feeder's Canyon. Tough luck, yeah? I later found out that she's part of the Red Devils; three or four bandits livin' in an abandoned shack down there. <br>" +
                  '<br>' +
                  " Now, I'm gonna get my gold and ammo back! And maybe we can capture that bitch if we knock her down with a cane or staff. We could have some good fun with her. Can I count on you? <br>" +
                  '<br>' +
                  " By the way, make sure we have enough ammo so we don't end up as sitting ducks out there just cuz' we didn’t prep ourselves. Head to Walton's Weaponstore here in Redhaven to buy some if you think we'll need it. <br>" +
                  '<br>',
              );
            });
          });
          el('div', { class: 'ulsmall' }, () => {
            el('div', { class: 'row center' }, () => {
              link('Hell yeah!', 'SlaveInventory', () => {
                s.quest_tut = 5;
                s.lastansel = true;
              });
              text(' ');
              action('cancel', () => {
                text(' ');
                goto('SlaveInventory');
                text(' ');
                s.quest_tut = 99;
                text(' ');
              });
            });
          });
        }
        text(' ');
        if (s.quest_tut === 5 && s.lastansel === true) {
          el('div', { class: 'tex13px bold' }, () => {
            html(
              "<strong>You:</strong> <em>I'm ready, friend. Lead the way!</em><br><br><strong>Ansel:</strong> <em>" +
                "Great! I know I can always count on you. Maybe we could even catch that bitch by knocking her unconscious. She'd be a nice addition to your household, brother. Make sure we have blunt melee weapons ready before entering the fight. Staffs and canes are best for that.</em>" +
                ' ',
            );
            if (s.armorwear === 'none' || s.armorwear === 'padded') {
              t.say = 1;
            }
            text(' ');
            if (s.ownleather === false) {
              t.say += 1;
              s.ownleather = true;
              s.leathersoak = 8;
            }
            text(' ');
            if (s.ownhleather === true || s.owncombat === true || s.ownduraplate === true || s.ownweave === true) {
              t.say -= 1;
            }
            text(' ');
            if (t.say === 2) {
              html(
                ' <em>' +
                  " By the way, I think you need some better armor for what we're about to do. I got this old Leather Armor – it doesn’t fit me. And, ehm, it might need some repairs. Well, it's yours if you want it.  <br>" +
                  '<br>' +
                  " You can either swing by Westside Armor store if you wanna repair it or look at other choices. We'll be passing it when we head out later.</em>" +
                  '<br><br>',
              );
              s.take = 1;
              html('<strong>Leather Armor added to Inventory.</strong> ');
              t.bel = true;
              text(' ');
            }
          });
          if (t.bel === true) {
            html(
              '<br><br><strong>INSTRUCTIONS</strong><br>' +
                ' Equip your newly acquired Leather Armor by opening the Character sheet, press the Armor button (second icon in the lower right corner) and there click on the Leather Armor text displayed in the Armor Pane. ',
            );
          }
          text(' ');
          delete s.lastansel;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.advocchance === true) {
    text(' ');
    s.tempstamina += 25;
    text(' ');
    if (s.tempstamina > s.maxstamina) {
      s.tempstamina = s.maxstamina;
    }
    text(' ');
    show(s.girlnames, '$girlnames');
    html(' <strong>Stamina Points (+25)</strong> and <strong>Anger (-2)</strong> have been modified! ');
  }
  text(' ');
  if (s.embinfo === true) {
    html(' <strong>NOTE!</strong><br> Wearing an Embryl necklace may increase ');
    show(t.girlnames, '_girlnames');
    html(' <strong>WILLPOWER (+1/day, 15% chance)</strong> up to a maximum of 20. ');
    delete s.embinfo;
    text(' ');
  }
  text(' ');
  if (s.galechance === true) {
    text(' ');
    t.ro = random(1, 3);
    text(' ');
    if (t.ro === 1 && s.willpower >= 20) {
      text(' ');
      show(s.girlnames, '$girlnames');
      html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
      s.willpower -= 1;
      text(' ');
    }
    text(' ');
    delete s.galechance;
    text(' ');
  }
  text(' ');
  if (s.stroke >= 1 && s.descroll <= 3) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
  }
  text(' ');
  if (s.stroke === 1) {
    text(' ');
    t.blocktext = true;
    text(' You decide to apply some healing ointment on ');
    show(s.girlnames, '$girlnames');
    html(' sphincter. <br><br>');
    if (s.bondage <= 0 && s.avatarunc !== true) {
      text(' ');
      if (s.willpower <= 19 && s.traitnymfo <= 50 && s.likesadist <= 29 && s.masterlove <= 74) {
        text(' ');
        if (s.age <= 19) {
          text('The girl');
        } else {
          text('The young woman');
        }
        text(' allows you to rub your fingers over her butthole, even if she looks very uncomfortable. ');
      }
      text(' ');
      if (s.willpower >= 20 && s.traitnymfo <= 50 && s.likesadist <= 29 && s.masterlove <= 74) {
        html(' She grabs the bottle from your hands and says: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll5 === 1) {
            text("I'll do it myself, okay?");
          }
          text(' ');
          if (s.descroll5 === 2) {
            text("I don’t feel comfortable with you touching me. I'll… rub it in myself, okay?");
          }
          text(' ');
          if (s.descroll5 === 3) {
            text("I'll do that. ");
          }
          text(' ');
          if (s.descroll5 === 4) {
            text('Please, allow me. I don’t want your fingers in there.');
          }
          text(' ');
          if (s.descroll5 === 5) {
            text("Ehm, I think I'll do that. Okay.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.traitnymfo >= 51 || s.likesadist >= 30 || s.masterlove >= 75) {
        text(' ');
        if (s.age <= 19) {
          text('The girl');
        } else {
          text('The young woman');
        }
        html(' bends over without hesitation, allowing you to rub your fingers all over her butthole. <br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.masterlove <= 39 || t.npc.scarefactor >= 3) {
            text(' ');
            if (s.descroll5 === 1) {
              text('(Deep sigh) Okay… Thanks, I guess…');
            }
            text(' ');
            if (s.descroll5 === 2) {
              text('(Shivers) Aww… Yes. There… ');
              if (t.npc.masterlove <= 9 && t.npc.daysa >= 15) {
                text('Why have you become the monster you are? I thought… Nevermind…');
              }
            }
            text(' ');
            if (s.descroll5 === 3) {
              text('(Body stiffens) Not too hard, okay?');
            }
            text(' ');
            if (s.descroll5 === 4) {
              text('(Looks at you with indifference but accepts it) ');
              if (t.npc.masterlove <= 9 && t.npc.daysa >= 15) {
                text('Why are you making me go through all this…?');
              }
            }
            text(' ');
            if (s.descroll5 === 5) {
              text("(Fake smile) Thank you. You're… really kind.");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll5 === 1) {
              text("MMh… Go really deep inside, okay? So I'll heal properly.");
            }
            text(' ');
            if (s.descroll5 === 2) {
              text("That's it. I think you have to push it in really, really far.");
            }
            text(' ');
            if (s.descroll5 === 3) {
              text('Let me spread my buttchecks a bit more for you, Sir.');
            }
            text(' ');
            if (s.descroll5 === 4) {
              text('Mmmm… That feels so good.');
            }
            text(' ');
            if (s.descroll5 === 5) {
              text("Wow… I'm almost turned on by this.");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll5 >= 4) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Arousal (+1)</strong> has increased!');
          s.arousal += 1;
        }
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.bondage >= 1 && s.avatarunc !== true) {
        text('Due to her bound predicament, the girl has no other option than to accept.');
      }
      text(' ');
      if (s.avatarunc === true) {
        html(
          "Her lifeless body soaks the lotion and you're able to get a good <em>feel</em>" +
            " of her behind now that when there's no conscious resistance. ",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.stroke === 2) {
    text(' You decide to apply some healing ointment over ');
    show(s.girlnames, '$girlnames');
    html(' areolas.  <br><br>');
    if (s.bondage <= 0 && s.avatarunc !== true) {
      text(' ');
      if (s.willpower <= 19 && s.traitnymfo <= 50 && s.likesadist <= 29 && s.masterlove <= 74) {
        text(' ');
        if (s.age <= 19) {
          text('The girl');
        } else {
          text('The young woman');
        }
        text(' allows you to rub your hands all over her chest, even if she looks very uncomfortable. ');
      }
      text(' ');
      if (s.willpower >= 20 && s.traitnymfo <= 50 && s.likesadist <= 29 && s.masterlove <= 74) {
        html(' She grabs the bottle from your hands and says: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll5 === 1) {
            text("I'll do it myself, okay?");
          }
          text(' ');
          if (s.descroll5 === 2) {
            text("It's better I do it.");
          }
          text(' ');
          if (s.descroll5 === 3) {
            text("I'll do that. ");
          }
          text(' ');
          if (s.descroll5 === 4) {
            text('Please, allow me.');
          }
          text(' ');
          if (s.descroll5 === 5) {
            text("Ehm, I think I'll do that. Okay.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.traitnymfo >= 51 || s.likesadist >= 30 || s.masterlove >= 75) {
        text(' ');
        if (s.age <= 19) {
          text('The girl');
        } else {
          text('The young woman');
        }
        text(' readies herself without hesitation, smiling at you as your hands move gently over her ');
        if (s.body <= 2) {
          text('small');
        } else {
          text('round');
        }
        text(' breasts.  ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.bondage >= 1 && s.avatarunc !== true) {
        text('Due to her bound predicament, the girl has no other option than to accept.');
      }
      text(' ');
      if (s.avatarunc === true) {
        html(
          "Her breasts soak the lotion and you're able to get a good <em>feel</em>" +
            " of her titties now that there's no conscious resistance. ",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.stroke === 3) {
    text(' You decide to apply some healing ointment over ');
    show(s.girlnames, '$girlnames');
    html(' bruised lips.  <br><br>');
  }
  text(' ');
  if (s.stroke === 4) {
    text(' You decide to apply some healing ointment on and inside ');
    show(s.girlnames, '$girlnames');
    html(' pussy. <br><br>');
    if (s.bondage <= 0 && s.avatarunc !== true) {
      text(' ');
      if (s.willpower <= 19 && s.traitnymfo <= 50 && s.likesadist <= 29 && s.masterlove <= 74) {
        text(' ');
        if (s.age <= 19) {
          text('The girl');
        } else {
          text('The young woman');
        }
        text(
          ' spreads her legs apart, allowing you to rub the salve over her genitals. She does look a bit uncomfortable, however. ',
        );
      }
      text(' ');
      if (s.willpower >= 20 && s.traitnymfo <= 50 && s.likesadist <= 29 && s.masterlove <= 74) {
        html(' She grabs the bottle from your hands and says: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll5 === 1) {
            text("Oh, sorry. No, I'll be doing that, okay.");
          }
          text(' ');
          if (s.descroll5 === 2) {
            text("Thanks for buying this but I'll be doing the rubbing, alright?");
          }
          text(' ');
          if (s.descroll5 === 3) {
            text("I think I'll do that myself. ");
          }
          text(' ');
          if (s.descroll5 === 4) {
            text('Please, allow me. I don’t want your fingers in there.');
          }
          text(' ');
          if (s.descroll5 === 5) {
            text("Thank you, I'll do it inside the bathroom.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.traitnymfo >= 51 || s.likesadist >= 30 || s.masterlove >= 75) {
        text(' ');
        if (s.age <= 19) {
          text('The girl');
        } else {
          text('The young woman');
        }
        html(' spreads her legs without hesitation, almost beckoning you to touch her. <br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.masterlove <= 39 || t.npc.scarefactor >= 3) {
            text(' ');
            if (s.descroll5 === 1) {
              text("(Troublesome gaze) You're way too kind (fake smile).");
            }
            text(' ');
            if (s.descroll5 === 2) {
              text('(Shivers) Aww… Not… Not too deep. ');
              if (t.npc.masterlove <= 9 && t.npc.daysa >= 15) {
                text("Don't think this changes how I feel about you, okay?");
              }
            }
            text(' ');
            if (s.descroll5 === 3) {
              text('(Body stiffens) Easy now…');
            }
            text(' ');
            if (s.descroll5 === 4) {
              text('(Stiff body posture) Thanks, I guess… ');
              if (t.npc.masterlove <= 9 && t.npc.daysa >= 15) {
                text('(Long pause) Why have you treated me like this?');
              }
            }
            text(' ');
            if (s.descroll5 === 5) {
              text('(Fake smile) Wow. Finally, an act of kindness.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll5 === 1) {
              text("MMh… That's it. Rub it in really good.");
            }
            text(' ');
            if (s.descroll5 === 2) {
              text('Wow… That feels much better.');
            }
            text(' ');
            if (s.descroll5 === 3) {
              text('A little deeper… Please. Yes. There we go.');
            }
            text(' ');
            if (s.descroll5 === 4) {
              text('Mmmm… That feels so good.');
            }
            text(' ');
            if (s.descroll5 === 5) {
              text('Wow… This feels… Fantastic.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll5 >= 4) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Arousal (+1)</strong> has increased!');
          s.arousal += 1;
        }
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.bondage >= 1 && s.avatarunc !== true) {
        text('Due to her bound predicament, the girl has no other option than to accept.');
      }
      text(' ');
      if (s.avatarunc === true) {
        html(
          "Her body soaks the lotion and you're able to get a good <em>feel</em>" +
            " of her pussy now that when there's no conscious resistance. ",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.templin === true) {
    text(' ');
    if (s.npc.av23.likesadist <= 69) {
      text(' ');
      el('strong', {}, () => {
        text('Allowing ');
        show(t.girlname, '_girlname');
        html(' to wear her Templin dress will increase her Affection (+1/day) toward you up to Amiable. <br><br>');
        show(t.girlname, '_girlname');
        text(
          "'s father, Connor (if not dismissed or assigned to an outskirts location), will however decrease his Affection (-1/day) toward you down to Amiable as long as his Corruption is below 70.",
        );
      });
      text(' ');
    }
    text(' ');
    delete s.templin;
    text(' ');
  }
  text(' ');
  if (s.docsigned === true) {
    text(' You bring ');
    show(t.girlname, '_girlname');
    text(' the news that something from ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(" past has surfaced or that someone's trying to frame ");
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html('. <br><br>');
    t.ran = random(1, 10);
    t.ran2 = random(1, 10);
    html('<strong>New Status:</strong> Convict.<br><strong>Crime committed:</strong>  ');
    if (t.ran === 1) {
      text('Burglary.');
    }
    text(' ');
    if (t.ran === 2) {
      text('Rape.');
    }
    text(' ');
    if (t.ran === 3) {
      text('Insulting a government entity.');
    }
    text(' ');
    if (t.ran === 4) {
      text('Treason.');
    }
    text(' ');
    if (t.ran === 5) {
      text('Murder.');
    }
    text(' ');
    if (t.ran === 6) {
      text('Conspiracy against the state.');
    }
    text(' ');
    if (t.ran === 7) {
      text('Asset violation.');
    }
    text(' ');
    if (t.ran === 8) {
      text('Grand temple desecration.');
    }
    text(' ');
    if (t.ran === 9) {
      text('Attempted murder.');
    }
    text(' ');
    if (t.ran === 10) {
      text('Arson.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('Outrageous! I didn’t steal anything.');
      }
      text(' ');
      if (t.ran === 2) {
        text('I didn’t do that! Please. What the hell? ');
        if (t.sex === 0) {
          text('How would that even be possible?');
        }
      }
      text(' ');
      if (t.ran === 3) {
        text('I never did that! What the fuck.');
      }
      text(' ');
      if (t.ran === 4) {
        text("No. I'm loyal to the state! There must've been an error somewhere.");
      }
      text(' ');
      if (t.ran === 5) {
        text('No! I never killed anyone. Not in an unsanctioned way at least.');
      }
      text(' ');
      if (t.ran === 6) {
        text("I've always been loyal to the state. These accusations are outrageous!");
      }
      text(' ');
      if (t.ran === 7) {
        text('What? I don’t even know what that is!');
      }
      text(' ');
      if (t.ran === 8) {
        text('I never did anything! I just tripped while we were at the cathedral. Fuck!');
      }
      text(' ');
      if (t.ran === 9) {
        text("What? Must've been a stray shot or something. I never tried to kill anyone who didn’t deserve it.");
      }
      text(' ');
      if (t.ran === 10) {
        text('What? I hate fire! This must be some kind of mistake.');
      }
      text(' ');
    });
    html('<br><br>');
    if (t.sex === 0) {
      text('Her');
    } else {
      text('His');
    }
    html(' <strong>Happiness (-20)</strong> has decreased! ');
    delete s.docsigned;
    text(' ');
  }
  text(' ');
  if (s.tryplug >= 1) {
    text(' ');
    include('DiceRolls');
    text(' ');
    t.mani = true;
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    if (s.likesadist <= 49) {
      s.chance -= s.willpower;
    }
    text(' ');
    s.chance += s.likesadist;
    text(' ');
    if (s.likesadist <= 29 && s.willpower >= 10) {
      s.chance -= 20;
    }
    text(' ');
    if (s.likesadist <= 29 && s.willpower >= 40) {
      s.chance -= 40;
    }
    text(' ');
    if (s.traitperv >= 51) {
      s.chance += 40;
    }
    text(' ');
    if (s.traitnymfo >= 51) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterlove >= 90) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.status === 5 && t.npc.likesadist <= 39) {
      s.chance -= 40;
    }
    text(' ');
    if (s.afraid >= 6) {
      s.chance += 15;
    }
    text(' ');
    if (s.afraid >= 10) {
      s.chance += 15;
    }
    text(' ');
    if (s.afraid >= 15) {
      s.chance += 19;
    }
    text('  ');
    if (s.tryplug === 4) {
      text(' ');
      s.chance += 5;
      text(' ');
      if (s.traitmat >= 75) {
        s.chance += 20;
      }
      text(' ');
    }
    text(' ');
    if (s.tryplug === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text(
            "Okay, love, put this thing up your ass. It's a natural part of your training- and it won't hurt. I promise. It's too small to even cause discomfort.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I want this little thing inside your ass. Bend over. It won't hurt. You should be happy I'm not considering a larger plug.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Alright. Stick that ass out, I want this thing to rest inside your butt for now.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Alright, ');
          if (s.age <= 19) {
            text('little lady');
          } else {
            show(s.girlname, '$girlname');
          }
          text(". Stick your ass out. This one is so small it won't even hurt. Come on. ");
          if (s.naked !== true) {
            text('Pull down those panties and bend over.');
          }
        }
        text(' ');
        if (s.descroll >= 5) {
          text("Alright. It's time to train that ass of yours, ");
          show(s.girlname, '$girlname');
          text('. ');
          if (s.analxp <= 19) {
            text("It's still too tight for your own good.");
          }
          text(' Bend over.');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' doesn’t object to your command');
        if (s.likesadist >= 40) {
          text(
            ' - she even looks genuinely excited about the fact that her anus will carry the thing until you say otherwise.',
          );
        } else {
          text(' even if she doesn’t look particularly excited about it.');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' will not allow that thing inside her butt right now! ');
      }
      text(' ');
    }
    text(' ');
    if (s.tryplug === 2 || s.tryplug === 4) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text('Okay, ');
          show(s.girlname, '$girlname');
          text(". Bend over. This thing here's goin' inside your ass.");
        }
        text(' ');
        if (s.descroll === 2) {
          text('We have some training to do, ');
          show(s.girlname, '$girlname');
          text('. Bend over and spread those butt cheeks for me.');
        }
        text(' ');
        if (s.descroll === 3) {
          text("Alright. It's training time, love. Bend over and spread your ass cheeks for me.");
        }
        text(' ');
        if (s.descroll === 4) {
          text("Are you ready to get plugged? Haha. Bend over. This large thing here's going inside your ass.");
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "Okay. Let's lube that ass some more, shall we. Cuz' this thing here will be your companion today, love.",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' doesn’t object to your command. ');
        if (s.likesadist >= 40) {
          text("She's even showing her excitement in her smiles and aroused shivers as she prepares herself.");
        } else {
          text("It's obvious that's she's not very excited about the idea, however.");
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' refuses and will not allow that thing inside her butthole right now. ');
      }
      text(' ');
    }
    text(' ');
    if (s.tryplug === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "The trial of titans. You'll be my favorite girl if you're able to take this thing up your ass. Let's try, shall we? ",
          );
          if (s.analxp >= 70) {
            text('Your butt has surely had some broad challenges before.');
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text('Bend over. This titan is going inside you, sweetheart.');
        }
        text(' ');
        if (s.descroll === 4) {
          text("Alright, girl, this is gonna hurt. But it'll do you so good, I promise.");
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "Okay, this thing will make you jump to the Moons. But it's good practice. Bend over and spread those ass-cheeks really good for me. Okay?",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Despite the obvious risks involving the use of "Goliath", ');
        show(s.girlname, '$girlname');
        text(' agrees and prepares herself with some relaxing techniques.  ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> The mere presence of "Goliath" has obviously scared ');
        show(s.girlname, '$girlname');
        text(' on a primal level and she refuses to even touch the thing right now. ');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      s.tryingplug = 0;
      text(' ');
      t.plugged = true;
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.likesadist <= 39 && s.willpower >= 10) {
          text(' ');
          if (s.descroll <= 2) {
            text('Ehh… Okay. If you say so. But don’t let it be there too long, okay?');
          }
          text(' ');
          if (s.descroll === 3) {
            text("Okay, okay, I can wear it for a couple of hours. If that'll make you happy.");
          }
          text(' ');
          if (s.descroll === 4) {
            text('Okay, ehm, I guess… I have no other option. ');
            if (s.tryplug !== 3) {
              text("Can't be that bad.");
            } else {
              if (s.analxp <= 9) {
                text("B… But are you sure it'll fit?");
              } else {
                text('Even if that toy scares me.');
              }
            }
          }
          text(' ');
          if (s.descroll >= 5) {
            text('Yeah, okay, I guess I have no choice, do I? ');
            if (s.tryplug === 3) {
              text('Be careful though, that toy is… Massive.');
            }
          }
          text(' ');
        }
        text(' ');
        if (s.likesadist <= 39 && s.willpower <= 9) {
          text(' ');
          if (s.descroll <= 2) {
            text("M… Master has to be careful. But… But I'm ready.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('Sure, ');
            show(s.callname, '$callname');
            text('. Ready anytime (fake smile).');
          }
          text(' ');
          if (s.descroll === 4) {
            text('(Fake smile) T… Thank you for training my ass in such a mild manner. ');
            if (s.tryplug >= 3) {
              text('Even if that toy looks dangerously big.');
            }
          }
          text(' ');
          if (s.descroll >= 5) {
            if (s.tryplug === 3) {
              text("I'm ready, even if that think looks as if it could kill me.");
            } else {
              text("Y… Yes, Sir. Of course. I'm ready.");
            }
          }
          text(' ');
        }
        text(' ');
        if (s.likesadist >= 40) {
          text(' ');
          if (s.descroll <= 2) {
            text('Mmmh… Of course, ');
            show(s.callname, '$callname');
            text(". I love it so much when you're dominating me. ");
          }
          text(' ');
          if (s.descroll === 3) {
            text('Of course, ');
            show(s.callname, '$callname');
            text(". It's like having you inside me all the time (smile).");
          }
          text(' ');
          if (s.descroll === 4) {
            text('Oh, of course, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll >= 5) {
            text("Oh, I'd love that. Press it in really slowly now, please? I really want to feel it!");
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.tryplug === 1) {
        text(' ');
        if (s.analxp <= 9) {
          text(' The device slides ');
          if (s.analvirgin === true) {
            text('inside ');
            show(s.girlnames, '$girlnames');
            text(' virgin ass');
          } else {
            text('past ');
            show(s.girlnames, '$girlnames');
            text(' sphincter');
          }
          text(
            ' with some difficulty, despite its unimpressive girth, parking itself securely as her cramping butthole embraces it. ',
          );
          s.analwear += 1;
          text(' ');
        }
        text(' ');
        if (s.analxp >= 10 && s.analxp <= 29) {
          text(' The device slides inside ');
          show(s.girlnames, '$girlnames');
          text(' ass after some initial resistance, but the girl doesn’t seem to have much trouble taking it. ');
        }
        text(' ');
        if (s.analxp >= 30 && s.analxp <= 59) {
          text(' The plug slides inside ');
          show(s.girlnames, '$girlnames');
          text(' ass with ease and her sphincter closes around it like a hungry mouth sucking a lollipop.  ');
        }
        text(' ');
        if (s.analxp >= 60 && s.analxp <= 89) {
          text(' The plug goes past ');
          show(s.girlnames, '$girlnames');
          text(' sphincter without resistance.  ');
        }
        text(' ');
        if (s.analxp >= 90) {
          text(' The plug slides inside ');
          show(s.girlname, '$girlname');
          text(
            " without resistance, hanging dangerously loose. She'll probably have trouble keeping it inside during the day.  ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.tryplug === 2 || s.tryplug === 4) {
        text(' ');
        s.analwear += 1;
        text(' ');
        if (s.analxp <= 9) {
          text(' ');
          s.health -= 1;
          text(' ');
          s.analwear += 1;
          text(' ');
          if (s.analvirgin === true) {
            show(s.girlname, '$girlname');
            text(
              ' shrieks as the large device slides past her virgin butthole and her entire body shivers for discomfort as it parks itself inside her.',
            );
          } else {
            text('It takes a couple of attempts before the large device slides past ');
            show(s.girlnames, '$girlnames');
            text(' tight asshole, causing her entire body to shiver from discomfort.');
          }
          text(' ');
        }
        text(' ');
        if (s.analxp >= 10 && s.analxp <= 29) {
          text(' You have to churn and twist the thing for a couple of seconds before it slides inside ');
          show(s.girlnames, '$girlnames');
          text(
            ' tight butthole. She looks noticeably shaken – carrying the plug around for longer than an hour will not be an easy task',
          );
          if (s.likesadist >= 40) {
            text(' despite her apparent willingness to do so');
          }
          text('. ');
        }
        text(' ');
        if (s.analxp >= 30 && s.analxp <= 59) {
          text(' The plug slides inside ');
          show(s.girlname, '$girlname');
          text(
            " with some resistance but her body adapts almost instantly. It's obviously not the first time she's had a thing inside her ass. ",
          );
        }
        text(' ');
        if (s.analxp >= 60 && s.analxp <= 89) {
          text(" There's a slight resistance when the girthy plug expands ");
          show(s.girlnames, '$girlnames');
          text(' butthole to its max but the thing slides inside without any real difficulty. ');
        }
        text(' ');
        if (s.analxp >= 90) {
          text(' The plug slides inside with very little resistance and parks itself comfortably as ');
          show(s.girlnames, '$girlnames');
          text(" sphincter embraces it like a calf sucking its mother's teat.");
        }
        text(' ');
      }
      text(' ');
      if (s.tryplug === 3) {
        text(' ');
        s.analwear += 1;
        text(' ');
        s.health -= 1;
        text(' ');
        if (s.analxp <= 9) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' cries out loud as you start your vicious attempt at forcing the draconian device inside her tight butthole.  <br>' +
              '<br>' +
              " After several failed attempts, however, you understand it's physically impossible for her ass to embrace the thing right now. Try with a smaller device.  ",
          );
          delete t.plugged;
          text(' ');
          s.nightblock = 0;
          text(' ');
          s.ownaplug3 += 1;
          text(' ');
        }
        text(' ');
        if (s.analxp >= 10 && s.analxp <= 29) {
          text(' ');
          s.analwear += 4;
          text(' ');
          s.health -= 1;
          text(' ');
          show(s.girlname, '$girlname');
          text(
            " cries out loud as the massive thing slides inside her. It almost looks like she's making a reversed birth for a couple of seconds. She's panting, both from relief and shock, when the plug finally parks itself in her intestines.  ",
          );
        }
        text(' ');
        if (s.analxp >= 30 && s.analxp <= 59) {
          text(' ');
          s.analwear += 2;
          text(' ');
          s.health -= 1;
          text(
            " The draconian thing slides inside her ass with difficulty – almost expanding her sphincter to its breaking point. Her shrieks finally cease as the plug rests inside her, filling her anal cavity with a broadness that'll be very difficult to endure for longer periods.  ",
          );
        }
        text(' ');
        if (s.analxp >= 60 && s.analxp <= 89) {
          text(' ');
          s.analwear += 1;
          text(' The draconian plug slides in with noticeable difficulty, despite ');
          show(s.girlnames, '$girlnames');
          text(' impressive anal experience.  ');
        }
        text(' ');
        if (s.analxp >= 90) {
          text(' Despite ');
          show(s.girlnames, '$girlnames');
          text(
            ' impressive anal proficiency, she has to struggle hard to take the draconian thing as it pulls her sphincter open to its physical boundaries. ',
          );
        }
        text('\t ');
        if (s.analxp <= 89 && t.plugged === true) {
          html('<br><br>');
          el('strong', {}, () => {
            el('em', {}, () => {
              text(' NOTE! ');
              show(s.girlname, '$girlname');
              text(' suffers a -25 penalty to all Homeschooling and Hunting rolls while carrying The Goliath! ');
            });
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.tryplug >= 2 && t.plugged === true && s.analxp <= 79) {
        text(' ');
        s.ouch1 = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.tryingplug += 1;
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.likesadist <= 39 && s.willpower >= 10) {
          text(' ');
          if (s.descroll <= 2) {
            text("No fucking way, okay? That's a little too perverted for me.");
          }
          text(' ');
          if (s.descroll === 3) {
            text("Nah, I think I'll pass. ");
            if (s.tryplug === 3) {
              text('That device would kill me.');
            }
          }
          text(' ');
          if (s.descroll === 4) {
            if (s.analwear >= 20) {
              text("No… I'm still too sore.");
            } else {
              text("No, that's not gonna happen.");
            }
          }
          text(' ');
          if (s.descroll >= 5) {
            text('I don’t think so, okay? ');
          }
          text(' ');
        }
        text(' ');
        if (s.likesadist <= 39 && s.willpower <= 9) {
          text(' ');
          if (s.descroll <= 2) {
            text("I… I hope I'll not upset you know but… Please. No, I can't. I'm not… (sobbing). I refuse…");
          }
          text(' ');
          if (s.descroll === 3) {
            text("Please, Sir… No. I just… can't right now. If you understand me. Nature's laws.");
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "Ehm… Sorry, Sir, but… I just can't. I'm having some troubles in that area at the moment. You wouldn’t understand.",
            );
          }
          text(' ');
          if (s.descroll >= 5) {
            text("I'm sorry Sir, but I just can't. Please… ");
            if (s.analvirgin === true) {
              text("I'm still a virgin there.");
            }
          }
          text(' ');
        }
        text(' ');
        if (s.likesadist >= 40) {
          text(' ');
          if (s.descroll <= 2) {
            text("While I do like kinky stuff, it's just not possible right now.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('Maybe another day, okay? You know I like plugs but today is not a good day.');
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "I'd love to but not right now, okay? I'm having some… troubles coming out soon and… It would just be embarrassing. ",
            );
          }
          text(' ');
          if (s.descroll >= 5) {
            text(
              "I'd love to, but not right now. Something's coming out soon and… And IT would mean a ghastly task for the maid, if you know what I'm sayin'? (Awkward smile)",
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.defcount <= 4) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Defiance (+1)</strong> has increased!');
        s.defcount += 1;
        text(' ');
      }
      text(' ');
      if (s.tryplug === 1) {
        s.ownaplug1 += 1;
      }
      text(' ');
      if (s.tryplug === 2) {
        s.ownaplug2 += 1;
      }
      text(' ');
      if (s.tryplug === 3) {
        s.ownaplug3 += 1;
      }
      text(' ');
      if (s.tryplug === 4) {
        s.ownaplug4 += 1;
      }
      text(' ');
      s.nightblock = 0;
      text(' ');
    }
    text(' ');
    t.blocktext = true;
    text(' ');
    delete s.tryplug;
    text(' ');
  }
  text(' ');
  if (s.stripping === 1) {
    text(' ');
    if (s.girlid !== 4) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        text(
          ' strips with stout hurriedness and stands naked in front of you after less than a minute. She says submissively:',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'The girl undresses obediently while looking at you submissively. She comments on her new exposed status by saying:',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl reacts immediately to your command and stands naked in front of you after less than 30 seconds.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text("There's no hesitation as ");
        show(s.girlname, '$girlname');
        text(" takes her clothes off. She's butt naked after less than 20 seconds.");
      }
      text(' ');
      if (s.descroll >= 5) {
        show(s.girlname, '$girlname');
        text(' undresses without any hesitation and shows no signs of finding her exposed state embarrassing.');
      }
      text(' ');
      if (s.descroll <= 2) {
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('There, ');
            show(s.callname, '$callname');
            text('. Are you satisfied?');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('I enjoy… being naked around you, ');
            show(s.callname, '$callname');
            text('. ');
            if (s.likesadist <= 29) {
              text('(Faint shiver)');
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Do you like looking at my ');
            if (s.age <= 19) {
              text('young');
            } else {
              text('naked');
            }
            text(' body, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('I hope my body satisfies you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll3 >= 5) {
            text('I… I hope you like what you see, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 4) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          'Juno undresses with the same casualness as one would take off a backpack. She comments on her exposed state by saying:',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('Juno shrugs and removes her clothes without showing the slightest embarrassment. ');
        if (t.days <= 2) {
          text("You'll probably learn to appreciate the tribalist culture surrounding nudity.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 4) {
        text("Juno undresses in front of you like it's the most natural thing to do. ");
      }
      text(' ');
      if (s.descroll >= 5) {
        text('Juno takes her clothes off without showing any embarrassment.');
      }
      text(' ');
      if (s.descroll <= 2) {
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('Good riddance. Those clothes were too heavy anyway.');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('Ahh… This feels much better.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('So much better. I was beginning to sweat…');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('This is much more natural in a climate like this.');
          }
          text(' ');
          if (s.descroll3 >= 5) {
            text("There's nothing wrong with walking around like the Gods have created you… ");
            if (s.willpower <= 9) {
              text('Oh… I mean The Moons, ');
              show(s.callname, '$callname');
              text(". Sorry. I'll try to remember that next time. The heathen Gods of New Eden have no place here.");
            }
          }
          text(' ');
        });
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    delete s.stripping;
    text(' ');
  }
  text(' ');
  if (s.breaker === 1) {
    t.nobody = true;
    html('<br><center><strong>WARNING!</strong></center><br><br> Injecting ');
    show(s.girlname, '$girlname');
    html(' with the <strong>Mindmancer formulae</strong> will permanently change ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' cognitive abilities, ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' personality and make intellectual, academical and scientific skill gains considerably harder. ');
    if (t.sex === 0) {
      text("She'll");
    } else {
      text("He'll");
    }
    html(
      ' no longer be fit for Academy work. <br><br><strong>Willpower:</strong> -70 points.<br><strong>' +
        'Intelligence:</strong> -70 points (minimum 20).<br><strong>Knowledge skills:</strong>' +
        ' -70 points (minimum 5).<br><strong>New trait gained:</strong> Mentally challenged.<br><br><br>' +
        '<center><strong>Do you want to continue?</strong></center>',
    );
  }
  text(' ');
  if (s.breaker === 2) {
    text(' ');
    t.nobody = true;
    text(' ');
    s.descroll = random(1, 5);
    html(' <strong>You: </strong>');
    el('em', {}, () => {
      text('This will sting just a little, ');
      show(s.girlname, '$girlname');
      text('…');
    });
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(':');
    });
    html(' <em>Ouch! What… What… Are you… doing… Sir…</em>');
    audio('stimmed', 'play');
    s.ownbreaker -= 1;
    delete s.breaker;
    s.willpower -= 70;
    s.av_int -= 70;
    s.av_aca -= 70;
    s.av_tech -= 70;
    t.npc.admin -= 70;
    s.av_med -= 70;
    if (s.teacher >= 1) {
      s.teacher = 0;
    }
    t.npc.traitmental = 100;
    if (s.av_int <= 19) {
      s.av_int = 20;
    }
    if (s.av_aca <= 4) {
      s.av_aca = 5;
    }
    if (s.av_med <= 4) {
      s.av_med = 5;
    }
    if (t.npc.admin <= 0) {
      t.npc.admin = 0;
    }
    if (s.av_tech <= 4) {
      s.av_tech = 5;
    }
    html('<br><br> Thirty seconds pass slowly. Looking into ');
    show(s.girlnames, '$girlnames');
    text(' eyes feels like observing the birth of the Universe. Something terribly strong is happening inside that ');
    if (s.age <= 19) {
      text('young');
    }
    text(' head of ');
    if (t.npc.sex === 0) {
      text('hers');
    } else {
      text('his');
    }
    text('. Suddenly, ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(' looks up and says: <br><br>');
    el('em', {}, () => {
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.descroll === 1) {
          text("That hurt… What are you… What's happening to me?");
        }
        text(' ');
        if (s.descroll === 2) {
          text('I feel so strange. I think I need to go to bed…');
        }
        text(' ');
        if (s.descroll === 3) {
          text('What… What did you do to me? Sorry… I need to go.');
        }
        text(' ');
        if (s.descroll === 4) {
          text("That… Th… That wasn't a tendstim. What did you just do? I…");
        }
        text(' ');
        if (s.descroll === 5) {
          text('I feel so dizzy. There was something wrong with that tendstim… Master…');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text('Wh… What were you saying, ');
          show(s.callname, '$callname');
          text('?');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Oh, ');
          show(s.callname, '$callname');
          text('. Sorry, your ');
          show(t.callit, '_callit');
          text(' dozed off for a second there. How can I serve you?');
        }
        text(' ');
        if (s.descroll === 3) {
          text("I… I'm sorry… I feel a bit weird today. But that's not important. How can I serve you?");
        }
        text(' ');
        if (s.descroll === 4) {
          text('Sorry, ');
          show(s.callname, '$callname');
          text('. What did you want from me?');
        }
        text(' ');
        if (s.descroll === 5) {
          text('Oh, ');
          show(s.callname, '$callname');
          text("… I… I think I fell asleep. Please use the whip, if I've misbehaved. I don’t know what happened.");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (s.asking === 1) {
    text(' ');
    if (s.nakedattempt === true || s.harnessattempt === true) {
      text(' ');
      if (s.nakedattempt === true && s.tryplug === undefined) {
        text(' In what manner do you ask your ');
        show(t.callit, '_callit');
        text(' to take ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' clothes off? ');
      } else {
        text(' In what manner do you ask your ');
        show(t.callit, '_callit');
        text(' to put on her harness? ');
      }
      html('<br><br>');
      if (s.action11 === false) {
        html("You're currently talking in a <strong>Normal tone</strong>.");
      }
      text(' ');
      if (s.action11 === true) {
        html("You're currently talking in a <strong>Dominant tone</strong>.");
      }
      html(
        '<br><br>' +
          ' A failed skill roll while using a normal tone will only cause negligible damage, while a dominant tone has a high risk of damaging your relationship with the girl. A successful skill roll while talking dominantly will have the chance of lowering your ',
      );
      show(t.callit, '_callit');
      html("'s <strong>WILLPOWER</strong>, however. ");
    }
    text('  ');
  }
  text(' ');
  if (s.nakedattempt === true && s.asking === 2) {
    html(' <strong>You: </strong>');
    el('em', {}, () => {
      text(' ');
      if (s.action11 === false) {
        text(' ');
        if (s.descroll3 === 1) {
          text("Wouldn't it be sexy if you'd walk around the house naked? Undress for me. Please!");
        }
        text(' ');
        if (s.descroll3 === 2) {
          text("I'd love it if you could strip for me. Walk around with that ");
          if (s.age <= 19) {
            text('teenage');
          } else {
            text('wonderful');
          }
          text(' body all naked… Mmmh… What do you say?');
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (s.masterage >= 40 && s.body <= 1) {
            text(
              "I know this sounds weird, an old fox talkin' to a young lady like this, but I'd love it if you'd spend some hours naked just walking around the house. What'd you say?",
            );
          } else {
            text(
              "That tushy of yours is so freakin' hot. I'd love it if you could undress and just… walk around naked. What do you say?",
            );
          }
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('Could you undress for me, please? It would make ');
          if (s.masterage >= 40) {
            text('this old fox');
          } else {
            text('me');
          }
          text(' really happy!');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text("It's a shame to hide such a ");
          if (s.body <= 2) {
            text('young');
          } else {
            text('fantastic');
          }
          text(
            ' body. I want you to strip yourself naked and walk around like the two moons created you for a couple of hours. Okay? ',
          );
        }
        text(' ');
        if (s.descroll3 === 6) {
          if (s.body <= 1) {
            text(
              "You're so young and innocent. Wouldn’t it be better if you'd walk around naked, just like the two moons created you? Please, strip for me.",
            );
          } else {
            text(
              'I want you completely naked so I can look at those delicate features of yours… What do you say? Mmm… such a shame to cover up all that gorgeousness!',
            );
          }
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll3 === 1) {
          text('Come on! Strip! I wanna see that ');
          if (s.age <= 19) {
            text('little');
          }
          text(' tushy of yours wiggling around naked for the rest of the day.');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('Get undressed, slave! I want you butt naked. You got 5 seconds. Don’t force me to fetch my ');
          if (s.ownwhipstick >= 1) {
            text('cane');
          } else {
            text('belt');
          }
          text('!');
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (s.age <= 19) {
            text(
              "Teenagers are not allowed to have their clothes on today. Get em' off or I'll rip them from your body!",
            );
          } else {
            text('Get those fucking clothes off. Now!');
          }
        }
        text(' ');
        if (s.descroll3 === 4) {
          text("You're gonna strip yourself and walk around naked until I say otherwise! Now! Get em' off!");
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('You got 10 seconds to get that hiney naked. Get on with it');
          if (s.age <= 19) {
            text(', little lady!');
          } else {
            text(', slave!');
          }
        }
        text(' ');
        if (s.descroll3 === 6) {
          text('Strip! Now. I want you butt-naked in ten seconds!');
        }
        text('  ');
      }
      text(' ');
    });
    html('<br><br>');
  }
  text(' ');
  if (s.harnessattempt === true && s.asking === 2) {
    html(' <strong>You: </strong>');
    el('em', {}, () => {
      text(' ');
      if (s.action11 === false) {
        text(' ');
        if (s.descroll3 === 1) {
          text("I'm feeling kinky today. Why don’t you dress up in this harness for me? Please? ");
          if (s.girlid === 5) {
            text('It came with the purchase. (lascivious smile)');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text("I'd love to look at you walkin' around in this kinky dress. Why don’t you put it on? ");
          if (s.girlid === 5) {
            text('It was this red little thing that made me so in love with you.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (s.age <= 19 && s.masterage >= 40) {
            text(
              "I'm feeling like a dirty old man asking this from a teenager, but could you please put this harness on? I just love it when you dress up for me!",
            );
          } else {
            text("You're so fucking hot… But you'd be even sexier if you put this harness on. Please.");
          }
        }
        text(' ');
        if (s.descroll3 === 4) {
          if (s.age <= 19) {
            text('That teenage body of yours would look lovely in this harness, why don’t you try it on for a while?');
          } else {
            text('Could you put this harness on? Just for a short while. It would really make me happy! ');
            if (s.girlid === 5) {
              text("I know you're used to wearing it.");
            }
            text(' ');
          }
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('Why don’t you put this cute little harness on for me? Your body is so fucking hot.');
        }
        text(' ');
        if (s.descroll3 === 6) {
          text(
            "I'm really into kinky stuff, you know, and this harness is so fucking hot. Why don’t you put it on for me? Just for a short while. ",
          );
          if (s.girlid === 5) {
            text(
              "I know you've been walking around in this for months at Devious Tools, so it shouldn’t be much of a problem, right?",
            );
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll3 === 1) {
          text("I've got something really nasty planned for tonight, ");
          if (s.body <= 1) {
            text('young lady');
          } else {
            text('slave');
          }
          text(". And you're the star of the show. Put this harness on.");
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('That ');
          if (s.age <= 19) {
            text('young');
          } else {
            text('cute');
          }
          text(
            ' little ass of yours is in for something really special today. But first, put this harness on. You got 20 seconds!',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "There's something really special happening tonight. And you're gonna wear this harness for the occasion. Put it on, now!",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          if (s.age <= 19) {
            text("Put this on. Mmh… Yeah, I'm gonna drool all over your little body.");
          } else {
            text('Take this and dress up like a proper fuck-toy! Put it on. Now! ');
          }
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('Put this on! Now. You got 30 seconds.');
        }
        text(' ');
        if (s.descroll3 === 6) {
          text('I want your ');
          if (s.age <= 19) {
            text('young');
          } else {
            text('cute');
          }
          text(' body wrapped in leather! Get this on. Now! ');
          if (s.girlid === 5) {
            text("It's your everyday dress so I don’t fucking understand why you're not wearing it already.");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
  }
  text(' ');
  if (s.asking === 2) {
    text(' ');
    if (s.action11 === false) {
      text(' ');
      include('MainAffectEngine');
      text(' ');
      if (s.arousal >= 3) {
        s.chance += 15;
      }
      text(' ');
      if (s.arousal >= 6) {
        s.chance += 15;
      }
      text(' ');
      if (s.likesadist >= 25) {
        s.chance += 15;
      }
      text(' ');
      if (s.likesadist >= 40) {
        s.chance += 15;
      }
      text(' ');
      if (s.likesadist >= 50) {
        s.chance += 45;
      }
      text(' ');
      if (s.girlid === 13) {
        s.chance += 50;
      }
      text(' ');
      if (t.npc.status === 5 && t.npc.likesadist <= 39 && t.npc.willpower >= 5) {
        s.chance -= 40;
      }
      text(' ');
    } else {
      text(' ');
      include('MainThreatEngine');
      text(' ');
      if (s.arousal >= 3) {
        s.chance += 15;
      }
      text(' ');
      if (s.arousal >= 6) {
        s.chance += 15;
      }
      text(' ');
      if (t.npc.status === 5 && t.npc.likesadist <= 39 && t.npc.willpower >= 5) {
        s.chance -= 60;
      }
      text(' ');
    }
    text(' ');
    if (s.willpower <= 4) {
      s.chance += 50;
    }
    text(' ');
    if (s.willpower <= 0) {
      s.chance += 80;
    }
    text(' ');
  }
  text(' ');
  if (s.asking === 2) {
    text(' ');
    if (s.harnessattempt === true || s.nakedattempt === true) {
      text(' ');
      if (s.girlid === 5) {
        s.descroll -= 1;
      }
      text(' ');
      if (s.willpower <= 9) {
        s.descroll -= 1;
      }
      text(' ');
      if (s.willpower <= 19) {
        s.descroll -= 1;
      }
      text(' ');
      if (s.willpower <= 29) {
        s.descroll -= 1;
      }
      text(' ');
      if (s.willpower >= 40) {
        s.descroll += 2;
      }
      text(' ');
      if (s.willpower >= 70) {
        s.descroll += 1;
      }
      text(' ');
      if (s.action11 === false) {
        text(' ');
        if (s.chance >= 1 && s.likesadist <= 24) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll <= -1) {
                text("Okay… I'll do it… But promise you're not gonna hurt me…");
              }
              text(' ');
              if (s.descroll === 0) {
                text("Alright. I'll do it. But please don’t… hurt me or do anything bad, okay?");
              }
              text(' ');
              if (s.descroll === 1) {
                text("Alright, alright. I'll do it… ");
                if (s.girlid === 5) {
                  text("I'm used to it anyway.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                text("If you promise you're not gonna act bad again, okay? I'll do it, just wait a sec.");
              }
              text(' ');
              if (s.descroll === 3) {
                text("You're really… weird… Well, okay, I'll do it. But don’t try anything stupid.");
              }
              text(' ');
              if (s.descroll === 4) {
                text("I'll do it because I'm feeling kind today. Something you should consider becoming too. ");
                if (s.girlid === 5) {
                  text(
                    "And just because I used to wear it at Miss Devious' doesn’t mean I wanna wear it all the time, okay?",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 5) {
                text(
                  "Well okay. But if you so much as graze me with those filthy hands I'll put something back on, okay?",
                );
              }
              text(' ');
              if (s.descroll === 6) {
                text("Okay, as long as you don’t try anything stupid! I promise you'll be sorry if you do.");
              }
              text(' ');
              if (s.descroll >= 7) {
                text("You've been such an asshole. ");
                if (s.harnessattempt === true) {
                  text("And now you want me wearin' that?");
                } else {
                  text("And now you want me walkin' around naked?");
                }
                text(" Well, okay, I'll do it, just to show you how fucking good I am.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll <= -1) {
                show(s.callname, '$callname');
                text(" doesn’t have to ask. Of course I'll do it for you.");
              }
              text(' ');
              if (s.descroll === 0) {
                text('Well, of course, ');
                show(s.callname, '$callname');
                text(". I'll ");
                if (s.harnessattempt === true) {
                  text('put it on and prepare myself');
                } else {
                  text('get naked and ready');
                }
                text(' right away.');
              }
              text(' ');
              if (s.descroll === 1) {
                text("I'm glad you appreciate me, ");
                show(s.callname, '$callname');
                text(". I'll ");
                if (s.harnessattempt === true) {
                  text('put it on and prepare myself');
                } else {
                  text('get naked and ready');
                }
                text(' right away.');
              }
              text(' ');
              if (s.descroll === 2) {
                text('Well, sure, okay, if that makes you happy. ');
                if (s.girlid === 5) {
                  text("It's like my second skin anyway.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text("Okay, no problem. I'll do it right away. This is much more comfortable. ");
                if (s.girlid === 5) {
                  text("I've worn this for years working at Devious Tools.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 4) {
                text("Hmm… well, okay, I'll do it. Because I'm such a nice girl.");
              }
              text(' ');
              if (s.descroll === 5) {
                text("You're really into the female body, aren’t you? Well, okay, I'll do it.");
              }
              text(' ');
              if (s.descroll === 6) {
                text("Haha, you just can't get enough of me. Well, okay, sure. I can do that. ");
                if (s.girlid !== 5) {
                  text("I'm feeling nice today.");
                }
              }
              text(' ');
              if (s.descroll >= 7) {
                text('What are you up to? (Smiling) Well, okay, I feel much more comfortable like this anyway…');
              }
              text(' ');
            }
            text(' ');
            if (s.nakedattempt === true) {
              text(' ');
              s.av_before = s.av_wear;
              text(' ');
              s.getnaked = true;
              text(' ');
            } else {
              text(' ');
              s.av_before = s.av_wear;
              text(' ');
              if (s.harnesstry === 1) {
                text(' ');
                s.av_wear = 'harness';
                text(' ');
                s.ownharness -= 1;
                text(' ');
              }
              text(' ');
              if (s.harnesstry === 2) {
                text(' ');
                s.av_wear = 'harness2';
                text(' ');
                s.ownharness2 -= 1;
                text(' ');
              }
              text(' ');
              if (s.harnesstry === 3) {
                text(' ');
                s.av_wear = 'hakusan';
                text(' ');
                s.ownhakusan -= 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
        }
        text(' ');
        if (s.chance >= 1 && s.likesadist >= 25) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll <= -1) {
                text('Whatever… You say ');
                show(s.callname, '$callname');
                text(". I'll get ready.");
              }
              text(' ');
              if (s.descroll === 0) {
                text('Sure, always ready to serve you…');
              }
              text(' ');
              if (s.descroll === 1) {
                text(
                  "Well, why not. You've been acting weird, but kinky stuff might turn me on in a good way at least. ",
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text('Okay… I hope the presence of my body might improve your thoughts about how to treat me!');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Well…. Okay… I guess… Wait just a sec.');
              }
              text(' ');
              if (s.descroll === 4) {
                text("Okay, I'll do it.");
              }
              text(' ');
              if (s.descroll === 5) {
                text(
                  "Sure. You've been acting bad but that can't stop me from expressing myself. And I just love walking around ",
                );
                if (s.harnessattempt === true) {
                  text('in kinky outfits');
                } else {
                  text('naked');
                }
                text('.');
              }
              text(' ');
              if (s.descroll === 6) {
                text("Okay, I'll ");
                if (s.harnessattempt === true) {
                  text('put it on');
                } else {
                  text('strip');
                }
                text('. But not because you ask me. I do it because I love ');
                if (s.harnessattempt === true) {
                  text('dressing myself up like that');
                } else {
                  text('walking around naked');
                }
                text('. ');
              }
              text(' ');
              if (s.descroll >= 7) {
                text("I'll do it, sure, but only because I want it. Your attitude doesn’t deserve this body anyway.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll <= -1) {
                text('Sure ');
                show(s.callname, '$callname');
                text('. Your servant loves to expose herself to you.');
              }
              text(' ');
              if (s.descroll === 0) {
                text('You don’t have to sound so nice, ');
                show(s.callname, '$callname');
                text(". I'm always ready to serve you.");
              }
              text(' ');
              if (s.descroll === 1) {
                text("Okay, I'll do it right away.");
              }
              text(' ');
              if (s.descroll === 2) {
                text("No problem! I'll do it right away.");
              }
              text(' ');
              if (s.descroll === 3) {
                text('Sure, wait just a sec.');
              }
              text(' ');
              if (s.descroll === 4) {
                text("That's a good idea. I'll do it right away. (Smile)");
              }
              text(' ');
              if (s.descroll === 5) {
                text('Sure! I love ');
                if (s.harnessattempt === true) {
                  text('walking around in kinky stuff');
                } else {
                  text('walking around naked');
                }
                text('. Wait just a sec.');
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.harnessattempt === true) {
                  text(
                    'Well, alright, but just because I love wearing the harness and not because you asked me! (Smile)',
                  );
                } else {
                  text("Sure, I'll do it. Walking around naked makes me… so wet…");
                }
              }
              text(' ');
              if (s.descroll >= 7) {
                if (s.harnessattempt === true) {
                  text("Alright, sure. I'll do it for you. (Smile) Just give me a sec.");
                } else {
                  text(
                    "You really like my body, don’t you? Alright, I'm feeling kind today, so you're in luck. Just give me a sec.",
                  );
                }
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (s.nakedattempt === true) {
            text(' ');
            s.av_before = s.av_wear;
            text(' ');
            s.getnaked = true;
            text(' ');
          } else {
            text(' ');
            s.av_before = s.av_wear;
            text(' ');
            if (s.harnesstry === 1) {
              text(' ');
              s.av_wear = 'harness';
              text(' ');
              s.ownharness -= 1;
              text(' ');
            }
            text(' ');
            if (s.harnesstry === 2) {
              text(' ');
              s.av_wear = 'harness2';
              text(' ');
              s.ownharness2 -= 1;
              text(' ');
            }
            text(' ');
            if (s.harnesstry === 3) {
              text(' ');
              s.av_wear = 'hakusan';
              text(' ');
              s.ownhakusan -= 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll <= -1) {
                text("(Sobbing) No… You've been… so bad to me… I won't do it…");
              }
              text(' ');
              if (s.descroll === 0) {
                text('Please, ');
                show(s.callname, '$callname');
                text("… I refuse… You've treated me really bad and I… I just can't. ");
                if (s.girlid === 5) {
                  text(
                    "And I'm so sick of it. You know I've gone through six sets of that over at Devious before I came here?",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 1) {
                text("No. You've been so bad to me. You don’t deserve it.");
              }
              text(' ');
              if (s.descroll === 2) {
                text("I won't ");
                if (s.harnessattempt === true) {
                  text('put on that… thing');
                } else {
                  text('strip for you');
                }
                text(". Asking that after what you've done to me… Noo… I'm not your dressing doll.");
              }
              text(' ');
              if (s.descroll === 3) {
                if (s.harnessattempt === true) {
                  text("I'm not gonna wear that thing, and you're gonna leave me alone now, okay?");
                } else {
                  text(
                    "No way! I don’t like you and I certainly won't give you the pleasure of having me walking naked around here.",
                  );
                }
              }
              text(' ');
              if (s.descroll === 4) {
                text("You're awkward in everything you do. ");
                if (s.harnessattempt === true) {
                  text("I won't put that thing on, okay?");
                } else {
                  text("I won't fucking strip for you, okay?");
                }
              }
              text(' ');
              if (s.descroll === 5) {
                text("That's a loud, fucking no! Are we done?");
              }
              text(' ');
              if (s.descroll === 6) {
                text('Fuck you! ');
                if (s.harnessattempt === true) {
                  text("I'm not wearing that. ");
                  if (s.likesadist <= 24) {
                    text("You're sick.");
                  }
                } else {
                  text("Strip? Nah, don't think so!");
                }
              }
              text(' ');
              if (s.descroll >= 7) {
                text('Fucking asshole. Just leave me alone! ');
                if (s.harnessattempt === true) {
                  text("You're not getting that thing on me!");
                } else {
                  text("I won't expose myself like that to you!");
                }
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll <= -1) {
                text('Please…. I… This is so awkward… ');
                show(s.callname, '$callname');
                text(". I don't want to, okay? ");
                if (s.girlid === 5 && s.harnessattempt === true) {
                  text("I'm really sick of that thing, after wearing it for over three years.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 0) {
                text('I… I don’t know what to say… This just feels wrong. ');
                if (s.harnessattempt === true) {
                  text('Putting that thing on… ');
                  if (s.girlid === 5) {
                    text('I know I used to wear it at Devious, but that doesn’t mean I want it on all the time.');
                  }
                } else {
                  text('Take my clothes off in front of you..?');
                }
                text(" No, sorry. I won't do it. ");
              }
              text(' ');
              if (s.descroll === 1) {
                text(' ');
                if (s.harnessattempt === true) {
                  text("I'm sorry, but I won't dress up in that, okay?");
                } else {
                  text("I'm sorry. I will not get naked in front of you. Okay? Please, respect that.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                text('I… I don’t feel like doing that right now, okay? I hope you understand. ');
                if (s.age <= 19 && s.masterage >= 40 && s.willpower >= 15) {
                  text('And to be honest… Me walking around like that around you, an old man? Gross. Forget it.');
                }
              }
              text(' ');
              if (s.descroll === 3) {
                text("Nah, I think I'll pass.");
              }
              text(' ');
              if (s.descroll === 4) {
                text('I don’t think so. ');
                if (s.age <= 20 && s.masterage >= 40 && s.masterlove <= 29 && s.willpower >= 35) {
                  text(
                    "And… Just so you know… You're way too old for me so what you think's gonna happen will never happen, okay!",
                  );
                }
              }
              text(' ');
              if (s.descroll === 5) {
                text("Sorry, that's out of the question.");
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.masterlove <= 49) {
                  text("That's just sick. No. Out of the question.");
                } else {
                  text("(Laughter) You're funny. But that's still a no. Okay?");
                }
              }
              text(' ');
              if (s.descroll >= 7) {
                if (s.masterlove <= 49) {
                  text('Don’t fucking think so! Totally out of the question.');
                } else {
                  text("You're really craving for some pussy are you? Sorry to disappoint you but I'm ");
                  if (s.harnessattempt === true) {
                    text('not gonna wear that thing just because you ask me to. ');
                  } else {
                    text('not getting naked on command. Understand that.');
                  }
                  text('  ');
                }
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.action11 === true) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
        if (s.stampoints >= 10) {
          s.stampoints -= 1;
        }
        text(' ');
        if (s.chance >= 1 && s.likesadist <= 24) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll <= -1) {
                text('(Sobbing) Okay ');
                show(s.callname, '$callname');
                text(", I'll do it. Please, just don’t hurt me!");
              }
              text(' ');
              if (s.descroll === 0) {
                text('(Sobbing) Of… of course ');
                show(s.callname, '$callname');
                text(". I'll do it right away. Please don’t rape me!");
              }
              text(' ');
              if (s.descroll === 1) {
                text("Okay, I'll do it! But… But please promise you'll not hurt me, okay?");
              }
              text(' ');
              if (s.descroll === 2) {
                text('(Sobbing) Alright! You don’t have to speak like that');
                if (s.willpower <= 4) {
                  text(', ');
                  show(s.callname, '$callname');
                }
                text(". I'll do it, okay. Just give me a sec.");
              }
              text(' ');
              if (s.descroll === 3) {
                text('Okay. ');
                if (s.willpower >= 5) {
                  text("Fine! I'll do it.");
                } else {
                  text("I'll do it, ");
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' But you don’t have to speak like that.');
              }
              text(' ');
              if (s.descroll === 4) {
                if (s.willpower >= 5) {
                  text('Please, I don’t like that tone');
                } else {
                  text('Please, ');
                  show(s.callname, '$callname');
                  text('. You don’t have to command me');
                }
                text(". I'll do it. But don’t try anything with me…");
              }
              text(' ');
              if (s.descroll === 5) {
                text("Why are you so cruel to me? I'll do it… (sobbing)… I'll fucking do it. Just wait a sec.");
              }
              text(' ');
              if (s.descroll === 6) {
                text("Fuck! You've got some attitude! Alright, I'll do it… Just stop… Stop bothering me.");
              }
              text(' ');
              if (s.descroll >= 7) {
                text("You're fucking sick! Alright… I'll do it. (mumblings) Asshole…");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll <= -1) {
                text('Of… Of course, ');
                show(s.callname, '$callname');
                text('...');
              }
              text(' ');
              if (s.descroll === 0) {
                text(' ');
                if (s.harnessattempt === true) {
                  text("I'll put it on… But… Just give me a sec.");
                } else {
                  text('Sure, ');
                  show(s.callname, '$callname');
                  text(". I'll do it right away.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 1) {
                if (s.harnessattempt === true) {
                  text('Of course, ');
                  show(s.callname, '$callname');
                  text('. Can you help me with the straps?');
                } else {
                  text("Sure, I'll strip… You don’t have to command me.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                text("Alright… I'll do it. ");
                if (s.harnessattempt === true && s.willpower >= 15) {
                  text('But please, don’t make me wear it all day.');
                }
              }
              text(' ');
              if (s.descroll === 3) {
                text("Sure… I'll do it. But… Please, don’t try anything.");
              }
              text(' ');
              if (s.descroll === 4) {
                if (s.harnessattempt === true) {
                  text(
                    "Sure, I'll do it. But don’t sound so rude, okay? You… You'll have to help me with that strap there. Behind my back.",
                  );
                } else {
                  text("I'll strip. Sure… But don’t… Don’t use that attitude, okay?");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 5) {
                text('Alright… Just wait, okay? I hurry the best I can.');
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.harnessattempt === true) {
                  text("Yikes! Don’t use that tone on me. I'll do it. I'll put it on, okay? ");
                } else {
                  text("Stop it with that attitude, okay? I'll do it, but don’t think this'll lead anywhere. ");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll >= 7) {
                text("Alright! You don’t have to shout. I'll do it. Okay!");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (s.skillroll <= 7 && s.willpower >= 20) {
            s.willpower -= 1;
          }
          text(' ');
          if (s.attempted !== true) {
            s.masterlove -= 2;
            s.scarefactor += 2;
            s.humiliation += 3;
            if (s.traitshame >= 75) {
              s.masterlove -= 1;
            }
            html("<br><br> The girl's ");
            el('strong', {}, () => {
              text('Affection (-');
              if (s.traitshame >= 75) {
                text('3');
              } else {
                text('2');
              }
              text(')');
            });
            text(' toward you has decreased!');
            el('strong', {}, () => {
              text(' ');
              if (s.traitshame >= 75 && s.chance >= 15 && s.willpower >= 20) {
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>Shamefast personality</strong> has also reduced her <strong>WILLPOWER (-1)</strong>! ');
                s.willpower -= 1;
                text(' ');
              }
              text(' ');
              s.attempted = true;
              text(' ');
            });
          }
          text(' ');
          if (s.nakedattempt === true) {
            text(' ');
            s.av_before = s.av_wear;
            text(' ');
            s.getnaked = true;
            text(' ');
          } else {
            text(' ');
            s.av_before = s.av_wear;
            text(' ');
            if (s.harnesstry === 1) {
              text(' ');
              s.av_wear = 'harness';
              text(' ');
              s.ownharness -= 1;
              text(' ');
            }
            text(' ');
            if (s.harnesstry === 2) {
              text(' ');
              s.av_wear = 'harness2';
              text(' ');
              s.ownharness2 -= 1;
              text(' ');
            }
            text(' ');
            if (s.harnesstry === 3) {
              text(' ');
              s.av_wear = 'hakusan';
              text(' ');
              s.ownhakusan -= 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1 && s.likesadist >= 25) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll <= -1) {
                text('If that is ');
                show(s.callname, '$callname');
                text("'s wish… I'll do it…");
              }
              text(' ');
              if (s.descroll === 0) {
                text('Of… Of course, ');
                show(s.callname, '$callname');
                text('. Just give me a sec…');
              }
              text(' ');
              if (s.descroll === 1) {
                text("If you… If you promise to treat me better, I'll do it. I'll get right on it.");
              }
              text(' ');
              if (s.descroll === 2) {
                text("Sure. But you have to… Never mind. I'll just do it right away.");
              }
              text(' ');
              if (s.descroll === 3) {
                text("That attitude… Well, sure, why not. I'll do it.");
              }
              text(' ');
              if (s.descroll === 4) {
                text("You'd be almost sexy if you weren’t such a jerk. Alright. I'll do it.");
              }
              text(' ');
              if (s.descroll === 5) {
                text("A dominant guy turns me on. Too bad you're such an asshole. Alright… I'll do it.");
              }
              text(' ');
              if (s.descroll === 6) {
                text(
                  "I like your tone. Bossing a girl around like that. Too bad you're an asshole. But… I'll do it. Just because I want to.",
                );
              }
              text(' ');
              if (s.descroll >= 7) {
                text(
                  "Now that's a tone I like. Dominant guys are hot. Too bad you're such a jerk. But I'll do it because I like it when someone commands me.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll <= -1) {
                text("I'm always ready to follow your orders, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll === 0) {
                text('You make your slave so wet when you speak to her like that. Sure, as you command me.');
              }
              text(' ');
              if (s.descroll === 1) {
                text('I like your tone, ');
                show(s.callname, '$callname');
                text('. I like it when someone commands me. ');
                if (s.harnessattempt === true) {
                  text('Could you help me with the straps?');
                } else {
                  text("Let me just get these things off and then I'm ready for whatever you had in mind.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                if (s.harnessattempt === true) {
                  text(
                    "Yeah sure, I could wear that for you. I like it when you command me. Please, help me with the straps and make sure they're really tight around my waist.",
                  );
                } else {
                  text("I like it when someone commands me… I'll strip right away… ");
                  show(s.callname, '$callname');
                  text('…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text("Sure, I'll do it. I like when someone talks dominantly to me… (Smiles)");
              }
              text(' ');
              if (s.descroll === 4) {
                if (s.harnessattempt === true) {
                  text('(Smiles) I like your attitude. It makes me wet. Sure, just help me with the straps?');
                } else {
                  text("I'll strip right away. I respond well to someone who commands me. (Smiles)");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 5) {
                text("Okay, I'll do it. ");
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.harnessattempt === true) {
                  text("MMmh… You've made this girl interested… I'll do it. Just hold it out for me, will you?");
                } else {
                  text('Of course. I love it when someone tells me what to do.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll >= 7) {
                text("You're a real bad boy… I'll do it. Just because I like it!");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (s.skillroll <= 4 && s.willpower >= 20) {
            s.willpower -= 1;
          }
          text(' ');
          s.humiliation += 2;
          text(' ');
          if (s.likesadist <= 39 && (s.masterlove <= 9 || s.scarefactor >= 2)) {
            text(' ');
            s.masterlove -= 2;
            text(' ');
            s.scarefactor += 1;
            text(' ');
          }
          text(' ');
          if (s.nakedattempt === true) {
            text(' ');
            s.av_before = s.av_wear;
            text(' ');
            s.getnaked = true;
            text(' ');
          } else {
            text(' ');
            s.av_before = s.av_wear;
            text(' ');
            if (s.harnesstry === 1) {
              text(' ');
              s.av_wear = 'harness';
              text(' ');
              s.ownharness -= 1;
              text(' ');
            }
            text(' ');
            if (s.harnesstry === 2) {
              text(' ');
              s.av_wear = 'harness2';
              text(' ');
              s.ownharness2 -= 1;
              text(' ');
            }
            text(' ');
            if (s.harnesstry === 3) {
              text(' ');
              s.av_wear = 'hakusan';
              text(' ');
              s.ownhakusan -= 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll <= -1) {
                text('Nooo… Why are you so mean to me? I… I refuse…');
              }
              text(' ');
              if (s.descroll === 0) {
                text('Please, ');
                show(s.callname, '$callname');
                text(". This attitude's gotta stop! You're scaring me.");
              }
              text(' ');
              if (s.descroll === 1) {
                text('Why do you torment me? What have I done to deserve this? I refuse!');
              }
              text(' ');
              if (s.descroll === 2) {
                text('No please, this gotta stop… You cannot use me like some… dressing doll…');
              }
              text(' ');
              if (s.descroll === 3) {
                if (s.harnessattempt === true) {
                  text('Putting that thing on for you? Never… I… Hate you…');
                } else {
                  text(
                    "You'll never conquer my body! You're just a mean guy who can't get laid the ordinary way! I refuse.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 4) {
                text("That's not gonna happen, asshole!");
              }
              text(' ');
              if (s.descroll === 5) {
                text('No fucking way! Just leave me alone!');
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.harnessattempt === true) {
                  text("You'll never get me into that thing with such an attitude. Asshole.");
                } else {
                  text("No way I'm getting naked just because you want me to. Leave me alone.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll >= 7) {
                text('No fucking way, asshole. Get lost! Pathetic.');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll <= -1) {
                text('I… I refuse… Okay… ');
                if (s.girlid === 5 && s.harnessattempt === true) {
                  text(
                    "I've had enough of that thing already. Miss Devious forced me to wear it for over three years.",
                  );
                } else {
                  text("I've had enough…");
                }
              }
              text(' ');
              if (s.descroll === 0) {
                text('I… I don’t want to, okay? ');
                if (s.girlid === 5 && s.harnessattempt === true) {
                  text("I'm so sick of it.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 1) {
                text("Don’t sound so mean… You're scaring me. But the answer's no. ");
                if (s.girlid === 5 && s.harnessattempt === true) {
                  text("I've already worn that thing for so long before I came here.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                if (s.harnessattempt === true) {
                  text("You're scaring me… No, I will not put that thing on. ");
                } else {
                  text("No, I'll not do that if you talk to me with that attitude.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text("No way! And don't speak to me like that again.");
              }
              text(' ');
              if (s.descroll === 4) {
                if (s.harnessattempt === true) {
                  text('No! I will not wear that stupid thing.');
                } else {
                  text('No fucking way! Please, just leave me alone.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 5) {
                text("You can't be fucking serious? No way!");
              }
              text(' ');
              if (s.descroll === 6) {
                text('No fucking way! You sound pathetic.');
              }
              text(' ');
              if (s.descroll >= 7) {
                text("Don’t use that tone with me. Never again! And that's a no. I won't strip naked in front of you!");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          s.masterlove -= 4;
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.humiliation += 1;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.chance <= 0) {
        html('<br><br>');
        el('strong', {}, () => {
          el('em', {}, () => {
            text('Your ');
            show(t.callit, '_callit');
            text(' refuses to ');
            if (s.nakedattempt === true) {
              text('take her clothes off');
            } else {
              text('put that degrading outfit on her body');
            }
            text('. ');
          });
        });
      }
      text(' ');
      s.asking = 0;
      text(' ');
      t.noinfo = true;
      text(' ');
      delete s.nakedattempt;
      text(' ');
      delete s.harnessattempt;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  include('ClothCheck');
}
