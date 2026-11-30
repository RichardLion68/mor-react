// Migrated from Twine passage "GiftText".
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'GiftText', tags: [] };

export default function p_GiftText() {
  if (s.action4 === true) {
    include('MainAffectEngine');
  }
  text(' ');
  if (s.action5 === true) {
    include('MainThreatEngine');
  }
  text(' ');
  if (s.credit >= 400) {
    s.chance += 5;
  }
  text(' ');
  if (
    s.girlid === 13 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 9 &&
    s.scarefactor <= 1 &&
    s.masterlove >= 20
  ) {
    s.chance = random(5, 65);
  }
  text(' ');
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 3);
  text(' ');
  s.descroll3 = random(1, 5);
  text(' ');
  if (s.action3 === true) {
    html(' <b>You:</b> ');
    el('em', {}, () => {
      text(' ');
      if (s.descroll === 1) {
        text("Yeah, alright, that's a deal! Now, let's get on with this!");
      }
      text(' ');
      if (s.descroll === 2) {
        text("Sure, I'll be happy to give you that, if you just offer yourself to me first.");
      }
      text(' ');
      if (s.descroll === 3) {
        text("No problem, I'll make it happen if you do this for me.");
      }
      text(' ');
      if (s.descroll === 4) {
        text("I'll reward you, I promise. Now, shall we do it?");
      }
      text(' ');
      if (s.descroll === 5) {
        text("Not a problem. I'll make it happen. I promise.");
      }
      text(' ');
    });
    html('<br><br>');
    if (s.willpower >= 7 && s.willpower <= 39) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          if (s.body >= 2) {
            if (s.masterlove >= 10) {
              text('Okay, thanks!');
            } else {
              text("Thanks. I think I deserve it after what you've done to me.");
            }
          } else {
            text('Wow! Thanks!');
          }
        }
        text(' ');
        if (s.descroll3 === 2) {
          if (s.descroll !== 1) {
            text("Yeah, alright. It's a deal.");
          } else {
            if (s.willpower >= 10) {
              text('Alright. But take it easy, you don’t have to rush it.');
            } else {
              text("Okay. I understand you're desperate. But I'll honor our agreement, ");
              show(s.callname, '$callname');
              text(". If you do this for me. Don't worry.");
            }
            text(' ');
          }
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (s.girlid === 1 && s.wantgift === 1) {
            text(
              "Master Robert gave me treats all the time. I was just 12 or 13 years old, and it wasn't because he wanted me in his bed… but still, I'm used to getting an occasional candy bar. Thanks!",
            );
          } else {
            text('Alright, thanks. ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 20) {
              text('Just be careful now, okay? Not too rough!');
            } else {
              text("I'm ready. Use my body as you wish. I know I'll get my reward after we're done.");
            }
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text("Yeah. Okay. Well, I'm ready whenever you are!");
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(' ');
          if (s.girlid === 2) {
            if (s.gotooral) {
              text(
                "I had to do blowjobs for food and special favors at certain times, before we moved to the forest. So I'm used to it!",
              );
            } else {
              text("This girl is not a stranger to making favors matter. I'm ready.");
            }
          } else {
            text("Alright. I'm ready, let's get this thing done.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('Yeah, I fucking deserve it. I don’t actually wanna do this!');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text("Good. Gifts and favors! It's all about that. ");
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("Yeah, it's all about gifts and favors. That's what they say.");
        }
        text(' ');
        if (s.descroll3 === 4) {
          text("Good. Don’t think I'm a freebie. I have certain demands too.");
        }
        text(' ');
        if (s.descroll3 === 5) {
          text("Alright. Well, let's get this done with. ");
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 30) {
            text(
              "Also, if you fuck up and do this too hard or too unpleasant, I'll stop right away. And you'll still owe me for it!",
            );
          }
        }
        text(' ');
      });
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      el('em', {}, () => {
        text(' ');
        if (s.wantgift === 1) {
          text(" You've just promised ");
          show(s.girlname, '$girlname');
          html(
            " a treat after you're done. Failing to provide what she's expecting will severely damage her trust and affection for you! <br>" +
              '<br>You must fulfill your promise before going to bed. ',
          );
          s.wantgift = 0;
          text(' ');
          s.latentgift = 1;
          text(' ');
        }
        text(' ');
        if (s.wantgift === 2) {
          text(" You've just promised ");
          show(s.girlname, '$girlname');
          html(
            " the day off after you're done. Failing to provide what she's expecting will severely damage her trust and affection for you! <br>" +
              '<br>You must fulfill your promise before going to bed. ',
          );
          s.wantgift = 0;
          text(' ');
          s.latentgift = 2;
          text(' ');
        }
        text(' ');
        if (s.wantgift === 3) {
          text(" You've just promised ");
          show(s.girlname, '$girlname');
          html(
            " to take her out for dinner after you're done. Failing to provide what she's expecting will severely damage her trust and affection for you! <br>" +
              '<br>You must fulfill your promise before going to bed. ',
          );
          s.wantgift = 0;
          text(' ');
          s.latentgift = 3;
          text(' ');
        }
        text(' ');
      });
    });
    text(' ');
  }
  text(' ');
  if (s.action4 === true) {
    html(' <b>You: </b> ');
    el('em', {}, () => {
      text(' ');
      if (s.wantgift === 1 || s.wantgift === 3) {
        text(' ');
        if (s.descroll === 1) {
          text("I'm sorry, but my personal assets are a bit low now. I cannot give you that. So, shall we? ");
        }
        text(' ');
        if (s.descroll === 2) {
          text('I really like you, but you must think about your figure. We don’t want you to grow fat, do we?');
        }
        text(' ');
        if (s.descroll === 3) {
          text('No, sorry, I don’t want bribery to be a part of this. Do you like me? Can you take me for who I am?');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "I'm sorry, that's against my principles. I want you to do this without demanding a pay. I promise you'll not regret yourself.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text('Do you not like me for who I am? Am I not man enough for you?');
        }
        text(' ');
      }
      text(' ');
      if (s.wantgift === 2) {
        text(' ');
        if (s.descroll === 1) {
          text('And not seeing you for a whole day? No way. I love you too much!');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You're a maid, and you should always be available. Sorry, that's a no. I need you attentive and ready.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("Sorry, no, I think I'd miss you too much. You'll have to do this out of pure affection, okay?");
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "That would make me so sad. Not able to talk, touch, or appreciate you for an entire day? Sorry, that's a no.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text("That's out of the question. I would miss you too much. You complete me.");
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        text('You succeed in persuading ');
        show(s.girlname, '$girlname');
        text(', who withdraws her demand. ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('Your words succeed in convincing ');
        show(s.girlname, '$girlname');
        text(', who revokes her demand.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Your words touch on just the right spot – ');
        show(s.girlname, '$girlname');
        text(' withdraws her request and understands that she cannot demand things from you like that.');
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll3 === 1) {
            text("Well, alright. Let's get this thing going then. I'm ready.");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(' ');
            if (s.willpower <= 30) {
              text("I'm sorry, I guess I didn’t see it that way.");
            } else {
              text("Well, well, whatever. Let's do it. But don’t push this too far now, okay?");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("Yeah, okay, I get it. Well, I'm ready when you are.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            if (s.willpower <= 30) {
              text("I'm sorry if we've misunderstood something. I'll do it. I'm ready.");
            } else {
              text("Alright, fuck. You've convinced me. Let's do it.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 5) {
            if (s.willpower <= 30) {
              text("I didn’t mean any disrespect you. Sorry. I'm ready. ");
            } else {
              text(
                "Yeah, yeah, okay. I understand. Let's do this, so I can get back to more interesting stuff as soon as possible. ",
              );
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 === 1) {
            text("I know it might be too much of me to ask. Sorry. Okay. Let's move on with this.");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "This was… Not meant as a demand. I hope you understand that. I just thought a mutual exchange would benefit both of us. Sorry. Let's move on.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "So, your desires are prioritized over everything else? I get it and accept it (fake smile). Okay, I'm ready.",
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "I understand. I know I'm in no position to ask for favors. Alright, let's satisfy you, then (fake smile).",
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.girlid !== 13) {
        s.willpower -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "Your words don't sound convincing enough. Instead of waking feelings of compassion and submission, they turn ",
        );
        show(s.girlname, '$girlname');
        text(' off and remove her willingness to participate in anything intimate right now.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('You fail to affect ');
        show(s.girlname, '$girlname');
        text(', whose willingness to continue with anything intimate diminishes completely. ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Your words fail to affect ');
        show(s.girlname, '$girlname');
        text(", who's turned off entirely by your lack of understanding and appreciating her needs. ");
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text("Fine. Then I'm not interested in giving you what you want!");
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(' ');
          if (s.willpower <= 30) {
            text("Well then, I guess I'm just gonna place myself in the couch and take a nap.");
          } else {
            text("Well, it's your loss!");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("Sure. Then you'll not get what you want either. Take care!");
        }
        text(' ');
        if (s.descroll3 === 4) {
          if (s.willpower <= 30) {
            text("That's too bad. Well, I'm sorry to say that you'll miss out on this body. It's your loss.");
          } else {
            text(
              "Haha, well, it's your loss! You'll not get what you want if you refuse my small requests of appreciation…",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 5) {
          if (s.willpower <= 30) {
            text("Okay then. In that case, you won't get what you need from me either.");
          } else {
            text("It's your loss man! I think we're finished here?");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.arousal -= 2;
      text(' ');
      if (s.arousal >= 5) {
        s.arousal = 1;
      }
      text(' ');
      s.stress += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action5 === true) {
    html(' <b>You: </b> ');
    el('em', {}, () => {
      text(' ');
      if (s.wantgift === 1 || s.wantgift === 3) {
        text(' ');
        if (s.descroll === 1) {
          text('No fucking way, slave. Out of the question. I don’t want you to get fat! Now, make yourself ready!');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "That's out of the question. How dare you? You should offer yourself always. I am your master! Make yourself ready.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("That's totally out of the question! Your body is mine – I have already paid for it!");
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "You can't be fucking serious? Your body is mine and I will never offer you anything for it! Now, make yourself ready, or you'll be sorry!",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "A slave should not talk like that to her owner! Get ready, we're doing this, and the only reward you'll receive is your master's cum!",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.wantgift === 2) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "That's out of the question! What if I want you to blow me before I go to bed? You stay available. Always.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Don’t speak like that. I never give out rewards to my slaves, unless they deserve it. And you've just earned yourself a punishment!",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I can't give you a day off, but I can offer you twenty lashes with my belt after we're done! How about that?",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "My belt is the only thing you'll receive after we're done, because you're so fucking obstinate. Let's get on with it!",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "You're funny! You should always stand ready and available. That's a slave's duty! Now, get ready, we're doing this!",
          );
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        text('Your words either scare or arouse ');
        show(s.girlname, '$girlname');
        text(' into submission. She understands that she must obey and immediately withdraws her demand.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('Your words sound dominant enough to scare ');
        show(s.girlname, '$girlname');
        text(" into submission. She understands that she's not in a position to make demands right now.");
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('You convince ');
        show(s.girlname, '$girlname');
        text(" that she's not in a position to make demands, causing her to immediately withdraw her request. ");
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text("Sorry, I didn’t mean it like that. Okay, okay, let's get this thing done.");
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(' ');
          if (s.willpower <= 29) {
            text("(Sobbing) I'm sorry, sir, I didn’t intend to sound rude! Okay, I'm ready! Please!");
          } else {
            text("Alright! You don’t have to sound so rude. We'll do it. Yikes!");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (s.body === 1) {
            text("(Sobbing) I'm sorry, ");
            show(s.callname, '$callname');
            text(
              ", so sorry. I promise I'll be a good little girl and never ask for stuff like that again. Please forgive me.",
            );
          } else {
            text("I'm sorry if I've offended you. I didn’t mean it like that!");
          }
        }
        text(' ');
        if (s.descroll3 === 4) {
          if (s.willpower <= 30) {
            text("(Sobbing) I'm so sorry, I didn’t mean to offend you! I'm ready, your slave is ready.");
          } else {
            text("Slow down. Please. Okay, if it means so much to you, I'll do it.");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 5) {
          if (s.willpower <= 30) {
            text("Please, no, I'm sorry. I didn’t mean to sound rude, ");
            show(s.callname, '$callname');
            text(". Okay, I'm ready. Let's do it.");
          } else {
            text("Yikes! Okay, okay, I'll do it. If it matters so much to you!");
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <b>WILLPOWER</b> and affection for you have decreased! ');
      s.happiness -= 1;
      text(' ');
      s.humiliation += 3;
      text(' ');
      s.willpower -= 2;
      text(' ');
      s.masterlove -= 2;
      text(' ');
      s.scarefactor += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text('Your words are either too weak or too pathetic to make ');
        show(s.girlname, '$girlname');
        text(
          " scared. They've turned the girl off completely, and she's upset that you've used that kind of demeaning attitude toward her. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('You fail to affect ');
        show(s.girlname, '$girlname');
        text(' with your dominant attitude. Your words have made ');
        show(s.girlname, '$girlname');
        text(
          " angry instead of submissive, and she's no longer interested in participating in anything intimate with you.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Your words fail to affect ');
        show(s.girlname, '$girlname');
        text(
          ". They've made her irritated and cantankerous instead of submissive, and she now refuses to participate in anything intimate!",
        );
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('No! You cannot speak to me like that! This thing is done and over!');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(' ');
          if (s.willpower <= 30) {
            text('Please, stop speaking like that! You just have to take a no!');
          } else {
            text("Don’t speak to me like that! I'm not your sex toy!");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("Who do you think you are? I'm a person! Never speak to me like that again, please!");
        }
        text(' ');
        if (s.descroll3 === 4) {
          if (s.willpower <= 30) {
            text("(Sobbing) You're a terrible person. I still refuse!");
          } else {
            text(
              'Are you fucking serious? You work yourself up like that over such a small request? Well, fuck you too then!',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 5) {
          if (s.willpower <= 30) {
            text("I didn’t mean to offend you! But a no is a no and I'm determined on that point!");
          } else {
            text(
              "Stop speaking like that! You're terrible when it comes to talking to a girl. You sound like a complete asshole!",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlnames, '$girlnames');
          text(' disposition toward you has decreased! ');
        });
      });
      text(' ');
      s.happiness -= 1;
      text(' ');
      s.humiliation += 3;
      text(' ');
      s.masterlove -= 3;
      text(' ');
      s.scarefactor += 2;
      text(' ');
      s.arousal -= 2;
      text(' ');
    }
    text(' ');
  }
}
