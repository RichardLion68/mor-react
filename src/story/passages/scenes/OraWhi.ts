// Migrated from Twine passage "OraWhi".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'OraWhi', tags: [] };

export default function p_OraWhi() {
  s.descroll = random(1, 4);
  text(' ');
  s.descroll2 = random(1, 4);
  text(' ');
  s.descroll3 = random(1, 6);
  text(' ');
  if (s.oralwhip === 1) {
    text(' ');
    if (s.descroll === 1) {
      text('You ready your whipping cane and let ');
      show(s.girlname, '$girlname');
      text(" know that sloppiness won't be tolerated.");
    }
    text(' ');
    if (s.descroll === 2) {
      text('You grab your whipping cane and let it rest alongside ');
      show(s.girlnames, '$girlnames');
      text(
        " body – making her aware that mistakes won't be tolerated and that you're just one second away from executing her punishment.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      show(s.girlname, '$girlname');
      text(
        " should know that you'll not tolerate any form of sloppiness or bad behavior. Therefore, you ready your whipping cane and let it rest between her naked buttocks as she's blowing you. ",
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text(' You ready your whipping cane and place it between ');
      show(s.girlnames, '$girlnames');
      text(" buttocks, which sends a clear signal that you'll punish all forms of sloppiness. ");
    }
    html('<br><br>');
    if (s.likesadist <= 19) {
      text(' ');
      if (s.willpower <= 3) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "A wave of terror seizes the girl, who begins to tremble in fear. Fortunately, she's too mentally weak to object and continues with her oral duties without interruption. ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl moans nervously as the terrifying rod looms over her ass, but she doesn’t object or comment about its presence. ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(' Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            " straightens her body and increases her devotion as the rod begins to loom over her ass. She's nervous and afraid but lacks the willpower to verbally object when your act transforms into a bondage session. ",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "The girl straightens her back and squints her eyes shut, hoping that she's performing adequately enough to avoid getting lashed by the terrible rod.",
          );
        }
        text(' ');
        s.betterblow = true;
        text(' ');
      }
      text(' ');
      if (s.willpower <= 39 && s.willpower >= 4) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl freezes for a couple of seconds and looks up at you with terrified eyes.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The girl looks up at you with distraught, nervous eyes.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "The girl looks up at you, seeming both terrified and angry that you've chosen to transform this act into a bondage session. ",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('The girl shakes her head and look at you with pleading eyes.');
        }
        text(' ');
        if (s.oralstate <= 2 || s.oralstate >= 5) {
          if (s.willpower <= 9) {
            s.descroll -= 1;
          }
          if (s.willpower <= 19) {
            s.descroll -= 1;
          }
          if (s.willpower >= 25) {
            s.descroll += 1;
          }
          if (s.willpower >= 35) {
            s.descroll += 1;
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll <= -1) {
              text('No please, I beg you, ');
              show(s.callname, '$callname');
              text("! I'll be a good girl, I swear. Please don’t hit me with your cane!");
            }
            text(' ');
            if (s.descroll === 0) {
              text("I beg you! Don’t use that thing on me. I'll blow you really good, I promise!");
            }
            text(' ');
            if (s.descroll === 1) {
              text(
                "I promise I'll do my best to blow you! Please, just don’t lash me with that cane! Please, promise!",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text("I'll blow you better, okay? Just don’t use that cane on me!");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Please, ');
              show(s.callname, '$callname');
              text(", take that away. I don’t deserve it. I'm doing just what you asked me to do!");
            }
            text(' ');
            if (s.descroll === 4) {
              text('I don’t deserve getting punished. Please, take that horrible thing away from me!');
            }
            text(' ');
            if (s.descroll === 5) {
              text(
                "Hey, please, I don’t deserve getting lashed! I'm blowing you! Just like you wanted! See! (gulping and slurping sounds)",
              );
            }
            text(' ');
            if (s.descroll >= 6) {
              text("I hope you're not gonna use that thing on me? I don’t deserve it!");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.betterblow = true;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.humiliation += 2;
        text(' ');
        s.stress += 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'The girl looks up at you with irritation and anger, but doesn’t object your sadistic sway with any physical means. At least not right now. ',
          );
          s.willpower -= 1;
          s.betterblow = true;
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The girl moves away from your cock immediately and looks up at you with irritation and anger. ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'The girl immediately ends her blowjob, jumps up on her feet, and looks at you with irritation and anger.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'The girl crawls away from you immediately as the rod begins to loom over her ass. She will not let you turn this into a bondage session!',
          );
        }
        text(' ');
        if (s.descroll2 >= 2) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text("Fuck you, I'm not your little whipping-slave! This ends now! I'm done!");
            }
            text(' ');
            if (s.descroll === 2) {
              text("You're sick! I'm done with this!");
            }
            text(' ');
            if (s.descroll === 3) {
              text("You're pathetic! You're gonna whip me while I have your cock in my mouth? Fuck you!");
            }
            text(' ');
            if (s.descroll === 4) {
              text('Haha, no way, mister! This ends now!');
            }
            text(' ');
          });
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(
              " refuses to continue, and it's impossible to persuade her into having another session of oral sex for the rest of the day!",
            );
          });
          text(' ');
          s.scarefactor += 1;
          text(' ');
          s.cancelact = true;
          text(' ');
          s.nooralday = true;
          text(' ');
          s.action5 = false;
          text(' ');
        }
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.humiliation += 2;
        text(' ');
        s.stress += 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.likesadist >= 20 && s.likesadist <= 39) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          " Your unexpected turn toward kinkiness throws the girl into a storm of conflicting emotions. She's looking at the terrifying rod with a mix of fear and arousal, hoping that you'll use it in a way that's not exceedingly painful. She doesn't seem too unenthusiastic about having it lashed over her ass, though. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' The girl remains silent. She glances at your rod but is seemingly unaffected by its presence. ');
      }
      text(' ');
      if (s.descroll2 >= 3) {
        text(
          " The girl doesn't seem to notice when you hover your rod over her ass – or maybe she's just accepting its presence and wants you to use it.",
        );
      }
      text(' ');
      if (s.oralstate <= 2 || s.oralstate >= 5) {
        text(' ');
        if (s.descroll2 === 1 && s.willpower >= 6 && s.masterlove >= 10) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              if (s.body === 1) {
                text(
                  "Please be careful with that thing, okay? I'm too young… and… I can't take it if you lash it too hard over me.",
                );
              } else {
                text("Please be careful with that thing! I'll do good. I promise.");
              }
            }
            text(' ');
            if (s.descroll === 2) {
              text("I hope you know how to use that! Don’t make me too sore, if you're gonna whip me that is…");
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "Mmmmh… I promise I'll do good… If you decide to use it, then please, be kind to me, okay? Not too hard.",
              );
            }
            text(' ');
            if (s.descroll === 4) {
              text("Please, don’t whip me too hard! I don't like it when my ass turns red. Please be careful!");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.likesadist >= 40) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          ' The girl sticks her ass out even better than before, obviously aroused by the thought of getting whipped while blowing you.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          " Tremors of excitement and arousal overwhelm the girl completely. It's clear that she wouldn't object to a couple of lashes on her ass.",
        );
      }
      text(' ');
      if (s.descroll2 >= 3) {
        text(
          ' The girl appreciates your sway toward kinkiness and sticks her ass out even better than before, ready to physically take whatever you had in mind. ',
        );
      }
      text(' ');
    }
    text(' ');
    s.oralwhip = 2;
    text(' ');
  }
  text(' ');
  if (s.oralwhip === 3) {
    text(' ');
    t.bondtype = 2;
    text(' ');
    include('MainBondEngine');
    text(' ');
    s.oralwhips += 1;
    text(' ');
    s.whipmarks += 1;
    text(' ');
    s.landedstrikes += 1;
    text(' ');
    if (t.npc.whipmarkstot === undefined) {
      t.npc.whipmarkstot = 0;
    }
    text(' ');
    t.npc.whipmarkstot += 1;
    text(' ');
    s.tempstamina -= 1;
    text(' ');
    if (s.descroll3 === 1) {
      text('Suddenly, you lash ');
      show(s.girlname, '$girlname');
      text(
        ' right over her buttocks, causing the sound of your whip landing on her naked ass to echo out into the hallway.',
      );
    }
    text(' ');
    if (s.descroll3 === 2) {
      text('You land a terrifying lash over ');
      show(s.girlnames, '$girlnames');
      text(' right buttock.');
    }
    text(' ');
    if (s.descroll3 === 3) {
      text('You land a really hard lash over ');
      show(s.girlnames, '$girlnames');
      text(' left buttock!');
    }
    text(' ');
    if (s.descroll3 === 4) {
      text('You strike ');
      show(s.girlname, '$girlname');
      text(' right over her ');
      if (s.body === 1) {
        text('little');
      }
      text(' butt, causing a loud smack that echoes throughout the room.');
    }
    text(' ');
    if (s.descroll3 === 5) {
      text('You let your cane lash ');
      show(s.girlname, '$girlname');
      text(' right over her buttocks.');
    }
    text(' ');
    if (s.descroll3 === 6) {
      text('You rise your arm and land the cane right over ');
      show(s.girlnames, '$girlnames');
      text(' trembling butt!');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "You hit just at the right spot. The girl yells out in pain, but there's a surge or arousal in her screams that indicates you've managed to entice her.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'You hit the girl perfectly between her buttocks and bury your whip in the perineal softness between her anus and pussy. The lash stimulates ',
        );
        show(s.girlname, '$girlname');
        text(' immensely and you watch how she churns in excitement for several seconds. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "The tip of your whip buries itself in the girl's right pussy-lip, causing a surge of aroused pleasure to run through her. You've turned ",
        );
        show(s.girlname, '$girlname');
        text(' on!');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "Vibrations from your hit travel all the way to the girl's clitoris, and she's immensely aroused by the whole thing – getting dominated, feeling your cock in her throat, and from having your cane stimulating her pussy in this very special way. ",
        );
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.oralstate <= 2 || s.oralstate >= 5) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Oow… Yes…. Mmmh… Strike me again…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Awwm…. Yess…. That was so nice…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Mmh… Careful… Mmmh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Ouch… Mmh….');
          }
          text(' ');
        } else {
          text(' (Muffled sound)  ');
          if (s.descroll2 === 1) {
            text('Mmh… Mmpf…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Mmmpphh!!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Oww….');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Aooow…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.descroll2 >= 4 && s.skillroll <= 10) {
        s.likesadist += 1;
      }
      text(' ');
      s.arousal += 1;
      text(' ');
      if (s.descroll === 4) {
        s.pain += 1;
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.betterblow = true;
      text(' ');
      if (s.descroll2 === 4 && s.descroll >= 4) {
        s.likeoral += 1;
        s.willpower -= 1;
      }
      text(' ');
    } else {
      html('<div class="red">Failed skill roll!</div><br><br>');
      if (s.willpower >= 40) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl screams out in pain and backs away in a fit of anger, causing a scene that almost turns into unarmed combat between the two of you.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('The girl screams out in pain and anger. She moves away from you and jumps up on her feet.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl yells out in anger and stops blowing you. You're immediately pushed away by a surprisingly strong fortitude.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl yells out and pushes you away. She jumps up on her feet and looks like she's about to fight you in unarmed combat.",
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 39 || s.scarefactor >= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text("What the fuck was that, asshole? Who do you think you are? I'm done!");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("That's not fucking okay! Never do that to me again, or you'll be sorry!");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Asshole! What the fuck was that? I'm done with you!");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Fucking perv! I'm done with you, asshole!");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('What the fuck was that? And I thought I could trust you!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("What the fuck are you doing? I'm done!");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("What the hell was that? You've disappointed me. I don’t like to get whipped like that, okay?");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm done with this. I'm very, very disappointed in you!");
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' refuses to continue!');
        });
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.cancelact = true;
        text(' ');
        s.nooralday = true;
        text(' ');
        s.action5 = false;
        text(' ');
        s.masterlove -= 3;
        text(' ');
        s.humiliation += 2;
        text(' ');
        s.stress += 2;
        text(' ');
      }
      text(' ');
      if (s.willpower <= 39 && s.willpower >= 6) {
        text(' ');
        if (s.willpower >= 20) {
          s.descroll += 1;
        }
        text(' ');
        if (s.descroll === 1) {
          text(
            'The horrified girl screams out in pain and pushes her entire body toward your legs when she arches away, afraid that another strike is inbound shortly.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "The girl squints her buttocks together and yelps out in pain. She's trembling violently but remains in position.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl clenches her buttocks together and embraces your legs in an agonizing display of horror. She's yelping and moaning from discomfort.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl screams out in pain and covers her buttocks with one of her hands, hoping it'll stop you from hitting her again.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            'The girl screams out in anger and pain before pushing you away. She jumps up on her feet and glares at you, obviously upset about what just happened. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.oralstate <= 2 || s.oralstate >= 5) {
              text(' ');
              if (s.descroll2 === 1) {
                text("Ouch… Please (Sobbing) Please, no more! I'm begging you!");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('No, no… Please, I beg you! Show mercy!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I beg you, ');
                show(s.callname, '$callname');
                text(", not again! I've learned my lesson. I'll improve!");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Ouch… Nooo! My ass is burning. Please, show mercy!');
              }
              text(' ');
            } else {
              text(' (Muffled sound)  ');
              if (s.descroll2 === 1) {
                text('MMmh… Mmpf…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('MMmmpphh!!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Oww….');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Aooow…');
              }
              text(' ');
            }
            text(' ');
          });
          text('  ');
        }
        text(' ');
        if (s.descroll === 5) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text("That's it! No more! I've had enough!");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(" Please, no more! I've had enough, okay!");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("I can't take this! Please, I've had enough. I'm done!");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("No, I can't do this! Why are you doing this to me? I've had enough!");
            }
            text(' ');
          });
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(' refuses to continue!');
          });
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.cancelact = true;
          text(' ');
          s.action5 = false;
          text(' ');
          s.masterlove -= 3;
          text(' ');
          s.humiliation += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll2 >= 3) {
          s.masterlove -= 1;
        }
        text(' ');
        if (s.scarefactor <= 1) {
          s.scarefactor += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.willpower <= 5) {
        text(' ');
        if (s.descroll === 1) {
          text('The painful hit horrifies your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' but she remains in position and sticks her ass out obediently.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your hit causes nothing by agonizing pain, leaving your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' distraught and moaning from discomfort. But she remains in position.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl screams out in agony and jerks her body toward your legs, trying fruitlessly to avoid the other blow that might follow.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('The girl screams out in pain but remains in position, trembling and moaning from discomfort.');
        }
        text(' ');
        if (s.likesadist <= 25) {
          text(' ');
          if (s.descroll === 4) {
            s.masterlove -= 1;
            s.scarefactor += 1;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      s.arousal -= 1;
      text(' ');
      if (s.descroll >= 3) {
        s.pain += 1;
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
    }
    s.oralwhip = 2;
    html('<br><br><strong>Landed strikes:</strong> ');
    show(s.oralwhips, '$oralwhips');
    text('. ');
    if (s.oralwhips === 20) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      text(" ass needs to rest! You're not able to whip her anymore right now. ");
    }
    text(' ');
  }
}
