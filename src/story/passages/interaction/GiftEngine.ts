// Migrated from Twine passage "GiftEngine".
import { el, html, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'GiftEngine', tags: [] };

export default function p_GiftEngine() {
  s.descroll = random(1, 4);
  text(' ');
  s.descroll2 = random(1, 4);
  text(' ');
  s.descroll3 = random(1, 6);
  text(' ');
  s.descroll4 = random(1, 11);
  text(' ');
  if (s.giving === 3) {
    text(' ');
    s.gaveteddy += 1;
    text(' ');
    if (s.gaveteddy <= 1) {
      text('You give ');
      show(s.girlname, '$girlname');
      text(' a fluffy teddy bear, hoping ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text("'ll appreciate it.");
    } else {
      text(' You present a new teddy bear to ');
      show(s.girlname, '$girlname');
      text(', implying that one can never get too many friends. ');
    }
    html('<br><br>');
    if (s.agedays === 0) {
      html(
        ' <strong>You:</strong> <em>' +
          "Here you go. It's actually your birthday today, according to the records, so I thought you'd appreciate it (smile).</em>" +
          '<br><br>',
      );
    }
    text(' ');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    el('em', {}, () => {
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.masterlove >= 20 && s.scarefactor <= 1) {
          text(' ');
          if (s.agedays !== 0) {
            text(' ');
            if (s.descroll === 1) {
              text('Oww, thank you!');
            }
            text(' ');
            if (s.descroll === 2) {
              text("Thanks. That's sweet of you.");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Oh, nice. Thank you.');
            }
            text(' ');
            if (s.descroll === 4) {
              text('How cute. Thank you!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('Yeah, I guess it is. Thanks!');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Thanks. Sweet of you to remember.');
            }
            text(' ');
            if (s.descroll === 3) {
              text(' ');
              if (s.girlid === 1) {
                text(
                  'Oww, so cute! Mr. Robert used to give me fluffy animals too, and throw these birthday parties for me. How kind of you to remember. ',
                );
              } else {
                text(
                  "Haha, yeah, I remembered that myself yesterday when I went to bed. It's my special day today. How… Kind of you to remember.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 4) {
              if (s.girlid === 1) {
                text('Oh! This looks just like Mr. Rogers! Master Robert gave me him on my tenth birthday. Thank you!');
              } else {
                text('I appreciate the gesture. Thanks! ');
                show(s.girlname, '$girlname');
                text(' is getting older.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 2 || s.age >= 20) {
            text(' ');
            if (s.descroll2 === 1) {
              text(" But really... I'm a bit old for this. Don’t you think?");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(" By the way, are you serious? Don’t you think I'm a bit too old for this?");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(" Maybe I'll give it to a street kid outside. I think I'm too old to appreciate this.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(' Although I stopped playing with dolls and stuffed animals decades ago.');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text("It's… Cute. But don’t think this will make me forget what you've done.");
          }
          text(' ');
          if (s.descroll === 2) {
            text('Thanks. But don’t think you can comfort me with things. ');
            if (s.willpower >= 20) {
              text("You're still an asshole!");
            } else {
              text("You've been very bad to me.");
            }
          }
          text(' ');
          if (s.descroll === 3) {
            if (s.willpower >= 30) {
              text("Thanks, asshole. But it won't change how I feel about you.");
            } else {
              text(
                "Haha, you can't gain my affection by just giving me stuff. You have to prove it. And you've been terrible at it so far.",
              );
            }
          }
          text(' ');
          if (s.descroll === 4) {
            if (s.body <= 1) {
              text("Thanks… I… I guess it will give me some comfort. But you've still been a very bad guy!");
            } else {
              text('You think this will make me feel better? ');
              if (s.scarefactor <= 3) {
                text("We'll see. Thanks. I guess.");
              } else {
                text('Fucking asshole…');
              }
            }
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.descroll === 1) {
          text('Thank you ');
          show(s.callname, '$callname');
          text(' for giving me such a nice present. It will remind me of you when I need comfort.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Oww, ');
          show(s.callname, '$callname');
          text(' is too kind. ');
          if (s.scarefactor >= 3 || s.masterlove <= 5) {
            text("This teddy bear will give some comfort after next time you've abused me.");
          }
        }
        text(' ');
        if (s.descroll === 3) {
          if (s.body <= 1) {
            text('Ooh… ');
            show(s.callname, '$callname');
            text(
              ". Your little slave is so grateful for this. I'll play with it tonight. If you don’t want me to play with your cock first?",
            );
          } else {
            text("You've made your slave happy, ");
            show(s.callname, '$callname');
            text('. Thank you for your gift.');
          }
        }
        text(' ');
        if (s.descroll === 4) {
          if (s.masterlove <= 5 || s.scarefactor >= 3) {
            text("Thank you. I'll hold this teddy bear really tight next time you brutalize me, ");
            show(s.callname, '$callname');
            text('.');
          } else {
            text('You know how to make your slaves happy, ');
            show(s.callname, '$callname');
            text('. Thank you.');
          }
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.gaveteddy === 1 && s.agedays !== 0) {
      text(' The generous gift has increased ');
      show(s.girlnames, '$girlnames');
      text(' ');
      el('strong', {}, () => {
        text('Happiness (+');
        if (s.traitmat <= 74) {
          text('3');
        } else {
          text('4');
        }
        text(')');
      });
      html(' <strong>and Affection (+1)</strong> toward you');
      if (s.scarefactor >= 2 || s.masterlove <= 10) {
        text(', despite your recent behavior');
      }
      text('. ');
      if (s.traitmat <= 74) {
        s.happiness += 3;
      } else {
        s.happiness += 4;
      }
      s.masterlove += 1;
      if (s.scarefactor >= 6) {
        s.scarefactor -= 2;
      }
      text(' ');
    }
    text(' ');
    if (s.gaveteddy >= 2) {
      text(' ');
      show(s.girlname, '$girlname');
      html(' adds another teddy bear to her collection of stuffed animals.<br><br>');
      if (s.descroll === 4 && s.agedays !== 0) {
        text(' Your gift has raised her ');
        el('strong', {}, () => {
          text('Happiness (+');
          if (s.traitmat <= 74) {
            text('1');
          } else {
            text('2');
          }
          text(')');
        });
        text('! ');
        if (s.traitmat <= 74) {
          s.happiness += 1;
        } else {
          s.happiness += 2;
        }
        text(' ');
      } else {
        text(' ');
        if (s.agedays !== 0) {
          html(' Unfortunately, your gift fails to raise her <strong>Happiness</strong> this time. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.agedays === 0) {
      text(' The fact that your remembered ');
      show(s.girlnames, '$girlnames');
      html(
        " birthday means a lot to her. The girl's <strong>Happiness (+8)</strong> and <strong>" +
          'Affection (+4)</strong> toward you have increased! ',
      );
      s.masterlove += 4;
      text(' ');
      s.happiness += 8;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.giving === 4) {
    text(' You give ');
    show(s.girlname, '$girlname');
    html(
      " a piece of jewelry. It looks cheap, like any common market trinket, but you're hoping she'll appreciate it anyway.  <br>" +
        '<br>',
    );
    if (s.agedays === 0) {
      text(' ');
      t.ran = random(1, 4);
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Something simple for a not-so-simple lady. Here you go. Happy birthday!');
        }
        text(' ');
        if (t.ran === 2) {
          text("I hope you'll appreciate this. It's a very special day after all!");
        }
        text(' ');
        if (t.ran === 3) {
          text('Happy birthday, ');
          show(s.girlname, '$girlname');
          text("! Here's a gift for you. My budget is a bit tight, but it's the thought that counts, right (smile)?");
        }
        text(' ');
        if (t.ran === 4) {
          text('I hope this… Oops… Damn, the twine broke. Let me fix it. Here you go. Happy birthday!');
        }
        text(' ');
      });
      html('<br><br>');
    }
    text(' ');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    el('em', {}, () => {
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.masterlove >= 20 && s.scarefactor <= 1) {
          text(' ');
          if (s.girlid !== 2 && s.girlid !== 4) {
            text(' ');
            if (s.descroll === 1) {
              text('Oww, thank you! ');
              if (s.agedays === 0) {
                text("It'll make me… remember this special day.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 2) {
              text("Thank you. It's… Nice… ");
              if (s.agedays === 0) {
                text('But I don’t need a lot of gifts on my birthday. ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              text("Thank you. I… I'll wear it sometime. I promise.");
            }
            text(' ');
            if (s.descroll === 4) {
              text("You're sweet. Thank you. It's the thought that counts.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 2) {
            text(' ');
            if (s.descroll2 === 1) {
              text("Haha, what's this? A plastic pearl? You're funny. Thank you. ");
              if (s.agedays === 0) {
                text('Woho. Getting rich on my own birthday. Haha…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "I've robbed caravans filled with gold before I even got boobs. And you want to give me this? Haha, you're so funny. ",
              );
              if (s.agedays === 0) {
                text('Thanks for remembering my special day, however! Booze tonight I guess?');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Haha, thanks. But I'm not a twelve-year-old, okay? ");
              if (s.masterlove <= 74) {
                text("You'll never win my heart by giving me knick-knacks like this.");
              } else {
                text('But I like your devotion to me, dear.');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "Haha, what? I'd appreciate a fucking clit ring more than this crap. But… Thanks. I guess it's the thought that counts.",
              );
            }
            text(' ');
            s.cheapgirl2 = true;
            text(' ');
          }
          text(' ');
          if (s.girlid === 4) {
            text(' ');
            if (s.descroll === 1) {
              text(
                'Thank you. Now don’t get me wrong here but… One merchant talking to another… This is perhaps something a child would appreciate. Not a grown woman. ',
              );
              s.descroll3 = 3;
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "Thanks. But you should see the jewelry we make in New Eden. Much better than this… earthly knick-knacks that you sell in Ikaanos. Don’t get me wrong. I'm still… grateful. ",
              );
              if (s.agedays === 0) {
                text("I'm happy you remembered my special day and all that.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "I hope you didn’t pay too much for this. Look. It's gold plated… No, haha, it's just paint, I can peel it off here, look. But… I'm it's still nice! Don’t get me wrong.",
              );
            }
            text(' ');
            if (s.descroll === 4) {
              text('Well, thank you, I guess. ');
              if (s.agedays === 0) {
                text('How kind of you to remember my special day.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('Don’t think you can make up for what you did by giving me an ugly gimcrack! Leave me alone!');
          }
          text(' ');
          if (s.descroll === 2) {
            text("Well, thanks. But it won't change anything. I'm still very mad at you. ");
            if (s.agedays === 0) {
              text("You'll have to throw a 100,000 dollar birthday party if you want so much as a smile from me.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text("Thanks, but… This gimcrack won't change a thing, just so you know.");
          }
          text(' ');
          if (s.descroll === 4) {
            text("I hope you'll act more like this in the future. Being kind. And not an asshole.");
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.descroll === 1) {
          text("I'm soo grateful. This is sooo nice, ");
          show(s.callname, '$callname');
          text('. ');
          if (s.agedays === 0) {
            text('Thanks for remembering my special day.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          if (s.scarefactor >= 2) {
            text('I… I hope that this is a sign that you like me, ');
            show(s.callname, '$callname');
            text(". I know I've been bad before, since you've punished me. Thank you so much.");
          } else {
            text("You're the best, ");
            show(s.callname, '$callname');
            text('. Thank you!');
          }
          text(' ');
          if (s.agedays === 0) {
            text("You're slave is also very thankful that you remembered her very special day.");
          }
          text('  ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('I don’t know what to say, ');
          show(s.callname, '$callname');
          text(". I'm really grateful! ");
          if (s.whipmarks >= 3) {
            text('It almost makes the pain in my ass go away.');
          }
        }
        text(' ');
        if (s.descroll === 4) {
          if (s.scarefactor >= 2 && s.whipmarks >= 4) {
            text("Is this a token of appreciation after you whipped my butt? I'm grateful if that is so, ");
            show(s.callname, '$callname');
            text('.');
          } else {
            text("You're the best master any girl could have. Thank you.");
          }
          text(' ');
          if (s.agedays === 0) {
            text("But you don’t have to celebrate me. I'm the one who should… care for you… Always.");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.descroll3 >= 6) {
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.scarefactor >= 2 || s.masterlove <= 19) {
          html(
            'The girl appreciates the gift in some way, however, despite her scornful words. Her <strong>' +
              'Affection (+1)</strong> for you have slightly increased.',
          );
          s.masterlove += 1;
        } else {
          html('The girl appreciates your gift, which raises her <strong>Affection (+1)</strong> for you and ');
          el('strong', {}, () => {
            text('Happiness (');
            if (s.traitmat <= 74) {
              text('1');
            } else {
              text('2');
            }
            text(')');
          });
          text(' by a small degree.');
          s.masterlove += 1;
          text(' ');
          if (s.traitmat <= 74) {
            s.happiness += 1;
          } else {
            s.happiness += 2;
          }
          text(' ');
        }
        text(' ');
      } else {
        text('   ');
        if (s.scarefactor >= 2 || s.masterlove <= 19) {
          html(
            'The girl seems very appreciative of her gift. However, the falseness in her smile and the gleaming hatred in her eyes tell you what she really thinks about you. The generosity displayed by her master has however increased her <strong>' +
              'Happiness (+1)</strong> by a small degree.',
          );
          s.happiness += 1;
        } else {
          html(
            'The girl sincerely appreciates your gift, which raises her <strong>Affection (+1)</strong>' +
              ' for you and her ',
          );
          el('strong', {}, () => {
            text('Happiness (+');
            if (s.traitmat <= 74) {
              text('1');
            } else {
              text('2');
            }
            text(')');
          });
          text(' by a small degree.');
          s.masterlove += 1;
          if (s.traitmat <= 74) {
            s.happiness += 1;
          } else {
            s.happiness += 2;
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.willpower >= 5) {
        text("There's not a hint of appreciation from the girl.");
      } else {
        text("There's not a hint of real appreciation from the girl, despite her grateful words.");
      }
      text(' ');
      if (s.masterlove <= 19 || s.scarefactor >= 2) {
        text("It's too difficult breaking through the veil of anger currently surrounding her feelings for you.");
      } else {
        text("She's obviously been spoiled in her earlier life");
      }
      text('. ');
    }
    text('  ');
  }
  text(' ');
  if (s.giving === 5) {
    text(' You give ');
    show(s.girlname, '$girlname');
    html(" a fine piece of jewelry that'll be the envy of all other girls on the street.  <br><br>");
    if (s.agedays === 0) {
      text(' ');
      t.ran = random(1, 4);
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('And now… Happy birthday, ');
          show(s.girlname, '$girlname');
          text("! It's your special day today!");
        }
        text(' ');
        if (t.ran === 2) {
          text('Here you go, ');
          show(s.girlname, '$girlname');
          text('. Happy birthday!');
        }
        text(' ');
        if (t.ran === 3) {
          text('And this is for you, my special girl. Happy birthday!');
        }
        text(' ');
        if (t.ran === 4) {
          text('This is for you, my own little birthday princess. ');
          if (s.age >= 25) {
            text('Or should I say queen? Haha!');
          }
        }
        text(' ');
      });
      html('<br><br>');
    }
    text(' ');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    el('em', {}, () => {
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.masterlove >= 20 && s.scarefactor <= 1) {
          text(' ');
          if (s.girlid !== 2 && s.girlid !== 4) {
            text(' ');
            if (s.descroll === 1) {
              text('Wow this… This is marvelous! Thank you!');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Thanks! I don’t know what to say. This must be worth a small fortune! ');
              if (s.agedays === 0) {
                text('And thank you for remembering my day and all. ');
                if (s.daysa <= 3) {
                  text('Makes me feel welcomed here… To this new place.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Wow, where did you get this? I love it! ');
              if (s.masterlove >= 60 && s.scarefactor <= 0 && s.age >= 18 && t.mychild !== true) {
                text('How about I wear this when I blow your cock later? (smiling) That sounds nice? ');
                if (s.agedays === 0) {
                  text('A little birthday present for you as well.');
                }
                text(' ');
                s.promisedoral = true;
                t.oralinfo = true;
                text(' ');
              }
            }
            text(' ');
            if (s.descroll === 4) {
              text("How did you come by this? I'll feel like a spheremaster's wife wearing it! Thank you so much! ");
              if (s.agedays === 0) {
                text('And thanks for remembering my special day. ');
                if (s.daysa <= 3) {
                  text('A really welcoming gesture from my new household (smile).');
                }
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 2) {
            text(' ');
            if (s.cheapgirl2 === true) {
              text(' ');
              if (s.descroll === 1) {
                text("That's more like it. Now we're talking. Thank you for giving me the appreciation I deserve.");
              }
              text(' ');
              if (s.descroll === 2) {
                text("Yeah, now we're talking! Thank you, kind sir! (Smile) I love it.");
              }
              text(' ');
              if (s.descroll === 3) {
                text("Nice. This is real gold. I'm glad you've learned what I appreciate. ");
                if (s.agedays === 0) {
                  text('Especially for a day like this.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 4) {
                text("Now this is much better. You're learning. (Smile) ");
                if (s.agedays === 0) {
                  text('I wonder what you got planned later tonight…');
                }
                text(' ');
              }
              text(' ');
              delete s.cheapgirl2;
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text('You don’t tame this girl so easily, but this almost makes me cry. Thank you.');
              }
              text(' ');
              if (s.descroll === 2) {
                text('This is something a girl like me should wear. ');
                if (s.liveroom <= 1) {
                  text("It'll liven up that ugly living room of yours, eh? (Smile)");
                } else {
                  text("I'll dazzle everyone when we walk past Hamilton square.");
                }
              }
              text(' ');
              if (s.descroll === 3) {
                text('No way! You got me this? Nice. Almost as beautiful as me.');
              }
              text(' ');
              if (s.descroll === 4) {
                text("You want something from me? (Smile) That's why you're giving me this? Well, it's a good start.");
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 4) {
            text(' ');
            if (s.descroll === 1) {
              text('Wow, I notice a fine piece of jewelry when I see one. Thank you! ');
              if (s.agedays === 0) {
                text("This girl's getting older and older I guess… Haha…");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 2) {
              text("This is a really special piece of jewelry. Thank you. That's very kind. ");
              if (s.agedays === 0) {
                text('And thank you for remembering my special day.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "Wow, you're really kind giving me this. It almost looks like it's Davidian made. Interesting patterns.",
              );
            }
            text(' ');
            if (s.descroll === 4) {
              if (s.masterlove >= 40 && s.scarefactor <= 0) {
                text(
                  "Ehm, this is wow… You've just earned something special too (smiling). How about… I blow you later? (blushing and smiling) That sounds nice? ",
                );
                s.promisedoral = true;
                t.oralinfo = true;
                text(' ');
              } else {
                text('You really know how to please a girl! This is a very special type of jewelry. Thank you!');
              }
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text("Wow… It's really nice. But you've not been kind to me. I hope things will change.");
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "(long silence) What… What do you mean by this? To say you're sorry? Well… I'm dazzled, but I'm still mad at you.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "Is this a way of telling me you're sorry? Well, it doesn’t work that way… (long silence) Perhaps only a little… Thank you.",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text("Thanks. I'll accept it. But I'm still a bit mad at you.");
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.scarefactor >= 3 || s.masterlove <= 5) {
          text(' ');
          if (s.descroll === 1) {
            text("I… I'm grateful for your… kindness…");
          }
          text(' ');
          if (s.descroll === 2) {
            text('Your slave is… very… happy for your gift, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll === 3) {
            text("I'm glad you… appreciate your slave, ");
            show(s.callname, '$callname');
            text('. This will be nice to wear… Next time you fuck me.');
          }
          text(' ');
          if (s.descroll === 4) {
            text("I'm… I'm very happy for your gift, ");
            show(s.callname, '$callname');
            text(". I'll wear this next time you choke me with your cock.");
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('You know how to make a slave really happy! Thank you!');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text(". You're the best. My mouth is ready to serve you anytime. ");
            s.promisedoral = true;
            t.oralinfo = true;
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text("You're fantastic, ");
            show(s.callname, '$callname');
            text(". I love you! Just say the word and I'll wrap my little mouth around your cock.");
            s.promisedoral = true;
            t.oralinfo = true;
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text("You're the best, ");
            show(s.callname, '$callname');
            text('. Just tell me what you want in return. You want me to take your cock in my mouth later tonight? ');
            s.promisedoral = true;
            t.oralinfo = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    if (s.masterlove <= 79) {
      html('<br><br> The generous gift has increased ');
      show(s.girlnames, '$girlnames');
      text(' ');
      el('strong', {}, () => {
        text('Happiness (+');
        if (s.traitmat <= 74) {
          text('1');
        } else {
          text('2');
        }
        text(')');
      });
      html(' and <strong>Affection (+1)</strong> toward you');
      if (s.scarefactor >= 2 || s.masterlove <= 10) {
        text(", despite that you've behaved badly");
      }
      text('. ');
      if (s.traitmat <= 74) {
        s.happiness += 1;
      } else {
        s.happiness += 2;
      }
      text(' ');
      if (s.masterlove <= 72) {
        s.masterlove += 1;
      }
      text(' ');
      if (s.descroll3 === 5) {
        s.masterlove += 1;
        s.happiness += 1;
      }
      text(' ');
      if (s.masterlove <= 39 && s.scarefactor <= 0) {
        s.masterlove += 1;
      }
      text(' ');
      if (s.scarefactor >= 4) {
        s.scarefactor -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.agedays === 0 && s.masterlove <= 99) {
      html(
        '<br><br> The fact that you remembered her birthday further increases her <strong>' +
          'Affection (+1)</strong>! ',
      );
      s.masterlove += 1;
      text(' ');
    }
    text(' ');
    if (t.oralinfo === true && s.age >= 18 && t.mychild !== true) {
      html('<br><br><strong>Special bonus activated!</strong> ');
      show(s.girlname, '$girlname');
      text(' is much easier to persuade into having oral sex for the rest of the day. ');
    }
    text(' ');
  }
  text(' ');
  if (s.treattime === true) {
    text(' ');
    s.descroll = random(1, 7);
    text(' ');
    if (s.giving === 0) {
      text(' What kind of treat do you want to offer ');
      show(s.girlname, '$girlname');
      text('? ');
      if (s.ownchoco <= 0 && s.owncandybowl <= 0) {
        html("<br><br><b><em>You're out of candy. Visit the market if you want to stock up on sweets.</em></b>");
      }
      html('<br><br><b><em>Note! Overeating might cause unwanted weight gain.</em></b> ');
    }
    text(' ');
    if (s.hunger <= 99) {
      text(' ');
      if (s.giving === 1) {
        text(' You give ');
        show(s.girlname, '$girlname');
        html(' a nice chocolate bar. <br><br>');
        if (s.agedays === 0) {
          text(' ');
          t.ran = random(1, 4);
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.sex === 1) {
              text(' Here you go, buddy. Happy-fucking-birthday (laughter)! ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('Here, eat this. And happy birthday!');
              }
              text(' ');
              if (t.ran === 2) {
                text('A birthday girl should eat how much chocolate as she wants!');
              }
              text(' ');
              if (t.ran === 3) {
                text('This is for my birthday ');
                if (t.npc.sex === 0) {
                  text('girl');
                } else {
                  text('friend. Enjoy, brother');
                }
                text('. Assembly made! Good stuff.');
              }
              text(' ');
              if (t.ran === 4) {
                text('Here, eat this. Another year on Raana. You sure deserve it. Haha!');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
        }
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        el('em', {}, () => {
          text(' ');
          if (s.masterlove >= 10 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll === 1) {
              if (t.sex === 0) {
                text('Thanks. Just what I wanted!');
              } else {
                text('Ehm. Thank you, ');
                if (t.npc.status === 9) {
                  text('dad');
                } else {
                  text('brother');
                }
                text('.');
              }
            }
            text(' ');
            if (s.descroll === 2) {
              if (t.sex === 0 || s.willpower <= 19) {
                text("Ohh… you're very generous. Thank you.");
              } else {
                text("What's the meaning with this? Thanks, I guess.");
              }
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.girlid === 2) {
                text("Haha, you wanna make me fat so I won't run away? (Smiles) Thanks.");
              } else {
                text('Much appreciated. Thank you!');
              }
              text(' ');
              if (s.girlid === 359) {
                text('We used to eat unhealthy amounts of these at the republic palace.');
              }
            }
            text(' ');
            if (s.descroll === 4) {
              if (s.girlid === 2) {
                text("Mmmh… You never know what those factory grunts have put into these. But I'll eat it anyway…");
              } else {
                text("Nice. Factory-crafted candy. I love 'em!");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 5) {
              text("Ow, nice. Thanks. Chocolate's expensive stuff!");
            }
            text(' ');
            if (s.descroll === 6) {
              text('Awesome, thanks.');
            }
            text(' ');
            if (s.descroll === 7) {
              if (s.girlid === 8) {
                text("I don’t know if this is so good for my voice. But I'll take it anyway. Thanks.");
              } else {
                text('Much appreciated. Thanks.');
              }
            }
            text(' ');
          } else {
            text(' ');
            if (s.willpower >= 5) {
              text(' ');
              if (s.descroll === 1) {
                text("Thank you… But don’t think I'll forget what you've done to me just because you give me candy.");
              }
              text(' ');
              if (s.descroll === 2) {
                text('Oh… You decided to be nice for a change? Thanks, I guess. ');
                if (t.npc.sex === 0) {
                  text('A girl should never turn down a treat like this.');
                }
              }
              text(' ');
              if (s.descroll === 3) {
                text('Just so you know, this piece of candy will not make me forget what you did to me, okay? ');
                if (s.whipmarks >= 3) {
                  text('My ass is still red!');
                }
              }
              text(' ');
              if (s.descroll === 4) {
                if (s.whipmarks >= 3) {
                  text("Don’t think this will take away the lashes on my butt. I'll eat it. Because I deserve it.");
                } else {
                  text("Jikes, you bein' nice for a change? Thanks.");
                }
              }
              text(' ');
              if (s.descroll === 5) {
                text(' ');
                if (s.girlid === 9) {
                  text("Alright. But don’t think I'll forget anything, Gilipollas!");
                } else {
                  text("Thanks. But this will not magically remove the fact that I'm still mad at you.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.girlid === 7) {
                  text("I'll take that. Thanks… I'll eat it in peace somewhere else.");
                } else {
                  text('Yeah. Okay. Thanks. See you later.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 7) {
                if (s.girlid === 4) {
                  text("Hmm… This is factory chocolate. Not the real stuff. But okay, I'll take it.");
                } else {
                  text(
                    "Don’t think this changes the fact that I'm still mad at you. Thanks. I'll have this in the guestroom. ",
                  );
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text('Thank you… kind sir… I appreciate… your kindness.');
              }
              text(' ');
              if (s.descroll === 2) {
                text("I'll… I'll eat some of it. I don’t wanna disappoint you by becoming fat.");
              }
              text(' ');
              if (s.descroll === 3) {
                text('I… I can eat a small part of it. I don’t want you to be disappointed if I become too fat.');
              }
              text(' ');
              if (s.descroll === 4) {
                text("Thank you… I'm… glad you appreciate what I'm doing.");
              }
              text(' ');
              if (s.descroll === 5) {
                text('You are… too kind. Thank you.');
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.girlid === 1) {
                  text(
                    "Thank you. I'll take half now and save the rest for later. My body's too small to take all of it.",
                  );
                } else {
                  text('Your kindness is… divine, ');
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 7) {
                if (s.girlid === 8) {
                  text('What… Have I done to deserve this, kind sir? Thank you.');
                } else {
                  text('I graciously accept your gift, ');
                  show(s.callname, '$callname');
                  text('. Much thanks.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br> Your ');
        show(t.callit, '_callit');
        html("'s <strong>Hunger (-10)</strong> has decreased. ");
        s.ownchoco -= 1;
        text(' ');
        s.hunger += 10;
        text(' ');
        if (s.descroll4 <= 2 && s.happiness <= 39) {
          text(' Your gift has also increased ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' ');
          el('strong', {}, () => {
            text('Happiness (+');
            if (s.traitmat <= 74) {
              text('1');
            } else {
              text('2');
            }
            text(')');
          });
          text('! ');
          if (s.traitmat <= 74) {
            s.happiness += 1;
          } else {
            s.happiness += 2;
          }
          text(' ');
        }
        text(' ');
        if (s.hunger >= 100) {
          s.aw += 1;
        }
        text(' ');
        t.ran = random(1, 4);
        text(' ');
        if (s.masterlove <= 39 && t.ran === 2) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection (+1)</strong> toward you has increased! ');
          s.masterlove += 1;
          text(' ');
        }
        text(' ');
        if (s.traitoralfix >= 5 && s.masterlove <= 69 && t.ran === 1) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Oral fixation</strong> has also increased her <strong>Affection (+1)</strong> toward you! ');
          s.masterlove += 1;
          text(' ');
        }
        text(' ');
        if (s.traitsweet >= 75 && s.masterlove <= 69 && t.ran === 2) {
          html('<br><br> Your ');
          show(t.callit, '_callit');
          html(
            "'s <strong>Sweet tooth trait</strong> adds an additional <strong>Affection (+1)</strong>" +
              ' and <strong>Happiness (+1)</strong> boost! ',
          );
          s.masterlove += 1;
          text(' ');
          s.happiness += 1;
          text(' ');
        }
        text(' ');
        delete s.treattime;
        text(' ');
      }
      text(' ');
      if (s.giving === 2) {
        text(' You give ');
        show(s.girlname, '$girlname');
        text(' a bowl filled with various sweets and chocolate pralines. ');
        if (s.agedays === 0) {
          html('<br><br>');
          t.ran = random(1, 4);
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Here. Eat away, birthday ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text('! This is your day.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Here you go. Happy birthday!');
            }
            text(' ');
            if (t.ran === 3) {
              text('This is for you, on this very special day. Happy birthday!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Another year on Raana. This is for you! Happy birthday!');
            }
            text(' ');
          });
          html('<br><br>');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        el('em', {}, () => {
          text(' ');
          if (s.masterlove >= 10 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll === 1) {
              text('Ah… Nice. This will make my day. ');
              if (s.agedays === 0) {
                text('A very special day!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Oh, you bought me my favorites. Thank you. ');
              if (s.agedays === 0) {
                text('And thank you for remembering.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.girlid === 1) {
                text("You're just like Master Robert. He gave me candy all the time. Thank you. ");
                if (s.agedays === 0) {
                  text(
                    "And you should see the cakes he gave me on my birthdays. Wow. I'm still surprised I could remain so thin.",
                  );
                }
                text(' ');
              } else {
                text('Appreciate it. Thank you!');
              }
            }
            text(' ');
            if (s.descroll === 4) {
              text("I'm gonna be so fat when I'm done with this.");
            }
            text(' ');
            if (s.descroll === 5) {
              text("Wow, you really do like your servants chubby, don't you? (Smiles). Thanks!");
            }
            text(' ');
            if (s.descroll === 6) {
              if (s.girlid === 10) {
                text('Thank you. The masters at the prison camp never gave me stuff like this. Hard to get used to. ');
                if (s.agedays === 0) {
                  text('And they certainly never celebrated my birthdays. ');
                }
                text(' ');
              } else {
                text('Wow, so much to choose from. Thanks!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 7) {
              text('This is… Wow. Thanks!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.willpower >= 5) {
              text(' ');
              if (s.descroll === 1) {
                text("Thank you… But it will only take away a small part of the badness you've done to me.");
              }
              text(' ');
              if (s.descroll === 2) {
                if (s.whipmarks >= 5) {
                  text('Thanks. I deserve it. I can barely walk from all the lashes on my butt.');
                } else {
                  text('Jikes, are you kind all of a sudden? Never saw it coming.');
                }
              }
              text(' ');
              if (s.descroll === 3) {
                text("Very kind of you. I deserve it. You've acted like a real asshole.");
              }
              text(' ');
              if (s.descroll === 4) {
                text("What is this? Alright, I'll take it, but it doesn’t mean we're friends.");
              }
              text(' ');
              if (s.descroll === 5) {
                text('Okay. One step in the right direction at least.');
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.girlid === 9) {
                  text('Hey, mister. Don’t think this will put anything right. You still owe me, okay.');
                } else {
                  text("Wonderful. But it won't change things, okay. You have to do more than this.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 7) {
                text("What's this? A peace offering? I'll take it. But you'll have to do better.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'Thank you… kind sir. Know that I will not eat all of it. I don’t wanna get fat and disappoint you.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text("I'm so grateful, ");
                show(s.callname, '$callname');
                text('. You are… You are so kind… so kind to me.');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Thank you for this, ');
                show(s.callname, '$callname');
                text(". I hope you're happy with your slave.");
              }
              text(' ');
              if (s.descroll === 4) {
                text("Thank you, kind sir. I'm grateful.");
              }
              text(' ');
              if (s.descroll === 5) {
                text('Your humble servant thanks you… again for your kindness sir.');
              }
              text(' ');
              if (s.descroll === 6) {
                if (s.girlid === 2) {
                  text('Thank… You, ');
                  show(s.callname, '$callname');
                  text('. I am… so grateful.');
                } else {
                  text('I don’t know what to… say. Do I deserve this?');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 7) {
                text('You are… most kind. Thanks.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        text(' hunger has decreased. ');
        s.owncandybowl -= 1;
        text(' ');
        s.hunger += 20;
        text(' ');
        if (s.descroll4 <= 3 && s.happiness <= 49) {
          text(' Your sweet gift has also increased ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text('  ');
          el('strong', {}, () => {
            text('Happiness (+');
            if (s.traitmat <= 74) {
              text('1');
            } else {
              text('2');
            }
            text(')!');
          });
          text(' ');
          if (s.traitmat <= 74) {
            s.happiness += 1;
          } else {
            s.happiness += 2;
          }
          text(' ');
        }
        text(' ');
        if (s.hunger >= 100) {
          s.aw += 1;
        }
        text(' ');
        t.ran = random(1, 4);
        text(' ');
        if (t.ran <= 2 && t.npc.happiness <= 19) {
          html('<br><br><strong>Depressed effect!</strong><br> Your gift has managed to lift ');
          show(s.girlnames, '$girlnames');
          html(' from her bad mood by a small degree. Her <strong>Happiness (+2)</strong> has increased! ');
          s.happiness += 2;
          text(' ');
        }
        text(' ');
        if (s.traitoralfix >= 5 && s.masterlove <= 79 && t.ran <= 2) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Oral fixation</strong> has also increased ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>Affection (+1)</strong> toward you! ');
          s.masterlove += 1;
          text(' ');
        }
        text(' ');
        if (s.traitsweet >= 75 && s.masterlove <= 69 && t.ran === 4) {
          html('<br><br> Your ');
          show(t.callit, '_callit');
          html(
            "'s <strong>Sweet tooth trait</strong> adds an additional <strong>Affection (+1)</strong>" +
              ' and <strong>Happiness (+1)</strong> boost! ',
          );
          s.masterlove += 1;
          text(' ');
          s.happiness += 1;
          text(' ');
        }
        text(' ');
        delete s.treattime;
        text(' ');
      }
      text(' ');
      if (s.latentgift === 1 && s.giving >= 1) {
        html('<br><br><b>Promise fulfilled!</b><br><br>');
        if (s.descroll4 !== 2) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' is happy about ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' much-deserved treat. ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' affection for you remains unchanged, but you avoid making ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' angry due to an unkept agreement.  ');
        } else {
          text(' Your ');
          show(t.callit, '_callit');
          html("'s <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong> toward you have increased! ");
          s.happiness += 2;
          s.masterlove += 1;
          text(' ');
        }
        text('  ');
        s.latentgift = 0;
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.hunger >= 100) {
      t.ran = random(1, 7);
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(' is full!');
        });
      });
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("No more, okay. I'm satisfied.");
        }
        text(' ');
        if (t.ran === 2) {
          text('That was one piece too many.');
        }
        text(' ');
        if (t.ran === 3) {
          text('No more… ');
          if (t.sex === 0) {
            text("I'm gonna get fat.");
          } else {
            text('Thanks, brother.');
          }
          text(" That's enough.");
        }
        text(' ');
        if (t.ran === 4) {
          text("That's enough, I feel like a fat charuck. ");
          if (t.sex === 0) {
          } else {
            text("I won't have any chance with the pretty ladies if I continue eating like this.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text('Oow… ');
          if (s.willpower >= 5) {
            text('Fuck. This is too much.');
          } else {
            text('Your servant cannot eat anymore. Please, ');
            show(s.callname, '$callname');
            text(". I'm satisfied.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 6) {
          if (s.girlid === 3) {
            text("Thank you, but I've had enough. But I'll remember your generosity.");
          } else {
            text("No, I'm full. I've had enough…");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 7) {
          if (s.willpower >= 5) {
            text("Shit… I'm gonna blow up.");
          } else {
            text("I… I'm stuffed, ");
            show(s.callname, '$callname');
            text('. Thank you so much.');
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
  if (s.giving === 6) {
    text(' You supply ');
    show(s.girlname, '$girlname');
    text(' with some food that you hastily prepare in your kitchen. ');
    if (s.hunger <= 9) {
      html('<br><br>Your ');
      show(t.callit, '_callit');
      text(' is very hungry and eats all of it in a matter of minutes. ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    el('em', {}, () => {
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.masterlove >= 15 && s.scarefactor <= 1) {
          text(' ');
          if (s.descroll === 1) {
            text('Thanks. What is that? Fish? Nice.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Aah… I love these. Thanks.');
          }
          text(' ');
          if (s.descroll === 3) {
            text('A bit too spicy but good enough for me. Thanks.');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Yummy. Saucy and milky. Just as I want it.');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('Mmh… Can I be left alone now? ');
            if (s.scarefactor >= 4) {
              text('I don’t want you near me!');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 2) {
            if (s.happiness >= 10) {
              text("I'm gonna take this in my room, okay?");
            } else {
              if (s.willpower >= 5) {
                text("That's… the least you can do… Asshole…");
              } else {
                text('Thank… Thank… you for… providing for your sick and injured slave, ');
                show(s.callname, '$callname');
                text('… Can I eat in private, please?');
              }
            }
          }
          text(' ');
          if (s.descroll === 3) {
            text('Please, can I eat alone?  ');
            if (s.scarefactor >= 4) {
              text('Your presence makes me sick.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Ehm, okay... Thanks… ');
            if (s.scarefactor >= 4 && s.willpower >= 5) {
              text(
                "But… But you don’t deserve a thank you, after what you've done to me. Please, just leave me alone now, okay?",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.descroll === 1) {
          text('Oww, so delicious, ');
          show(s.callname, '$callname');
          text(". You're the best cook in the world.");
        }
        text(' ');
        if (s.descroll === 2) {
          text('It smells so nice. Thank you.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Looks delicious, ');
          show(s.callname, '$callname');
          text('. How kind of you.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Thank you, ');
          show(s.callname, '$callname');
          text('. You really care for your subjects.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    s.hunger += 35;
    text(' ');
    if (s.hunger <= 35) {
      s.hunger = 35;
    }
    text(' ');
  }
  text(' ');
  if (s.giving === 7) {
    text(' ');
    t.ranja = random(1, 3);
    text(' You present ');
    show(s.girlname, '$girlname');
    html(" with a nice bouquet of Raikan's beautiful imperial flowers.  <br><br>");
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.willpower <= 4) {
        text(' ');
        if (s.descroll === 1) {
          text('Oh, thank you, Sir. I don’t deserve this!');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Wow. Are these for me? ');
          if (s.hwife >= 1) {
            text("I thought you'd bought hem for Mrs. ");
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' Thank you!');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You are most kind. ');
          show(s.callname, '$callname');
          text('. Thank you.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Your simple slave is not worth this. But thanks!');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.masterlove <= 19 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll === 1) {
            text('Wow. So, you know how to NOT be a jerk. Wonderful.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('What are you up to now? Well… Okay. Thanks, I guess.');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Wow… Thank you (fake smile). These are… expensive.');
          }
          text(' ');
          if (s.descroll === 4) {
            text("Is this a way of saying you're sorry? Well. It's a good start.");
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('Wow. Really? Thanks.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('These are fantastic. Thanks. ');
            if (s.traitjaded >= 51) {
              text("I'm not usually easy to impress with gifts but this is... Wow (smile)");
            }
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            if (s.girlid === 2 || s.girlid === 11) {
              text('Wow. You know how to satisfy a jungle girl (laughter). Thanks!');
            } else {
              text("Wow. I'm eternally grateful. These are really expensive.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            if (s.girlid === 2 || s.girlid === 11) {
              text('I\'m not usually easy to "convince" with flowers but these are something special. Thanks.');
            } else {
              text('I… I don’t know what to say. Thank you!');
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
    if (s.happiness <= 79) {
      html('<br><br> Her <strong>Happiness (+3)</strong> has increased! ');
      t.hap = true;
      text(' ');
      s.happiness += 3;
      text(' ');
    }
    text(' ');
    if (s.masterlove <= 59 && s.scarefactor <= 1) {
      html('<br><br> Her <strong>Affection (+1)</strong> toward you has ');
      if (t.hap === true) {
        text('also');
      }
      text(' increased! ');
      s.masterlove += 1;
      text(' ');
    }
    text(' ');
    if (s.traitjaded >= 51 && t.ranja === 1) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Jaded Trait Value (-1)</strong> has decreased! ');
      t.npc.traitjaded -= 1;
      text(' ');
    }
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
  }
}
