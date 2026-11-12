// Migrated from Twine passage "ViraxTexts".
import { el, html, include, random, s, show, t, text, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'ViraxTexts', tags: [] };

export default function p_ViraxTexts() {
  text('  ');
  include('GirlCheck');
  text(' ');
  if (s.action1 === true) {
    text(' ');
    t.ran = random(1, 5);
    html(
      "     <strong>You:</strong> <em>I'd very much like a massage from one of your girls.</em><br><br>" +
        ' The hooded caretaker responds in an almost too-polite manner: <br><br>',
    );
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('I see, good Sir. Which one, of our available girls, do you want serving you?');
      }
      text(' ');
      if (t.ran === 2) {
        text('Splendid, Sir. We have these two available right now.');
      }
      text(' ');
      if (t.ran === 3) {
        text("Absolutely fantastic, Sir. Please tell me which two of these you'd like to enjoy for the next hour.");
      }
      text(' ');
      if (t.ran === 4) {
        text('I understand, kind Sir. Who of these two should… satisfy you?');
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "Absolutely. Take a look at your available workers and choose which one you'd like to accompany you to the chamber of seclusion.",
        );
      }
      text(' ');
    });
    html('<br><br>');
    if (s.npc.av42.state >= 1 || s.npc.av42.state === -1) {
      text(
        ' Cersei, a brown-haired woman in her late-20s, stands before you, looking as overly service-minded as their boss. ',
      );
    } else {
      text(
        ' A blonde teenager, Tori, and Cersei, a brown-haired woman in her mid-20s, stand before you, looking as overly service-minded as their boss.  ',
      );
    }
    text('   ');
  }
  text('     ');
  if (s.action2 === true) {
    text(' ');
    t.nogo = true;
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.ran3 = random(1, 5);
    text('   ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text('   ');
    if (s.event1 !== true) {
      text('   ');
      if (s.event === 1) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("I'll take the blond one. She’s looking a bit restless so I better put her to use (Laughter).");
          }
          text(' ');
          if (t.ran === 2) {
            text("I'll go with the young one today.");
          }
          text(' ');
          if (t.ran === 3) {
            text("I'll take that cute-looking girl today. I'll put her to good use. I promise.");
          }
          text(' ');
          if (t.ran === 4) {
            text("The young lady over there. The blonde one. I'll take her.");
          }
          text(' ');
          if (t.ran === 5) {
            text("I'll take the young lady over there.");
          }
          text(' ');
        });
        html(
          '<br><div class="tex9px"><br></div>' +
            " The caretaker congratulates you for your excellent choice and you're soon courted away to a room with old-world decorations on the other side of the building.   ",
        );
      }
      text(' ');
      if (s.event === 2) {
        html('<strong>You:</strong>   ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("I'll take the brown-haired one. I need a real woman today.");
          }
          text(' ');
          if (t.ran === 2) {
            text("I'll take the older one. Her. With the brown hair.");
          }
          text(' ');
          if (t.ran === 3) {
            text("I want the full package today, so I'll go with the brown-haired one.");
          }
          text(' ');
          if (t.ran === 4) {
            text("I'll take the most expensive one. Her. The dark one.");
          }
          text(' ');
          if (t.ran === 5) {
            text("I don't want a kitten tickling me for the next hour so I'll go with the brown-haired one.");
          }
          text(' ');
        });
        html(
          '<br><div class="tex9px"><br></div>' +
            " The caretaker congratulates you for your excellent choice and you're soon courted to a room with ancient 20th-century decorations on the other side of the building.   ",
        );
      }
      text('   ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text('   ');
      if (s.event === 1) {
        html(
          " You place yourself on a comfortable bench and let the calming atmosphere take you away into a dreamy, relaxed state of mind that's further enhanced by the tryptamine-induced candles placed on a nearby Moon altar. <br>" +
            '<div class="tex9px"><br></div>',
        );
        if (t.ran2 === 1) {
          text(
            "And the young woman is over to you at once, working your back, thighs and neck with thorough yet gentle motions. It's delightful, in an innocent way, leaving you without any unpleasant surprises. ",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "The girl's small fingers work magic on your back and stiffened neck right from the start. You can feel your muscles relax with relief and it feels like she's rejuvenated you by at least a couple of years as the session starts to conclude. The only thing leaving you wanting is her lack of thoroughness and depth – but you suspect that her frail body can't actually match the touch of a more experienced and stocky masseuse.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "The young woman works your back, thighs and buttocks with a pleasurable softness that's never too hard and never too deep. It leaves you feeling refreshed, even if there are certain parts of your body that might benefit from a harder touch or more thoroughness.",
          );
        }
        html('<br><div class="tex9px"><br></div><strong>Tori: </strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text('There, Sir. Are you satisfied? Do you want anything else from me?');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("I hope you're satisfied, Sir. Was there anything else you wanted me to do?");
          }
          text(' ');
          if (t.ran3 === 3) {
            text(' ');
            if (s.npc.av1.dayblock === 999 && s.quest_tori === undefined) {
              text(
                "I'm almost done here. So that you can… return to your female companion outside. That blond woman… (Nervous smile). So… Did you need anything more from me?",
              );
            } else {
              text(
                " There, kind Sir. I hope you're satisfied with my efforts. Was there something else you wanted me to do?",
              );
            }
          }
          text(' ');
          if (t.ran3 === 4) {
            if (t.lovhere === true) {
              text(
                "Now. All done. I'll let you return to your blond girlfriend outside, Sir. Did you… want anything more from me?",
              );
            } else {
              text(' Do you want… anything else, Sir?');
            }
          }
          text(' ');
          if (t.ran3 === 5) {
            text(
              "(Long sigh). There, I hope you're satisfied. Set and ready to take on the dread of Ikaanos again. (fake smile)",
            );
          }
          text(' ');
        });
        html(
          '<br><div class="tex9px"><br></div> You have regained <strong>6 Stamina Points</strong> and <strong>' +
            '6 Health points</strong>! ',
        );
        s.stampoints += 6;
        text(' ');
        s.masterhealth += 6;
        text(' ');
        s.cash -= 200;
        text(' ');
        t.ran = random(1, 5);
        text(' ');
        if (t.ran <= 1 && s.masterwill <= 59) {
          html("<br><br> Relaxing among Ikaanos' finest has also improved your <strong>WILLPOWER (+1).</strong> ");
          s.masterwill += 1;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.event === 2) {
        html(
          ' You lay down on the comfortable bed and let the calmness and tryptamine-induced candles take you away into a dreamy, relaxed state of mind even before the actual massage begins. <br>' +
            '<div class="tex9px"><br></div>',
        );
        if (t.ran2 === 1) {
          html(
            "But the brown-haired woman's forcefulness manages to pull you out away from your blissful meditation, forcing you to focus on not getting overwhelmed by pain and old aches that she uncovers with surprising skill. It's all good after a ten-minute bout of <em>" +
              "minor</em> agony, and you're able to drift away again, now feeling tranquil and at peace.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "The woman dives down on you like a hawk, and you're pulled back into reality for a few minutes before your stiffness fades away again. The following hour is delightful, feeling like a tour through your own body and its knots and aches, some which you never knew existed up until now.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "But you're instantly pulled back to reality when the session starts. The woman drills you like a jackhammer and manages to chase out every little knot in your body while working it with her hands. It's painful, but also extremely pleasant, and you feel a calm floating sensation when she finally deems herself finished. ",
          );
        }
        html('<br><div class="tex9px"><br></div><strong>Cersei: </strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              'There we go, Mister. All done. Did you have something else in mind or do you want me to leave you alone?',
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text("There. You're done. Time's up. Was there something else?");
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Mmh… There we go. You really needed that, didn’t you?');
          }
          text(' ');
          if (t.ran3 === 4) {
            text("There. All done. You're as soft as a child. Could I help you with something else?");
          }
          text(' ');
          if (t.ran3 === 5) {
            text(
              "That's it. You pulled through, Sir. (Laughter). Do you want me to… finish this properly or are we done? ",
            );
          }
          text(' ');
        });
        html(
          '<br><div class="tex9px"><br></div> You have regained <strong>7 Stamina Points</strong> and <strong>' +
            '8 Health points</strong>! ',
        );
        s.stampoints += 7;
        text(' ');
        s.masterhealth += 8;
        text('   ');
        t.ran = random(1, 5);
        text(' ');
        if (t.ran <= 1 && s.masterwill <= 59) {
          html("<br><br> Relaxing among Ikaanos' finest has also improved your <strong>WILLPOWER (+1).</strong> ");
          s.masterwill += 1;
          text(' ');
        }
        text('  ');
        s.cash -= 250;
        text(' ');
      }
      text('   ');
    }
    text('     ');
    if (s.event1 === true) {
      html(
        " You try to socialize with the young woman, hoping that it'll make the session more pleasant and, hopefully, provide you with interesting information. <br>" +
          '<br><strong>Tori:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          html(
            "Me? I'm just your ordinary-out-of-luck-girl who was offered a poor hand of cards in life. <br><br>" +
              " Born and raised, well, partially raised at least, in the Erenor projects, Docks district. But I've been a slave for a very long time. Justled around like property. <br>" +
              '<br> Feeling better now, Sir? ',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('xx');
        }
        text('  ');
      });
      text('   ');
    }
    text('   ');
    s.action13 = true;
    text(' ');
  }
  text('     ');
  if (s.action3 === true) {
    text(' ');
    t.nogo = true;
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.ran3 = random(1, 5);
    text('     ');
    if (s.event === 1) {
      html('   <strong>You: </strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text('Yeah, get your cute little mouth down there and finish this properly.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Go down on me. And finish this properly. Mmh… wrap your little lips around my cock.');
        }
        text(' ');
        if (t.ran3 === 3) {
          text(
            "Yeah, I'm far from done. Wrap those lips around my cock and blow me. I want to leave here feeling satisfied.",
          );
        }
        text(' ');
        if (t.ran3 === 4) {
          text("Mmh… Yeah, put my cock in your mouth. We're not done yet.");
        }
        text(' ');
        if (t.ran3 === 5) {
          text('Mmh… Give me a blowjob. A long, and juicy mouth fuck… I really need it.');
        }
        text('   ');
      });
      html('<br><br><strong>Tori: </strong>');
      el('em', {}, () => {
        text(' ');
        if (s.credit >= 10000 || s.arenascore >= 50 || s.mcpower >= 75) {
          text(' ');
          if (t.ran3 === 1) {
            text('Y.. Yes… Of course, Sir. Right away. ');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('I… Of course, Sir. As you command.');
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Of course, Sir. Let me just get a glass of water.');
          }
          text(' ');
          if (t.ran3 === 4) {
            text('Of… of course, Sir. (Fake smile)');
          }
          text(' ');
          if (t.ran3 === 5) {
            text("Of course, Sir. I'm here to serve you.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            text('I\'m not going to "finish" this, okay. We\'re done!');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("No way. I'm not your whore, okay? We're done here. The door is over there.");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("(Laughter). Well, I'm done, okay? Get out. I'm not your little whore.");
          }
          text(' ');
          if (t.ran3 === 4) {
            text("What? Oh, we're done, mister! Get out.");
          }
          text(' ');
          if (t.ran3 === 5) {
            text("(Laughter). This isn't Furry's Tavern. We're done here. Get out!");
          }
          text(' ');
          t.noblow = true;
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (t.noblow !== true) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            "Just 30 seconds later, the young woman has her lips dripping with saliva near the root of your manhood, as she deepthroats it right from the start, in a manner that'll probably leave her gullet terribly sore after she's finished. You suspect that her diligent approach is caused by her willingness to finish this as quickly as possible, as her shivering body tells of the obvious disgust ",
          );
          if (s.masterage >= 40) {
            text('of having to blow an elderly man like this');
          } else {
            text('from having to blow one of her customers in this manner');
          }
          html(
            ". But it's all good, hopefully, as you feel the <strong>urge to cum</strong>" +
              ' after just a couple of minutes!',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          html(
            "Watching the girl's little ass wiggle itself into position on top of you is more than you can handle. She's even having trouble taking your throbbing shaft properly as it swirls around like a snake in response to the godly sight in front of you. Her skillful mouth and pounding tongue then contribute even further to your difficulty at holding back the inevitable! <strong>" +
              'You need to cum!</strong>',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          html(
            "The girl gives you another fake smile and climbs on top of you, legs shivering and her ass wiggling delightfully behind her. The warmness embraces you like fire when she takes your throbbing shaft past her lips and starts pounding it meticulously with her tongue. It's like an old-world roller-coaster, that ends after just a couple of minutes when you feel the unavoidable <strong>" +
              'urge to cum!</strong> ',
          );
        }
        html("<br><br> Tori's <strong>Affection (-1)</strong> toward you has decreased! ");
        s.npc.av42.masterlove -= 1;
        text('  ');
      } else {
        html(
          ' <strong>INSUFFICIENT INFLUENCE (10,000+)!</strong><br><br>' +
            ' Tori refuses to obey your command. Her <strong>Affection (-1)</strong> toward you has decreased! ',
        );
        s.npc.av42.masterlove -= 1;
        text(' ');
      }
      text('   ');
    }
    text('   ');
    if (s.event === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text(
            "It's time to put that mouth of yours to good use, don't you think? I bet it has served many of Ikaanos' finest.",
          );
        }
        text(' ');
        if (t.ran3 === 2) {
          text("I want you to wrap your lips around my cock. We're far from finished.");
        }
        text(' ');
        if (t.ran3 === 3) {
          text("Mmh… It's one part of my body you haven't touched yet. Now guess what this customer wants? (Smile)");
        }
        text(' ');
        if (t.ran3 === 4) {
          text(
            'I don’t feel finished. If you know what I mean? I want that mouth of yours to start working. Go down on me and make me a happy customer.',
          );
        }
        text(' ');
        if (t.ran3 === 5) {
          text("There's one thing left before I'm happy. Your mouth wrapped around my cock. Blow me. Deep but slowly.");
        }
        text(' ');
      });
      html('<br><br><strong>Cersei:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text("Mmmh… You'd be surprised… (Smile) Okay, close your eyes and relax now…");
        }
        text(' ');
        if (t.ran3 === 2) {
          text('Alright, Sir… No, hehe, I got all day. And my job is to satisfy you.');
        }
        text(' ');
        if (t.ran3 === 3) {
          text("Save the best for last… (Laughter)… You're gonna enjoy this. I promise. Close your eyes and relax.");
        }
        text(' ');
        if (t.ran3 === 4) {
          text(
            'Oh, your happiness is the most important thing in the world. Just close your eyes and relax, Sir. This will drive you insane.',
          );
        }
        text(' ');
        if (t.ran3 === 5) {
          text('Yes, Sir. Right away (smile).');
        }
        text(' ');
      });
      html('<br><br>');
      if (t.ran2 === 1) {
        html(
          'The woman starts rubbing your ball-sack, slowly and carefully, while positioning her lips right above your throbbing shaft, which she takes in one, unflinching mouthful. <br>' +
            '<br>' +
            'The following five minutes are as professional as they are gratifying. Her tongue is all over your manhood, scraping, nudging and slithering its way into every crevice it can find, in a dance that leads to an inevitable release, far too soon for your own liking. <strong>' +
            'You need to cum!</strong>',
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        html(
          "The woman's brown hair strokes over your thighs when she positions herself on top of you, creating a tickling sensation that's almost too much. The minutes that follow make you forget everything of what has just happened, however, as her tongue rocks you away into a state of animalistic blissfulness. You don't know how many seconds have passed since her lips toppled over your cockhead, but the inevitable release comes much too quickly! <strong>" +
            'You need to cum!</strong>',
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text(
          'The woman makes up for the roughness she displayed earlier by treating your cock like one of the divine Moon dolls that crest the altars of Crystal Hills Cathedral. She dresses it with saliva and kisses your ball-sack, gently and devotedly, all the way to the end, making sure that you get to experience what true oral dedication feels like. ',
        );
        if (s.slave1state >= 1) {
          text('Too bad that ');
          show(s.girlname, '$girlname');
          text(
            ", who's sitting on a chair outside the room, didn't get to observe this session. She would've learned so much from studying Cersei's techniques. ",
          );
        }
        text(' Suddenly, the first drops of precum start tunneling up through your manhood!');
      }
      text('   ');
    }
    html('<br><br>');
    if (t.noblow !== true) {
      text(' Where do you place your load? ');
    }
    text('  ');
  }
  text('   ');
  if (s.action4 === true) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.ran3 = random(1, 3);
    text('   ');
    if (s.event === 1) {
      html(' You decide to degrade the masseuse by spraying her innocent face with your sickening load. <br><br>');
      if (t.ran2 === 1) {
        text(
          'The girl gasps in horror but gathers herself by closing her eyes and counting silently down from 30. She then walks over to a table, quietly, and grabs an unused loincloth that she uses to wipe the mess off. Another minute passes before she says:',
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          'The girl shrieks from disgust as the jism streams over her face and further down her naked breasts, slowly and nauseatingly. She manages to hold still, but just barely, for you to empty the last drop and pull back on the bed again. The girl gathers herself and grabs a nearby rag to wipe herself clean, while saying:',
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text(
          'The young girl takes your semen like a good servant and waits for it to stream down over her entire body before jumping to her feet and walking hurriedly to one of the cupboards holding unused loincloths. ',
        );
      }
      html('<br><br><strong>Tori: </strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("By The Moons… This was messy. I've heard that cum is good for your skin.");
        }
        text(' ');
        if (t.ran === 2) {
          text('Ooow… Fuuck… It got into my snatch.');
        }
        text(' ');
        if (t.ran === 3) {
          text("I hope you're satisfied now, k… kind Sir. (fake smile)");
        }
        text(' ');
        if (t.ran === 4) {
          text("There… You got the whole package, Sir. I hope you're satisfied with my services. (fake smile)");
        }
        text(' ');
        if (t.ran === 5) {
          text("(Fake smile) I'm so happy to have served you, Sir. Thank… you.");
        }
        text(' ');
      });
      html(
        "<br><br> Tori's <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong>" +
          ' toward you have decreased! ',
      );
      s.npc.av42.masterlove -= 3;
      text(' ');
      s.npc.av42.willpower -= 1;
      text(' ');
    }
    text('   ');
    if (s.event === 2) {
      text('   ');
      if (t.ran2 === 1) {
        text("You decide to pull out of the woman's mouth and spray your load all over her face instead.");
      }
      text(' ');
      if (t.ran2 === 2) {
        text('You decide to degrade the masseuse by spraying her surprised face with your load of manjuice.');
      }
      text(' ');
      if (t.ran2 === 3) {
        text(
          "You pull out from the diligent woman's mouth and splatter her face with your sticky manjuice in six consecutive squirts.",
        );
      }
      html('<br><br>');
      if (t.ran2 === 1) {
        text(
          'Cersei gasps in surprise but closes her eyes and smiles submissively as you finish your ejaculation all over her body.',
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          'Cersei takes it naturally, like the two of you are dancing, and moans suggestively during the entire sickening act.',
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text('Cersei lets out a faint gasp but allows you to paint her body with your semen without any objections.');
      }
      text(' She looks up at you after a couple of seconds and utters:  ');
      el('em', {}, () => {
        html('<br><br>');
        if (t.ran === 1) {
          text("Wow, Sir… You're really well-equipped on all fronts. Haha… Nasty… (fake smile)");
        }
        text(' ');
        if (t.ran === 2) {
          text("Hah… (Nervous smile). Now I don't need to apply any skin treatment today. How nice of you… Sir.");
        }
        text(' ');
        if (t.ran === 3) {
          text("Wow… You're really… Shit… I… What a load, Sir. You're a real man.");
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Oh, yes… Degrade me… Please, Sir… How kind of you to use me… I'm so thankful that you've enjoyed yourself… (Fake moans).",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "I'm so grateful that you've used… our services to the fullest (Fake smile). Now lay back, and rest, and allow me to go and wash this off. Close the door when you leave this room, okay, Sir?",
          );
        }
        text(' ');
      });
      text('     ');
    }
    text(' ');
    if (t.ran === 3 && s.masterwill <= 69) {
      html('<br><br>Your <strong>WILLPOWER (+1)</strong> has increased! ');
      s.masterwill += 1;
    }
    html('<br><br> Your disrespectful display has decreased your <strong>Influence (-10)</strong>!   ');
    s.credit -= 10;
    text(' ');
    s.hascummed = true;
    text(' ');
    s.cumbuild = 0;
    text(' ');
  }
  text('     ');
  if (s.action5 === true) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.ran3 = random(1, 3);
    text('     ');
    if (s.event === 1) {
      text('         ');
      if (t.ran2 === 1) {
        text(
          "You fill the blonde teenager's mouth with your manjuice in six painfully slow squirts. Her shivering lips tell you that she's having some trouble swallowing it, but she manages to pull through and can respond professionally after a few seconds, with an obvious notion of relief:",
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text('The girl works your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(
          " shaft like a cow's teat, trying desperately to churn out your load as quickly as possible. Tt takes too long for her to gulp it down professionally, however, and she looks up at you with a face that's contorted by nausea: ",
        );
        t.na = true;
      }
      text(' ');
      if (t.ran2 === 3) {
        text(
          "The girl wiggles her entire body as you fill her mouth with your hot jism, like she's trying to shake it out and finish this ordeal as quickly as possible. She gulps it all down like a pro, however, and looks up at you with a service-minded smile that is as cute as it is fake:",
        );
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          if (t.na === true) {
            text('(Cough) I… I need to… run to another customer but… please, Sir, lay here for a while and relax… ');
          } else {
            text("There we go. Thank you. I'll be in the other room if you need anything.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text(' ');
          if (t.na === true) {
            text('(Retch) I… I have ano… another customer coming up so… I need to leave. Thank you, Sir.');
          } else {
            text(
              'Mmmh… You taste really good, Sir. Now lay back and relax for a couple of minutes. And please close the door when you leave this room, okay?',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text('Mmh… ');
          if (s.masterage >= 45) {
            text("How kind of you to… bless me with your semen, Sir. I bet I'm not the first girl, though.");
          } else {
            text('I love the taste of a real man in my mouth. Thank you.');
          }
          text(" I have to go, but you're free to stay here for another half-hour if you want to.");
        }
        text(' ');
        if (t.ran === 4) {
          if (t.na === true) {
            text('(Retch) I… I need to go… Please close the door behind you…');
          } else {
            text("There… Okay. Just lay back and rest. I'll fetch some water for you, Sir.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Mmmh… I hope you're feeling satisfied now, Sir. That's it. I have to go. Feel free to relax here if you want to.",
          );
        }
        text(' ');
      });
      text('     ');
      s.npc.av42.semenswallowed += 4;
      text(' ');
      if (t.ran2 === 3 && s.npc.av42.oralxp <= 79) {
        html("<br><br> Tori's <strong>Oral experience (+1)</strong> has increased! ");
        s.npc.av42.oralxp += 1;
        text(' ');
      }
      text('   ');
    }
    text('   ');
    if (s.event === 2) {
      text('   ');
      if (t.ran2 === 1) {
        text(
          'The woman takes your load like an old-school vacuum cleaner; quickly and without any sign of discomfort and nausea. She jumps down from the bed and looks at you with a smiling face:',
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "The woman swallows your load like it's milk and looks up at you, smiling, while wiping some escaped spit away from her chin:",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text(
          'She has no trouble gulping down your surprisingly large load, which she swallows like a glass of water. The woman jumps down from the bed after massaging your belly for another 30 seconds and says calmly:',
        );
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "You're the best-tasting customer I've had today. (Fake smile). Now please make yourself comfortable. Leave whenever you want.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Mmh… That was nice, wasn’t it? Okay, I need to go. I have some other chores to attend to. There's a pitcher of water on the table if you're thirsty.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "(Cough) Now that's what I call a real man. (Smile) Okay, Sir, I need to go, but stay here for a couple of minutes and relax. Please.",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            'Now that was pleasant, wasn’t it? Okay, Sir, I need to go. But you can stay here and rest for as long as you want.',
          );
        }
        text(' ');
      });
      text('       ');
    }
    html('<br><br> Your <strong>Stamina points (+2)</strong> has increased!!   ');
    s.stampoints += 2;
    text('   ');
    s.hascummed = true;
    text(' ');
    s.cumbuild = 0;
    text(' ');
  }
  text('                 ');
  if (s.action14 === true && s.action14b !== true) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.ran3 = random(1, 3);
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text('  ');
    if (t.ran3 === 1) {
      show(s.crewword, '$crewword');
      text(" climb into one of Virax Springs' hot pools and let the soothing water embrace every part of your aching ");
      if (s.crew >= 1) {
        text('bodies');
      } else {
        text('body');
      }
      text('.');
    }
    text(' ');
    if (t.ran3 === 2) {
      show(s.crewword, '$crewword');
      text(
        " step into one of Virax Springs' three hot pools and let the water take you away on a voyage of tranquility.",
      );
    }
    text(' ');
    if (t.ran3 === 3) {
      show(s.crewword, '$crewword');
      text(
        ' step into the tranquil pools of Virax Springs and let the salty, mineral-rich waters embrace every part of your aching ',
      );
      if (s.crew >= 1) {
        text('bodies');
      } else {
        text('body');
      }
      text('. ');
    }
    html('<br><br>');
    if (t.gengirl !== undefined) {
      text(' ');
      el('strong', {}, () => {
        show(t.gengirl, '_gengirl');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          if (t.genaff <= 69) {
            text('This was really lovely. Thanks for taking me here.');
          } else {
            text('Oh, honey… This was great. I love it when you take me out to places like this.');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Mmh… So good… So warm… I'll never get used to this.");
        }
        text(' ');
        if (t.ran === 3) {
          text(' This is fantastic. I could be here all day. Thanks for letting me enjoy this. ');
        }
        text(' ');
        if (t.ran === 4) {
          text("Wow… Ikaanos can't get any better than this. We're at the absolute center of civilization right now.");
        }
        text(' ');
        if (t.ran === 5) {
          if (t.genaff <= 69) {
            text('Thank you Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(' for taking me here. This was… wonderful! (Smile)');
          } else {
            text('Oh I love you… This was perfect. Just what I needed.');
          }
          text(' ');
        }
        text(' ');
      });
      t.slavesaid = true;
      html('<br><br>');
    }
    text('   ');
    if (s.cslot1 >= 0 && s.cs1_girlid >= 1) {
      show(s.cs1_name, '$cs1_name');
      html("'s <strong>Happiness (+2)</strong> has increased! ");
      s.cs1_happiness += 2;
      html('<br><br>');
    }
    text(' ');
    if (s.cslot2 >= 0 && s.cs2_girlid >= 1) {
      show(s.cs2_name, '$cs2_name');
      html("'s <strong>Happiness (+2)</strong> has increased! ");
      s.cs2_happiness += 2;
      html('<br><br>');
    }
    text(' ');
    if (s.cslot3 >= 0 && s.cs3_girlid >= 1) {
      show(s.cs3_name, '$cs3_name');
      html("'s <strong>Happiness (+2)</strong> has increased! ");
      s.cs3_happiness += 2;
      html('<br><br>');
    }
    text(' ');
    if (s.cslot4 >= 0 && s.cs4_girlid >= 1) {
      show(s.cs4_name, '$cs4_name');
      html("'s <strong>Happiness (+2)</strong> has increased! ");
      s.cs4_happiness += 2;
      html('<br><br>');
    }
    text(' ');
    for (t.clean of values(s.npc)) {
      text(' ');
      if (t.clean.state >= 1 && t.clean.dayblock === 999 && t.clean.bondage <= 0) {
        text(' ');
        t.clean.hygiene = 70;
        text(' ');
        if (t.clean.whipmarks >= 2) {
          t.clean.whipmarks -= 2;
        }
        text(' ');
        if (t.clean.spankmarks >= 2) {
          t.clean.spankmarks -= 2;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.gemerc !== undefined) {
      text(' ');
      el('strong', {}, () => {
        show(t.genmerc, '_genmerc');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.slavesaid === true) {
          text(' ');
          if (t.ran === 1) {
            if (t.genaff <= 69) {
              text('Yeah, thank you so much boss. Really appreciate it.');
            } else {
              text("Haha, I wish I had a girl who'd say such things. You're a lucky man, boss.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text('No, ');
            show(t.gengirl, '_gengirl');
            text(" … Life can't get any better than this. ");
            if (s.merce1type === 2) {
              text("And daddy said I'd never be allowed to enter Crystal Hills. Haha!");
            }
          }
          text(' ');
          if (t.ran === 3) {
            text('Why don’t we claim this place as our new HQ? (Laughter)');
          }
          text(' ');
          if (t.ran === 4) {
            text("Nah, it's actually better up at Crystal Heights… That's where you buy all the girls…");
          }
          text(' ');
          if (t.ran === 5) {
            if (t.genaff <= 69) {
              text("Yeah, thanks boss. Sharing the same water as you… and your property. I'm grateful.");
            } else {
              text("You're a lucky girl, ");
              show(t.gengirl, '_gengirl');
              text(". Don't let go of this man here. (Laughter)");
            }
            text(' ');
          }
          html('<br><br>');
        }
        text('     ');
      });
      text(' ');
      t.slavesaid = true;
      text(' ');
    }
    text('             You');
    if (s.crew >= 1) {
      text(' and your followers');
    }
    html(
      ' have regained <strong>5 Health Points</strong>! <br><br> You have regained <strong>' +
        '6 Stamina points</strong>! ',
    );
    s.stampoints += 6;
    text(' ');
    s.masterhealth += 5;
    text(' ');
    s.masterfilth = 60;
    text(' ');
    if (s.cslot1 !== undefined) {
      s.cs1_health += 5;
      s.cs1_tempstamina += 6;
      text(' ');
    }
    text(' ');
    if (s.cslot2 !== undefined) {
      s.cs2_health += 5;
      s.cs2_tempstamina += 6;
      text(' ');
    }
    text(' ');
    if (s.cslot3 !== undefined) {
      s.cs3_health += 5;
      s.cs3_tempstamina += 6;
      text(' ');
    }
    text(' ');
    if (s.cslot4 !== undefined) {
      s.cs4_health += 5;
      s.cs4_tempstamina += 6;
      text(' ');
    }
    text(' ');
    include('CheckOut');
    text(' ');
  }
  text('  ');
}
