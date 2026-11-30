// Migrated from Twine passage "SpankTexts" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'SpankTexts', tags: ['nobr'] };

export default function p_SpankTexts() {
  if (t.inispank === true) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    el('em', {}, () => {
      text(' ');
      if (t.willpower <= 0) {
        text(' ');
        if (t.ran === 1) {
          text('You wanted to see me, ');
          show(t.callname, '_callname');
          text('?');
        }
        text(' ');
        if (t.ran === 2) {
          text('How can I serve you, ');
          show(t.callname, '_callname');
          text('?');
        }
        text(' ');
        if (t.ran === 3) {
          text('You wanted to discuss something, Sir?');
        }
        text(' ');
        if (t.ran === 4) {
          text('How can I be of service, ');
          show(t.callname, '_callname');
          text('?');
        }
        text(' ');
        if (t.ran === 5) {
          text('Yes, ');
          show(t.callname, '_callname');
          text('?');
        }
        text(' ');
      }
      text(' ');
      if (t.willpower >= 1 && t.willpower <= 19) {
        text(' ');
        if (t.masterlove <= 74) {
          text(' ');
          if (t.ran === 1) {
            text('Sorry, ');
            show(t.callname, '_callname');
            text(', I came as fast as I could. What is it?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Yes, Sir?');
          }
          text(' ');
          if (t.ran === 3) {
            text('Did you want something?');
            if (t.masterlove <= 20) {
              text(' (fake smile)');
            }
          }
          text(' ');
          if (t.ran === 4) {
            text('How can I… be of service?');
          }
          text(' ');
          if (t.ran === 5) {
            text('You need help, ');
            show(t.callname, '_callname');
            text('?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Yes, dear?');
          }
          text(' ');
          if (t.ran === 2) {
            text('You need help, dear?');
          }
          text(' ');
          if (t.ran === 3) {
            text('Can I assist you with anything?');
          }
          text(' ');
          if (t.ran === 4) {
            text('Oh, hello, dear. What is it?');
          }
          text(' ');
          if (t.ran === 5) {
            text('You wanted me?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.willpower >= 20) {
        text(' ');
        if (t.masterlove <= 39) {
          text(' ');
          if (t.ran === 1) {
            text('What is it now?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Yeah? What is it?');
          }
          text(' ');
          if (t.ran === 3) {
            text('What?');
          }
          text(' ');
          if (t.ran === 4) {
            text("I'm a bit busy over here. What is it?");
          }
          text(' ');
          if (t.ran === 5) {
            text('Yes? Can I help you with something?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Yeah, you wanted me?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Yes?');
          }
          text(' ');
          if (t.ran === 3) {
            text('What is it, Sir? (smile)');
          }
          text(' ');
          if (t.ran === 4) {
            text("What's up? Something's wrong?");
          }
          text(' ');
          if (t.ran === 5) {
            text('So… You wanted something?');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (s.readyspank !== true) {
    text(' ');
    t.mani = true;
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.suggopen = true;
    text(' ');
    include('MainThreatEngine');
    text('  ');
    s.chance += setup.raanaNinaMCSlaveRollBonusV1642(t.npc, 'dominance');
    text(' ');
    if (s.girlid === 13) {
      s.chance += 20;
    }
    text(' ');
    s.pic = 200;
    text(' ');
    if (s.action === 2) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.defcount >= 3) {
          text(' ');
          if (t.ran === 1) {
            text('Okay. ');
            show(t.girlname, '_girlname');
            text(". I've decided that cute ass of yours is in need of a good spanking. ");
            if (s.spankwho === 2) {
              text("You've acted pretty rude towards your husband lately.");
            } else {
              text("I'm not exactly happy about how you've behaved lately.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I've decided you've earned yourself a spanking. There's been some… disturbances in your behavior lately that I just cannot accept. Come over here and lay down over my lap, okay? This will be over quickly. If you stick your ass out really good.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Yes. Come. Sit down. There are some things about your behavior that I find awkward – for a girl of your status. (Whisper) I think we need to spank that little ass of yours. It'll teach you to behave better in the future. ",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "Yes. Well, there are some things about your recent behavior that's not satisfactory in a household of this status. You've been a lazy girl, in fact; earning yourself a good spanking. Let's get it over with, okay? Lay down over my lap. It'll be over really quick if you do as I tell you.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Hey. I don’t like disobedient girls. I think it's time to bring this girl's feet back on the ground. With a good spanking. Come on, place yourself on your Master's lap. This will be over soon. I promise.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Hey, ');
            show(t.girlname, '_girlname');
            text(
              " (smile). Come, please. Sit. (Whisper) Why don’t you place yourself over my lap? Just for a little bit. I've been longing to slap that ass of yours all day. What do you say?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Hey, ');
            show(t.girlname, '_girlname');
            text(
              ", there's something I wanted to ask of you. And… Ehm, I actually believe you'll like it. (Whisper) I'm talking about a good spanking. Your ass getting what it wants. What do you say?",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Okay. Why don’t you come over here and place yourself over my lap. Just for a little while. I really want to feel that ass of yours. It'll be over really soon, unless you like it (smile).",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "How about you and I try some good, wholesome spanking? What do you say? I know you'll like it. Just… Bend over my lap and stick that cute butt out for me, okay?",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "I've been longing for your ass all day. Feeling those wonderful butt-checks. Why don’t you… place yourself over my lap and stick it out for me, okay? You'll like this too. I promise.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        s.pic = 201;
        text(' ');
        include('Success');
        html('<br><br> The girl agrees to your proposal ');
        if (t.likesadist <= 9) {
          text('even if you perceive a faint shiver of fear in her voice.');
        }
        text(' ');
        if (t.likesadist >= 10 && t.likesadist <= 24) {
          text('- with a faint shiver of arousal in her voice.');
        }
        text(' ');
        if (t.likesadist >= 25) {
          text('- clearly enticed by the thought of getting her ');
          if (t.age <= 20) {
            text('young');
          }
          text(' butt smacked by a dominant man.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.defcount >= 3) {
            text(' ');
            if (t.likesadist <= 24 && t.willpower >= 5) {
              text(' ');
              if (t.ran === 1) {
                text("Of course. I'll… I'm ready to take my punishment. I'm sorry, okay!");
              }
              text(' ');
              if (t.ran === 2) {
                text("Alright… Whatever. I'll… Make myself ready.");
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Ehm… Okay… I… I guess I don’t have much of a choice, do I? I'll make myself ready. Sorry if I've… made you disappointed.",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text('(Long sigh) Well, okay… I… We might as well just get it over with.');
              }
              text(' ');
              if (t.ran === 5) {
                text('(Sigh) … Okay. Whatever… But don’t be too rough!');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("I understand. … This girl is ready to take her punishment. Sorry if I've misbehaved.");
              }
              text(' ');
              if (t.ran === 2) {
                text("Okay… Yeah, of course, I'm gonna stick my ass out. I promise.");
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Oh. Okay. You think so? Sure, I'm ready to take my punishment. Just wait one second and I'll climb up.",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text('O… Of course, ');
                show(t.callname, '_callname');
                text(". If you say I've earned one, I should receive one.");
              }
              text(' ');
              if (t.ran === 5) {
                text("Oh… Of course, Sir. I've never meant to be disobedient. I'm ready.");
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.likesadist <= 24 && t.willpower >= 5) {
              text(' ');
              if (t.ran === 1) {
                text("(Sigh) Alright… I know it's my duty. … Just get it over with.");
              }
              text(' ');
              if (t.ran === 2) {
                text("I'm not sure if… That is what I want but… Okay. I'll do it. Just don’t make it too unpleasant!");
              }
              text(' ');
              if (t.ran === 3) {
                text("Ehm… I doubt I'll like it. But… Okay. I know I'm not in a position to refuse.");
              }
              text(' ');
              if (t.ran === 4) {
                text('I wouldn’t call that very wholesome but… whatever. No more than ten slaps, okay?');
              }
              text(' ');
              if (t.ran === 5) {
                text('Well… Okay… Whatever. Just don’t slap me too hard. Okay?');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('Of course, ');
                show(t.callname, '_callname');
                text('. And m… my ass has been longing to feel your hands.');
              }
              text(' ');
              if (t.ran === 2) {
                text('S… Sure, ');
                show(t.callname, '_callname');
                text(". I'm always ready for you. Let me just climb up here.");
              }
              text(' ');
              if (t.ran === 3) {
                text('Y… Yes, of course, ');
                show(t.callname, '_callname');
                text(". And I'll stick my ass out really good for you. I know you'll like that too. ");
                if (t.likesadist <= 24) {
                  text('(fake smile)');
                }
              }
              text(' ');
              if (t.ran === 4) {
                text('Haha, sure, I can do that.');
              }
              text(' ');
              if (t.ran === 5) {
                text("I… I'm sure I will. Of course, just wait and I'll climb up. ");
                if (t.likesadist <= 24) {
                  text('(fake smile)');
                }
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        show(t.girlname, '_girlname');
        text(' places herself over your lap, ready to receive her first strike. ');
        s.readyspank = true;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        s.refusedsug = true;
        html('<br><br> The girl refuses  ');
        if (t.likesadist <= 9) {
          text('- judging from her facial expressions, she obviously finds the thought appalling');
        }
        text(' ');
        if (t.likesadist >= 10 && t.likesadist <= 24) {
          text(' - even if you perceive a faint notion of interest in her facial expressions.');
        }
        text(' ');
        if (t.likesadist >= 25) {
          text(' - even if she seems rather interested in the prospect of getting her buttocks manhandled by someone.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.willpower <= 39) {
            text(' ');
            if (t.ran === 1) {
              text("Ehm. No, sorry. I… I don’t think that's appropriate.");
            }
            text(' ');
            if (t.ran === 2) {
              text("I'm sorry to have to disappoint you but… No… I can't accept this.");
            }
            text(' ');
            if (t.ran === 3) {
              text("That's not going to happen. Sorry, Sir. I'm an adult woman.");
            }
            text(' ');
            if (t.ran === 4) {
              text("I… I'm sorry to disappoint you but… No. Just… No.");
            }
            text(' ');
            if (t.ran === 5) {
              text('I don’t think I can agree to that. Sorry, Sir.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('Haha. In your dreams. ');
              if (t.masterlove >= 75) {
                text('Why don’t you take me for dinner instead?');
              } else {
                text('Asshole.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text('Wait. What? No. No way! ');
              if (t.masterlove >= 75) {
                text("You're such a comedian.");
              } else {
                text('Ludicrous.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text("That's insane. No way I'm doing it.");
            }
            text(' ');
            if (t.ran === 4) {
              text('Don’t think so, good Sir (fake smile). ');
              if (t.masterlove >= 75) {
                text('You owe me two Golden Dragon visits after this.');
              } else {
                text('Just stupid…');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5) {
              text("I'm not even going to listen to this. Good day.");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (t.likesadist <= 24) {
          html('<br><br>');
          show(t.girlname, '_girlname');
          html("'s <strong>Affection (-1)</strong> toward you has decreased! ");
          s.masterlove_l = 1;
          text(' ');
          s.scarefactor_l = 1;
          text(' ');
          s.action5 = true;
          text(' ');
        }
        text(' ');
        s.pic = 3;
        text(' ');
        s.refuse = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      t.ran = random(1, 5);
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("Get your butt over here. It's time for you to get a good, hard spanking.");
        }
        text(' ');
        if (t.ran === 2) {
          text("Get over here and bend over. I'm gonna spank that ass of yours. Just because I feel like doing it.");
        }
        text(' ');
        if (t.ran === 3) {
          text("You're gonna get a good spanking, ");
          if (t.age <= 20) {
            text('young lady');
          } else {
            text('girl');
          }
          text(" - you've fucking earned it.");
        }
        text(' ');
        if (t.ran === 4) {
          text("Alright, get your ass over here. I'm gonna spank you really good. Bend over on my lap. Now!");
        }
        text(' ');
        if (t.ran === 5) {
          text("You're gonna get your cute little butt spanked, girl. Come here! Bend over!");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        s.pic = 201;
        text(' ');
        include('Success');
        html('<br><br> The girl agrees to your dominant suggestion ');
        if (t.likesadist <= 9) {
          text('- even if you perceive a shiver of fear in her voice.');
        }
        text(' ');
        if (t.likesadist >= 10 && t.likesadist <= 24) {
          text(
            " - there's even a faint shiver of arousal in her voice, telling you that she could potentially find the situation arousing.",
          );
        }
        text(' ');
        if (t.likesadist >= 25) {
          text(' - clearly excited about the prospect of getting her butt-checks bruised by your forceful hand.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.willpower <= 39 && t.likesadist <= 24) {
            text(' ');
            if (t.ran === 1) {
              text("Oh… Is it… Well, alright. I know I'm in no position to refuse you.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "(Faint sobbing) O… Okay, I… I understand that you have power over me. I'll do it. Just don’t be too hard. Please.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('I… I have? Well, okay, just… get it over with really quickly. ');
              if (t.panties >= 1) {
                text('And I want my panties on, please.');
              }
            }
            text(' ');
            if (t.ran === 4) {
              text("Oh… O… O… Of course, Sir. Sorry if I've disappointed you in any way.");
            }
            text(' ');
            if (t.ran === 5) {
              text('Oh. Have I done something wrong? Well, okay. Just… don’t be too hard on me. Please.');
            }
            text(' ');
          }
          text(' ');
          if (t.willpower >= 40 && t.likesadist <= 24) {
            text(' ');
            if (t.masterlove >= 75) {
              text(' ');
              if (t.ran === 1) {
                text('Sure, honey. Whatever. ');
              }
              text(' ');
              if (t.ran === 2) {
                text("Hah. Okay. Seems like I always fall for dominant men. I guess I've earned it.");
              }
              text(' ');
              if (t.ran === 3) {
                text('I have? Well… Then… I guess I should claim my prize. ');
              }
              text(' ');
              if (t.ran === 4) {
                text('Oh… Okay… If you say so, Mister. (fake smile)');
              }
              text(' ');
              if (t.ran === 5) {
                text("Damn, you're a really tough case. Well… Okay. Whatever.");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("You don’t have to scream like that, asshole. Okay, I'll do it. Just be done quickly. Got it?");
              }
              text(' ');
              if (t.ran === 2) {
                text("Well, whatever… Sure. But you ain't gonna get anything from me.");
              }
              text(' ');
              if (t.ran === 3) {
                text("You believe so? Well, sure, whatever. It won't make me budge. Go ahead.");
              }
              text(' ');
              if (t.ran === 4) {
                text("Haha. I'm not some little kid. Whatever. I can take it. I'm a tough girl.");
              }
              text(' ');
              if (t.ran === 5) {
                text('Oh… You like being toxic. Sure. Whatever. I don’t mind. ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.likesadist >= 25) {
            text(' ');
            if (t.ran === 1) {
              text('Mmmh… Sure, I can accept that.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Wow… Such power. Sure. I'll make myself ready.");
            }
            text(' ');
            if (t.ran === 3) {
              text("I have? Well, then, I'm ready to receive my price. ");
              if (t.likesadist >= 50) {
                text('(smile)');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text('Sure. Right away, Sir.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Ehm… Well, okay. If you say so. ');
              if (t.likesadist >= 50) {
                text('(smile)');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        show(t.girlname, '_girlname');
        text(' climbs up on your lap and sticks her ass out, ready to take her first slap. ');
        if (t.likesadist >= 50) {
          html('<br><br>');
          show(t.girlname, '_girlname');
          html("'s <strong>Arousal (+1)</strong> has increased! ");
          s.arousal_r = 1;
        }
        text(' ');
        if (t.likesadist <= 24) {
          html('<br><br>');
          show(t.girlname, '_girlname');
          html("'s <strong>Affection (-1)</strong> toward you has decreased! ");
          s.masterlove_l = 1;
          text(' ');
          s.scarefactor_l = 1;
          text(' ');
          s.action5 = true;
          text(' ');
        }
        text(' ');
        s.readyspank = true;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> The girl is not affected by your dominant command! <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.willpower <= 39 && t.likesadist <= 24) {
            text(' ');
            if (t.ran === 1) {
              text('Sorry. No…');
            }
            text(' ');
            if (t.ran === 2) {
              text("I'll not accept that. Sorry, Sir. I'm not some little girl.");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Ehm… I don’t believe so. Sorry, I cannot accept this. We're living in a civilized society after all. This is not right.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text('No… No… Please. I refuse!');
            }
            text(' ');
            if (t.ran === 5) {
              text('No… I refuse. Sorry, Sir.');
            }
            text(' ');
          }
          text(' ');
          if (t.willpower >= 40 && t.likesadist <= 24) {
            text(' ');
            if (t.masterlove >= 75) {
              text(' ');
              if (t.ran === 1) {
                text('I don’t think so, honey. Was there something else?');
              }
              text(' ');
              if (t.ran === 2) {
                text('Haha. Don’t think so.');
              }
              text(' ');
              if (t.ran === 3) {
                text('No, I don’t think so. Was there something else?');
              }
              text(' ');
              if (t.ran === 4) {
                text("No way that's gonna happen. Okay.");
              }
              text(' ');
              if (t.ran === 5) {
                text("Not going to happen. Anyway… I'm quite busy here…");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('Don’t think so, asshole.');
              }
              text(' ');
              if (t.ran === 2) {
                text("Fucking ludicrous. That won't happen. Okay.");
              }
              text(' ');
              if (t.ran === 3) {
                text('Are you serious? No fucking way.');
              }
              text(' ');
              if (t.ran === 4) {
                text('Haha, you sound lame. Asshole. Good day.');
              }
              text(' ');
              if (t.ran === 5) {
                text('Not gonna happen. Good day.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.likesadist >= 25) {
            text(' ');
            if (t.ran === 1) {
              text("Ehm… I don’t think I'm ready for that right now. I feel pretty sleepy.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Ehm, I'm a bit sick right now but… another day, perhaps?");
            }
            text(' ');
            if (t.ran >= 3) {
              text("Sorry to disappoint you but… No… I'm feeling a bit sick today. Maybe we can do it tomorrow?");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (t.likesadist <= 24) {
          html('<br><br>');
          show(t.girlname, '_girlname');
          html("'s <strong>Affection (-3)</strong> toward you has decreased! ");
          s.masterlove_l = 3;
          text(' ');
          s.scarefactor_l = 2;
          text(' ');
          s.action5 = true;
          text(' ');
        }
        text(' ');
        s.pic = 3;
        text(' ');
        s.refuse = true;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.readyspank === true && s.cumcom === undefined) {
    text(' ');
    if (s.event === 1) {
      text('  ');
      t.whip = true;
      text(' ');
      s.spankmarks_r = 1;
      text(' ');
      s.pic = 202;
      text(' ');
      if (t.panties !== 1) {
        text(' ');
        if (s.descroll === 1) {
          text(' You land your hand perfectly over ');
          show(t.girlname, '_girlname');
          text("'s naked buttocks. Not too hard, but still enough to make her body jerk in reaction to your strike.");
        }
        text(' ');
        if (s.descroll === 2) {
          text('You land a light slap over ');
          show(t.girlname, '_girlname');
          text("'s left buttock. The sound of flesh against flesh echoes out in the hallway.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('You hit ');
          show(t.girlname, '_girlname');
          text("'s right buttock, causing it to move with a delightful wobble.");
        }
        text(' ');
        if (s.descroll === 4) {
          text('Your hand braces ');
          show(t.girlname, '_girlname');
          text("'s buttocks, giving them a light smack.");
        }
        text(' ');
        if (s.descroll === 5) {
          text('You smack ');
          show(t.girlname, '_girlname');
          text("'s buttocks, which wobbles nicely from the impact.");
        }
        text(' ');
        if (s.descroll === 6) {
          show(t.girlname, '_girlname');
          text(' jerks as your hand slaps her naked buttocks.');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text('You bury your hand between ');
          show(t.girlname, '_girlname');
          text(
            "'s buttocks. You're able to feel the outline of a pair of trembling pussy-lips through the fabric of her panties.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You give ');
          show(t.girlname, '_girlname');
          text(' a light slap over her panties, which absorbs most of the impact.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You smack ');
          show(t.girlname, '_girlname');
          text(' relatively hard over her buttocks.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('You give ');
          show(t.girlname, '_girlname');
          text(' a good smack on the left side of her buttocks.');
        }
        text(' ');
        if (s.descroll === 5) {
          text('You bring down your hand over ');
          show(t.girlname, '_girlname');
          text("'s buttocks, causing them to wobble delightfully inside the confinement of her panties.");
        }
        text(' ');
        if (s.descroll === 6) {
          text('You give ');
          show(t.girlname, '_girlname');
          text("'s right buttock a good slap with your hand.");
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll2 <= 2 || s.descroll2 === 5) {
          s.arousal_r = 1;
        }
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.likesadist <= 39) {
          html(" The girl lets out a loud sigh - either from pain or arousal. It's hard to tell. <br><br>");
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('OOww… Ouch…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('MMmh… (squinting eyes)');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('…aawww…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('OOw…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Aooh…');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('Aw!');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('(Mumbled groans)');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('Aii…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.likesadist >= 40) {
          html(
            ' The girl lets out a sigh of pleasure as the subtle yet stinging pain plants itself all over her lower parts. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Oww… Fuck…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Mmmh… (smile)');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Ooh… Yes…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Ouch…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Aooh! Again, daddy.');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('Oh! MMh…');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('Ouch… Mmh…');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('OW!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll2 <= 2 && t.arousal >= -4) {
          s.arousal_l = 1;
        }
        text(' ');
        include('Fail');
        html("<br><br> The girl's buttocks jiggles from the impact and she lets out a sigh of discomfort. <br><br>");
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.willpower <= 19) {
            text(' ');
            if (s.descroll2 === 1) {
              text("Awww… Okay… I've learned my lesson…");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('OUCH!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Sobbing) Oow…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('F…. OOw…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(' OOw! ');
              if (t.traitrel <= 1) {
                text('Alright… MMhh…');
              }
              text(' ');
              if (t.traitrel === 2) {
                text('By the Moons. Please…');
              }
              text(' ');
              if (t.traitrel === 3) {
                text('I beg you…');
              }
              text(' ');
              if (t.traitrel === 4) {
                text('Freya… Help me… (mumbling voice)');
              }
              text(' ');
              if (t.traitrel === 5) {
                text('Jesus… Please… ');
              }
              text(' ');
              if (t.traitrel === 6) {
                text('Damn…');
              }
              text(' ');
              if (t.traitrel === 7) {
                text('OOww…');
              }
              text(' ');
              if (t.traitrel === 8) {
                text('Allah… Have mercy on me (mumbling voice).');
              }
              text(' ');
              if (t.traitrel === 9) {
                text('F….');
              }
              text(' ');
              if (t.traitrel === 10) {
                text('Hei!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('Oooouuu!');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('F… Aw…');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('Ouch…');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('MMmh… Oh…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Aww!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Low grunt)');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('F….');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ouch!');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('Aww…');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('Iiie!');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('OOw… Too low… Please.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll2 <= 2 && t.defcount >= 1) {
          s.defcount_l = 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 2) {
      text(' ');
      t.whip = true;
      text(' ');
      s.pic = 203;
      text(' ');
      s.spankmarks_r = 1;
      text('  ');
      if (t.panties === 1) {
        text(' ');
        if (s.descroll === 1) {
          text('You give ');
          show(t.girlname, '_girlname');
          text(
            " a really hard smack right over her panties. The impact is powerful enough to cause the girl's entire body to move forward an inch.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You give poor ');
          show(t.girlname, '_girlname');
          text(
            " a merciless smack right over her buttocks. The strike is so powerful that it causes the girl's panties to twist themselves around her pussy lips.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You take a firm hold around ');
          show(t.girlname, '_girlname');
          text("'s neck and smack her buttocks really, really hard with your left hand.");
        }
        text(' ');
        if (s.descroll === 4) {
          text('You use all your force to smack ');
          show(t.girlname, '_girlname');
          text("'s panties. The strike is so powerful that it almost sounds like she's not wearing underwear at all.");
        }
        text(' ');
        if (s.descroll === 5) {
          text('You slap ');
          show(t.girlname, '_girlname');
          text("'s buttocks with tremendous force, causing her entire body twist and jerk from the trauma.");
        }
        text(' ');
        if (s.descroll === 6) {
          show(t.girlname, '_girlname');
          text(
            "'s buttocks receive a merciless strike from your hand, causing her to flinch and shriek out loud in pain.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text('You land a tremendous slap over ');
          show(t.girlname, '_girlname');
          text("'s naked buttocks. The girl twists and jerks from pain.");
        }
        text(' ');
        if (s.descroll === 2) {
          show(t.girlname, '_girlname');
          text(
            "'s buttocks receive a powerful strike from your palm, causing them to wobble like ocean waves in a storm.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You slap ');
          show(t.girlname, '_girlname');
          text("'s naked buttocks with a powerful blow.");
        }
        text(' ');
        if (s.descroll === 4) {
          text('A deafening sound fills the entire ground floor of your building when your hand lands over ');
          show(t.girlname, '_girlname');
          text("'s buttocks.");
        }
        text(' ');
        if (s.descroll === 5) {
          text('You give ');
          show(t.girlname, '_girlname');
          text(' a really powerful slap with your left hand.');
        }
        text(' ');
        if (s.descroll === 6) {
          show(t.girlname, '_girlname');
          text(
            "'s buttocks wobble like jelly after you land a powerful and perfectly executed slap over her naked delicates.",
          );
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> It obviously lands in just the right spot. ');
        if (t.likesadist <= 24) {
          text('Despite ');
          show(t.girlname, '_girlname');
          text("'s painful shriek, there's a tingling feeling of arousal somewhere.");
        } else {
          show(t.girlname, '_girlname');
          text(
            " lets out a moan that's more pleasurable than painful, despite the kinetic energy that has just pass through her lower body.",
          );
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.likesadist <= 24) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Oow!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('OUCH!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Haww…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Noo!! OW!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Shit! F…');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('OUHH!');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('Aww!');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('AAAW!!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('H… H…!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('OOOOW! (exhausted smile)');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('OUH… Yes…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('OOOW… YES…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('OOOW!');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('OH FUCK… MMhh….');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('MMh… Yeah… Mh!');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('OOOOOW!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll2 <= 3 || s.descroll2 >= 7) {
          s.arousal_r = 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html("<br><br> There's only remorse in ");
        show(t.girlname, '_girlname');
        html("'s voice as she shrieks out in pain! <br><br>");
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.likesadist <= 24) {
            text(' ');
            if (t.willpower >= 30) {
              text(' ');
              if (s.descroll2 === 1) {
                text('OUCH!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('FU… Please!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('OOW! FUCK.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("OUCH! Okay. That's it! I'm done. Let me go!");
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('WHAT THE FU…');
              }
              text(' ');
              if (s.descroll2 === 6) {
                text('OUCH!');
              }
              text(' ');
              if (s.descroll2 === 7) {
                text('NOO! OOW!');
              }
              text(' ');
              if (s.descroll2 === 8) {
                text('AEEI!');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text('OUCH!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('FU… Please!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Ouch!! No…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('OOW!');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('PLEASE! OOW!');
              }
              text(' ');
              if (s.descroll2 === 6) {
                text('FUU!!!');
              }
              text(' ');
              if (s.descroll2 === 7) {
                text('OOOW!');
              }
              text(' ');
              if (s.descroll2 === 8) {
                text('N… OOOUCH!');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Fu…. Ouch…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('AAW!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('OUCH!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Wh… OUUHH…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('AEEEI!');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('Ow!');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('OW. Shit!');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('OOOHH!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll2 <= 5 && t.arousal >= -4) {
          s.arousal_l = 1;
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 <= 4 && t.defcount >= 1) {
        s.defcount_l = 1;
      }
      text(' ');
    }
    text(' ');
    if (s.event === 1 || s.event === 2) {
      text('  ');
      t.painran = random(1, 100);
      text(' ');
      t.hran = random(1, 100);
      text(' ');
      t.stam = random(1, 100);
      text(' ');
      t.hum = random(1, 100);
      text(' ');
      t.lsad = random(1, 100);
      text(' ');
      t.willdown = random(1, 100);
      text(' ');
      if (s.event === 1) {
        text(' ');
        if (s.masterstrength >= 60) {
          text(' ');
          t.painran += 13;
          text(' ');
          t.hran += 10;
          text(' ');
          t.stam += 10;
          text(' ');
        }
        text(' ');
        t.hran -= 10;
        text(' ');
        t.painran -= 10;
        text(' ');
        t.stam -= 10;
        text(' ');
        t.lsad -= 20;
        text(' ');
        if (t.willpower >= 30) {
          t.willdown -= 9;
        }
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text(' ');
        if (s.masterstrength >= 60) {
          text(' ');
          t.painran += 20;
          text(' ');
          t.hran += 20;
          text(' ');
          t.stam += 20;
          text(' ');
        }
        text(' ');
        if (s.masterstrength >= 80) {
          text(' ');
          t.painran += 20;
          text(' ');
          t.hran += 20;
          text(' ');
          t.stam += 20;
          text(' ');
        }
        text(' ');
        if (s.masterstrength >= 120) {
          text(' ');
          t.painran += 20;
          text(' ');
          t.hran += 20;
          text(' ');
          t.stam += 20;
          text(' ');
        }
        text(' ');
        t.lsad -= 40;
        text(' ');
        if (t.willpower >= 30) {
          t.willdown -= 5;
        }
        text(' ');
      }
      text(' ');
      if (t.panties === 1) {
        text(' ');
        t.hum -= 20;
        text(' ');
        t.painran -= 20;
        text(' ');
        t.hran -= 15;
        text(' ');
        t.stam -= 15;
        text(' ');
      }
      text(' ');
      if (t.painran >= 50) {
        s.pain_r = 1;
      }
      text(' ');
      if (t.hran >= 80 && t.npc.health >= 2) {
        s.health_l = 1;
      }
      text(' ');
      if (t.stam >= 60) {
        s.tempstamina_l = 1;
      }
      text(' ');
      if (t.hum >= 60) {
        s.humiliation_r = 1;
      }
      text(' ');
      if (t.willdown >= 90) {
        s.willpower_l = 1;
      }
      text(' ');
      if (t.likesadist <= 39) {
        text(' ');
        t.lsad -= s.skillroll;
        text(' ');
        if (s.bondskill >= 60) {
          t.lsad += 20;
        }
        text(' ');
        if (s.bondskill >= 90) {
          t.lsad += 10;
        }
        text(' ');
        if (t.lsad >= 30 && s.event === 2 && s.descroll2 >= 5) {
          s.likesadist_r = 1;
        }
        text(' ');
        if (t.lsad >= 30 && s.event === 1 && s.descroll2 <= 2) {
          s.likesadist_r = 1;
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.event === 3) {
      text(' ');
      t.bond = true;
      text(' ');
      s.pic = 204;
      text(' ');
      if (t.body <= 2) {
        text(' ');
        if (s.descroll === 1) {
          text('You grab ');
          show(t.girlname, '_girlname');
          text("'s tight little ass and squeeze her buttocks for a couple of minutes.");
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move your hand over ');
          show(t.girlname, '_girlname');
          text("'s petite ass and squeeze her butt for almost a minute, feeling and enjoying her smallish curves.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('You grab ');
          show(t.girlname, '_girlname');
          text(
            "'s firm ass and squeeze her buttocks for a couple of minutes, alternating between gentle strokes and firmer groping.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('You start caressing ');
          show(t.girlname, '_girlname');
          text("'s ass, squeezing and feeling it as you move your hand from her thighs up to her lower back.");
        }
        text(' ');
        if (s.descroll === 5) {
          text('You take ');
          show(t.girlname, '_girlname');
          text(
            "'s tight little ass in your hand and squeeze it thoroughly, telling her that it's all yours to do with as you please.",
          );
        }
        text(' ');
        if (s.descroll === 6) {
          text('You begin stroking ');
          show(t.girlname, '_girlname');
          text(
            "'s petite ass, alternating between gentleness and firmness in an attempt to both arouse and subdue her.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text('You grab ');
          show(t.girlname, '_girlname');
          text("'s wonderful ass and start squeezing it with your left hand.");
        }
        text(' ');
        if (s.descroll === 2) {
          text('You take a good hold of ');
          show(t.girlname, '_girlname');
          text("'s buttocks and begin squeezing her ass really good.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('You start caressing ');
          show(t.girlname, '_girlname');
          text("'s ass with your left hand, gently squeezing her reddish buttocks and stroking her lower back.");
        }
        text(' ');
        if (s.descroll === 4) {
          text('You take a firm hold around ');
          show(t.girlname, '_girlname');
          text(
            "'s perfect ass and begin squeezing her buttocks thoroughly, taking your time to wander with your hand all over them.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text('You grab ');
          show(t.girlname, '_girlname');
          text(
            "'s right buttock with your hand, like an octopus holding on to its prey, and start squeezing it thoroughly.",
          );
        }
        text(' ');
        if (s.descroll === 6) {
          text('You squeeze and fondle ');
          show(t.girlname, '_girlname');
          text("'s ass for a good minute, feeling her delicate curves thoroughly with your hand.");
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your action has clearly made her aroused');
        if (t.likesadist <= 19) {
          text(' - even if she thinks admitting it is a bit awkward');
        }
        html('. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.likesadist <= 24) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Oow…. Okay… MMh…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Yeah. Gently…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("You… You won't hurt me, right?");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('MMh… There. Yeah. Scratch my back.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Wow…');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('Mmmh… Easy.');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('Haha… Wow. Didn’t expect that.');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text("Mmmmh… That's better.");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Yeah… Mmh… Have I been a bad girl, daddy?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("That’s it. A little harder. I believe I've been a bad girl. Isn't that right, Sir?");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You like my ass (smile)?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('That feels so good. MMh…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Oh, yeah, perfect.');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text("You're so good at this, Sir.");
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('MMh… You like punishing your girls, Sir?');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('Oh, that feels so good.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll2 <= 3 || s.descroll2 === 6) {
          s.arousal_r = 1;
        }
        text(' ');
        if (s.descroll2 >= 8) {
          s.humiliation_r = 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (t.likesadist <= 24) {
          text(' ');
          show(t.girlname, '_girlname');
          text(" seems uncomfortable. It's obvious she's not appreciating what you're doing right now. ");
        } else {
          text(' Unfortunately, ');
          show(t.girlname, '_girlname');
          text(' remains unaffected by your obviously invasive touch. ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.likesadist <= 24) {
            text(' ');
            if (s.descroll2 <= 3 || s.descroll2 === 6) {
              s.arousal_l = 1;
            }
            text(' ');
            if (s.descroll2 >= 6) {
              s.humiliation_r = 1;
            }
            text(' ');
            if (t.willpower >= 30) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Stop that, okay!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Hey! OOw… Don’t do that.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("What are you doing? Let's just get this thing done, okay.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Ehm… What are you doing?');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Stop! Now!');
              }
              text(' ');
              if (s.descroll2 === 6) {
                text('Th… This is not okay… ');
              }
              text(' ');
              if (s.descroll2 === 7) {
                text('What the hell are you doing?!');
              }
              text(' ');
              if (s.descroll2 === 8) {
                text('Stop it! OOw…');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text("Please, Sir. I've had enough.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Owww… Please… Don’t…');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I beg you. Please, stop.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(' ');
                if (t.arousal <= 1) {
                  text('What are you doing? This is getting really sexual. I… don’t… Oow…');
                } else {
                  text("MMmh… No. That's too hard…");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                if (t.arousal <= 1) {
                  text('I… I don’t think I like where this is going. Please… I beg you…');
                } else {
                  text('OOw… Yes…. Ow! No, not there.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 6) {
                if (t.arousal <= 1) {
                  text('Th… What are you… trying to do? (surprised gasp)');
                } else {
                  text('Oww… Don’t pinch my pussy lips. Please.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 7) {
                text('Th… This feels… Strange…');
              }
              text(' ');
              if (s.descroll2 === 8) {
                text('Aww… No. Please…');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              if (t.arousal <= 1) {
                text('Mmmh… Oh… Not there…');
              } else {
                text("Mmh… I like what this is going but you're…. squeezing too soft.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (t.arousal <= 1) {
                text('Ooh… Aww… Not like that. Please.');
              } else {
                text("That's way too soft… It tickles…");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (t.arousal <= 1) {
                text('Hmmm… This feels… odd…');
              } else {
                text("Come on. Grab harder. That's way too soft…");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('W…. Oow! Not like that.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("MMmh… Oww… That's not a good part. ");
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('(Long, awkward moan)');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('(Stiff silence)');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('Okay… This doesn’t feel very… exciting, Sir. Could we…?');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action2 === true) {
      text(' You decide to pull ');
      show(t.girlname, '_girlname');
      html("'s panties off. Her ass is now completely naked for the next strike. <br><br>");
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.likesadist <= 24) {
          text(' ');
          if (t.willpower <= 29) {
            text(' ');
            if (s.descroll2 === 1) {
              text(' Please, please ');
              show(t.callname, '_callname');
              text(", promise me you won't spank me too hard! I... I don't even think I deserve this. ");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('No… Please. I beg you.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("No! I'll be good. Okay? Just three more hits, then we're done.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I… I beg you. Please, don’t. (faint sobbing)');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ouch! Wh… No… Please, Sir.');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text("Please, I beg you. I'll be really good, I swear!");
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('Ouch! (faint sobbing) No, please. Don’t slap me too hard. Promise!');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('W… Why did you… Please. No, I beg you. B… Be gentle!');
            }
            text(' ');
            s.defcount_l = 1;
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ouch! What the fuck!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('What the hell are you doing?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Oow! Haha. Come on. Give it your best shot. ');
              if (t.masterlove <= 29) {
                text('asshole.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Are you serious? What the hell? I'm not some little girl!");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('FUCK! Get your hands off me.');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('Ehm… What are you doing?');
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('(Awkward moans) Fuck…');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('(Awkward silence)');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.arousal >= 2 && t.masterlove >= 40 && t.scarefactor <= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text("Ooh… I guess I've been a REALLY bad girl.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Oh, daddy… You want me to sick my ass out better?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Smile) Please, punish me really hard now, Master. I deserve it.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm so sorry I've been a bad girl, Master.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("Please, Sir, make me remember this session. I've deserved it.");
            }
            text(' ');
            if (s.descroll2 === 6) {
              text("Ouch! Oow… I see what you're up to.");
            }
            text(' ');
            if (s.descroll2 === 7) {
              text("I… I think I'm better off naked too.");
            }
            text(' ');
            if (s.descroll2 === 8) {
              if (t.likesadist >= 40) {
                text('Those pussy-lips really deserve a spanking too.');
              } else {
                text("That's it. It's better for me to be naked.");
              }
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('What are you up to, Sir?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('This feels… Wow… Special.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Awkward moans) ');
              if (t.likesadist >= 30) {
                text('What are you up to now, Sir?');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Ouch!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Oww!');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text('OUCH');
              if (t.likesadist >= 30) {
                text(' (satisfied smile)');
              }
              text('!');
              s.pain_r = 1;
            }
            text(' ');
            if (s.descroll2 === 7) {
              text('Owww… What are you up to now');
              if (t.likesadist >= 40) {
                text(' (smile)');
              }
              text('?');
            }
            text(' ');
            if (s.descroll2 === 8) {
              text('Aahh! That actually hurt. ');
              if (t.likesadist >= 40) {
                text('In a good way (smile).');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.action2 = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.arousal >= 12 && s.chance >= 1 && s.justspanked >= 1) {
    text(' ');
    s.cumcom = true;
    text(' ');
  }
  text(' ');
  if (s.cumcom === true && s.justspanked === undefined) {
    delete s.cumcom;
    el('div', { class: 'green' }, () => {
      text('Suddenly, ');
      show(t.girlname, '_girlname');
      text(' screams out as her body is taken by a powerful orgasm!');
    });
    if (s.spankwho === 1) {
      text(' ');
      if (s.willpower >= 5 && s.descroll2 <= 2) {
        html('<br><br>Her <strong>WILLPOWER (-1)</strong> has decreased!');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
      if (s.likesadist <= 39) {
        html('<br><br>Her <strong>Corruption (+1)</strong> has increased! ');
        s.likesadist += 1;
        text(' ');
      }
      text(' ');
      if (s.traitvanilla >= 1 && s.descroll2 <= 3) {
        html('<br><br>Her <strong>Vanilla Trait Value (-1)</strong> has decreased! ');
        s.traitvanilla -= 1;
        text(' ');
      }
      text(' ');
      if (s.traitperv <= 99 && s.descroll2 === 1) {
        html('<br><br>Her <strong>Perverted Trait Value (+1)</strong> has increased! ');
        s.traitperv += 1;
        text(' ');
      }
      text(' ');
      s.arousal = 2;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  t.bratran = random(1, 12);
  text(' ');
  if (t.npc.discipline < 60) {
    t.bratran += 1;
  }
  text(' ');
  if (
    s.justspanked >= 1 &&
    s.action === 3 &&
    t.npc.pain >= 6 &&
    t.npc.traitbrat >= 51 &&
    t.bratran <= 2 &&
    (t.npc.afraid >= 5 || t.npc.respect >= 15)
  ) {
    html('<br><br>');
    show(s.girlnames, '$girlnames');
    html(' <strong>Bratty trait value (-1)</strong> has decreased! ');
    t.npc.traitbrat -= 1;
    text(' ');
  }
  if (s.picback === true) {
    text(' ');
    delete s.picback;
    text(' ');
    s.pic = 201;
    text(' ');
  }
}
