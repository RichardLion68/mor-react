// Migrated from Twine passage "EventText" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'EventText', tags: ['nobr'] };

export default function p_EventText() {
  t.girlname = s.girlname;
  t.willpower = s.willpower;
  t.age = s.age;
  t.masterlove = s.masterlove;
  t.scarefactor = s.scarefactor;
  t.girlid = s.girlid;
  s.descroll = random(1, 3);
  s.descroll2 = random(1, 4);
  s.descroll3 = random(1, 4);
  s.descroll4 = random(1, 8);
  t.ran = random(1, 4);
  if (s.action === 1) {
    text(' ');
    if (t.status <= 3) {
      text(' You decide to take ');
      show(s.girlname, '$girlname');
      text(' for a walk along the beautiful Red River, intending to increase ');
      if (t.sex === 0) {
        text('her affection for you and alleviate her of');
      } else {
        text('his affection toward you and give the guy a much-needed break from');
      }
      text(' the burdens associated with household duties and other assignments.  ');
    }
    text(' ');
    if (t.status === 4 || t.status === 5) {
      text(' You decide to take ');
      show(t.girlname, '_girlname');
      text(' out for a walk along the beautiful Red River, hoping the expansive views will provide ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' with some ');
      if (t.npc.stress >= 5 || t.npc.tempstamina <= 15) {
        text('much-needed ');
      }
      text('stress relief. ');
    }
    text(' ');
    if (t.status === 9 && t.sex === 0) {
      text(
        ' You decide to take your daughter out for a walk along Red River, hoping that the expedition will strengthen your bond and increase her affection toward you. ',
      );
    }
    text(' ');
    if (t.status === 9 && t.sex === 1) {
      text(
        ' You decide to take your son out for a walk along Red River, hoping that the expedition will strengthen your bond and increase his affection and respect toward you. ',
      );
    }
    text(' ');
    if (t.status === 10) {
      text(
        ' You decide to take your wife out for a walk along Red River, hoping that the trip will strengthen your bond and increase her affection toward you. ',
      );
    }
    text(' ');
    addhours(2);
    s.daycount += 20;
    html('<br><br>');
    if (s.willpower >= 1) {
      text(' ');
      if (s.masterlove <= 9 || s.scarefactor >= 2) {
        text(' ');
        if (s.descroll === 1) {
          text('However, as a result of the current tenseness between the two of you, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' is definitely not interested in performing any friendship-building excursions right now. Your ');
          show(t.callit, '_callit');
          text(
            ' trails along but maintains a safe distance as you make your way into Redhaven market and up along the Red River. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You immediately note how silent and nervous ');
          if (t.sex === 0) {
            text('the girl');
          } else {
            text('your ');
            show(t.callit, '_callit');
          }
          text(' is in your presence, as if ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' were a prisoner being led by ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(
            ' guard into an unknown doom. <br><br>' +
              'Your silent party of two ultimately reaches Red River and continues along the old wooden boardwalks of Ikaanos, which lead further into the <em>' +
              'Docks district</em>. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your ');
          show(t.callit, '_callit');
          text(' is pensive today, most likely pondering over ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' ');
          if (t.status <= 3) {
            text('unfortunate position in your household');
          } else {
            text("what's going on between the two of you at the moment");
          }
          text('. As ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' follows you out, past Redhaven market and down the Riverbanks, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' looks like a monk on a solemn walk. You understand that ');
          show(s.girlname, '$girlname');
          text(' accompanies you only for a chance to get away from the cramped');
          if (s.masterlove <= 9) {
            text(' and miserable');
          }
          text(' life in your house. ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1 && t.status <= 3) {
        text(' ');
        if (s.descroll === 1) {
          text(' As ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' follows you out through the gates, you realize that ');
          show(s.girlname, '$girlname');
          text(' seems a little nervous today. When you arrive to Redhaven market, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(
            ' has barely spoken a few words and you realize that you have some work to do if you wish to lighten the mood. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You immediately sense that the atmosphere between the two of you is a little tense. ');
          if (t.sex === 0) {
            text('The girl');
          } else {
            show(s.girlname, '$girlname');
          }
          text(' has no admiration for ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' ');
          show(t.callyou, '_callyou');
          text(', and ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' most certainly does not wish to become your friend. While ');
          show(s.girlname, '$girlname');
          text(
            ' graciously answers your inquiries and engages in conversation with you during your stroll, you think that everything is done professionally and that ',
          );
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' keeping you at a safe mental and physical distance. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Unfortunately, ');
          if (t.sex === 0) {
            text('the girl');
          } else {
            text('your follower');
          }
          text(' does not appear to be thrilled about the prospect of having to go out with you. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(
            ' follows you but keeps a safe distance as you stroll past Redhaven market and eventually reach the Riverbanks. ',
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
          if (t.girlid === 11 || t.girlid === 5 || t.girlid === 10) {
            text(' ');
            if (s.descroll2 === 1) {
              if (t.girlid === 11) {
                text(
                  "Where are we going? You gonna go out and display your brand-new catch for the people of Ikaanos? That you're the owner of the fallen princess?",
                );
              } else {
                text("There's a stone in my shoe… Hold on.");
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (t.girlid === 11) {
                text('Okay, going on a little exhibition trip, are we? (Fake smile) ');
              } else {
                text("(Yawn) I think I've sprained my ankle. Again.");
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (t.girlid === 11) {
                text(
                  'Why do you want me to go with you? You know people will stare, right? And that we might get jumped. I have a famous face.',
                );
              } else {
                if (s.weatherroll <= 4) {
                  text('Why should we walk in the rain? The ');
                  if (s.bathroom >= 3) {
                    text("bathroom water's");
                  } else {
                    text("shower's");
                  }
                  text(' broken again?');
                } else {
                  text("The sky's pretty clear today… But I can feel we got rain coming in. Any hour now…");
                }
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (t.girlid === 11) {
                text(
                  'I don’t think this is a good idea, unless you just want to show off your new prized possession. ',
                );
              } else {
                if (t.girlid === 1) {
                  text(
                    "(Yawn) I feel a little off today, sorry. I'm used to walking at Prometheus Lake. Ikaanos is… A bit messier, to be honest.",
                  );
                } else {
                  text('I could really use some water. Hold on, please… I have my can right here.');
                }
              }
            }
            text(' ');
          } else {
            text(' ');
            t.ran = random(1, 10);
            text(' ');
            if (t.ran === 1) {
              text('(Takes a sip of water from ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(" canteen) Better stay hydrated. I guess we'll be walking for a couple of hours?");
            }
            text(' ');
            if (t.ran === 2) {
              text('Was that a wrool cat I just saw? Must be heading for Marston Swamps.');
            }
            text(' ');
            if (t.ran === 3) {
              text('Look at that building over there. All boarded up.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Why are there so many broken windows around here?');
            }
            text(' ');
            if (t.ran === 5) {
              text("Smells like something's burning. I don't see any smoke though.");
            }
            text(' ');
            if (t.ran === 6) {
              text("That alley's blocked. We'll have to go around.");
            }
            text(' ');
            if (t.ran === 7) {
              text("How long will this walk take? Not that I don't mind it.");
            }
            text(' ');
            if (t.ran === 8) {
              text('Glass on the ground there. Careful where you step.');
            }
            text(' ');
            if (t.ran === 9) {
              text('Look at that old streetlamp. Must be Pre-Severance. Wonder if it still works.');
            }
            text(' ');
            if (t.ran === 10) {
              text('You take this road often?');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1 && t.status >= 4) {
        text(' ');
        t.ran = random(1, 4);
        text(' ');
        if (t.status <= 6) {
          text(' ');
          if (t.npc.girlid !== 30) {
            text(' Your ');
            show(t.callit, '_callit');
            text(
              ' feels a little stiff, obviously not completely relaxed about taking a one-on-one walk together with ',
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' employer. ');
          } else {
            text(' ');
            t.spenpc = true;
            text(' ');
            show(t.girlname, '_girlname');
            html(
              ' seems rather happy about the idea and straddles along without any protests. <br><br><strong>' +
                'Bud:</strong>',
            );
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('We really need to spend more time together, yo.');
              }
              text(' ');
              if (t.ran === 2) {
                text("Awesome. Let's pass the candy wagon over at Belmont, okay bro? I need to sugar up this gut.");
              }
              text(' ');
              if (t.ran === 3) {
                text("Nice. The brogang out walkin'.");
              }
              text(' ');
              if (t.ran === 4) {
                if (s.credit >= 10000) {
                  text('Lord ');
                  show(s.pcLastName, '$pcLastName');
                  text(
                    ' feel comfortable walking with a simpleton like the Budman? Just kidding. But we need to work on the brotime, yo.',
                  );
                } else {
                  text('Brotime!');
                }
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.status === 9) {
          show(s.girlname, '$girlname');
          text(' looks both nervous and slightly ');
          if (t.sex === 0) {
            text('afraid');
          } else {
            text('bored');
          }
          text(" - it's obvious that ");
          if (t.sex === 0) {
            text('the father-daughter');
          } else {
            text('your father-son');
          }
          text(' relationship needs some working on. ');
        }
        text(' ');
        if (t.status === 10) {
          text(
            "Your wife tries to give you a genuine smile as you head out but it's really hard for her to show much appreciation over the effort. It's obvious that your relationship is lacking in may ways.",
          );
        }
        text(' ');
        if (t.spenpc !== true) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.status <= 6) {
              text(' ');
              if (t.ran === 1) {
                text("Alright, boss. Let's head out.");
              }
              text(' ');
              if (t.ran === 2) {
                text('Passing ');
                if (t.girlid === 30) {
                  text("my uncle's place");
                } else {
                  text("Walton's");
                }
                text('? I need to pick up some gear. ');
              }
              text(' ');
              if (t.ran === 3) {
                text('Okay. This will be… fun.');
              }
              text(' ');
              if (t.ran === 4) {
                text("Any plans on where we're goin'?");
              }
              text(' ');
            }
            text(' ');
            if (t.status === 9) {
              text(' ');
              if (t.ran === 1) {
                text('Okay dad (sigh). This will be fun.');
              }
              text(' ');
              if (t.ran === 2) {
                text('Aww, damn. My foot hurts.');
              }
              text(' ');
              if (t.ran === 3) {
                text("Let's make this a short trip, okay?");
              }
              text(' ');
              if (t.ran === 4) {
                text("Any plans on where we're going?");
              }
              text(' ');
            }
            text(' ');
            if (t.status === 10) {
              text(' ');
              if (t.ran === 1) {
                text('Okay, husband. After you.');
              }
              text(' ');
              if (t.ran === 2) {
                text('Alright. Fun. After you, dear.');
              }
              text(' ');
              if (t.ran === 3) {
                text("Do you have any plans on where we're going?");
              }
              text(' ');
              if (t.ran === 4) {
                text('I think this could be good. For both of us.');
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
      if (s.masterlove >= 40 && s.masterlove <= 74 && s.scarefactor <= 1) {
        text(' ');
        if (s.descroll === 1) {
          text('Your ');
          show(t.callit, '_callit');
          text(
            ' is enthusiastic about the possibility of exploring the city together with you and hurries forward as you pass Redhaven market and approach the boardwalks running beside the Red River. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your ');
          show(t.callit, '_callit');
          text(' enthusiastically nods and quickly puts on ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' shoes before joining you out to the yard. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(' As you state your plans, your ');
          show(t.callit, '_callit');
          text(' nods enthusiastically and readies ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(
            ' gear in a couple of minutes.  <br><br>' +
              ' After passing through the gates that lead out onto your yard, your two-person group quickly arrives at Redhaven market and travels past a myriad of merchant tents before approaching the Red River boardwalks. ',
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
          if (t.status <= 3 && t.sex === 0) {
            text(' ');
            if (s.descroll2 === 1) {
              text('This was just what I needed. Getting out of the house.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("This is exactly what I needed. Let's hope we see some big fish in the waters!");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('This will be awesome. I hope we see something exciting!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.girlid === 2) {
                text("Ahh… Outside… I'm used to living under the open skies…");
              } else {
                text('This is just what I needed!');
              }
            }
            text(' ');
          }
          text(' ');
          if (t.status <= 3 && t.sex === 1) {
            text(' ');
            if (t.age <= 15 || t.traitmental >= 90) {
              text(' ');
              if (t.ran === 1) {
                text('Oh, boy! This will be fun.');
              }
              text(' ');
              if (t.ran === 2) {
                text('I love this. Thanks, Mister.');
              }
              text(' ');
              if (t.ran === 3) {
                text("Oh, boy! I've waited for this. Look at that guy!");
              }
              text(' ');
              if (t.ran === 4) {
                text('Nice. Walking here… all alone with my favorite Master (smile).');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('This will be interesting. Look at him over there. Familiar?');
              }
              text(' ');
              if (t.ran === 2) {
                text('Thanks for taking me out like this, Sir.');
              }
              text(' ');
              if (t.ran === 3) {
                text('This is so refreshing.');
              }
              text(' ');
              if (t.ran === 4) {
                text('A really nice initiative, Sir. Mind if I light my pipe?');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.status >= 4 && t.status <= 8) {
            text(' ');
            if (t.ran === 1) {
              if (t.girlid === 29) {
                text('I really enjoy expeditions like these. Doing the streets. Makes me feel young again (laughter).');
              } else {
                text('Sir. After you.');
              }
            }
            text(' ');
            if (t.ran === 2) {
              text('Alright, Sir. Guess we need this.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Great idea, Sir. But it won't stop me from keeping a lookout for trouble.");
            }
            text(' ');
            if (t.ran === 4) {
              text("Good decision. I guess our mansion will be left in capable hands while we're away.");
            }
            text(' ');
          }
          text(' ');
          if (t.status === 9 && t.sex === 1) {
            text(' ');
            if (t.ran === 1) {
              text("Dad. You're the best!");
            }
            text(' ');
            if (t.ran === 2) {
              text("I'm gonna go throw some rocks! Sandwich time!");
            }
            text(' ');
            if (t.ran === 3) {
              text('This is so nice, dad.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Just what I needed. Our house feels like a dungeon sometimes.');
            }
            text(' ');
          }
          text(' ');
          if (t.status === 9 && t.sex === 0) {
            text(' ');
            if (t.ran === 1) {
              text('This is great, dad. Mmhh… I think I smell candy over there. ');
            }
            text(' ');
            if (t.ran === 2) {
              text("You're the best dad ever. Thanks for taking me.");
            }
            text(' ');
            if (t.ran === 3) {
              text('I really like hanging out with you, dad. Thanks.');
            }
            text(' ');
            if (t.ran === 4) {
              text("I hope we'll see something exciting.");
            }
            text(' ');
          }
          text(' ');
          if (t.status === 10) {
            text(' ');
            if (t.ran === 1) {
              text('I do need the walk, honey. Great initiative.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Where are we going exactly (smile)?');
            }
            text(' ');
            if (t.ran === 3) {
              text('You read my mind. I really needed to get outta that house.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Alright, honey, after you.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll === 2) {
          html('<br><br>');
          if (s.descroll3 === 1) {
            text('As you exit the gates, ');
            show(s.girlname, '$girlname');
            text(
              ' follows closely behind and marvels at the captivating activities that comprise daily life in Ikaanos. You reach the river in less than fifteen minutes. ',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('You unlock the gates and exit the property, ensuring that ');
            show(s.girlname, '$girlname');
            text(' has all of ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' possessions with ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(
              ". After passing through Redhaven's lively market, your two-person group reaches the Red River boardwalks and begins strolling north toward the docks.  ",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'You unlock the gates and exit, having double-checked your belongings. After barely ten minutes, the crew of two, ',
            );
            if (s.scarefactor <= 0) {
              text('jokingly conversing and smiling as you pass Redhaven market, arrives at the Red River boardwalk. ');
            } else {
              text(
                ' seized by an unsettling sense of tension brought on by your recent behavior, wander along the dwindling alleys of Redhaven market for fifteen minutes until you reach the White River boardwalk. ',
              );
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              'You rush out, attempting to dodge the increasing mass of traders and merchants making their way from Westside to Redhaven market. Within ten minutes, you reach the river and make your way out onto the ancient boardwalk. ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 75 && s.scarefactor <= 1) {
        text(' ');
        if (t.status <= 3 && t.sex === 0) {
          text(' ');
          if (s.descroll === 1) {
            text('When you reveal your plans, ');
            show(s.girlname, '$girlname');
            html(
              ' becomes giddy with excitement and follows you out into the yard like a puppy whose daily walk is long overdue. You two wander leisurely through <em>' +
                "Redhaven's</em>" +
                " streets, holding each other's arms, until you reach the river boardwalk after 10 minutes. ",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'The girl beams a cheerful smile and nods. After exiting your gate, the two of you act as if you are in love, holding hands, laughing, and exchanging amusing stories and intriguing gossip. After 15 minutes, you arrive at the river walkway. ',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            if (s.masterlove <= 79 || t.npc.sex === 1 || t.blocksex === true) {
              text('You have little difficulty enticing ');
              show(s.girlname, '$girlname');
              text(
                " to accompany you - and she appears to be both thrilled and encouraged by your willingness to begin an activity together. After a fifteen-minute stroll - during which you've exchanged countless chuckles, jokes, and amusing gossip - you arrive at the river boardwalk. ",
              );
            } else {
              text('Without hesitation, the girl leaps to ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' feet and follows you out. After a five-minute stroll, ');
              show(s.girlnames, '$girlnames');
              text(' love for you overpowers ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(
                ', and the two of you happen across a perfectly secluded alley where you can let out some of the pent-up desire by making out. When you continue your stroll past Redhaven market and out onto the river walkway, you feel both invigorated and aroused. ',
              );
            }
          }
          text(' ');
        }
        text(' ');
        if (t.status <= 3 && t.sex === 1) {
          html(
            ' Your male servant appreciates the initiative and shows no signs of discomfort or awkwardness as he hurries on with his walking boots before meeting you at the gates. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('All ready, Sir. This will be fun.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Great initiative, brot… Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. I really need this.');
            }
            text(' ');
            if (t.ran === 3) {
              text("I'm so happy we're getting along this well, Sir. You're my best friend.");
            }
            text(' ');
            if (t.ran === 4) {
              text("This will be great. And I'll watch your back if anything happens.");
            }
            text(' ');
          });
          html(
            '<br><br>' +
              ' After less than fifteen minutes, the two of you enters east Redhaven and continue up along the old boardwalks. ',
          );
        }
        text(' ');
        if (t.status >= 4 && t.status <= 7) {
          text(' ');
          if (t.sex === 0) {
            text('The girl');
          } else {
            text('Your mercenary');
          }
          text(' smiles as you present ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' with the suggestion. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' looks genuinely happy about the prospect of spending time together with ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' employer.  <br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.girlid === 56) {
              text(' ');
              if (t.ran === 1) {
                text("I'm on love with this neighborhood. It's so much more… alive than the palace.");
              }
              text(' ');
              if (t.ran === 2) {
                text("I'm really happy I moved here. I was so bored with life I could've killed myself.");
              }
              text(' ');
              if (t.ran === 3) {
                text('(Grabs your arm) If you ever want to talk about your brother, ');
                show(s.pcFirstName, '$pcFirstName');
                text(', know that I am here. ');
                if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 90 || t.npc.willpower <= 0) {
                  text('Both my hand and my young body… Ready to comfort you.');
                }
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "I really want to taste the neighborhood today. (Excited smile) I hope we'll experience a great mini-adventure. ",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("I'll still watch your back, though! Okay. Let's get going.");
              }
              text(' ');
              if (t.ran === 2) {
                text('I hope this patrol gets extended (wink).');
              }
              text(' ');
              if (t.ran === 3) {
                text('Great initiative, Sir. After you!');
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "I'm ready. This will be good. For the both of us. And don’t worry, I'll keep eyes and ears open if there's any trouble.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          html(
            '<br><br>' +
              ' After walking through central Redhaven, passing along northern parts of the market, you end up at Redhaven boardwalks, which continues north into The Docks district.  ',
          );
        }
        text(' ');
        if (t.status === 9 && t.sex === 1) {
          html(
            ' Your son smiles as you present him with the suggestion – spending time with his dad is obviously something he very much appreciates.  <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Great! I really want to get away from this crammed place.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Sure. Awesome!');
            }
            text(' ');
            if (t.ran === 3) {
              text('Of course, dad. You can count on me.');
            }
            text(' ');
            if (t.ran === 4) {
              text("Wow. An adventure? Let's go.");
            }
            text(' ');
          });
          html(
            '<br><br>' +
              ' After walking leisurely along Redhaven market, the two of you step onto the old river boardwalk, which continues up toward The Docks district.  ',
          );
        }
        text(' ');
        if (t.status === 9 && t.sex === 0) {
          text(' Your daughter smiles like a ');
          if (t.beauty >= 50) {
            text('beautiful flower');
          } else {
            text('happy puppy');
          }
          html(" when you present her with the suggestion. It's obvious that she's very fond of her father. <br><br>");
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I'd love to. Let me just get my bag.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Oh, dad, you're the best. We should get married (smile)!");
            }
            text(' ');
            if (t.ran === 3) {
              text("Let me just go grab my things. … There, okay, let's go!");
            }
            text(' ');
            if (t.ran === 4) {
              text('I really have the best dad a girl could wish for!');
            }
            text(' ');
          });
          html(
            '<br><br>' +
              ' After walking through north Redhaven, past the many quaint little coffee shops that lie like a string of pearls in the area, you and ',
          );
          show(s.girlname, '$girlname');
          text(' exit onto the boardwalks that overlooks the beautiful Red River outlet. ');
        }
        text(' ');
        if (t.status === 10) {
          html(
            ' Your wife smiles, obviously positive about the suggestion. After putting on her walking boots, the two of you head down through central Redhaven, holding arms and looking at the swirling crowds of lower-class Ikaanians that move in and out of the market area. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I'm so fortunate to have found you, dear.");
            }
            text(' ');
            if (t.ran === 2) {
              text("I'm lucky to be your wife. You… make me feel safe, somehow.");
            }
            text(' ');
            if (t.ran === 3) {
              text("I'm exactly where I want to be in my life. With you, honey.");
            }
            text(' ');
            if (t.ran === 4) {
              text('You know what would wrap this up nicely? A late night dinner. Golden dragon? ');
              if (s.credit <= 1499) {
                text("Nah, that's for upper-class folks…");
              }
              text(' Maybe Melrose? ');
            }
            text(' ');
          });
          html(
            '<br><br>' +
              ' It takes less than ten minutes for your party to reach the boardwalks, which present you with a magnificent view over the Red River outlet – and the sky-reaching towers of The Emerald City a couple of hundred yards further to the east. ',
          );
        }
        text(' ');
        if (s.descroll <= 2 && t.status <= 3 && t.sex === 0) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Mmh… This is soo nice. Being out here with you!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I really love spending time with you');
              if (s.avatars === 2) {
                text(', without ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' idling in the next room');
              }
              text('. This is so nice! ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.girlid === 1) {
                text(
                  "I really love the boardwalks. I used to go here with my daddy, before we had do sell our family into slavery… But now, I'm here with you!",
                );
              }
              if (s.girlid === 2) {
                text(
                  "I'm always reminded of my old life when I walk here. Our gang used to steal stuff from the merchants that sold food and beverages... Wow, we were never hungry!",
                );
              }
              if (s.girlid !== 1 && s.girlid !== 2) {
                text('I absolutely love this place. And being here with you is so nice! ');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I must tell you something…  ');
              if (s.descroll3 === 1) {
                if (s.masterlove <= 79) {
                  text('I… I think I love you.');
                } else {
                  text('I love you… and I think I wanna spend my life with you.');
                }
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("I'm so thankful for everything you've given me.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("You've treated me so nice lately and I really… appreciate it. Thank you!");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("I really appreciate your kindness to me. I know I'm luckier than most girls that share my fate.");
              }
              text(' ');
            }
            text(' ');
          });
        }
        html(' <em> </em>');
      }
      text('  ');
    }
    text(' ');
    if (s.willpower <= 0) {
      text(' ');
      if (s.descroll === 1) {
        text('Your ');
        show(t.callit, '_callit');
        text(' compliance masks ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' genuine thoughts about your attempt to spend time together. ');
        show(s.girlnames, '$girlnames');
        text(' response, on the other hand, is pleasant and affirming: ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('Your ');
        show(t.callit, '_callit');
        text(' answers with grateful submission and dutiful gratitude: ');
      }
      text(' ');
      if (s.descroll === 3) {
        text('Your ');
        show(t.callit, '_callit');
        text(' answer is motivated by a desire to please ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' master. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' is concealing any signs of how ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' truly feels about spending time with you, however. ');
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll4 === 1) {
          text('Ooo… what a wonderful idea, ');
          show(s.callname, '$callname');
          text('!');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text('That sounds… just splendid. Let me make myself ready.');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text('How kind of you to bring your servant out on an adventure like this.');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text("Wow, that's really kind of you, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text("You're really kind, sir. Let me get my shoes on.");
        }
        text(' ');
        if (s.descroll4 === 6) {
          text('Thank you, ');
          show(s.callname, '$callname');
          text('. I love spending time with my… with you. ');
        }
        text(' ');
        if (s.descroll4 === 7) {
          text('Thank you for your kindness, ');
          show(s.callname, '$callname');
          text('. Thank you for doing nice things with me.');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text("You're so kind, ");
          show(s.callname, '$callname');
          text(". I'm ready whenever you are.");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.descroll2 === 1) {
        text('You begin immediately, with ');
        show(s.girlname, '$girlname');
        text(' following one meter behind you in a subservient manner.  ');
        if (s.happiness <= 9) {
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' is, however, distracted and absorbed in ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' own thoughts. You guess ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text("'s depressed - the polar opposite of what ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' previous enthusiastic comments would suggest. ');
        } else {
          if (t.sex === 0) {
            text('She');
          } else {
            text('HE');
          }
          text(' is constantly on the watch for any hint that you may want ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' assistance - just the kind of attentiveness that an ideal servant should possess. ');
        }
      }
      text(' ');
      if (s.descroll2 >= 2) {
        text('You pass through the gates and continue to the boardwalk. ');
        show(s.girlname, '$girlname');
        text(' walks obediently by your side, ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' gaze fixed on the ground, ready to comply with whatever commands or instructions you may issue. ');
      }
      text(' ');
    }
    text(' ');
    s.action = 2;
    text(' ');
    if (s.girlid === 14 && s.broway <= 29) {
      html('<br><br>');
      show(t.girlname, '_girlname');
      text(', who grew up as an orphan in these parts, loves taking walks in Ikaanos. ');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(' <strong>Happiness (+1)</strong> has increased! ');
      s.happiness += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.traitatt >= 93) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Attention Whore Trait value (-1)</strong> has decreased! ');
      t.npc.traitatt -= 1;
      text(' ');
    }
    text('  ');
    if (t.npc.wear === 'hakusan' && s.faction.ikaanos.corruption >= 40) {
      html('<br><br><strong>City Corruption Effect! (40+)</strong><br> Taking ');
      show(s.girlname, '$girlname');
      html(
        ' out for a walk wearing a fashionable Hakusan harness has increased your <strong>' +
          'Influence (+5)</strong> by a small degree! ',
      );
      s.credit += 5;
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Humiliation (+2)</strong> has increased! ');
        s.humiliation += 2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.wear === 'reveal' && setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39) {
      html('<br><br><strong>Revealing outfit effect!</strong><br> Taking ');
      show(s.girlname, '$girlname');
      html(' out for a walk wearing a revealing outfit has increased her <strong>Humiliation (+1)</strong>! ');
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.wear === 'naked' && t.npc.sex === 0) {
      html('<br><br>');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' is completely naked');
        if (t.npc.belted >= 1) {
          text(', except for her belt');
        }
        html(
          ", and she's feeling noticeably uncomfortable about her unclothed predicament. <br><br> Her <strong>" +
            'Humiliation (+2)</strong> and <strong>Affection (-2)</strong> toward you have been modified! ',
        );
        if (t.npc.traitshame <= 99 && t.npc.traitshame >= 25) {
          text(' ');
          if (s.descroll4 <= 1) {
            html('<br><br> Her <strong>Shamefast Trait value (+1)</strong> has increased! ');
            t.npc.traitshame += 1;
            text(' ');
          }
          text(' ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.willpower <= 4) {
            text(' ');
            if (s.descroll4 === 1) {
              text('(Fake smile) I hope my body will impress the neighbors, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('It is… an honor to walk beside you, ');
              show(s.callname, '$callname');
              text(". I don't mind if anyone's watching.");
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('(Looks down on her naked breasts) Have your ');
              show(t.callit, '_callit');
              text(' done anything wrong? I accept my punishment and will walk dutifully beside you in either case.');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text("(Fake smile) I hope you'll be proud of my body, if anyone sees us.");
            }
            text(' ');
            if (s.descroll4 === 5) {
              text("(Shivers) It's a bit cold, ");
              show(s.callname, '$callname');
              text('. I will however walk dutifully at your side.');
            }
            text(' ');
            if (s.descroll4 === 6) {
              text("(Shivers) I will gladly walk around the block with you, displaying myself to Redhaven's finest.");
            }
            text(' ');
            if (s.descroll4 === 7) {
              text('I am… honored… to walk beside you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll4 === 8) {
              text('(Fake smile) I am… happy that you chose me for this exhibition trip, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll4 === 1) {
              text('(Mumbles something and stares down on the ground).');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text("This isn't… right… Why?");
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('Why do you want me to walk around like this?');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text("I don't like this. Please, let's hurry, before anyone sees me.");
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('(Angry glare) I am NOT okay with this.');
            }
            text(' ');
            if (s.descroll4 === 6) {
              text('Why? Why do I have to walk around like this?');
            }
            text(' ');
            if (s.descroll4 === 7) {
              text('I am not okay with this… perverted parade…');
            }
            text(' ');
            if (s.descroll4 === 8) {
              text('This is so… perverted…');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.humiliation += 2;
        text(' ');
      } else if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 69) {
        text(' ');
        show(s.girlname, '$girlname');
        text(" is unbothered by the fact that she's walking around naked");
        if (t.npc.belted >= 1) {
          text(", except for the belt that's strapped tightly around her waist");
        }
        text(
          '. She carries herself with indifference, showing very little embarrassment or discomfort, though the experience does not appear to please or excite her in any noticeable way. ',
        );
      } else {
        text(' A small shiver runs through ');
        show(s.girlnames, '$girlnames');
        html(
          " body as you exit your household. She seems almost excited by the fact that she'll be walking around naked, knowing that people throughout the surrounding streets and nearby homes may catch glimpses of her as the two of you pass by. <br>" +
            '<br> Her <strong>Arousal (+2)</strong> has increased! ',
        );
        s.arousal += 2;
        text(' ');
        if (
          setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 75 &&
          t.npc.happiness >= 75 &&
          s.descroll4 >= 6 &&
          t.npc.traitshame >= 1
        ) {
          html('<br><br> Her <strong>Exhibitionist Trait Value (+1)</strong> has also increased! ');
          t.npc.traitshame -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 19) {
        html(
          '<br><br><div class="red"><strong>Low City Corruption (&lt;20) Effect!</strong></div><br>' +
            ' Strolling the puritanical neighborhoods of Ikaanos with a naked girl has decreased your <strong>' +
            'Influence (-100)</strong>! ',
        );
        s.credit -= 100;
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 70 && t.npc.beauty >= 70) {
        html(
          '<br><br><div class="green"><strong>High City Corruption (70+) Effect!</strong></div><br>' +
            ' Strolling the decadent neighborhoods of Ikaanos with a nude and beautiful girl has increased your <strong>' +
            'Influence (+100)</strong>! ',
        );
        s.credit += 100;
        text(' ');
      }
      text(' ');
    }
    text('   ');
  }
  text(' ');
  if (s.action === 3) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' You decide to take ');
    show(s.girlname, '$girlname');
    text(" out to view the stars. The city's nighttime serenity may be just what ");
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' needs to alleviate some of the tension associated with ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' duties at your household. ');
    if (t.npc.aback8 === 4) {
      html('<br><br><strong>SPECIAL INTEREST EFFECT:</strong> ');
      show(t.girlnames, '_girlnames');
      html(' <strong>Happiness (+1)</strong> ');
      if (t.npc.masterlove <= 59) {
        html('and <strong>Affection (+1)</strong> toward you have');
        s.masterlove += 1;
      } else {
        text('has');
      }
      text(' increased! ');
      s.happiness += 1;
      text(' ');
    }
    html('<br><br>');
    if (s.willpower >= 1) {
      text(' ');
      if (s.masterlove <= 9 || s.scarefactor >= 2) {
        text(' ');
        if (s.descroll === 1) {
          text('However, as a result of that same cruelty, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' is not particularly enthusiastic in accompanying you outside at the moment. The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' lingers at the bottom of the steps for some time before ultimately departing, keeping ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' distance as ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' locates a vantage point to stare up at the glittering stars above.  ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(" is rigid, resentful and silent, and you're nearly forced to shove ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(
            ' outdoors into the chilly night. While dark shadows have seized the majority of your yard, it is now the ideal location for gazing at the stars.  ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You succeed in drawing the ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' outside, but ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(
            ' is unhappy at the prospect of spending time with you right now. As you raise your eyes to the magnificent starry heavens, ',
          );
          show(s.girlname, '$girlname');
          text(' broods in the background. You can almost feel the tension between the two of you.  ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10 && s.masterlove <= 39) {
        text(' ');
        if (s.descroll === 1) {
          if (t.sex === 0) {
            text('The girl');
          } else {
            show(s.girlname, '$girlname');
          }
          text(' exits the premises but maintains a safe distance from you. ');
          if (t.sex === 0) {
            text("She's");
          } else {
            text("He's");
          }
          text(
            ' either bored by the skygazing or by the prospect of having to spend time with you. The silvery light from the two moons illuminates ',
          );
          show(s.girlname, '$girlname');
          text(' as ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' yawns and closes ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' eyes in boredom. ');
        }
        text(' ');
        if (s.descroll >= 2) {
          html(
            'The two of you exit the residence and take a position in the center of your shadow-infested yard. From there, you can gaze up into the magnificent heavens, where three lesser nebulae form intricate, purple patterns that stretch out in an exhibition of spectacular cosmic beauty. <br>' +
              '<br>',
          );
          if (s.masterlove <= 29) {
            text('Unfortunately, it appears as if ');
            show(s.girlname, '$girlname');
            text(
              " is a bit tense tonight. It's either your strained relationship or another factor that's contributing to the brooding tension. ",
            );
          } else {
            show(s.girlname, '$girlname');
            text(' appears to be appreciative of the occasion, sighing as ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' drinks in the splendor of the Celassi star system above ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text('. ');
          }
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 40 && s.masterlove <= 74) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' follows you outside, eager to see what ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(
            ' might discover while gazing up at the stars. The universe towers over you like a drug-induced dream and you observe it in silence for nearly half an hour.  ',
          );
        }
        text(' ');
        if (s.descroll >= 2) {
          show(s.girlname, '$girlname');
          text(
            ' appears excited and follows you out into the shadowy yard surrounding your main building. The two of you marvel at the phantasm above you - a veil of purple clouds from bursting stars and haunting moons speckled with unknown mountain ranges, all emblazoned with a million gleaming suns from other nearby star systems.  ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 75) {
        text(' ');
        if (t.sex === 0) {
          text(' ');
          if (s.descroll === 1) {
            text('Your connection with ');
            show(s.girlname, '$girlname');
            text(
              " rapidly escalates your innocent stargazing to a romantic scene straight out of an old Hollywood film. You lounge on the moist grass and take in the kaleidoscopic world above - millions of stars, bursting nebulae, and Raana's two moons rising above the horizon. ",
            );
          }
          text(' ');
          if (s.descroll >= 2) {
            show(s.girlname, '$girlname');
            text(
              " brings a blanket and spreads it out on the moist grass, wanting to indulge in something pleasant and romantic. After relaxing next to each other for a few minutes, the magnificent sky above rapidly captures you both, and you're both drawn into a contemplative state that borders on transcendental after a few minutes. ",
            );
          }
          text(' ');
        } else {
          text(
            ' The magnificent sky above rapidly captures both you and your friend after walking outside – a gesture that ',
          );
          show(s.girlname, '$girlname');
          html(' apparently appreciates. <br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran <= 2) {
              text('Great initiative, brother. Oh, look at that spectacle. ');
              if (t.girlid === 29) {
                text("I'm gonna go grab my pipe. This should be celebrated.");
              }
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                "Oh, look at that sky. Wow. We're really deep into nothingness out here. I wonder if Earth still exists.",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girlid === 215 && s.quest_seve3 === 1 && s.masterlove >= 40 && s.analxp >= 14) {
        html(
          '<br><br> Seve rests her hands on her buttocks and gazes up with a curious look on her face. <br><br>' +
            '<strong>Seve:</strong> <em>' +
            'Do you ever wonder about what lies beyond the universe? What dwells in the darkness between the stars? (Long pause) For years, I\'ve actually allowed my dreams to take me there, to those unending abysses; to the primordial soup of galaxies and aether. It\'s a very special place. You cannot see anything but it is brighter than the luminescence from giant stars. I know this might sound strange but I believe that is where everything "comes from" – not only the spark that created matter but also the enormous beings that crashed into barren planets and allowed life to develop. At least life as we know it. <br>' +
            '<br> Sorry. You want to take a walk or should be head back inside?  </em><br><br>' +
            " Seve's words fill you with new exciting insights, despite their bizarre nature. <br><br>" +
            ' Your <strong>Occult (+1)</strong> skill has increased! ',
        );
        s.occult += 1;
        text(' ');
        delete s.quest_seve3;
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 40 && s.traitrel <= 1) {
        t.ran = random(1, 3);
        html('<br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Devotion (+1)</strong> toward Atheism has increased! ');
        if (s.ver >= 10830) {
          text(' ');
          t.npc.devotion += 1;
          text(' ');
        } else {
          text(' ');
          s.slav[4] += 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.willpower <= 0) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'Your obedient companion follows you out into the yard, gazing longingly skyward, submissive and immersed in servitude. Each time you point to something amazing, ',
        );
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' reacts with an affirming gasp. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'Outside, you are followed by an eager, obedient servant who stands beside you and gazes upward at the heavens. ',
        );
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' face morphs into a pixie-like mix of purple, milky white, and shadow black – making ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' look like ');
        if (t.sex === 0) {
          text(
            'an innocent fantasy elf, who inadvertently gives you a distracting hardon rather than the meditative experience you desired. ',
          );
        } else {
          text('an old magician, ready to conjure down dark magick onto the surface of Raana.');
        }
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "Your dutiful servant fetches a blanket for the two of you and spreads it out on a grassy patch of your yard. After you've arranged yourselves on the cloth, ",
        );
        show(s.girlname, '$girlname');
        text(' ');
        if (t.sex === 0) {
          text('squeezes ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(' against you and capitulates to ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(
            ' servitude. While you gaze up at the purple-white dreamscape above, she rubs, caresses, and stimulates your body. You are now not far from the divine heights!',
          );
        } else {
          text(' does his best to catch any interesting celestial phenomenon that he hopes would marvel your mind.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.action = 4;
    text('  ');
  }
  text(' ');
  if (s.action === 2 || s.action === 4) {
    text(' ');
    if (s.action1 === true && s.action1b === false) {
      text(' ');
      s.action1b = true;
      text('  ');
      if (s.action === 2) {
        text(' ');
        addhours(2);
        text(' ');
        s.daycount += 20;
        text(' ');
        if (s.descroll2 === 1) {
          html(
            'After going through the <em>Docks district</em>' +
              ', your party enters the luxuriant neighborhood of <em>Whitehaven</em>' +
              ", where the Academy and Historical Society's towering structures rise like ancient monoliths. The structures convey the viewer to a bygone era of prosperity and prestige - an era when quantum gates endowed Raana with an infinite supply of resources.  ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html(
            "You happen to end up in <em>Whitehaven's</em> northern corner, on the border to <em>Procoms</em>" +
              " (a large lower-class district), and stop for a rest at McOrnal's creek. McOrnal is a beautiful park",
          );
          if (s.weatherroll >= 5) {
            text(
              ' with kids laughing and playing in the nice weather. You take cover under an old oak tree and aim at spending some quality time here together with your ',
            );
            show(t.callit, '_callit');
            text('.');
          } else {
            text(
              " that's unfortunately drenched in rain today, forcing you to take cover under an old oak tree where you intend to spend some quality time together with your follower.",
            );
          }
          text(
            ' The legendary "founding fathers" planted the massive trees at McOrnal\'s creek during a ceremony almost a quarter of a millennia ago, in tribute to Ikaanos\' first years.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            'You end up going deeper into the sprawling alleys of the <em>Docks</em>' +
              ', made up of old wooden houses, erected hundreds of years ago before concrete became more readily available. The boulevards, laden with asphalt or concrete, shift to ',
          );
          if (s.weatherroll >= 5) {
            text('dusty');
          } else {
            text('muddy');
          }
          text(' dirt-roads as you enter the older parts of the district.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          html(
            'Your party of two turns southwest and heads into <em>Hamilton Square</em>' +
              ', where skyscrapers and administrative buildings compete in height and fancy adornments. ',
          );
          if (s.weatherroll <= 4) {
            text(
              'The rain has masked the steel and glass buildings in a wet, glistering hue, transforming the façade into something almost organic-like.',
            );
          }
          if (s.weatherroll >= 6) {
            text(
              " The sun makes the glass and steel buildings sparkle like a million diamonds, triggering a magical brilliance that's almost painful to the eye.  ",
            );
          }
        }
        html('<br><br>');
        if (s.willpower >= 1) {
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            if (s.descroll === 1) {
              text('Unfortunately, ');
              show(s.girlname, '$girlname');
              text(
                ' continues to be moody and quiet, which transforms the trek into a dull experience for the both of you.',
              );
            }
            text(' ');
            if (s.descroll >= 2) {
              show(s.girlnames, '$girlnames');
              text(
                ' apathy and resentment continue to plague your exploration of Ikaanos, transforming the excursion into a tedious and uninteresting experience that has you wishing for a more engaging company the next time you venture out. ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.scarefactor <= 1) {
          text(' ');
          if (s.masterlove >= 10 || s.willpower <= 0) {
            text(' ');
            if (s.descroll2 === 1) {
              text('  ');
              if (s.descroll === 1) {
                s.justexp = 7;
                html(
                  'The two of you visit one of the churches in <em>Whitehaven</em>' +
                    ' to witness a theatrical feature performed by the monks of Ryzaan.  ',
                );
                if (s.happiness >= 55 || s.girlid === 1) {
                  show(s.girlname, '$girlname');
                  html(
                    ' is awestruck by the exhibition and desires to know more about history.  <br><br>' +
                      'Your follower has gained an <b>Academic focus</b>!',
                  );
                  s.focus = 2;
                  text(' ');
                } else {
                  html(
                    "It's a captivating and somewhat unsettling exhibition, and the monk-lords' aggressive purge-like statements hint to a societal upheaval in Ikaanos that might escalate into civil war one day. <br>" +
                      '<br>Your detour is otherwise uneventful.',
                  );
                }
              }
              text(' ');
              if (s.descroll >= 2) {
                html(
                  '<em>Whitehaven</em>' +
                    ' is a world unto itself, adhering to its proud exploration heritage and scientific purpose of charting Raana. You two, both members of the new world order, weave your way among clusters of upper-class students, marveling at the intricate carvings outside the historical society.  <br>' +
                    '<br>The walk is otherwise uneventful. ',
                );
              }
              text(' ');
              s.justexp = 3;
              text(' ');
            }
            text(' ');
            if (s.state === 0) {
              s.descroll2 = 2;
              s.descroll = 3;
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('  ');
              s.justexp = 4;
              text(' ');
              if (s.descroll === 1) {
                text('While sitting in the grass');
                if (s.masterlove >= 75 && t.sex === 0) {
                  text(", holding each other's hands,");
                }
                html(
                  " you see a troop from the academy performing some modern choreography in one of the clearings. It's a thrilling sight to watch all those young bodies spinning and giggling in their naiveté. <br>" +
                    '<br>Apart from this, your lengthy trek doesn’t involve any other remarkable sights. ',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  "You spend nearly an hour idling beneath the tree, silently observing the park's unceasing activity. Your moment is serene and lovely, but completely routine.  ",
                );
                if (s.stress >= 1) {
                  html('<br><br>');
                  show(s.girlnames, '$girlnames');
                  html(' <b>Stress</b> has decreased!');
                  s.stress -= 1;
                }
              }
              text(' ');
              if (s.descroll === 3) {
                text('While idling underneath the tree, ');
                if (s.weatherroll <= 4) {
                  text('with rain falling on the grass outside the canopy, ');
                }
                text(' ');
                if (s.girlid === 215 && s.quest_seve2 === 1 && s.masterlove >= 40) {
                  s.descroll4 = 6;
                }
                text(' ');
                if (s.descroll4 === 1) {
                  text('you’re thrown a dollar from someone who thinks you’re beggars.');
                  s.cash += 1;
                  html('<br><br>Your detour is otherwise uneventful. ');
                }
                text(' ');
                if (s.descroll4 === 2) {
                  if (s.cash >= 5) {
                    html(
                      'you notice that a thief has pickpocketed you sometime during the last hour <strong>(-$5)</strong>' +
                        '. Fuck. <br><br>Your detour is otherwise uneventful.  ',
                    );
                    s.cash -= 5;
                  } else {
                    s.descroll4 = 3;
                    text(' ');
                  }
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text(' ');
                  if (s.girlid === 2 && s.focus !== 1) {
                    show(s.girlname, '$girlname');
                    text(
                      " notices a couple of warrior adventurers setting up camp not far from where you are. She's awed by a fighter-woman clothed in taut leather armor and wielding a big sword.  You notice how the scene inspires ",
                    );
                    show(s.girlname, '$girlname');
                    html(', who gains a <b>martial focus</b>!');
                    s.focus = 1;
                    text(' ');
                  } else {
                    text(
                      'you marvel at an unusual sight – a starship, delivering supplies to the Mastersphere, takes off from one of the landing sites outside the city and breaks through the sound barrier on its way to the orbiting station. ',
                    );
                    if (s.stress >= 1) {
                      html('<br><br>');
                      show(s.girlname, '$girlname');
                      text(' looks in awe at the scene, which lowers ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      html(' <b>Stress</b> by one point!');
                      s.stress -= 1;
                    }
                  }
                }
                text(' ');
                if (s.descroll4 === 4) {
                  if (s.girlid === 1) {
                    show(s.girlname, '$girlname');
                    text(
                      " opens up and talks about her years as a maid at Mr. Robert's mansion. The two of you have a rather nice talk, which strengthens your relationship by a small degree.",
                    );
                  } else {
                    show(s.girlname, '$girlname');
                    text(' opens up and talks about ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' childhood years. ');
                    t.childhood = true;
                    if (t.sex === 0) {
                      text('She');
                    } else {
                      text('He');
                    }
                    html(
                      ' doesn’t mention anything interesting or important, but the conversation strengthens your relationship by a small degree <strong>' +
                        '(Affection +2)</strong>. ',
                    );
                  }
                  s.masterlove += 2;
                  text(' ');
                  t.serfdia = 101;
                  s.serfsay = random(1, 5);
                  if (s.ver >= 10830) {
                    html('<br><br>');
                    include('SerfSay');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll4 === 5) {
                  if (s.focus === 5) {
                    show(s.girlname, '$girlname');
                    text(' stands up and demonstrates some of ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(
                      ' new dancing routines. You have a very joyful moment, which helps to enhance your friendship. ',
                    );
                    s.masterlove += 3;
                  } else {
                    show(s.girlname, '$girlname');
                    text(' falls asleep, and you spend some alone time ');
                    if (t.sex === 0) {
                      text('studying her sweet');
                      if (s.age <= 19) {
                        text(', teenage');
                      }
                      text(' features.');
                    } else {
                      text('studying the busy city around you.');
                    }
                    html('<br><br>The sleep has removed some of ');
                    show(s.girlnames, '$girlnames');
                    html(' <b>stress</b>!');
                    s.stress -= 1;
                  }
                }
                text(' ');
                if (s.descroll4 >= 6) {
                  html(
                    'you experience a tranquil moment that invigorates the both of you.<br><br> You regain two <b>' +
                      'Stamina points</b> and ',
                  );
                  show(s.girlname, '$girlname');
                  text(' regains a small amount of ');
                  if (t.sex === 0) {
                    text('her');
                  } else {
                    text('his');
                  }
                  html(' <strong>STAMINA (+10)</strong>. ');
                  s.stampoints += 2;
                  s.tempstamina += 10;
                  text(' ');
                  if (s.girlid === 215 && s.quest_seve2 === 1 && s.masterlove >= 40) {
                    html(
                      '<br><br><strong>Seve:</strong> <em>' +
                        'You hear that? That humming sound coming from the trees? The oaks. Listen! Touch them. (Seve carefully guides your hand to one of the trunks, her eyes closed, mouth wide open).  <br>' +
                        '<br>' +
                        " These trees have been sucked into the very consciousness that is Raana. I believe it works just like how we humans are affected by the vibrations from the planet's core. There's an invisible network connecting all the trees. Something's communicating through them… They work like antennas. It doesn’t matter if they're not native to Raana. Everything's assimilated in one way or another. It's like an infection. Unavoidable, brilliant, mind-shattering (smile)…</em>" +
                        '<br><br> Your <strong>Occult skill (+1)</strong> has increased! ',
                    );
                    delete s.quest_seve2;
                    text(' ');
                    s.occult += 1;
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
              }
              text('  ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('  ');
              s.justexp = 6;
              text(' ');
              if (s.descroll === 1) {
                html(
                  ' This is hardly a location for dignified strollers - unless, of course, they are searching for prostitutes or black-market trading. <em>' +
                    'The docks</em>' +
                    ' are filled with dubious characters, open drug usage, and women selling their bodies for a few bucks.  <br>' +
                    '<br>',
                );
                if (s.descroll4 === 1) {
                  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && t.sex === 0) {
                    show(s.girlname, '$girlname');
                    html(
                      " feels repulsed by what she sees — half-naked teenagers providing blowjobs for a short fix, sickly beggars and ravenous stares from men who would promptly abduct her if you weren't there as her protector. <br>" +
                        "<br>The girl's <b>Arousal</b> and <b>Happiness</b> have decreased!",
                    );
                    s.happiness -= 2;
                    if (s.happiness <= 9) {
                      s.happiness = 10;
                    }
                    s.arousal -= 2;
                    text(' ');
                  } else {
                    if (t.sex === 0) {
                      text('The scenery convinces ');
                      show(s.girlname, '$girlname');
                      text(
                        " that she is in a better position than many of Ikaanos' girls, which increases her obedience toward you slightly.  ",
                      );
                      s.willpower -= 1;
                      text(' ');
                    } else {
                      text("It's both an awful and an exciting scenery for a man – but ");
                      show(s.girlname, '$girlname');
                      text(' does his best to hide what he feels about the decrepitude as you pass through it.');
                    }
                  }
                }
                text(' ');
                if (s.descroll4 === 2) {
                  if (s.cash >= 18) {
                    text(
                      "Regrettably, a cunning thief steals some of your cash at an unguarded moment. You're now 18 dollars poorer! ",
                    );
                    s.cash -= 18;
                  } else {
                    s.descroll4 = 3;
                  }
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text("On one occasion, you're compelled to ");
                  if (s.descroll3 === 1) {
                    text('chase away some vicious dogs who regard you as a suitable source of food! ');
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text('chase away a couple of troubled youths that try to shake you down in an alley. ');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text('scare away a couple of middle-aged and pitiful looking adventurers who demand that you ');
                    if (t.sex === 0) {
                      text('sell them ');
                      show(s.girlname, '$girlname');
                      text(' for a pittance.');
                    } else {
                      text('pay them a self-imposed toll fee.');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text('hit and chase away an old man who sexually harasses ');
                    show(s.girlname, '$girlname');
                    text(' and tries to rob both of you. ');
                  }
                  text(' ');
                  if (s.av_str <= 39 && s.av_melee <= 59 && t.sex === 0) {
                    html(
                      '<br><br> The girl is truly terrified by the incident, which increases her <strong>Fear (+2)</strong>' +
                        ' and <strong>Respect (+1)</strong> toward you. ',
                    );
                    s.afraid += 2;
                    s.respect += 1;
                    text(' ');
                  } else {
                    text('Your ');
                    show(t.callit, '_callit');
                    text(' does just as much chasing and shoving away as you do - because ');
                    if (t.sex === 0) {
                      text('she');
                    } else {
                      text('he');
                    }
                    text(' is far from the ');
                    if (t.sex === 0) {
                      text('cute girl');
                    } else {
                      text('dubious-looking guy');
                    }
                    text(' one might assume from ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' appearance. ');
                  }
                  text(' ');
                  s.justexp = 1;
                  text(' ');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text(
                    "You discover yourself in a religious ceremony, as an army of the Brothers of Ryzaan descends from Stokke Hill in order to convert Ikaanos' poorest citizens to the true religion. It adds another hour to your schedule and you must push your way through the stench-filled crowds gathered around the preachers.  ",
                  );
                  addhours(1);
                  s.daycount += 10;
                  s.justexp = 7;
                }
                text(' ');
                if (s.descroll4 === 5) {
                  html(
                    "You marvel at some historical homes and pay a visit to Ikaanos' oldest temples, cramming in as much sightseeing as possible. The area's energy-draining aura, on the other hand, depletes both of you of significant quantities of <b>" +
                      'Stamina</b>. ',
                  );
                  s.stampoints -= 2;
                  s.tempstamina -= 5;
                }
                text(' ');
                if (s.descroll4 >= 6) {
                  text('The scenes playing out as you do your sightseeing depress ');
                  show(s.girlname, '$girlname');
                  html(', whose mood becomes negatively affected <b>(Happiness decreased)</b>.  ');
                  if (t.sex === 0) {
                    text('She');
                  } else {
                    text('He');
                  }
                  text(' is especially   ');
                  if (s.descroll3 === 1) {
                    text(' struck by a pair of poor children begging outside one of the churches.  ');
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text(' struck by an injured, homeless dog rummaging through rubbish looking for food.  ');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text(' enraged by an aggressive pimp who is publicly abusing one of his girls. ');
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text("moved by a girl in her early teens who's begging for money outside one of the churches.");
                  }
                  text(' ');
                  s.happiness -= 2;
                  if (s.happiness <= 9) {
                    s.happiness = 10;
                  }
                  text('  ');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  "One of these roads leads out to a secluded part of the harbor that's a popular spot for fishing and gathering of seniors. ",
                );
                s.justexp = 9;
                html('<br><br>');
                if (s.descroll4 <= 3) {
                  if (s.cash >= 30 && s.descroll4 === 1) {
                    text(
                      'As you gaze out over the Irendorian sea, an urchin succeeds in stealing a 30-dollar gold coin from your pocket. You notice the theft too late and cannot identify a perpetrator in the crowd. ',
                    );
                    s.justexp = 8;
                    s.cash -= 30;
                  } else {
                    text(
                      ' You two have a pleasant moment together, standing peacefully next to one another and gazing out over the vast Irendorian sea. This circumstance draws you closer together, somewhat improving ',
                    );
                    show(s.girlnames, '$girlnames');
                    html(' <strong>Affection (+2)</strong> toward you. ');
                    if (t.sex === 1) {
                      html('In a strictly <em>brotherhood</em> way.');
                    }
                    text('  ');
                    s.masterlove += 2;
                  }
                }
                text(' ');
                if (s.descroll4 === 4) {
                  if (s.girlid === 1 && s.focus !== 2) {
                    text('The storytellers of the harbor captivate ');
                    show(s.girlname, '$girlname');
                    html(
                      " with their vivid legends as she joins an audience of children centered on the elderly men. She develops an interest in history and Raana's geography and develops a <b>" +
                        'Academic focus</b> from this point forward! ',
                    );
                    s.focus = 2;
                    text('  ');
                  } else {
                    text(' ');
                    show(s.girlname, '$girlname');
                    text(' is enveloped in tranquility as ');
                    if (t.sex === 0) {
                      text('she');
                    } else {
                      text('he');
                    }
                    text(' gazes out over the ');
                    if (s.weatherroll >= 5) {
                      text('calm');
                    } else {
                      text('stormy');
                    }
                    text(' Irendorian sea. ');
                    if (t.sex === 0) {
                      text('Her');
                    } else {
                      text('His');
                    }
                    html(' <b>Stress</b> is reduced by one!');
                    s.stress -= 1;
                  }
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text('Unfortunately, a crowd of out-of-luck citizens pull ');
                  show(s.girlname, '$girlname');
                  text(
                    " into a troublesome scene – centered around a sailor that's talking about the Maiden Islands, a place where escaped slaves are trying to build a new society. ",
                  );
                }
                text(' ');
                if (s.descroll4 >= 6) {
                  text(
                    "And you're treated to a very pleasant afternoon at the pier, conversing and joking with the elderly, watching some street entertainers and witnessing the fisherman reel in their catch. The lively atmosphere also has an effect on ",
                  );
                  show(s.girlname, '$girlname');
                  html(
                    ', whose <strong>Happiness (+2)</strong>' +
                      " increases by a small degree. Additionally, old-fashioned, honor-bound hospitality forces some smoked fish into your and your follower's hands - and it is impolite to refuse.   Your <b>" +
                      'Hunger</b> is greatly decreased as you finish the meal.',
                  );
                  s.happiness += 2;
                  s.hunger += 25;
                  text(' ');
                  if (s.mctraitmountain >= 100) {
                    text(' ');
                    s.masterhunger += 12;
                    text(' ');
                  } else {
                    text(' ');
                    s.masterhunger += 25;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                html(
                  ' One of the main roads snakes its way past the old town hall, which lies abandoned, before entering Horizon Square - a paved, open area that acted as the first city center right after the second wave of settlers came to Raana. <br>' +
                    '<br>',
                );
                if (s.descroll4 <= 3) {
                  text(
                    " Today, Horizon Square is teeming with people gathered to witness a theatrical performance unfold on a raised stage. This is a recurrent, tri-weekly event. Today's show  ",
                  );
                  if (s.descroll3 === 1) {
                    text(
                      'is a comedy sketch focused on a couch in a built-up living room. The props are fantastic, with many details, causing a mesmerizing draw that helps to enthrall the bystanders. ',
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text(
                      "is a combat-oriented adventure that features swordfights, stunning heroines, and mighty wizards. Although it's geared at a younger audience, the plot captivates both you and ",
                    );
                    show(s.girlname, '$girlname');
                    text(', and you stay to see the full performance. ');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text(
                      ' is structured around a monologue between two older men who share memories of their childhood. The skit is actually a political commentary, and the writer succeeds in conveying his message through the excellent acting.  ',
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text('is a sketch comedy about three shiftless men ');
                    if (s.faction.ikaanos.state === 1) {
                      text(
                        "who live on the Mastersphere. It's polite criticism, referencing solely the comforts and resources enjoyed by a Spheremaster, not as to how they really rule things on Raana. It's a lot of fun to see in any case!",
                      );
                    } else {
                      text(
                        "who lived on the Mastersphere before Chancellor Aria Bianchi came to power. It's an acid criticism that doesn’t spare any details.",
                      );
                    }
                    text(' ');
                  }
                  html('<br><div class="smalltex"><br></div> The show has made your ');
                  show(t.callit, '_callit');
                  html(' <strong>Happier (+2)</strong> and less stressed! ');
                  s.happiness += 2;
                  s.stress -= 1;
                  text('  ');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text('While sightseeing the century-old buildings, reminding you of a classic English town, ');
                  if (s.cash >= 50) {
                    text(
                      "someone succeeds in stealing a 50-dollar bill from your pocket! You fail to identify the thief, who's swallowed by the crowd long before you notice the bill is gone. ",
                    );
                    s.cash -= 50;
                  } else {
                    if (s.aca <= 39) {
                      html(
                        "you're somehow absorbed by the area's history, and walk around for over an hour marveling at the beauty of lost ages. This deeply nostalgic experience increases your <b>" +
                          'Academic skill</b> by one!',
                      );
                      s.aca += 1;
                      text(' ');
                    } else {
                      text('both you and your ');
                      show(t.callit, '_callit');
                      html(
                        ' feel relaxed and invigorated, causing a drop in stress and an increase in <b>Stamina</b> and <b>' +
                          'Stamina points!</b>',
                      );
                      s.tempstamina += 5;
                      s.stampoints += 2;
                      s.stress -= 1;
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll4 === 5) {
                  if (s.focus !== 1 && s.girlid !== 2) {
                    text("Feeling the winds of lost centuries, Ikaanos' history enthralls your ");
                    show(t.callit, '_callit');
                    text(', giving ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' an <b>Academic focus</b> and an urge to learn more about how the city was founded. ');
                  } else {
                    text('The long walk leaves ');
                    show(s.girlname, '$girlname');
                    text(' tired – ');
                    if (t.sex === 0) {
                      text('she');
                    } else {
                      text('he');
                    }
                    html("'s lost a considerable amount of <b>Stamina</b> and needs a rest when you return home.");
                    s.tempstamina -= 15;
                    if (s.tempstamina <= 0) {
                      s.tempstamina = 5;
                    }
                  }
                }
                text(' ');
                if (s.descroll4 >= 6) {
                  html(
                    'The air is considerably healthier up here in the hilly regions than it is down at the docks, as you can observe when you return along the way you came down. The view is breathtaking, with the vast Irendorian sea in the background, resulting in a reduction in <b>' +
                      'Stress</b> and an invigoration that restores <b>Stamina</b> for both of you. . ',
                  );
                  if (s.masterlove >= 40 && s.happiness >= 15) {
                    html('<br><br>');
                    el('b', {}, () => {
                      show(s.girlname, '$girlname');
                      text(': ');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text(' ');
                      if (s.descroll3 === 1) {
                        text('Wow! This is so beautiful. Thanks for taking me up here.');
                      }
                      text(' ');
                      if (s.descroll3 === 2) {
                        if (s.girlid === 2) {
                          text(
                            'I like this part of town – we used to live in the basement of one of the bakers here. He was kind to us. Not like most other men who just wanted to get inside my pants. ',
                          );
                        } else {
                          text("This place. It's fantastic. Looks like something from a history book. Wonderful. ");
                          if (s.tempstamina <= 20) {
                            text('(panting from exertion)');
                          }
                          text(' ');
                        }
                      }
                      text(' ');
                      if (s.descroll3 === 3) {
                        if (s.girlid === 1) {
                          text(
                            "Wow. I'm always nostalgic when I'm here. My uncle had a store at School street, selling used electronics that my father repaired. ",
                          );
                        } else {
                          text("It's so beautiful here. But still so… depressing with all the poor people. ");
                          if (s.girlid === 2) {
                            text("Trust me, I know what I'm talking about.");
                          }
                        }
                      }
                      text(' ');
                      if (s.descroll3 === 4) {
                        text(
                          "This place is marvelous. Wouldn’t it be nice if we'd live here instead? Set up a shop or something?",
                        );
                      }
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                  s.stress -= 1;
                  s.tempstamina += 5;
                  s.stampoints += 3;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('  ');
              if (s.descroll === 1) {
                text(' ');
                s.justexp = 10;
                text(' ');
                if (s.daycount >= 170 && s.daycount <= 190) {
                  text(
                    " At the moment, large groups are leaving office buildings as the day's work concludes and people return home. ",
                  );
                  t.lotspeople = true;
                } else {
                  text(
                    ' The streets are quiet at the moment — food carts, road cleaners, Skyguard police, and other service grunts provide some bustle, but the majority of people are inside, occupied with office work and other government tasks.  ',
                  );
                }
                html('<br><br>');
                if (s.descroll4 <= 2) {
                  text(' ');
                  if (t.lotspeople === true && t.status <= 3) {
                    text('The whirlwind of business suits has a detrimental effect on ');
                    show(s.girlname, '$girlname');
                    text(
                      ' – it serves as a reminder that there is a better world out there, reserved for a select few, and that ',
                    );
                    if (t.sex === 0) {
                      text('she');
                    } else {
                      text('he');
                    }
                    text(' is not one of them. Your ');
                    show(t.callit, '_callit');
                    html("'s <strong>Happiness</strong> has decreased!");
                    s.happiness -= 2;
                  } else {
                    html(
                      'The tranquility produces a dreamlike sensation — despite being in the heart of Ikaanos, everything is so calm around you. As you spend time here before returning home, you are alleviated of both <b>' +
                        'Stress</b> and exhaustion.',
                    );
                    s.stress -= 1;
                    s.stampoints += 2;
                    text(' ');
                  }
                }
                text(' ');
                if (s.descroll4 === 3) {
                  if (t.lotspeople === true && s.av_int >= 40) {
                    text('The whirlwind of corporate suits has an effect on ');
                    show(s.girlname, '$girlname');
                    text(', who is determined to improve ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' administration performance in the future. ');
                    if (t.sex === 0) {
                      text('She');
                    } else {
                      text('He');
                    }
                    html("'s gained a <b>Domestic focus!</b>");
                    s.focus = 4;
                  } else {
                    text(
                      'You spend some time in the central square, which is home to a large collection of street entertainers. The majestic shadow cast by the towering structures serve as a constant reminder to all visitors that they are in the heart of Ikaanos. Apart from that, your trek is rather normal and eventful. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text(
                    'You end up doing some classic sightseeing, and take a tour all the way up to the parapet in Union House',
                  );
                  if (s.weatherroll <= 4) {
                    text(', despite the bad weather');
                  }
                  text('. The view from there is fantastic and you marvel at the ');
                  if (s.weatherroll >= 5) {
                    text('gleaming');
                  } else {
                    text('wet');
                  }
                  text(
                    ' rooftops of Ikaanos that bulge downward to the Irendorian coastline. From there, white coral reefs stretch out into the endless expanse of water, looking almost like a gargantuan beast lurking underneath the surface. ',
                  );
                  if (s.av_int >= 40 && t.sex === 0) {
                    html('<br><br>The scenery makes ');
                    show(s.girlname, '$girlname');
                    html(' more interested in learning about geography. She gains an <b>Academic focus!</b>');
                    s.focus = 2;
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    'You meet a few acquaintances during your visit at the central square, with whom you converse and exchange information. ',
                  );
                  if (t.status <= 2) {
                    text('They notice your ');
                    if (s.age <= 19) {
                      text('teenage');
                    }
                    html(
                      ' slave, which increases your <b>Influence</b>' +
                        " by a small degree, as it's only reserved for the rich or influential to own slaves. ",
                    );
                  }
                  text(' You and ');
                  show(s.girlname, '$girlname');
                  text(
                    ' continue your sightseeing after about an hour of cheerful talking but nothing else of importance happens during your walk besides the rendezvous with old friends. ',
                  );
                  s.credit += 50;
                  text(' ');
                }
                text(' ');
                if (s.descroll4 >= 6) {
                  text('Walking about with your ');
                  show(t.callit, '_callit');
                  html(
                    ' is an excellent method to demonstrate to others that you are either wealthy or influential. In any case, it adds a little amount to your <strong>' +
                      'Influence (+10)</strong>. ',
                  );
                  s.credit += 10;
                  text('  ');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                html(
                  ' You exit the region swiftly, as there is little happening here at the moment, and enter <em>' +
                    "Crow's End</em>" +
                    ' after a fifteen-minute stroll. This region is split between contemporary, high-rise structures near <em>' +
                    'Hamilton Square</em> and older, wooden houses typical of a posh 1920s American suburb. ',
                );
                s.justexp = 5;
                t.crow = true;
                html('<br><br>');
                if (s.descroll4 <= 2) {
                  text(
                    ' This neighborhood, dubbed "Crow\'s Uptown," is awe-inspiring, with magnificent colonial homes erected by members of Ikaanos\' first important families before they relocated to Crystal Hill. ',
                  );
                  if (s.girlid === 1 || s.happiness >= 50 || s.av_aca >= 25) {
                    text('As you walk through the cobblestone roads, ');
                    show(s.girlname, '$girlname');
                    text(
                      ' is inspired by the winds of history and feel the urge to study the past and delve deeper into the stories of bygone shadows. ',
                    );
                    if (t.sex === 0) {
                      text('She');
                    } else {
                      text('He');
                    }
                    html(' gains an <b>Academic focus</b>!');
                    s.focus = 2;
                  } else {
                    show(s.girlname, '$girlname');
                    text(
                      ' appears to wander off into other thoughts, oblivious to the winds of history that blow about ',
                    );
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    text('. After admiring the ornate Church Road, a yawning and extremely fatigued ');
                    if (t.sex === 0) {
                      text('girl');
                    } else {
                      show(t.callit, '_callit');
                    }
                    text(' sighs with relief when you inform ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    text(' that it is time to return.');
                  }
                  s.justexp = 5;
                  text(' ');
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text(
                    " Strolling through the serene cobblestone streets is a pleasant experience. Chirping birds, upper-class children playing on wide lawns and the occasional bicycle delivery interrupt the serenity, but you're still enveloped in a therapeutic tranquility that alleviates ",
                  );
                  show(s.girlnames, '$girlnames');
                  html(' <strong>Stress</strong> and somewhat improves your <b>Stamina</b>.');
                  s.stress -= 4;
                  s.stampoints += 2;
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text('Walking through streets like this with a ');
                  if (s.age <= 19) {
                    text('young');
                  } else {
                    text('dutiful');
                  }
                  text(' ');
                  show(t.callit, '_callit');
                  html(
                    ' is a great way to raise your <b>Influence</b>' +
                      '. Numerous upper-class individuals notice your material possessions and will begin to identify you with prosperity. ',
                  );
                  s.credit += 30;
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    "This latter, more traditional section of Crow's End lulls you into a dreamlike state of historic bliss; its antique buildings, hidden behind iron-fitted doors, stir something inside you. As you wander through the cobblestone streets, it's tough not to fantasize about masonic meetings, occult rites, and hidden treasures. ",
                  );
                  if (s.girlid === 1 || s.happiness >= 60 || s.av_aca >= 35) {
                    text('You notice how the winds of history touch ');
                    show(s.girlname, '$girlname');
                    text(' too - giving ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' an <b>Academic focus!</b> ');
                    s.focus = 2;
                  }
                  text(
                    ' Otherwise, your trip is unremarkable and you decide to return home after some further sightseeing.',
                  );
                }
                text(' ');
                if (s.descroll4 === 6) {
                  html(
                    'You take a stroll around this opulent yet prosperous area, marveling at historic stone churches, unique cobblestone streets, and ornate porches that welcome guests to socialize in luxury. The walk is rather strenuous and significantly reduces both of your <b>' +
                      'Stamina</b>' +
                      ' levels. Nothing noteworthy occurs, and you decide to return after approximately an hour of aimless meandering about the area.',
                  );
                  s.stampoints -= 1;
                  s.tempstamina -= 5;
                }
                text(' ');
                if (s.descroll4 >= 7) {
                  if (s.weatherroll >= 6) {
                    text(
                      'While sightseeing around this opulent historic district, the nice weather suddenly takes a turn for the worse as gray clouds gather above and begin to hammer the cobblestones with rain. You have to take cover for at least 30 minutes to let the initial torrent of water settle somewhat and then head back to your house as swiftly as possible. Both you and ',
                    );
                    show(s.girlname, '$girlname');
                    html(
                      ' are exhausted as a result of the sudden change in weather, which results in a loss of <b>' +
                        'Stamina</b>.',
                    );
                    s.stampoints -= 1;
                    s.tempstamina -= 5;
                    s.weatherroll = 3;
                  } else {
                    text(' ');
                    if (s.masterlove <= 9 || s.scarefactor >= 2) {
                      text('Despite ');
                      show(s.girlname, '$girlname');
                      text("'s toxic tenseness, you succeed in dropping ");
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' guard slightly after asking ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('him');
                      }
                      html(
                        " some thoughtful, sensitive questions. It must be either the mysterious tranquility of Crow's End or your good luck. <br>" +
                          '<br>',
                      );
                      if (s.descroll3 === 1) {
                        text(
                          'You discuss somewhat mundane topics, such as family history and the future of your household, but the conversation draws you closer together, improving ',
                        );
                        show(s.girlnames, '$girlnames');
                        text(' Affection (+4) toward you.  ');
                        s.masterlove += 4;
                      }
                      text(' ');
                      if (s.descroll3 === 2) {
                        text('Although your themes are simple, they alleviate much of your ');
                        show(t.callit, '_callit');
                        text("'s resentment, resulting in an improvement in ");
                        if (t.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        html(' <strong>Affection (+5)</strong> toward you.');
                        s.masterlove += 5;
                        s.scarefactor -= 1;
                      }
                      text(' ');
                      if (s.descroll3 === 3) {
                        text("Your primary subject is Ikaanos' past and future. ");
                        if (s.girlid === 1 && s.focus !== 2) {
                          text('The dialogue triggers a rush of historical yearning in the girl, and your ');
                          show(t.callit, '_callit');
                          html(
                            "'s desire to learn more about her home planet and origin on Earth provides her with an <b>" +
                              'Academic focus!</b>',
                          );
                          s.focus = 2;
                        } else {
                          text('The discussion is quite engaging for ');
                          show(s.girlname, '$girlname');
                          text(' and ');
                          if (t.sex === 0) {
                            text('her');
                          } else {
                            text('his');
                          }
                          text(' unanticipated socializing with ');
                          if (t.sex === 0) {
                            text('her');
                          } else {
                            text('his');
                          }
                          text(' cruel master has improved ');
                          if (t.sex === 0) {
                            text('her');
                          } else {
                            text('his');
                          }
                          text(' Affection (+5) toward you.');
                          s.masterlove += 5;
                        }
                      }
                      text(' ');
                      if (s.descroll3 === 4) {
                        text('Your conversation delves deeper into the ');
                        if (t.sex === 0) {
                          text("girl's");
                        } else {
                          text("guy's");
                        }
                        text(' goals and ambitions and you detect a sense of fulfillment in ');
                        if (t.sex === 0) {
                          text('her');
                        } else {
                          text('him');
                        }
                        text(' as you focus totally on ');
                        if (t.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        text(' well-being – or so ');
                        if (t.sex === 0) {
                          text('she');
                        } else {
                          text('he');
                        }
                        text(' believes. In either case, ');
                        if (t.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        text(
                          ' favorable attitude toward you strengthens as a result of your comprehensive socialization. ',
                        );
                        s.masterlove += 4;
                        s.scarefactor -= 1;
                      }
                      text(' ');
                    } else {
                      text(
                        'While strolling through cobblestone alleys and admiring the polished facades, the two of you indulge in a casual yet intriguing conversation   ',
                      );
                      if (s.descroll3 === 1) {
                        text('regarding history, construction technology, and interior design.');
                      }
                      text(' ');
                      if (s.descroll3 === 2) {
                        text('concerning politics and the decline of Ikaanos during the last two centuries.');
                      }
                      text(' ');
                      if (s.descroll3 === 3) {
                        if (s.masterlove <= 29) {
                          text('on how to improve your relationship. At the moment, ');
                          show(s.girlname, '$girlname');
                          text(' appears to be rather accepting of ');
                          if (t.sex === 0) {
                            text('her');
                          } else {
                            text('his');
                          }
                          text(' fate as your ');
                          show(t.callit, '_callit');
                          text(', conversing about it as if it were perfectly natural. As a result of your talk, ');
                          if (t.npc.sex === 0) {
                            text('her');
                          } else {
                            text('his');
                          }
                          html(' <strong>WILLPOWER (-3)</strong> has decreased significantly. ');
                          s.willpower -= 3;
                        } else {
                          text('about how the two of you are getting along and you can see why ');
                          if (t.sex === 0) {
                            text('she');
                          } else {
                            text('he');
                          }
                          text(' prefers for things to remain unchanged. Your talk has increased ');
                          show(t.girlnames, '_girlnames');
                          html(' <strong>Affection (+3)</strong> toward you! ');
                          s.masterlove += 3;
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.descroll3 === 4) {
                        text(
                          'concerning politics. Unfortunately, you become entangled in a debate, eliciting indignation and resentment from ',
                        );
                        show(s.girlname, '$girlname');
                        text(' over your viewpoints. This slightly dampens ');
                        if (t.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        html(' <strong>Affection (-2)</strong> toward you. ');
                        s.masterlove -= 2;
                      }
                      text(' ');
                      if (s.descroll3 <= 2) {
                        text('Your exchange draws you closer together and ');
                        show(s.girlnames, '$girlnames');
                        html(' <strong>Affection (+2)</strong> toward you has improved!');
                        s.masterlove += 2;
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                }
                text('  ');
              }
              text(' ');
              if (s.descroll === 3) {
                text(' After gazing at the ');
                if (s.weatherroll <= 4) {
                  text('rain-drenched');
                }
                if (s.weatherroll === 5) {
                  text('grayish');
                }
                if (s.weatherroll >= 6) {
                  text('glistening');
                }
                html(
                  ' towers for a couple of minutes, you leave the square and stroll through the quiet suburbs of <em>' +
                    "Crow's End</em>" +
                    ". There is little activity here either, so you take one more plunge and head for Starship's Turn — a snakelike section of Red River that cradles a park-like area reserved for the few surviving functional vessels that provide tours of The Mastersphere. ",
                );
                s.justexp = 11;
                html('<br><br>');
                if (s.descroll4 <= 2) {
                  text(
                    "You're a long way from home and hoping to see something worthwhile along the way — perhaps a spaceship taking off or one of the large military terrain vehicles delivering troops to a neighboring town. Regrettably, nothing of the kind occurs — everything is peaceful and uneventful. The lengthy expedition has however left a mark in your stamina, which has decreased by a small amount.  ",
                  );
                  s.stampoints -= 1;
                  s.tempstamina -= 5;
                }
                text(' ');
                if (s.descroll4 === 3) {
                  html(
                    ' Unfortunately, there is nothing fascinating going on at the base, so you decide to make a trip to the nearby river, which marks the western border of <em>' +
                      'Ikaanos City</em>.  ',
                  );
                  if (s.descroll3 === 1) {
                    text(
                      ' The rolling plains of grass leading down to the water are almost empty, and you use the opportunity to take a much-needed rest while absorbing the beautiful scenery. One last breather before heading home. ',
                    );
                    if (s.action2b === false && t.sex === 0) {
                      el('em', {}, () => {
                        text('Making an attempt to seduce/declare affection for ');
                        show(s.girlname, '$girlname');
                        text(' will be much easier if you do so now!');
                      });
                      s.inchance = true;
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    html(
                      " At the moment, a crew of fishermen are trying their luck in the seas. Their nearly hypnotic labor enthralls both of you - an endless repetition of throws and reel-ins. The scenery reduces your slave's <strong>" +
                        'stress</strong> level, and you reclaim one <b>Stamina point! </b> ',
                    );
                    s.stress -= 1;
                    s.stampoints += 1;
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text(
                      ' You find the perfect spot for a breather, underneath a small, domestic haal-tree. The branches provide cover from ',
                    );
                    if (s.weatherroll <= 4) {
                      text('the rain');
                    }
                    if (s.weatherroll === 5) {
                      text('the wind');
                    }
                    if (s.weatherroll >= 6) {
                      text('the sun');
                    }
                    text(" and create a nice atmosphere that's very relaxing for the both of you. ");
                    if (s.masterlove >= 35 || s.happiness >= 40 || s.av_survival >= 30) {
                      show(s.girlname, '$girlname');
                      text(
                        ' takes the initiative and lights a campfire, which completes the setting with a last touch of perfection.',
                      );
                      s.happiness += 1;
                    }
                    html(
                      ' You recover a few <b>Stamina points</b> and your slave is relieved of some of her <strong>' +
                        'Stress</strong>. ',
                    );
                    s.stampoints += 2;
                    s.stress -= 1;
                    s.happiness += 1;
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    html(
                      "The area around the water's edge is known to contain valuable debris from decommissioned or destroyed spacecraft. Scavengers recovered the majority of the <em>" +
                        'DuraSteel</em>' +
                        ' a long time ago, but if you know where to search and what to look for, you could strike gold.<br>' +
                        '<br>',
                    );
                    s.skillroll = random(1, 100);
                    s.chance = s.masterint;
                    s.chance -= s.skillroll;
                    if (s.chance >= 1) {
                      text(
                        'Today, you succeed in seizing that good fortune as you retrieve some metal debris that you may sell at a market for a profit! ',
                      );
                      s.skillroll = random(4, 10);
                      s.swag += s.skillroll;
                      show(s.skillroll, '$skillroll');
                      html(' units of <b>Merchandise</b> added to inventory!');
                    } else {
                      text(
                        ' That good fortune is not with you today as you embark on a salvage mission along the beaches and return empty-handed. You and ',
                      );
                      show(s.girlname, '$girlname');
                      text(' then prepare to exit the river for the time being.');
                    }
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text(
                    'You set up a temporary camp underneath an old oak tree and enjoy the quiet peace for an hour before heading back. ',
                  );
                  if (s.weatherroll <= 4) {
                    text(
                      'The rain pours fiercely around your natural gazebo, but it is unable to reach you since you have sought shelter beneath the branches. Except for the fact that you got wet, your voyage has been unremarkable.',
                    );
                  }
                  if (s.weatherroll === 5) {
                    text(
                      'Regrettably, grey clouds have begun to surge in from the east, signaling the approach of a storm. Your visit to the park comes to a close without any additional events or adjustments.',
                    );
                    s.weatherroll = 2;
                    text(' ');
                  }
                  if (s.weatherroll >= 6) {
                    text(
                      "However, you're having difficulty leaving the location since the brilliant sun generates a fascinating ambiance that draws you into a drowsy mood. Your ",
                    );
                    show(t.callit, '_callit');
                    text(' has significantly reduced ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    html(" <strong>Stress</strong> level, and you're feeling really energized.");
                    s.stampoints += 2;
                    s.stress -= 3;
                    s.happiness += 1;
                  }
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text(
                      ' After almost twenty minutes of exploring around the region, you come across something remarkable. An eight-wheeled vehicle in the shape of a caterpillar crawls out of one of the garages and proceeds north on one of the main routes. ',
                    );
                    if (s.skyguard_disp >= 10) {
                      text(
                        "You, as a licensed soldier, recognize the machine as a heavily armed troop carrier capable of transporting up to twenty soldiers. You suspect it's on its way to Fort Ablois, which has recently been the target of hostile activities.",
                      );
                    }
                    text('  ');
                    if (s.girlid !== 4 && s.av_tech >= 20) {
                      show(s.girlname, '$girlname');
                      text(
                        ' is intrigued with the mechanical carrier and desires to learn more about propellants, science, and technology. ',
                      );
                      if (t.sex === 0) {
                        text('She');
                      } else {
                        text('He');
                      }
                      html(' gains a <b>Tech focus</b>!');
                    }
                    text('  ');
                  } else {
                    html(
                      ' You take a seat beneath an ancient haal-tree and unwind for a half hour before <strong>' +
                        'something unexpected</strong> occurs. A <em>lurkmite</em>' +
                        ', a monstrous crab the size of a domestic dog, leaps from the sea and attacks you! Although it is a simple adversary to vanquish, the experience injects the two of you with adrenaline. ',
                    );
                    if (s.av_melee <= 39 && s.av_ranged <= 39 && s.girlid !== 2) {
                      text('As you settle down, ');
                      show(s.girlname, '$girlname');
                      text(' expresses gratitude for preventing ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(" tendons from being severed by the creature's claws, increasing ");
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      html(' <strong>Respect</strong> for you by one point! ');
                      s.respect += 1;
                      s.justexp = 1;
                      text('  ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll4 === 6) {
                  text(' ');
                  s.justexp = 12;
                  text(' You and ');
                  show(s.girlname, '$girlname');
                  text(' locate a suitable location for establishing a temporary camp - ');
                  if (s.descroll3 === 1) {
                    text(' inside a lush grove of young haal-trees');
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text(' under an old oak tree with sprawling branches');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text(' inside a ruined, concrete monument');
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text(' under a protruding cliff');
                  }
                  text(' that protect');
                  if (s.descroll3 >= 2) {
                    text('s');
                  }
                  text(' you from  ');
                  if (s.weatherroll <= 4) {
                    text('the pouring rain outside. ');
                  }
                  text(' ');
                  if (s.weatherroll === 5) {
                    text('the blowing winds. ');
                  }
                  text(' ');
                  if (s.weatherroll >= 6) {
                    text('the merciless sun. ');
                  }
                  text(' While constructing a campfire, the two of you discuss some lighthearted topics ');
                  if (s.willpower >= 1 || s.masterlove >= 40) {
                    text(' ');
                    if (s.masterlove <= 9 || s.scarefactor >= 2) {
                      text(' - like your recent treatment of ');
                      show(s.girlname, '$girlname');
                      text('. ');
                      if (t.sex === 0) {
                        text('She');
                      } else {
                        text('He');
                      }
                      text(' has several grievances about your manners and warns that if this continues, ');
                      if (t.sex === 0) {
                        text('she');
                      } else {
                        text('he');
                      }
                      text(' may find another place to stay. ');
                    }
                    text(' ');
                    if (s.masterlove >= 10 && s.masterlove <= 19) {
                      text(' - addressing some of ');
                      show(s.girlnames, '$girlnames');
                      text(' concerns about the way you treat ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('him');
                      }
                      text('. ');
                      if (t.sex === 0) {
                        text('She');
                      } else {
                        text('He');
                      }
                      text(' has a lot on ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' mind and sharing this tranquil moment with you releases a burden off ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' heart. Your ');
                      show(t.callit, '_callit');
                      html("'s <strong>Happiness</strong> and ");
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      html(' <strong>Affection (+2)</strong> toward you has improved. ');
                      s.masterlove += 2;
                      s.happiness += 2;
                    }
                    text(' ');
                    if (s.masterlove >= 20 && s.masterlove <= 39) {
                      text(' - managing your household, ');
                      show(s.girlnames, '$girlnames');
                      text(
                        ' future with you and how to enhance some aspects of business and spending. Your time together yields results, as the ',
                      );
                      if (t.sex === 0) {
                        text('girl');
                      } else {
                        text('guy');
                      }
                      html(' appears to be both <strong>happier</strong> and less <strong>stressed</strong> than ');
                      if (t.sex === 0) {
                        text('she');
                      } else {
                        text('he');
                      }
                      text(' was previously.');
                      s.happiness += 2;
                      s.stress -= 2;
                      text(' ');
                    }
                    text(' ');
                    if (s.masterlove >= 40 && s.masterlove <= 74) {
                      text(
                        " - dealing with everything from politics to ways to increase your garden's production. You converse with ",
                      );
                      show(s.girlname, '$girlname');
                      text(' as if ');
                      if (t.sex === 0) {
                        text('she');
                      } else {
                        text('he');
                      }
                      text(' was a real friend and ');
                      if (t.sex === 0) {
                        text('she');
                      } else {
                        text('he');
                      }
                      text('  appears sincere in ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' desire to work with you to improve the standards of your household. ');
                      show(s.girlnames, '$girlnames');
                      html(' <strong>Happiness</strong> and <strong>Affection</strong> toward you have improved!');
                      s.happiness += 2;
                      s.masterlove += 4;
                      if (s.masterlove >= 75) {
                        s.masterlove = 74;
                      }
                    }
                    text(' ');
                    if (s.masterlove >= 75) {
                      text(
                        " - dealing with your future together and determining how to improve your household's condition. ",
                      );
                      show(s.girlname, '$girlname');
                      text(' chats with you as if ');
                      if (t.sex === 0) {
                        text('she was your soulmate');
                      } else {
                        text('he was your brother');
                      }
                      text(
                        ' - discussing topics that touch on everything from domestic things to building a wealthy business empire. ',
                      );
                      if (t.sex === 0) {
                        text('Her');
                      } else {
                        text('His');
                      }
                      html('  <strong>Happiness (+4)</strong> has increased! ');
                      s.happiness += 4;
                    }
                    text(' ');
                  }
                  text(' ');
                  if (
                    s.willpower <= 0 &&
                    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
                    s.masterlove <= 39
                  ) {
                    text('in which your humble ');
                    show(t.callit, '_callit');
                    text(' extols the virtues of everything you do for ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    text(' and expresses ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' complete satisfaction with serving you in whatever manner imaginable.');
                    if (s.masterlove <= 24) {
                      text('However, you sense a small flicker of resentment in ');
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      text(' gaze and suspect that ');
                      if (t.sex === 0) {
                        text('she');
                      } else {
                        text('he');
                      }
                      text(' is only saying this to appease you.');
                    }
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll4 >= 7) {
                  if (s.descroll3 === 1) {
                    text(
                      " After circumnavigating the barrier that separates the spacecraft hangar from unauthorized personnel, a rumbling sound from a charging ion thruster signals that you're about to experience something amazing. A minute later, a giant ship, at least 70 yards in length, rises from within the hangar and launches into space. The experience elevates ",
                    );
                    show(s.girlnames, '$girlnames');
                    text(' spirit, imbuing ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' with an immediate <strong>Tech focus</strong> that increases ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' chances of success in medicine and science.');
                    s.justexp = 2;
                  } else {
                    text('Regrettably, very little activity is occurring here at the moment. You and ');
                    show(s.girlname, '$girlname');
                    text(' establish a makeshift camp to restore your stamina before returning home. ');
                    if (s.masterlove <= 9 || s.happiness <= 12) {
                      text('Your ');
                      show(t.callit, '_callit');
                      text(
                        ' has stayed silent and sullen during the journey and you have had no beneficial effect on ',
                      );
                      if (t.sex === 0) {
                        text('her');
                      } else {
                        text('him');
                      }
                      if (s.masterlove <= 9 && s.happiness >= 13) {
                        text(' due to ');
                        if (t.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        text(' resentment toward you');
                      }
                      if (s.masterlove >= 10 && s.happiness <= 12) {
                        text(' due to ');
                        if (t.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        text(' depression');
                      }
                      text('.');
                    } else {
                      if (t.sex === 0) {
                        text('The girl');
                      } else {
                        text('Your bro');
                      }
                      text(
                        ' prepares a simple tea over the fire, which provides you with the energy to return home without incurring any penalty. ',
                      );
                    }
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(' You decide to savor this moment by taking a nightly stroll through the neighborhood. <br><br>');
        if (s.willpower >= 1) {
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            if (s.descroll === 1) {
              text('Unfortunately, ');
              show(s.girlnames, '$girlnames');
              text(
                ' near constant mood of disdain and bitterness prevents any chance of enjoying a pleasant experience. ',
              );
            }
            text(' ');
            if (s.descroll >= 2) {
              text("Sadly, you're not getting much out of tonight - ");
              show(s.girlname, '$girlname');
              text(
                ' refuses to even walk beside you as you take the first steps through shadowy Redhaven. At the very least, the chill of the night air cleanses you as it snakes down your lungs.',
              );
              s.stampoints += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10 && s.masterlove <= 39) {
            text(' ');
            if (s.descroll === 1) {
              show(s.girlname, '$girlname');
              text(
                ", on the other hand, seems a little uneasy and does not appear thrilled at your invitation to go outside. You're not sure if ",
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(
                ' reluctance stems from the hazards lurking in the city at this hour or simply the prospect of spending time with you.',
              );
            }
            text(' ');
            if (s.descroll >= 2) {
              text('Unfortunately, ');
              show(s.girlname, '$girlname');
              text(' does not share your enthusiasm. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' follows you out past the gates but you sense that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' will be emotionally distant tonight.');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 40 && s.masterlove <= 74) {
            text(' ');
            if (s.descroll === 1) {
              text('Without hesitation, ');
              show(s.girlname, '$girlname');
              text(' tags along, eager and enthusiastic about spending some casual time with you. ');
            }
            text(' ');
            if (s.descroll >= 2) {
              show(s.girlname, '$girlname');
              text(
                " immediately jumps on the train, eager to feel Ikaanos' nocturnal pulse, disregarding your belief that you are going to embark on a peaceful walk. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 75) {
            text(' ');
            if (s.descroll === 1) {
              if (t.sex === 0) {
                text('As you pass through the gates and into the darkness, ');
                show(s.girlname, '$girlname');
                text(" takes your hand in hers. She's animated, clearly anticipating a romantic time with you.");
              } else {
                text('As you exit the gates and head down towards the bustling center of Redhaven, ');
                show(s.girlname, '$girlname');
                html(' reveals a pipe from his pocket, almost demanding that the two of you should share it.<br><br>');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Here you go, brother. This is a fine night for the finest tobacco.</em>');
              }
            }
            text(' ');
            if (s.descroll >= 2) {
              text(' ');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.sex === 0) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text('What a nice idea!');
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text("This night feels special. I'm so happy I'm spending it with you. Let's go!");
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text("Oh this will be so romantic. Let's go!");
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text("That'll be wonderful. After you, my dear!");
                  }
                  text(' ');
                } else {
                  text(' Oh, yes, brother. This is life! ');
                  if (t.girlid === 29 || t.age >= 45) {
                    text(
                      "I'm old, but I'll never grow tired of the simple things. Like a casual walk with a good friend.",
                    );
                  }
                  text(' ');
                }
                text(' ');
              });
              html('<br><br>');
              if (t.sex === 0) {
                text(
                  " You're immediately followed by an exuberant and eager girl who hopes your stroll through the beautiful night turns romantic. ",
                );
              } else {
                text(' ');
                show(s.girlname, '$girlname');
                text(
                  ' follows your side as you begin walking down toward the bustling late-night center of Redhaven. ',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 0) {
          text(' Your ');
          show(t.callit, '_callit');
          text("'s obedience demonstrates no animosity or resistance to your decision to go for a walk outside. ");
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' is subservient to you, just as ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' is when you ');
          if (t.sex === 0) {
            text('invite her into your bedchamber');
          } else {
            text('command him to perform the most ghastly tasks in your household');
          }
          text('. ');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          text(
            "After traveling through Redhaven market, which is still buzzing with activity, you continue south to escape the boisterous nightlife emanating from Hamilton Square. The clouds above you clear once again, and you're both feeling energized by the walk, which results in a decrease in ",
          );
          show(s.girlname, '$girlname');
          html("'s <b>Stress</b> and an increase in your <b>Stamina points</b>.");
          s.stress -= 2;
          s.stampoints += 2;
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'You take the wrong exit off Redhaven pike and are forced to detour through an area you thought you knew intimately. In any case, the stroll is invigorating for both of you, resulting in a decrease in ',
          );
          show(s.girlnames, '$girlnames');
          html(' <strong>Stress</strong>. ');
          if (s.descroll <= 2 && s.masterlove <= 29) {
            text('Additionally, the extended trip benefits your connection by clearing ');
            if (t.sex === 0) {
              text("the girl's");
            } else {
              show(s.girlname, '$girlname');
              text("'s");
            }
            text(' subconscious mind of any bitterness ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' may harbor about your relationship.');
            s.masterlove += 3;
            text(' ');
          } else {
            html(
              "Additionally, you're inspired by the glittering skies overhead, which replenish three <strong>" +
                'Stamina points</strong>!',
            );
            s.tired = false;
            s.stampoints += 3;
            text(' ');
          }
          s.stress -= 2;
        }
        text(' ');
        if (s.descroll2 >= 3) {
          html(
            'You stay away from the glaring illumination of Redhaven market, which is still bustling with activity. Rather than that, you cross the border to <em>' +
              'Westside</em>' +
              ', where the halting assembly machines and exhausted working-class families provide a more secluded atmosphere. ',
          );
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            show(s.girlnames, '$girlnames');
            text(' ');
            if (s.age <= 19) {
              text('teenage angst is still boiling ferociously inside ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(", and despite the peaceful settings, you're nowhere near settling ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' down.');
            } else {
              text('Resentment and hostility are still boiling within ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(" and you're having difficulty putting ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' into a more calm mood, despite the peaceful surroundings.');
            }
          } else {
            html(
              "The ambiance around you - sparkling stars, warm lights and winding, narrow roads, create a perfect mix to take someone's mind off brooding things. <br>" +
                '<br>You regain one <b>Stamina point</b>. ',
            );
            show(s.girlnames, '$girlnames');
            html(' <b>Happiness</b> is also increased by a small degree.');
            s.happiness += 3;
            s.stampoints += 1;
            text('  ');
          }
        }
        text(' ');
        if (s.descroll2 === 9999) {
          text(
            ' After leaving your nearby neighborhood, you make your way away from the bustling region surrounding Redhaven market, hoping to have some ',
          );
          if (t.sex === 0) {
            text('alone');
          } else {
            text('bro');
          }
          text(' time with ');
          show(s.girlname, '$girlname');
          html('. <b>Big mistake!</b><br><br>');
          if (s.descroll3 === 1) {
            text('Within seconds of being aware that you are being followed, two men leap out and assault you!');
            s.combat = 51;
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('Suddenly and unexpectedly, a destitute man materializes from nowhere and assaults you!');
            s.combat = 52;
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'Two young men hoping for easy money assault you and your slave after taking a shortcut via an alley!',
            );
            s.combat = 53;
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              'A stealthy robber-murderer stalks you and rushes to action as you take a shortcut via a narrow alley!',
            );
            s.combat = 54;
          }
          text(' ');
          s.action5b = true;
          text(' ');
        }
        text(' ');
        s.action1b = true;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.action2 === true && s.event2 === true) {
      text(' ');
      t.charm = true;
      text(' ');
      include('MainAffectEngine');
      text(' ');
      if (s.inchance === true) {
        s.chance += 25;
      }
      text(' ');
      if (t.npc.hate >= 2) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.hate = 1;
          text(' ');
          if (t.npc.hate >= 10) {
            t.hate = 2;
          }
          text(' ');
          if (t.npc.hate >= 20) {
            t.hate = 5;
          }
          text(' ');
          if (t.npc.hate >= 30) {
            t.hate = 10;
          }
          text(' ');
          include('Success');
          html('<br><br> Despite ');
          show(s.girlnames, '$girlnames');
          html(
            ' obvious dislike toward you, a part of her actually believes that things may soon change for the better. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 4) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "I… I understand that you've punished me for a reason but… Yes, that would be very nice. If things would change.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "You know that I will always stick my butt out if you want to punish it… But I hope my obedience can make you reconsider how you're treating me. That would be very nice, ",
                );
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('(Trembling voice) I am… happy to hear that from you, ');
                show(s.callname, '$callname');
                text(
                  ". I understand you've done… everything for a reason. I will never sway in my obedience toward you. Know that, my Lord.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I… Your slave is speechless, ');
                show(s.callname, '$callname');
                text(". I am… happy that you're reconsidering how you chose to treat me. ");
              }
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 50) {
                text(
                  "But… Please don't stop doing those things you've shown me down in the basement. I find them… quite arousing… ",
                );
              }
              text(' ');
            } else if (t.npc.willpower <= 24) {
              text(' ');
              if (s.descroll2 === 1) {
                text("I… I don't know why you did what you did but I'm happy if you would reconsider everything.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I actually like what I'm hearing, ");
                show(s.callname, '$callname');
                text('. That would be fantastic. ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('If you really mean it, prove it. I know you are a good man, somewhere, deep inside.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I hope you speak truthfully. I really do. Let's turn the page. Your actions from now on will decide how I perceive you, ",
                );
                show(s.callname, '$callname');
                text('. ');
              }
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40) {
                text("Also know that some things you do… are actually quite arousing. As long as you don't push it.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'Oh. He suddenly speaks like a real man. (Long pause) Well, okay, I am willing to make a new assessment of your character. But I will never, ever forget. Okay?',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "(Long pause) Nice words. But you should understand that I will never forget what you did to me. (Sighs) But carrying around hate is really exhausting. I'm willing to turn the page. No, I'm willing to write an entirely new book. You're the writer, and I am the reader. It's up to you now.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "(Laughs) Nice words. (Long pause) You're serious about this? I won't forget what you did but carrying around all this hate really destroys me. Maybe I'll give you another chance… It all depends on your next step. ",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "(Long pause) You sound sincere… I don’t know if I can trust you but all this hate is eating me from the inside. I will never forget what you did but I'm willing to turn the page. Choose your next step wisely. ",
                );
              }
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40) {
                text(
                  "But you should know that some of the things we've done together… are actually quite arousing. I hope you won't turn into a vanilla guy now.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br> Her ');
          el('strong', {}, () => {
            text('Hate (-');
            show(t.hate, '_hate');
            text(')');
          });
          html(' and <strong>Affection (+1)</strong> toward you have been modified! ');
          t.npc.hate -= t.hate;
          text(' ');
          s.masterlove += 1;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br> You fail to influence ');
          show(s.girlnames, '$girlnames');
          html(' feelings toward you. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 4) {
              text(' ');
              if (s.descroll2 === 1) {
                text("(Long pause) I am… your servant, and all the things you've done… I probably deserve it.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  '(Fake smile) I hold no grudge against you. I am your sex toy, your slave, and your obedient servant.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('(Fake smile) I love… you, ');
                show(s.callname, '$callname');
                text(". I don't hold anything against you. My body and my mind belongs to you.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('(Fake smile) Your words are worthy of a poem, ');
                show(s.callname, '$callname');
                text(
                  '. I am your humble servant, holding no grudge against you, always ready to offer my body and my services. ',
                );
              }
              text(' ');
            } else if (t.npc.willpower <= 24) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "I… I don’t know if I can trust you. All the things you've done… I just… can't forget. But thanks for trying. ",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('(Long, unanswered silence)…');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Oh. Nice words. I thank you for that. But I… don't know if I can forget, ");
                show(s.callname, '$callname');
                text(". It's just too… much…");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Your words are… fantastic… But trust cannot be bought with mere words… Only actions can…');
              }
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40) {
                text(
                  "I've actually… enjoyed some of the things we've done together. But my emotions are too… corrupted… ",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "You speak like a real man… But I can't trust those words. You've been an absolute asshole. I will never forget.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "(Long pause) You actually believe I'm willing to forget all the things you've done to me? Asshole…",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("You've been a monster. How could I ever forget that? No fucking way. ");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "How could I ever believe the words of a monster… I'm actually offended by your words (laughs and shakes her head). ",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (s.chance <= 0 && s.willpower >= 1) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll4 === 1) {
            text(
              'Your words come out differently than you intended, sounding more desperate than what you expected. You have no effect on ',
            );
            show(s.girlname, '$girlname');
            text(', who sits silent for an uncomfortable length of time before responding:');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('You sound a bit odd and have no positive effect on ');
            show(s.girlname, '$girlname');
            text('.');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('Your remarks have no effect on ');
            show(s.girlname, '$girlname');
            text('. After an awkwardly prolonged silence, she responds:');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text('Your charms are inadequate to convince ');
            show(s.girlname, '$girlname');
            text('.');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text("The recent acts of cruelty you've committed further undermine any attempts to earn her attention.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text(
              "You're forced to clear your throat at precisely the wrong time, making you sound nervous and uncertain. After an uncomfortable lengthy pause, ",
            );
            show(s.girlname, '$girlname');
            text(' responds:');
          }
          text(' ');
          if (s.descroll4 === 6) {
            text('You have had no favorable impact on ');
            show(s.girlname, '$girlname');
            text(
              '. Her remarks confirm that you have very certainly turned her off rather than increasing her affection:',
            );
          }
          text(' ');
          if (s.descroll4 === 7) {
            show(s.girlname, '$girlname');
            text("'s mind is elsewhere, and you are unable to connect with her on an emotional level. ");
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text("Your previous cruelty to her significantly reduces your chances of obtaining the girl's devotion.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 8) {
            text('There is no response to your words just an awkward silence. They have evidently had no effect on ');
            show(s.girlname, '$girlname');
            text('. ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text('You have a suspicion that her profound anger toward you adds another degree of difficulty.');
            }
            text(' ');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Just fuck off, okay? I don’t wanna talk to you. ');
                if (s.masterage >= 45 && s.age <= 19 && t.status !== 9) {
                  text("You're such a perv. I could be your daughter!");
                }
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I don’t believe you! How should I? Your actions are the opposite of your words! ');
                if (s.willpower >= 40) {
                  text('Asshole!');
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Please, don’t bother, okay?');
                if (s.willpower >= 40) {
                  text('Just leave me the fuck alone!');
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I don’t believe you. You're just a mean");
                if (s.masterage >= 46) {
                  text(', old');
                }
                text(' asshole.');
                if (s.willpower >= 40) {
                  text(' And a fucking pervert!');
                }
              }
              text(' ');
              if (s.willpower >= 40) {
                s.defcount += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'Ehm… Okay… Good that you feel that way. Sorry, but I don’t think I share your… feelings. Not right now.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Well… I don’t know what to say. Sorry but… I don’t feel the same way, okay?');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Please, I\'m not your… "thing", okay? ');
                if (s.masterage >= 45 && s.age <= 19 && t.status !== 9) {
                  text('That could be your daughter.');
                }
                text(' ');
                if (s.masterlove <= 59) {
                  text("I'm with you because I… have to. For various reasons.");
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                if (s.masterage >= 46 && s.age <= 19) {
                  text(
                    "Come on… I think it's kinda sick that an old guy like you want a teenager as your partner. Just leave that thought, okay?",
                  );
                } else {
                  text('I don’t know what to say really. I must inform you that I don’t share that thought. Okay? ');
                }
                text(' ');
                if (s.willpower <= 19) {
                  text('But I don’t wanna upset you. Please, try to understand me, okay? (nervous smile) ');
                }
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 40 && s.masterlove <= 74 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('I like you. I do! But… I don’t know what to say really. Thanks. ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("Well, thank you. That's good to know.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('(Blushing) Well… Okay… Should we head back?');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("(Blushing) I'm getting tired. Should we head back?");
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 75 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('I like you too dear. Sorry, my mind is… somewhere else. ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Don’t smother me with your love now, dear. You sound desperate!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "You're sounding desperate, dear! Perhaps I should take over and become your master? Master-ess? (Smiling)",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "Haha, stop it. You sound like an insecure schoolboy when you say it like that! Let's get back, okay?",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower <= 0) {
          text(' ');
          s.descroll = random(1, 4);
          text(' ');
          if (s.descroll === 1) {
            text('Your proclamation is met by a wave of respect and obedience. ');
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(
              ' welcomes your proclamation with just the type of gratitude a slave should have for her master’s kindness.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('You get exactly the expected answer from ');
            show(s.girlname, '$girlname');
            text(':');
          }
          text(' ');
          if (s.descroll === 4) {
            show(s.girlname, '$girlname');
            text(' answers just as an obedient slave should do when a master speaks nice words to her:');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('(Trembling voice) I… I am happy that you like me. I… Like you too… ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('And I… I love you too… ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('… Thank you… I’m… I’m also in love with you, ');
                show(s.callname, '$callname');
                text(". And… I'm serving you as a lover should.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I am grateful, sir. I… I love you too… ');
                if (s.age <= 19) {
                  text('I am your teenage servant, sex-slave… and everything else you want me to be.');
                }
              }
              html('<br><br>');
            });
            text(
              ' Despite the girl’s affectionate words, a strained tone in her voice reveals that it’s probably not how she really feels about you. ',
            );
          }
          text(' ');
          if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('I love you too, ');
                show(s.callname, '$callname');
                text('. I’m entirely dedicated to you. My master.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Thank you for your kind words. I’m glad you’re satisfied with me.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I’m glad you’re satisfied with your slave, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('It makes me happy that you love me, ');
                show(s.callname, '$callname');
                text('. I… I love you too, of course.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 40 && s.masterlove <= 74 && s.scarefactor <= 1) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('I also love you, ');
                show(s.callname, '$callname');
                text('. I devote myself entirely to you – with my ');
                if (s.age <= 21) {
                  text('young');
                }
                text(' body and my spirit. ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Thank you, ');
                show(s.callname, '$callname');
                text('. I’m also in love with you.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('You make me so happy – It is my sincere hope that I’ll be able to continue serving you.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I love you too, ');
                show(s.callname, '$callname');
                text('. Very much. Thanks for showing appreciation.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 75 && s.scarefactor <= 1) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('And you are my master – bodily, mentally, and spiritually. I am yours forever.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'And I love you too. I think of nothing else than serving you – with my body, my mouth, and by tending to your home.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('You make me really happy. Please, ');
                show(s.callname, '$callname');
                text(', never push me away – I want to serve you forever. I love you.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Oh and I love you too. I focus my mind entirely on you. I think of nothing else than how to serve your cock, your household, and to ensure your well-being.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1 && s.willpower >= 1) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.descroll4 === 1) {
            text('Your words hit on just the right spot and convince ');
            show(s.girlname, '$girlname');
            text(' that you speak truthfully');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(', even if you recent behavior toward her tells differently');
            }
            text('.');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('Your words sound sincere and affectionate, ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text('full of apologetic undertones that aim to erase the resentment she’s feeling toward you.');
            } else {
              text('trying to forge an understanding that she’s better off with you than anywhere else.');
            }
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('Your words come out just perfect and positively affects the girl’s affection for you.');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text('You sound like a real nice-guy, sincere and ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text('apologetic');
            } else {
              text('caring');
            }
            text(', hoping that your lenient nature will persuade ');
            show(s.girlname, '$girlname');
            text(' into becoming ');
            if (s.masterlove >= 60) {
              text('even');
            }
            text(' more affectionate toward you.');
          }
          text(' ');
          if (s.descroll4 === 5) {
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' Despite your recent cruelty and bad behavior, your words touch right on ');
              show(s.girlnames, '$girlnames');
              text(
                ' emotions, and she begins to believe that this might be a turning point that’ll make things better. ',
              );
            } else {
              text(
                'Your combination of words, loving sincerity, and a caring gaze touch on just the right spot, positively affecting ',
              );
              show(s.girlname, '$girlname');
              text(' and her emotions for you.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 6) {
            text('You sound genuinely sincere and affect ');
            show(s.girlname, '$girlname');
            text(' in a positive way with your words.');
          }
          text(' ');
          if (s.descroll4 === 7) {
            text(' Your words sound affectionate, and you make eye contact with ');
            show(s.girlname, '$girlname');
            text(' in just the right moment to startle her with your sincerity. ');
          }
          text(' ');
          if (s.descroll4 === 8) {
            text(' Your words positively affect ');
            show(s.girlname, '$girlname');
            text(', and she believes in your sincerity');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' - or at least that your recent cruel behavior is about to change');
            }
            text('. ');
          }
          text('  ');
          if (s.teeny >= 1 && s.age <= 19) {
            text('The fact that you know your way around younger girls helps to, of course.');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'Okay, I hear you. But you better start living by those words then. So far, things have been awful.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I want to believe you… It’s hard, but I know you can change. Please, don’t let this be a lie.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I’m having trouble believing you, but okay, I really hope this is a new beginning.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'I hope you’re telling the truth. Things need to change. You need to change! Let this be a new beginning.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 10 && s.masterlove <= 19 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Well… Okay, thanks, I guess.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Thank you. That was… nice to hear. ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Please… this feels awkward. But… Thanks, I guess. Thank you.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Thanks. If you really mean it. ');
                if (s.masterage >= 40 && s.body <= 2) {
                  text(
                    "I still think it's wrong… us two together… I'm just a teenager and you're an old guy… But yeah, things might change. We might become really good friends.",
                  );
                }
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 20 && s.masterlove <= 39 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('That was nice to hear. I hope I get to know you better.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'Thank you. I hope things can become better between us. I can’t promise anything. I’m not in love with you.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Thank you. I… I don’t know what to say. I appreciate your words.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('(Long silence) Well, I… I appreciate your… appreciation of me.');
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 40 && s.masterlove <= 74 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Well thank you! I like you too!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Haha, that was… very special. (Smiling). I think things are going well between the two of us. ');
                if (t.npc.status !== 10) {
                  text('But I don’t want to give you any hopes.');
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (t.npc.status !== 10) {
                  text(
                    'I really appreciate what you’re saying and I like you. I’m not… where you’re at right now, but who knows what might happen. ',
                  );
                  if (
                    setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 50 &&
                    t.npc.masterlove >= 50 &&
                    t.npc.cumpussy >= 5
                  ) {
                    text('Although I really enjoy having sex with you.');
                  }
                  text(' ');
                  if (s.masterage >= 46 && t.npc.age <= 21) {
                    text(
                      'But I still think you’re a bit too old for me. Maybe it’s better if you loved me like a daughter?',
                    );
                  }
                } else {
                  text("  Oh, thank you honey. I like you too. Very much. I'm very happy to be your wife. ");
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('That was really nice to hear. ');
                if (t.npc.status === 10) {
                  text('(Long pause) I… like you too, husband. Very much.');
                } else {
                  text('I hope you don’t get mad now, but I’m not there yet. I like you, though. I like you a lot. ');
                }
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 75 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('(Smiling) I love you too, dear! You know that!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('You’re really something special! I love you too! I love you so much! ');
                if (t.blocksex !== true) {
                  text(' You know what? How about we do something… sexy when we get back home? ');
                  if (s.age <= 19 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15) {
                    text('I want you to fuck my teenage ass tonight.');
                  }
                  html('<br><br>');
                  if (t.blocksex !== true) {
                    el('strong', {}, () => {
                      text('Special event available! ');
                      show(s.girlname, '$girlname');
                      text(
                        ' is now much easier to persuade into having sex. The effect lasts until you go to bed (Conclude Day).',
                      );
                    });
                    s.specialsex = true;
                  }
                  text(' ');
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('You’re so sweet… ');
                if (t.blocksex !== true) {
                  text('You know what? I’m really wet down there. Should we head home and do something… naughty? ');
                  if (
                    s.masterage >= 46 &&
                    s.body <= 2 &&
                    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15
                  ) {
                    text('You want to thrust yourself into my teenage body?');
                  }
                  html('<br><br>');
                  el('b', {}, () => {
                    text('Special event available! ');
                    show(s.girlname, '$girlname');
                    text(
                      ' is now much easier to persuade into having sex. The effect will last until you go to bed (End Day).',
                    );
                  });
                  s.specialsex = true;
                  text(' ');
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I really love you too. Me and you forever! ');
                if (s.masterage >= 46 && s.body <= 2) {
                  text('I’ll take care of you when you grow older, I’ll be at your side, always.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br> Your success raises ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection (+1)</strong> toward you, and makes her a little <strong>Happier (+1)</strong>. ');
          if (s.descroll2 === 3) {
            s.masterlove += 1;
          }
          text(' ');
          s.masterlove += 1;
          text(' ');
          s.happiness += 1;
          text(' ');
          if (s.traitaggro >= 50 && s.descroll4 <= 7) {
            html('<br><br> Her <strong>Bloodthirsty Trait Value (-1)</strong> has also decreased! ');
            s.traitaggro -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      s.event2 = false;
      text(' ');
      s.event2b = true;
      text(' ');
      delete s.proc;
      text(' ');
    }
    text(' ');
    if (s.action2 === true && s.action2b === false) {
      text(' ');
      if (s.descroll === 1) {
        text('You decide that this is the perfect opportunity to tell ');
        show(s.girlname, '$girlname');
        text(' how fantastic she is and that she adds a tremendous amount of color to your household. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text(' You decide to proclaim your love and deep affection for ');
        show(s.girlname, '$girlname');
        text(
          ' during this special occasion, hoping it will bring you closer together and that she’ll appreciate living in your household. ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You take the opportunity to declare your deep affection for ');
        show(s.girlname, '$girlname');
        text('.');
      }
      html('<br><br><b>You: </b> ');
      el('em', {}, () => {
        text(' ');
        if (s.justexp === 0) {
          text(' ');
          if (s.action === 2) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                'You see the water coming out here from Red River? You notice how incredibly clean and full of life it is? That’s how I see you. Undying beauty. A perfect soul filled with passion and energy.',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Walking these old wooden boards together with beautiful ');
              show(s.girlname, '$girlname');
              text(
                '… Mmh… I could do this forever. Each day for the rest of my life. As long as I’m doing it with you.',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You know… I really like you. You’re the best thing that’s ever happened to me. ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'I hope you trust me when I say that you’re the most fantastic thing that’s ever happened to me. I love you. I swear it by the two moons. I really love you.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                'There’s only one thing that’s more beautiful than the stars above us. Your eyes. Your perfect, shining eyes. Yes. You must be an ancient soul. So full of life and beauty.',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'Looking up at these stars reminds me that I have a star right at home. Yeah, I’m talking about you. My perfect, fantastic',
              );
              if (s.body <= 2) {
                text(', teenage');
              }
              text(' star!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Brr… It’s cold tonight. Good thing I have a raging and beautiful fire with me. I love you. Just being close to you fills me up with passion and warmth.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Damn girl, you’re so beautiful in the moonlight. I love you!');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 1) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Fuck, that was intense! But you did good… Girl, I love you. Remember that.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'You really need to be careful around here. But you did good. You’re so sweet. I really love you, girl!',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'When you go through something intense like this, one really thinks about what’s precious in life. You’re my best gem, and I love you.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'Hehe, that was intense! But not as intense as my passion for you. I really love everything about you!',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 2) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'Wow, look at that. One day, I’m gonna take you up on a spaceship. We’ll visit the Mastersphere. And I’m gonna marry you there!',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Look at that beauty. She’s nothing compared to you, of course. My sweet');
            if (s.body <= 2) {
              text(' little');
            }
            text(' girl. Ow, I really love you, you know that, right?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'Look at that thing go! Intense. But… not as intense as my passion for you, of course. You’re special. And I really love you.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'Shit, that’s powerful. Girl, look at that! But it’s not as powerful as you, of course. You’re special…. (long silence)… I love you so much. ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 3 || s.justexp === 4 || s.justexp === 5) {
          text(' ');
          if (s.descroll2 === 1) {
            text('You know what? I’m really into you. I love you. Sincerely.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('You’re the best thing that’s ever happened to me and I’m deeply and madly in love with you.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'I’m glad to have you at my side, whatever happens in the future. You’re my one true love, always remember that.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I… I just need to say something... (Pause) I really love you. Remember that. You’re perfect.');
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 6) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "This place is bad. You better stay close to me. I'm the only guy around here who doesn’t want to rape you ",
            );
            if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 70) {
              text('- even if I know the thought of that turns you on (wink)');
            }
            text('. (Long pause) Have I told you how much I love you?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("I really like going out with you like this. You're the best thing that's ever happened to me.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("It's so nice being with you. My precious girl, whom I love dearly.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "This place is genuine despite all the shit goin' on around here… Just like my love for you… I mean… I mean that my love for you is genuine.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 7) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "Wow, this was really intriguing. They're passionate about their thing. I feel the same toward you! I love you!",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Know this, I love you more than these monks love their God! You're my goddess!");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "Wow, what passion they have. Reminds me of when I think about you (smiling). Oh God! I declare that I'm in love with ",
            );
            show(s.girlname, '$girlname');
            text('! Hear me! (joking laughter)');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Come, stay close to me. (long pause). I… I really like you, ');
            show(s.girlname, '$girlname');
            text('. I mean, I think I love you!');
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 8) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Fuck, this was embarrassing. Well, at least they didn’t steal you away from me. My sweet love!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "At least they didn’t steal my most precious jewel! No, you must have distracted them with your blinding light! Yeah, I'm talking about you. My sweet love!",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "Damn… I hate it when they do that. Well, I still got you by my side. That's all that matters. I love you!",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('This was really fucking… great! Well, at least they didn’t get you! My wonderful girl!');
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 9) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'Wow, this is perfect. The open sea, standing here looking at it together with you. (Long silence) I love you. Always remember that.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              ' The open sea… Wow… So beautiful. But all this pale compared to you. Girl, you’re so beautiful I could stand here and look at you all day long. I love you! ',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('This is such a beautiful spot. Almost as beautiful as my wonderful');
            if (s.body <= 2) {
              text(' little');
            }
            text(' ');
            show(s.girlname, '$girlname');
            text('. I love you. Remember that! ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'The sea really lightens up your eyes. Looking at you, I remember why I became an instant devotee the moment we first met. I love you!',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 10) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Look, I need to tell you something. I really love you. Okay? And I hope you stay with me forever.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("You're the best thing that's ever happened to me. I love you!");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "Walking these fancy streets with you… Wow… You're really shining in your beauty. Far surpassing these buildings. I'm in love with you, young ",
            );
            show(s.girlname, '$girlname');
            text('!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            if (s.masterage >= 46) {
              text(
                "I know I could be your father, but I'm in love with you, and I'm feeling just like a young boy. You're so sweet! ",
              );
            } else {
              text(
                "Whatever it is that you're doing… If you don’t stop it soon, I'll become mesmerized and totally under your control! I love you too much for my own good. (smiling)",
              );
            }
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 11) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "Look at those mountains over there… The far beyond. Just as mesmerizing as your beauty (smiling). I'm so in love with you!",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("You should know one thing – I'm deeply in love with you.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "You make me crazy. I'm so in love with you. I can't stop thinking about your beauty… your body… Everything about you is so perfect.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("I'm so in love with you. It almost hurt inside! Remember that I'm your truest devotee. Forever! ");
          }
          text(' ');
        }
        text(' ');
        if (s.justexp === 12) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "Girl… Sitting with you like this, at this camp… The best thing I've ever experienced. I'm so in love with you.",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "Sitting here with you… It makes me so content. So happy. I'm deeply in love with you. I'm your biggest fan!",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'I could live like this… A simple life by the fire. If I have you at my side. My truest love. I could never live without you.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("This is so nice. Sharing a camp like this with you. I'm so in love. I mean look at you! Wow… ");
            if (t.npc.age <= 21 && s.masterage >= 45) {
              text('So young and unspoiled.');
            }
          }
          text(' ');
        }
        text(' ');
        if (t.npc.hate >= 2) {
          text(' ');
          t.ra = random(1, 4);
          text(' ');
          if (t.ra === 1) {
            text(
              "(Long pause) I… know you don't approve of certain things I've done. That's all going to change. I promise.",
            );
          }
          text(' ');
          if (t.ra === 2) {
            text('I am aware that you and I have a troubled past, but things will change, starting today. I promise.');
          }
          text(' ');
          if (t.ra === 3) {
            text(
              " I know I've done things that have hurt you but please believe me that my love for you is genuine. I promise that, in time, everything will be okay.",
            );
          }
          text(' ');
          if (t.ra === 4) {
            text(
              "(Warm smile) I am aware that things between us have been rough lately. That I've done stuff to you that… might be considered bad. But I promise you, everything is going to work out well, if you start trusting me.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.action2b = true;
      text(' ');
      s.event2 = true;
      text(' ');
      s.proc = true;
      text(' ');
    }
    text(' ');
    if (s.action3 === true && s.action3b === false) {
      text(' ');
      include('MainAffectEngine');
      text(' ');
      t.charm = true;
      text(' ');
      if (s.girlid === 30) {
        s.chance += 75;
      }
      text(' ');
      if (s.masterlove >= 15) {
        text(' ');
        if (s.av_aca >= 40) {
          s.chance += 10;
        }
        text(' ');
        if (s.av_tech >= 40) {
          s.chance += 5;
        }
        text(' ');
        if (s.av_chem >= 40) {
          s.chance += 5;
        }
        text(' ');
      }
      text(' ');
      if (s.justexp === 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text(' You try to arouse ');
          show(s.girlnames, '$girlnames');
          text(
            ' attention by starting a discussion about private and philosophical matters. Hopefully, this will make you more attractive on an intellectual level.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            " You decide to start a discussion concerning personal and spiritual issues as you're walking down the streets of Redhaven.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(' Using your best charms and wits, you start a conversation about personal matters, like discussing ');
          show(s.girlnames, '$girlnames');
          text(' past');
          if (s.girlid === 1) {
            text(' as a maid');
          }
          if (s.girlid === 2) {
            text(' as a poor urchin');
          }
          text('. You hope this will raise ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' affection toward you and that ');
          if (t.sex === 0) {
            text("she'll");
          } else {
            text("he'll");
          }
          text(' find you a bit more interesting if you devote some attention to ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' upbringing. ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            " You initiate a conversation about more in-depth, personal matters like Raana's mysteries, space and humanity's fate. Hopefully, this action will make you more attractive on an intellectual level.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.justexp === 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text('In the aftermath of your violent encounter, you try to socialize with ');
          show(s.girlname, '$girlname');
          text(', hoping it will bring the two of you closer together');
          if (t.sex === 1) {
            text(' - in a brotherhood kind of way');
          }
          text('.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('You decide to socialize with ');
          show(s.girlname, '$girlname');
          text(' as soon as the adrenaline has settled after your violent encounter.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('You use the opportunity to socialize with ');
          show(s.girlname, '$girlname');
          text(' as soon as ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' calmed ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(' after the violent encounter.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'As soon as you’ve moved away from the frightful scene, you decide to initiate a deeper conversation with ',
          );
          show(s.girlname, '$girlname');
          text('.');
        }
        text(' ');
        s.chance += 5;
        text(' ');
      }
      text(' ');
      if (s.justexp === 2) {
        text(' ');
        if (s.descroll2 === 1) {
          text('Viewing the spaceship taking off is also a perfect opportunity to start a deeper conversation with ');
          show(s.girlname, '$girlname');
          text('.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('As the spaceship disappears ');
          if (s.weatherroll <= 5) {
            text('into the clouds');
          } else {
            text('up toward the bluish sky');
          }
          text(', you take the opportunity to have a deeper conversation with ');
          show(s.girlname, '$girlname');
          text('. ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('This magical event is a perfect moment for a deeper conversation with ');
          show(s.girlname, '$girlname');
          text('.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('You take the opportunity to start a deeper conversation with ');
          show(s.girlname, '$girlname');
          text(', hoping it will bring you closer together.');
        }
        text(' ');
        s.chance += 5;
        text(' ');
      }
      text(' ');
      if (s.justexp >= 3 && s.justexp <= 11 && s.justexp !== 8 && s.justexp !== 12) {
        text(' ');
        if (s.descroll2 === 1) {
          text('You start conversing with ');
          show(s.girlname, '$girlname');
          text(' about deeper subjects, hoping that it will bring you closer together and that ');
          if (t.sex === 0) {
            text("she'll");
          } else {
            text("he'll");
          }
          text(' appreciate your attention.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          if (s.masterlove <= 59) {
            text('Hoping that socializing is the key to gaining more of ');
            show(s.girlnames, '$girlnames');
            text(
              ' affection, you dive into a deeper conversation about everything from spiritual to political subjects.',
            );
          } else {
            text('Knowing that ');
            show(s.girlname, '$girlname');
            text(
              ' appreciates your presence, you decide to move your conversation into deeper subjects, hoping that it’ll bring you even closer together.',
            );
          }
        }
        text(' ');
        if (s.descroll2 === 3) {
          if (s.masterage >= 46 && s.body <= 2 && s.masterlove <= 39) {
            text(
              'Knowing that your age difference is a tough barrier to pass, you start a discussion about deeper subjects, trying not to sound too fatherly or too out of touch.',
            );
          } else {
            text(
              'You decide to move your casual talk into deeper waters, by discussing subjects like religion, philosophy and politics, hoping that it’ll bring you closer together.',
            );
          }
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "You decide to start a deeper conversation about subjects like philosophy, politics and space, hoping it'll further enhance your walk. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.justexp === 8) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            ' You try to turn this embarrassing situation into something you hope will be more fruitful – in this case, a personal conversation with ',
          );
          show(s.girlname, '$girlname');
          text('. ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(" You try to use the situation where you've just lost some of your hard-earned cash, hoping that ");
          show(s.girlnames, '$girlnames');
          text(' compassion will make it easier to get personal with ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text('. ');
        }
        text(' ');
        if (s.descroll2 >= 3) {
          text(
            ' After cursing the thief who took your hard-earned dollars, you decide to turn the situation into something more fruitful by starting a deeper conversation with ',
          );
          show(s.girlname, '$girlname');
          text('.');
        }
        text(' ');
        s.chance += 3;
        text(' ');
      }
      text(' ');
      if (s.justexp === 12) {
        text(' ');
        if (s.descroll2 === 1) {
          text(' The warm campfire by the river gives you a perfect opportunity to socialize with ');
          show(s.girlname, '$girlname');
          text(". You start a discussion involving more philosophical subjects, hoping that it'll arouse ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' interest in you');
          if (s.masterlove >= 60) {
            text(' even more');
          }
          text('.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            ' With a mesmerizing fire in front of you, this moment is a perfect occasion for philosophical conversations. You start a discussion about something you hope will arouse ',
          );
          show(s.girlnames, '$girlnames');
          text(' attention and interest.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(' You decide to start a conversation with ');
          show(s.girlname, '$girlname');
          text(", that's more philosophical than the general talk you've tried so far during your walk.");
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            " You decide to use this quiet moment to start a discussion about more personal and philosophical stuff, hoping it'll arouse ",
          );
          show(s.girlnames, '$girlnames');
          text(' interest and affection. ');
          if (s.masterage >= 46 && s.age <= 19) {
            text(
              'However, your age difference is always a difficult obstacle in moments like this, and you try your best not to sound too adult or too judging.',
            );
          }
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          text('Your ');
          show(t.callit, '_callit');
          text(
            ' seems genuinely excited about your initiative and tries to follow your lead and understand your theories.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Initiating a discussion like this was an excellent idea. Your ');
          show(t.callit, '_callit');
          text(' seems genuinely enthusiastic and tries to listen to your theories and absorb any knowledge that ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' might find interesting.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your theories are met by actual enthusiasm and they succeed in attracting the ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' attention.');
        }
        text(' ');
        if (s.av_int >= 50 || s.av_aca >= 50 || s.av_tech >= 50 || s.av_med >= 60) {
          text('And you know that ');
          show(s.girlname, '$girlname');
          text(' is far from dumb. ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' intellectual brightness is on par with yours and you understand that ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' stimulated by the conversation. This increases ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>Happiness (+3)</strong> by a substantial amount.');
          s.happiness += 3;
        }
        text(' ');
        if (t.npc.girlid === 30) {
          html('<br><br><strong>Bud:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Rad, dude. RAD!');
            }
            text(' ');
            if (t.ran === 2) {
              text("You're so full of… good stuff, bro.");
            }
            text(' ');
            if (t.ran === 3) {
              text('I never thought about that, yo. Nice.');
            }
            text(' ');
            if (t.ran === 4) {
              text("Yeah, that's really awesome. Man!");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.girlid === 50) {
          html('<br><br><strong>Ellen:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Yeah. My dad used to say exactly that. He was a cop, by the way.');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "(Laughter) My uncle had some theories about that. He was never in the force like his brother, that's my father, but he could deduce any signs if mischief.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("Wow. I didn’t know that. And I've met a lot of people in my profession.");
            }
            text(' ');
            if (t.ran === 4) {
              text("Yeah, that's really sad. I've seen it too, the effects of it, when I used to patrol this area.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.girlid === 14 && t.npc.masterlove >= 20 && t.npc.daysa <= 99) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("That's an interesting observation, ");
              show(s.callname, '$callname');
              text(
                '. Your brother did many things and I knew, or know, him well but the two of you are so strikingly different. ',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('(Laughter) Your brother had many theories about that too. ');
              if (s.broway >= 30) {
                text(
                  'I listened to him talking about it with others, when I was busy blowing him from underneath the table.',
                );
              } else {
                text(
                  'He didn’t tell me much about it but when he got in a talkative mood, the things he knew… It was impressive.',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "I've lived in Redhaven for several years, at your household, but I never knew about that. Interesting.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Interesting. So, your father was well-educated too? Joseph never discussed much about his parents.',
              );
            }
            text(' ');
          });
          text(' ');
          if (t.npc.masterlove <= 59 && s.quest_bro <= 7) {
            html('<br><br> Talking about her past');
            if (s.broway >= 30) {
              text(', despite the many things she had to endure,');
            }
            text(' has increased ');
            show(t.girlnames, '_girlnames');
            html(' <strong>Affection (+1)</strong> toward you! ');
            s.masterlove += 1;
            text(' ');
            t.npc.masterlove += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          html('<br><br> Unfortunately, ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' resentment toward you makes everything stiff and awkward. ');
          show(s.girlname, '$girlname');
          text("'s eyes show interest but ");
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' not saying very much. ');
        }
        html('<br><br>');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text('Despite this, ');
        }
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong> toward you have increased! ');
        if (s.traitextro >= 75) {
          html('<br><br>');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(' <strong>Extroverted</strong> nature increases ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>Happiness (+1)</strong> even further. ');
          s.happiness += 1;
          text(' ');
        }
        text(' ');
        s.masterlove += 1;
        text(' ');
        s.happiness += 1;
        text(' ');
        if (s.av_aca <= 20 && s.descroll4 >= 7) {
          html('<br><br>');
          el('b', {}, () => {
            text('Your intricate disassembly of certain historical subjects raises ');
            show(s.girlnames, '$girlnames');
            text(' Academic skill by one!');
            s.av_aca += 1;
          });
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower >= 5) {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll3 === 1) {
          text('Your ');
          show(t.callit, '_callit');
          text(" is not willing to take today's debates that far. ");
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(
            ' response is very lackluster and consists of yawns, eye-rolling, and other reactions that are far away from actual intellectual comments.',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('Your ');
          show(t.callit, '_callit');
          text("'s response is that of complete indifference - ");
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(
            ' not interested at all in following your theories and the discussion quickly becomes a one-person conversation. ',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (t.sex === 0) {
            text("The girl's");
          } else {
            text("The guy's");
          }
          text(
            ' mind is somewhere else and you fail to get anything out of the debate that you notice has turned into a one-person conversation after just a few minutes.',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('At first, your ');
          show(t.callit, '_callit');
          text(' tries to follow your theories, but ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' fails to maintain ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' focus and drifts away into other matters concerning stuff ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' unwilling to share.');
        }
        text(' ');
        if (t.npc.girlid === 50) {
          html('<br><br><strong>Ellen:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('(Yawn) I really don’t get it.');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "(Changes subjects) Hey, look, over there. It's Officer Roscoe. He's a real asshole. One of the guys who made me lose my job. ",
              );
              if (t.npc.traitsky >= 7) {
                text("Well, looks who's laughing now.");
              }
            }
            text(' ');
            if (t.ran === 3) {
              text('I guess my upbringing was too wholesome for me to grasp that.');
            }
            text(' ');
            if (t.ran === 4) {
              text("Eh. I'm a ");
              if (t.npc.traitsky === undefined || t.npc.traitsky <= 0) {
                text('former');
              }
              text(' Police Officer. I don’t think you should mention that to me. ');
              if (t.npc.willpower <= 4) {
                text("Not that I'd ever report you, Master.");
              }
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' You feel ');
          show(s.girlnames, '$girlnames');
          text(' resentment in one of ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' comments when you ask a question and understand that ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' hatred toward you negatively effects your chance of success: <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.willpower <= 39) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Just leave me alone, please!');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("What are you trying to do? I'm not your friend, okay?");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Don’t try to be friends with me. Not after what you did!');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("I'm not your library pal, okay? Just leave me alone, please. You don’t have to talk anymore.");
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40) {
              text(' ');
              if (s.descroll3 === 1) {
                text("Fuck you asshole, I'm not talking to you.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Just leave me alone, asshole. Your ramblings mean nothing to me.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("I don’t wanna discuss anything with you, asshole. Not after what you've done. Leave me alone!");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Are you serious? I don’t wanna talk to you. Please, leave me the fuck alone. Asshole.');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower <= 4) {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll2 === 1) {
          text('Your ');
          show(t.callit, '_callit');
          text(" follows you on every point and seems fascinated by what you're trying to tell ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text('. ');
          show(s.girlnames, '$girlnames');
          text(
            ' obedience makes it hard to notice any real enthusiasm, however, and you become more confused than pleased by ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' show of attentiveness.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Your ');
          show(t.callit, '_callit');
          text(' responds and nods like ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' appreciates your conversation, but when you test ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' knowledge by discussing something made up, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' falls right into your trap and reveals that ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' not following you at all.');
        }
        text(' ');
        if (s.descroll2 >= 3) {
          text('Your ');
          show(t.callit, '_callit');
          text(' tries ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' best to act as an equal to you, but ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' loses your pace quite quickly. ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' smiling face tries to show attentiveness but boredom empties the enthusiasm from ');
          show(s.girlnames, '$girlnames');
          text(' eyes the moment you start your discussion.');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('This is… so interesting, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("I… I agree… That's really fascinating (trembling smile).");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('So.. fascinating, ');
            show(s.callname, '$callname');
            text(". You're so intelligent!");
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("That's really… cool, ");
            show(s.callname, '$callname');
            text(". What wonders Raana has to offer. And you're so intelligent understanding stuff like that.");
          }
          text(' ');
        });
        html('<br><br><b>Your conversation leads nowhere and fails to raise any attributes or skills.</b>  ');
      }
      text(' ');
      s.action3b = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action === 5) {
    text(' You decide to head out and grab something to eat with ');
    show(s.girlname, '$girlname');
    text(', hoping it will strengthen your relationship and make ');
    if (t.sex === 0) {
      text('the girl');
    } else {
      text('your "brother"');
    }
    text(' more satisfied. ');
    if (s.masterlove <= 9 || s.happiness <= 9) {
      text('Right now, that’s something ');
      show(s.girlname, '$girlname');
      text(' really needs! ');
    }
    html('<br><br>');
    if (s.descroll2 === 1) {
      html(
        'The two of you make your way to Redhaven market and enter <em>Madrigan’s diner</em>' +
          " – a 24/7 restaurant that's mostly visited by lower-class working people and out-of-luck adventurers in need of a warm meal.",
      );
      s.justexp = 1;
    }
    text(' ');
    if (s.descroll2 === 2) {
      html(
        ' The two of you make your way north to <em>Jensen’s burgers</em>' +
          ' – a rundown diner inspired by the age of the 1950s. After entering the glass doors and walking past the antique bar counter, you place yourselves at a booth decorated with red cushions. As always, music spanning from 1950-1990 booms out from a digitally enhanced jukebox in the corner. ',
      );
      s.justexp = 2;
    }
    text(' ');
    if (s.descroll2 === 3) {
      html(
        "You head to <em>Jensen's burgers</em>" +
          " – a classic diner inspired by the 1950s. It's a popular retreat for the lower-middle-class, and they serve the best burgers in town. You and ",
      );
      show(s.girlname, '$girlname');
      text(
        ' place yourself at a spotted table and bask in the delightful atmosphere, reminding visitors about how Earth might have felt 500 years ago.',
      );
      s.justexp = 2;
    }
    text(' ');
    if (s.descroll2 === 4) {
      html(
        ' You make your way west, toward <em>Melrose bar</em>' +
          ", who's serving their food in the basement. It's a bizarre medievalesque atmosphere at Melrose, with heavy roman arches, decorative swords, and sturdy wooden furniture. You place yourselves in one of the shadow-infested booths and gaze around at servants, waiters and slaves as they rush from table to table, serving the odd clientele that often finds their way here. ",
      );
      s.justexp = 3;
    }
    text(' ');
    if (s.happiness <= 9) {
      html('<br><br> Your ');
      show(t.callit, '_callit');
      text(
        "'s bad mental state adds a gloominess that’s very depressing. It affects all actions you'll undertake during tonight's dinner. ",
      );
    }
    text('  ');
    if (t.npc.girlid === 14 && t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          if (t.npc.daysa <= 2) {
            text("I'm very honored to be taken out like this, ");
            show(s.callname, '$callname');
            text('. Your brother never really enjoyed casual dinners.');
          } else {
            text('This will be nice. I really like getting out of the household every now and then.');
          }
        }
        text(' ');
        if (t.ran === 2) {
          if (t.npc.daysa <= 2) {
            text("So, Joseph… Do we really know what happened to him? It all feels so strange. I should've done more…");
          } else {
            text('Oh, this will be so nice. Thanks for taking me out.');
          }
        }
        text(' ');
        if (t.ran === 3) {
          if (t.npc.daysa <= 2) {
            text('I still feel so strange walking here next to you, ');
            show(s.callname, '$callname');
            text(". Being Joseph's slave, it wasn't long ago I walked beside him. Even if it feels like a lifetime.");
          } else {
            text("You really want to treat me well. That's nice of you, Sir.");
          }
        }
        text(' ');
        if (t.ran === 4) {
          if (s.broway >= 30) {
            text(
              "This still feels so… strange. When your brother had a dinner, he only wanted me down on my knees, naked, serving him with my mouth. I'll never really get used to being treated like a normal person.",
            );
          } else {
            text("(Friendly smile) You didn't have to do this, ");
            show(s.callname, '$callname');
            text('.');
          }
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.wear === 'hakusan' && s.faction.ikaanos.corruption >= 40) {
      html('<br><br><strong>City Corruption Effect! (40+)</strong><br> Taking ');
      show(s.girlname, '$girlname');
      html(
        ' out for dinner wearing a fashionable Hakusan harness has increased your <strong>' +
          'Influence (+5)</strong> by a small degree! ',
      );
      s.credit += 5;
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Humiliation (+2)</strong> has increased! ');
        s.humiliation += 2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.traitatt >= 93) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Attention Whore Trait value (-1)</strong> has decreased! ');
      t.npc.traitatt -= 1;
      text(' ');
    }
    text(' ');
    s.action = 6;
    text(' ');
  }
  text(' ');
  if (s.action === 6) {
    text(' ');
    if (s.action1 === true && s.action1b === false) {
      text(' ');
      if (s.justexp === 1) {
        text('You call on one of the Madrigan sisters who hurries to your table and takes your order.');
      }
      text(' ');
      if (s.justexp === 2) {
        text('You call one of the short-skirted slave waitresses who rushes to your table and takes your order. ');
      }
      text(' ');
      if (s.justexp === 3) {
        text(
          "After finally getting some attention from the personnel, you're served by a lean waiter, dressed in a tuxedo.",
        );
      }
      html('<br><br>');
      if (s.justexp === 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text(" Today's special is a fleshy noodle soup served with sourdough bread. ");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text("Right now, they're serving meat from a large whole-roasted pig outside the diner, and you and ");
          show(s.girlname, '$girlname');
          text(" have to fetch the food yourself. It's juicy and very well-spiced. ");
        }
        text(' ');
        if (s.descroll2 >= 3) {
          text("Today's special is a spicy vegetable stew served with the diner's popular sourdough bread.");
        }
        text(' ');
      }
      text(' ');
      if (s.justexp === 2) {
        text(' ');
        if (s.descroll2 === 1) {
          html('You decide to have two <em>classics</em> for you and ');
          show(s.girlname, '$girlname');
          text(' – a double burger with onions, crispy bacon, and French fries on the side.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          html('Today, you decide to take their <em>special deal</em> for you and ');
          show(s.girlname, '$girlname');
          text(
            '. A kebab-infused burger with lettuce, grilled leeks and French fries on the side. All served with a chocolate milkshake. ',
          );
        }
        text(' ');
        if (s.descroll2 >= 3) {
          html(
            "You feel that two <em>Jensen's specials</em>" +
              " will make this occasion perfect – a garlic-infused beef burger with creamy, chive dressing and two slices of cheese. It's served together with a sparkling dark brew called Cola.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.justexp === 3) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "Today's special is a big wooden bowl filled with chicken drumsticks served with bread and fried apple rings.",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "Today's special is a mixed dish with grilled beef, pork and fish. Supplemented with a gallon of ale and two sourdough breads on the side.",
          );
        }
        text(' ');
        if (s.descroll2 >= 3) {
          html(
            "Today's <em>special for two</em>" +
              " is a wholly grilled swordfish that's spiced with garlic, vinegar, and peppers. You're served two bottles of Melrose special ale on the side.",
          );
        }
        text(' ');
      }
      html('<br><br>');
      if (s.willpower >= 1) {
        text(' ');
        if (s.masterlove <= 14 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll === 1) {
            text('Your dinner friend isn’t particularly fond of ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' company but appreciates the nice food when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' begins to eat. It fills ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' belly with real nutrition and the meal raises ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' <strong>Happiness (+2)</strong> by a small degree. Unfortunately, ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' resentment toward you remains the same as before. ');
            s.happiness += 2;
            text(' ');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "A filling juicy meal is something that can drive through mountains and you hope it'll ease some of the tenseness away. ",
            );
            show(s.girlname, '$girlname');
            text(' continues to be silent and moody when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' fills ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' belly with the delicious food but ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(
              ' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong>' +
                ' toward you have actually increased!',
            );
            s.happiness += 1;
            s.masterlove += 1;
            t.stopp = true;
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Before getting to the food, your ');
            show(t.callit, '_callit');
            text(' remains reluctant to this whole endeavor, but as the juicy meal fills ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(" belly, there's nothing left of ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' resentment. ');
            if (t.sex === 0) {
              text("She's");
            } else {
              text("He's");
            }
            text(' still moody toward you, but ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(
              ' <b>Happiness (+2)</b> and <strong>Affection (+2)</strong>' +
                ' toward you have increased by a small degree!',
            );
            s.masterlove += 2;
            s.happiness += 2;
            s.scarefactor -= 1;
            text(' ');
            t.stopp = true;
            text('  ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower <= 0) {
        text(' ');
        if (s.masterlove <= 14 || s.scarefactor >= 2) {
          text(' Despite an obvious resentment toward you, masked by a faked appreciation due to ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' obedience, your ');
          show(t.callit, '_callit');
          html(' eats the food while showing excessive amounts of gratitude. <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Thank you… ');
              show(s.callname, '$callname');
              text(', for the food. ');
              if (t.sex === 0) {
                text('Let me serve you when we get home.');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('This servant is very… happy that you give ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' real food. ');
              if (t.sex === 0) {
                text('Your cum is enough for me… but… I appreciate your kindness.');
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Thank you for feeding your servant… ');
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('This servant is thankful… For getting ');
              if (t.sex === 0) {
                text('her little');
              } else {
                text('his');
              }
              text(' belly fed with real food and not just ');
              if (t.sex === 0) {
                text("her Master's cum");
              } else {
                text(' the usual gruel');
              }
              text('.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 15 && s.masterlove <= 29 && s.scarefactor <= 1 && t.stopp !== true) {
        text(' ');
        t.lovhap = true;
        text(' ');
        if (s.descroll === 1) {
          text('Your ');
          show(t.callit, '_callit');
          text(' appreciates a warm, juicy meal and finishes the entire plate within 20 minutes. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' shows genuine gratitude after ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' done and you understand that the ');
          if (t.sex === 0) {
            text('date');
          } else {
            text('occasion');
          }
          text(' has raised ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html('  <strong>Affection (+1)</strong> toward you by a small degree. ');
          s.masterlove += 1;
          s.happiness += 1;
        }
        text(' ');
        if (s.descroll === 2) {
          if (t.sex === 0) {
            text('The girl');
          } else {
            text('Your friend');
          }
          text(' sits in silence as ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' eats the delicious meal. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' finishes within thirty minutes and gives you a nod of appreciation. ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(
            ' <b>Happiness (+1)</b> and <strong>Affection (+1)</strong>' +
              ' toward you have increased by a small degree. ',
          );
          s.masterlove += 1;
          s.happiness += 1;
        }
        text(' ');
        if (s.descroll === 3) {
          if (t.sex === 0) {
            text('The girl');
          } else {
            text('Your friend');
          }
          text(' is grateful for the delicious meal and eats it almost meditatively. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(
            " gives you a nod and an appreciative smile after finishing, and you understand that you've managed to increase ",
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' Affection toward you by taking ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' out for dinner. ');
          s.masterlove += 1;
          s.happiness += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 30 && t.lovhap !== true && t.stopp !== true) {
        text(' ');
        if (s.descroll === 1) {
          text('Your ');
          show(t.callit, '_callit');
          text(' starts right away and finishes the meal while laughing and talking to you in a relaxed manner. ');
          if (s.willpower <= 69 || t.npc.traitpure >= 50 || s.masterlove >= 75) {
            if (t.sex === 0) {
              text("She's");
            } else {
              text("He's");
            }
            text(' grateful for the dinner and shows appreciation several times during your conversation. ');
          } else {
            if (t.sex === 0) {
              text("She's");
            } else {
              text("He's");
            }
            text(' not showing any real signs of gratitude, however, probably due to ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' high <b>WILLPOWER</b> and generally cocky attitude.');
          }
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your ');
          show(t.callit, '_callit');
          text(' eats with great appetite and uses the occasion to talk and laugh casually with you. ');
          show(s.girlname, '$girlname');
          text(' is not showing much gratitude, however, probably because ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' comfortable with the relatively easy life ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' living. ');
          s.happiness += 1;
        }
        text(' ');
        if (s.descroll === 3) {
          if (s.willpower <= 70 || t.npc.traitpure >= 50) {
            show(s.girlname, '$girlname');
            text(' enjoys the meal and shows ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' gratitude several times by being pleasant, talkative and intuitive.  ');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            html(' <b>Happiness (+2)</b> and <strong>Affection (+1)</strong> toward you have increased.');
            s.happiness += 2;
            s.masterlove += 1;
          } else {
            text('Your ');
            show(t.callit, '_callit');
            text(' jumps on the food like a tiger and finishes ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' plate within 20 minutes. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(
              ' burps, laughs and seems generally relaxed afterward - thankfully in a place that important socialites avoid. ',
            );
            show(s.girlnames, '$girlnames');
            text(' attitude takes this for granted - and ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' <strong>Affection</strong> toward you remains unchanged.');
          }
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 30 && s.scarefactor <= 2 && t.sex === 1 && t.npc.status <= 5) {
        html('<br><br>');
        t.serfdia = 103;
        include('SerfSay');
        text(' ');
      }
      text(' ');
      if (t.sex === 0 && s.masterlove >= 30) {
        t.newsay = 1;
        html('<br><br>');
        include('NewSay');
        text(' ');
      }
      text(' ');
      if (s.traitmat >= 75 && s.happiness <= 79) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Materialistic trait</strong> has further increased ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Happiness (+1)</strong>! ');
        s.happiness += 1;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'formal' || s.av_wear === 'formal2' || s.av_wear === 'eden') {
        s.happiness += 1;
        s.masterlove += 1;
      }
      text(' ');
      if (s.afraid >= 1) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Fear (-1)</strong> has decreased!');
        s.afraid -= 1;
      }
      text(' ');
      if (t.npc.traitnobi === 100) {
        html(
          '<br><br><strong>' +
            'Eating out with a member of the Higher Nobility has increased your Influence (+50)!</strong> ',
        );
        s.credit += 50;
        text(' ');
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.hunger += 25;
      text(' ');
      if (s.mctraitmountain >= 100) {
        text(' ');
        s.masterhunger += 10;
        text(' ');
      } else {
        text(' ');
        s.masterhunger += 25;
        text(' ');
      }
      text(' ');
      s.cash -= 30;
      text(' ');
      s.action1b = true;
      text(' ');
    }
    text('  ');
    if (s.action2 === true && s.event2 === true) {
      text(' ');
      t.charm = true;
      text(' ');
      include('MainAffectEngine');
      text(' ');
      if (t.npc.hate >= 2) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.hate = 1;
          text(' ');
          if (t.npc.hate >= 10) {
            t.hate = 2;
          }
          text(' ');
          if (t.npc.hate >= 20) {
            t.hate = 5;
          }
          text(' ');
          if (t.npc.hate >= 30) {
            t.hate = 10;
          }
          text(' ');
          include('Success');
          html('<br><br> Despite her clear resentment toward you, ');
          show(s.girlname, '$girlname');
          html(' still clings to the belief that your relationship may one day improve. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 4) {
              text(' ');
              if (s.descroll2 === 1) {
                text("I… I am willing to fully accept all the things you've done to me, ");
                show(s.callname, '$callname');
                text(', and continue my service at your household, under your kind care. Thank you.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Thank you, kind Sir. Your words are wonderful to hear.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('(Smiles) Your words make your ');
                show(t.callit, '_callit');
                text(' happy, ');
                show(s.callname, '$callname');
                text(". I have always loved you, and I've always appreciated your hand as it molds me.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I… am truly glad that I've reached a state that makes you happy, ");
                show(s.callname, '$callname');
                text('. I am ready to continue serving you, for eternity, if that is demanded of me.');
              }
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 50) {
                text(
                  "But… I beg you not to stop doing those things you've shown me down in the basement. I find them… quite arousing… ",
                );
              }
              text(' ');
            } else if (t.npc.willpower <= 24) {
              text(' ');
              if (s.descroll2 === 1) {
                text('I… I really want to believe those words. This hate is eating me up from the inside.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "(Long pause) Alright, I'm willing to give you another chance. Ikaanos is what it is… I guess… I should know my place.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "If you are truly sincere, prove it. I will give you that chance. Know that I cannot forget the things you've done to me, but I am willing to bury them.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'I hope you speak truthfully. I am willing to listen, I am willing to reconsider, even if I will never forget. ',
                );
              }
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40) {
                text(
                  "I have however come to appreciate some of the things you've done to me… down in the basement, or when… fucking my body hard. Please, don't stop that. ",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "I've waited for those words. Words of a true gentleman. I am willing to… turn the page. I HATE hating, it's eating me up inside… But I will never forget.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "(Long pause) Fancy words. I… like what I'm hearing but… I don’t know if I can trust you. Your next actions will tell, I guess.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "(Looks at a loving couple sitting next to you) I… want to believe you. I don't know if I can but… I'm willing to let you prove yourself. I can't forget what you've done, but I guess I can learn to… accept it.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'You want me to bury my resentment toward you? I can never do that. But I guess I can learn to ignore it. I will never forget, but… Ikaanos being what it is, I guess I could be worse off.',
                );
              }
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40) {
                text(
                  "(Laughs) I DO hope you won't turn into a vanilla guy now. Some of the things I've experienced at your merciless hands were quite arousing.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br> Her ');
          el('strong', {}, () => {
            text('Hate (-');
            show(t.hate, '_hate');
            text(')');
          });
          html(' and <strong>Affection (+1)</strong> toward you have been modified! ');
          t.npc.hate -= t.hate;
          text(' ');
          s.masterlove += 1;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br> You fail to influence ');
          show(s.girlnames, '$girlnames');
          html(' feelings toward you. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 4) {
              text(' ');
              if (s.descroll2 === 1) {
                text('(Long pause) I have no grudge against you, ');
                show(s.callname, '$callname');
                text('. My holes, my mind and my services are yours to exploit in any way you wish. ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('(Fake smile) Oh, stop speaking like that, ');
                show(s.callname, '$callname');
                text('. I enjoy every second I spend together with you.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('(Fake smile) I love… you, ');
                show(s.callname, '$callname');
                text('. I love you so… much. I hold no hate against you whatsoever. ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('(Fake smile) You speak like a poet. But know that I am your ');
                show(t.callit, '_callit');
                text(', and that I will serve you dutifully with my body and my services. ');
              }
              text(' ');
            } else if (t.npc.willpower <= 24) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "I… I don’t think I can trust those words… I'm sorry… All the things you've done… I cannot forget.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('(Long, unanswered silence)…');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I thank you for your kind words. (Awkward silence) I will consider them.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "All you said sounds really nice but… I… You've passed a line that I can't ignore… Sorry… I just can't…",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text("I will never forget what you've done. Pathetic words cannot change that.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "(Long pause) You've treated me like a fucktoy. You honestly think I am willing to forget that? Asshole…",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  '(Laughs) As a kid, I learned one thing. "Never trust the words of a monster". (Long pause) Let\'s get this over with and return back home.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "(Looks at a loving couple sitting at a nearby table) You honestly think the two of us can become like that? (Laughs) You're pathetic. I will never forget what you did to me. ",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text('   ');
      } else {
        text(' ');
        if (s.chance <= 0 && s.willpower >= 1) {
          text(' ');
          if (s.descroll3 === 1) {
            if (s.justexp === 1) {
              text('The noise from the market outside');
            }
            if (s.justexp === 2) {
              text('Loud music coming from the jukebox');
            }
            if (s.justexp === 3) {
              text('Noise from a laughing crowd a table away');
            }
            text(' disturbs your attempt at gaining ');
            show(s.girlnames, '$girlnames');
            text(' affection and you have to repeat yourself, which just sounds lame.');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('A long and awkward silence follows your words, as they either came out wrong or seemed insecure. ');
            if (s.age <= 19 && s.masterlove <= 59) {
              text(
                "The teenager looks at you like you're some desperate loser, and your attempt has weakened your relationship instead of strengthening it.",
              );
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Your tone is a bit off, making your words sound insecure. The girl is not impressed. ');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              "You notice right away that your words sounded too desperate and that you've made a fool out of yourself. ",
            );
            if (s.masterlove >= 75) {
              text('Thankfully, your strong personal relationship with ');
              show(s.girlname, '$girlname');
              text(' forgives such awkwardness.');
            } else {
              show(s.girlname, '$girlname');
              text(
                ' is negatively affected by the awkwardness and looks at you in silence for a couple of seconds before saying:',
              );
            }
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.willpower <= 39) {
                text(' ');
                if (s.descroll2 === 1) {
                  text('Please, don’t bother with me. Just let me finish up in peace, okay?');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text("I don’t believe you. Not after what you've done. Now, let me finish, okay?");
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text(
                    "Do you think I believe you after what you've did to me? Please, just let us finish and get back.",
                  );
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text("Well…I don’t like you, okay! You must change before that's even remotely possible. ");
                  if (s.masterage >= 46) {
                    text("Besides, you're too old for me!");
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.willpower >= 40) {
                text(' ');
                if (s.descroll2 === 1) {
                  text(
                    "Fuck off, asshole. Okay, thanks for the dinner, but that crap? No, it's just sick saying so after what you've done to me.",
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('Haha, you want me to believe that? No way!');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text("Try that with another girl, okay? This one won't let herself be fooled by you. ");
                  if (s.avatars === 2) {
                    text('Maybe ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(' would buy it! ');
                    if (s.avIn_masterlove >= 25) {
                      text('You seem to be much nicer toward her anyway!');
                    }
                    text(' ');
                  }
                }
                text(' ');
                if (s.descroll2 === 4) {
                  if (s.avatars === 2) {
                    text("You want me to believe that? No fucking way. Try it with someone else. I'm not buying it.");
                  } else {
                    text('Thanks for the dinner, but I don’t want anything else from you, okay? Just leave me alone.');
                  }
                }
                text(' ');
                s.defcount += 1;
                text(' ');
              }
              text(' ');
              s.happiness -= 1;
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "I'm not… I don’t know what to say. Thanks for the dinner but that... No I'm not ready for something so intimate…",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("Please, sir, I'm your ");
                if (t.callit === 'mercenary') {
                  text('fucking');
                }
                text(' ');
                show(t.callit, '_callit');
                text(', not your wife. (Blushing).');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Sorry, what was that?');
              }
              text(' ');
              if (s.descroll2 === 4) {
                if (s.willpower <= 39) {
                  text("I don’t know what to say. I'm not interested in taking this further than being a ");
                  show(t.callit, '_callit');
                  text('… I hope you can respect that.');
                } else {
                  text(
                    "Hey, hold your horses, mister. That's one step too far. I'm your maid, not your fucking wife, okay?",
                  );
                  s.masterlove -= 1;
                }
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 40 && s.masterlove <= 74 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('I like you too, and thanks for the dinner… (long silence)… So, should we go?');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Ehm… Okay… Well… Should be head back?');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Wow, thanks. I like you too, but… maybe not that much. ');
                if (s.willpower <= 39) {
                  text('I don’t want to upset you. I really like living with you.');
                } else {
                  text("I'm a servant, not a wife. Okay, that's a line I don’t wanna cross.");
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                if (s.girlid === 1) {
                  text(
                    "My former master tried that once, talking like that. His wife gave him the beating of his life. I don’t think it's really wise, okay? I should be your maid… Nothing else. It'll only complicate things.",
                  );
                } else {
                  text(
                    'Okay… Thanks, I guess. I like you too. Perhaps not in that way, though, but still, I like living with you. (long silence). So… should we head back?',
                  );
                }
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 75 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Just stop it okay! (smile) You sound like a schoolboy again!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("Haha, I feel you're the one chasing my attention. Stop being so lame, sir! (smiling)");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Stop it! You don’t need to speak like that.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Mmh… (strained smile) I love you too dear…');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' You understand that your recent behavior toward ');
            show(s.girlname, '$girlname');
            html(
              ' adds an additional layer of difficulty, making all attempts at gaining her affection almost impossible right now. <br>' +
                '<br>',
            );
          }
          text(' ');
          el('b', {}, () => {
            text('You fail to affect ');
            show(s.girlname, '$girlname');
            text(' with your words.');
          });
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && s.willpower <= 0) {
          text(' ');
          if (s.descroll3 === 1) {
            show(s.girlname, '$girlname');
            text(' responds with ');
            if (s.masterlove >= 40) {
              text('whole-hearted gratitude.');
            } else {
              text("her full gratitude, but you suspect that it's fabricated just to sound pleasing.");
            }
          }
          text(' ');
          if (s.descroll3 === 2) {
            show(s.girlname, '$girlname');
            text(
              " embraces your words with eager gratitude – but she does it with an expression that's both over-eccentric and a bit too much. ",
            );
            if (s.descroll4 >= 6) {
              html(
                "Unfortunately, her weird utterance pulls the attention of a nearby party that you're acquainted with, causing a small drop in <b>" +
                  'Influence</b>.',
              );
              s.credit -= 1;
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            show(s.girlname, '$girlname');
            text(" responds with gratitude - but it's hard to deduce if it's genuine or fabricated.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            show(s.girlname, '$girlname');
            text(' shows her full range of gratitude in response to your proclamation.');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.descroll2 === 1) {
                text("Oh… I'm very thankful, ");
                show(s.callname, '$callname');
                text('. I love… you too…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'I… I am your servant and I… I want to serve you with my entire body. Thanks for appreciating me.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I am glad… that you're pleased with me, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I love… you too, ');
                show(s.callname, '$callname');
                text('.');
              }
              html(
                '<br><br>' +
                  " A shiver in the girl's voice reveals that she's having trouble shaking the resentment and hate she feels toward you. ",
              );
            }
            text(' ');
            if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text("It is my sincere pleasure to hear that you're pleased with me, sir.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I love you too, ');
                show(s.callname, '$callname');
                text(". Always… Know that I'm your eternal slave. You own my body.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I am thankful that you like your slave, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Thank you for your kind words, ');
                show(s.callname, '$callname');
                text('. I am yours, forever. ');
                if (s.body <= 2) {
                  text('I am your little teenage slave.');
                }
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 40 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('And I love you too, ');
                show(s.callname, '$callname');
                text('! With my whole body!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("You're the best, ");
                show(s.callname, '$callname');
                text(". I love you too. When you're inside me, when you fill me up with your juices…");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I am so happy to be with you, ');
                show(s.callname, '$callname');
                text(
                  ". I'm in love too. I love everything about you. Your cock, your body… Your bright intelligence. It's you and me forever.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Know that it fills your slave with pleasure each day she spends together with you, ');
                show(s.callname, '$callname');
                text('. I love you!');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
          el('b', {}, () => {
            text('Since ');
            show(s.girlname, '$girlname');
            text(" is already your devoted servant, there's no change in her affection or happiness.");
          });
          text(' ');
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.descroll3 === 1) {
            text('Your words sound sincere and positively affect ');
            show(s.girlname, '$girlname');
            text('! ');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('Your words hit on just the right spot and achieve their desired effect. ');
            show(s.girlname, '$girlname');
            text(" stops what she's currently doing and looks up at you.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('You succeed in gaining ');
            show(s.girlnames, '$girlnames');
            text(' attention with your sincere words, and they touch her deeply');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(', despite your recent questionable attitude');
            } else {
              text(', causing the girl to seriously contemplate your relationship');
            }
            text('.');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('You succeed in sounding both sincere and genuine, causing ');
            show(s.girlname, '$girlname');
            text(' to contemplate your words for what they mean. ');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              if (s.willpower <= 39) {
                text(' ');
                if (s.descroll2 === 1) {
                  text(
                    "I'd really like to believe you. I really want those words to be true. I'll take this as a sign that things will change, okay?",
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('I really want that to be true. Okay, let this be a new start then!');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text(
                    "I'd love it if we could… improve things. If you could treat me better. Things could be good between us. But I need time to think. Time to heal.",
                  );
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    "I need time to think, okay? You haven’t been nice to me. But I feel there's a genuine wish inside you to improve things… And hey, thanks for the dinner!",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.willpower >= 40) {
                text(' ');
                if (s.descroll2 === 1) {
                  text("Okay, we have a deal. You treat me better; I'll stop hating you. ");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    'Why should I believe you? Okay, I get it, you want to improve, but you have to show me that you mean it! If this is a new beginning, prove it to me!',
                  );
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Okay, sure. Prove it to me. Prove that you love me, by being polite and nice from now on.');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    "Seriously, you've been a complete dick. An asshole. But people change. I guess you could too. But you have to prove it, okay?",
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
              text(' ');
              if (s.masterlove <= 19) {
                text(' ');
                if (s.descroll2 === 1) {
                  text('I don’t know what to say… Thanks, I guess.');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text("I'm… I'm far away from feeling the same way, but I'm still happy that you appreciate me.");
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text(
                    'Things need to improve between the two of us. I hope this is a sincere attempt at making stuff better.',
                  );
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    "We've had a rough start, I know, but I hope your affection for me will be a new beginning. And… and that things will turn better.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 20) {
                text(' ');
                if (s.descroll2 === 1) {
                  text("Thanks… I guess. That's nice to hear.");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    "Okay… Wow, I don’t know what to say really. I don’t share your emotions, I'm far away from that. But it's nice to know that you're pleased with me.",
                  );
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Wow, that was shocking to hear. What do I say to that? Thanks, I guess? (awkward smile)');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    "I'm pleased with your affection for me. Shows that you think I'm doing a good job, so far. (Smiling)",
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 40 && s.masterlove <= 74 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('And I really like you too!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "You're so sweet! This is so nice sitting here with you at the table… Mmh… I'm really enjoying this.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("(Blushing) That's good to hear. I like you too. This is nice, a dinner date. (awkward smile).");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Thank you for your kind words, sir. And thank you for taking me out for dinner.');
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 75 && s.scarefactor <= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "And you know I love you too! Wow, this occasion is really something special. I'm so grateful for everything you do with me!",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'And you know that I love you too. You and me forever, right? (Smiling) This date was such a good idea!',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Oww… Thanks. ');
                if (t.blocksex !== true) {
                  html(
                    "And you know what'll happen later tonight, when you take your girl out for dinner and sweet-talk her like this? <br>" +
                      '<br>',
                  );
                  el('b', {}, () => {
                    text('Special event available! ');
                    show(s.girlname, '$girlname');
                    text(
                      ' is now much easier to persuade into having sex. The effect will last until you go to bed (End Day).',
                    );
                  });
                  s.specialsex = true;
                  text(' ');
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("You're so sweet! I love you too! ");
                if (t.blocksex !== true) {
                  html(' You know what I wanna do when we get home? (naughty smile) <br><br>');
                  el('b', {}, () => {
                    text('Special event available! ');
                    show(s.girlname, '$girlname');
                    text(
                      ' is now much easier to persuade into having sex. The effect will last until you go to bed (End Day).',
                    );
                  });
                  s.specialsex = true;
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
          if (s.masterlove <= 74) {
            text(' Your success has raised ');
            show(s.girlnames, '$girlnames');
            html(
              " <strong>Affection (+1)</strong> toward you! She's also a little <strong>happier (+1)</strong>" +
                ' than before. ',
            );
            s.masterlove += 1;
            text(' ');
            s.happiness += 1;
            text(' ');
            t.agg = true;
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 75 && s.descroll4 >= 7) {
            text(' Your success has raised ');
            show(s.girlnames, '$girlnames');
            html(
              " <strong>Affection (+1)</strong> toward you! You've also made her a little <strong>" +
                'happier (+1)</strong>. ',
            );
            s.masterlove += 1;
            text(' ');
            s.happiness += 1;
            text(' ');
            t.agg = true;
            text(' ');
          }
          text(' ');
          if (s.traitaggro >= 50 && s.descroll4 <= 7 && t.agg === true) {
            html('<br><br> Her <strong>Bloodthirsty Trait Value (-1)</strong> has also decreased! ');
            s.traitaggro -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      s.event2 = false;
      text(' ');
      s.event2b = true;
      text(' ');
      delete s.proc;
      text(' ');
    }
    text(' ');
    if (s.action2 === true && s.action2b === false) {
      text(' ');
      if (s.descroll === 1) {
        text('You take this special occasion to proclaim your affection for ');
        show(s.girlname, '$girlname');
        text(', hoping it will increase her love for you as well:');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "What better place than a restaurant to tell a girl that you love her? You give it a shot, and hope it'll make her more affectionate toward you:",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You intend to use this special occasion to tell ');
        show(s.girlname, '$girlname');
        text(" how much you love her and hope that it'll raise her affection for you:");
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll4 === 1) {
          text(
            "Sitting here with you is really something special. I've never felt like this with a girl before. I love you! ",
          );
          if (s.scarefactor >= 2) {
            text("And I'm truly sorry if I've done something to upset you. I promise I'll improve.");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text("I need to tell you something… I think I'm in love. With you. You're so perfect! ");
          if (s.scarefactor >= 2 || s.masterlove <= 9) {
            text("I'm sorry if I've offended you. I never meant to heart anyone. I'll do better. I promise.");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text("You're the best thing that's ever happened to me. You should know that. I love you! ");
          if (s.scarefactor >= 2) {
            text(
              "And I'm really sorry if I've offended you. It was not my intentions. I've had a really rough time myself actually.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 4) {
          html(
            'Hey, I need to tell you something. Are you ready? <br><br>' +
              "I think you're the best thing that's ever happened to me and I want to spend the rest of my life with you. I love you ",
          );
          show(s.girlname, '$girlname');
          text('! (Smiling) ');
          if (s.agedays === 0) {
            text('Oh! And happy birthday!');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text("You're so beautiful. I really, really like you. I hope we can spend a long and happy life together. ");
          if (s.scarefactor >= 2 || s.masterlove <= 9) {
            text("I'm sorry if I've done or said something bad, okay?");
          }
          text(' ');
          if (s.agedays === 0) {
            text('Today is your birthday, and I want this occasion to feel special for you.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 6) {
          text("I like you so much. You're perfect. So sweet. So beautiful. ");
          if (s.agedays === 0) {
            text("And today's birthday princess!");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 7) {
          if (s.masterage >= 46 && s.age <= 19) {
            text(
              "I know I could be your uncle, or father… I'm an old guy and you're just a teenager. But I love you. Like a man loves a woman. And I hope you'll one day feel as I do. ",
            );
          } else {
            text("You're so perfect. I love you so much… I really need to say that. I need you to know how I feel.");
          }
        }
        text(' ');
        if (s.descroll4 === 8) {
          text('I need to tell you something, ');
          show(s.girlname, '$girlname');
          text(". You're perfect. Never change. The girl I see before me… I love her… Deeply. ");
          if (s.scarefactor >= 2) {
            text(
              "And I never dreamt of hurting you. I'm truly sorry if I've done something you didn’t like. I'll improve. I promise.",
            );
          }
          text(' ');
          if (s.agedays === 0) {
            text("And remember who we're celebrating today? You! Happy birthday!");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (t.npc.hate >= 2) {
        html('<br><br> You pause for a moment before continuing: <br><br>');
        t.ra = random(1, 5);
        el('em', {}, () => {
          text(' ');
          if (t.ra === 1) {
            text(
              "I know you don't approve of certain things I've done. If you start trusting me, I promise everything will be alright.",
            );
          }
          text(' ');
          if (t.ra === 2) {
            text(
              "I understand we've had some issues in the past. Things I've done that you don't approve of. But all that will change, if you start trusting me.",
            );
          }
          text(' ');
          if (t.ra === 3) {
            text(
              "I am fully aware that the two of us have had a rough time. My love toward you is very strong, strong enough to make things better. Just… trust me, and it'll be alright.",
            );
          }
          text(' ');
          if (t.ra === 4) {
            text(
              "I know I've forced you to experience hard things, but those actions were only meant to prepare you, to make you appreciate the better things in life. If you start trusting me, everything will be better.",
            );
          }
          text(' ');
          if (t.ra === 5) {
            text(
              " I know I've done things to you that you don't approve of, but everything I did came from a place of love. I only wanted you to experience new sensations, broaden your horizons, and discover parts of yourself you might never have known otherwise. ",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.event2 = true;
      text(' ');
      s.action2b = true;
      text(' ');
      s.proc = true;
      text(' ');
    }
    text(' ');
    if (s.action3 === true && s.action3b === false) {
      html(' You try to be as funny and social as you possibly can. <br><br>');
      if (s.descroll4 === 1) {
        text(
          'After rumbling on about how dirty the roads are in Ikaanos, you turn your flurry of thoughts and theories into a joke about politics.  ',
        );
      }
      text(' ');
      if (s.descroll4 === 2) {
        text(
          "After discussing one of the waiters, you make a few jokes about the restaurant's owner and hope that some mild criticism about the establishment will make ",
        );
        show(s.girlname, '$girlname');
        text(' laugh.');
      }
      text(' ');
      if (s.descroll4 === 3) {
        if (s.masterage >= 46 && s.age <= 19) {
          text(
            " Despite your age difference, you do your best to weave a funny story about something that's popular among the younger kids in Ikaanos and try to sound as fresh as you possibly can. ",
          );
        } else {
          text(
            "You bring up something about a current event or rumor that's a popular subject right now and try to weave a funny story about it.",
          );
        }
      }
      text(' ');
      if (s.descroll4 === 4) {
        text('You start by praising one of ');
        show(s.girlnames, '$girlnames');
        text(' skills and make a comment about your own inexperience in the same subject, hoping that ');
        if (t.sex === 0) {
          text("she'll");
        } else {
          text("he'll");
        }
        text(" think you're more amusing if you tell something funny at your own expense.");
      }
      text(' ');
      if (s.descroll4 === 5) {
        text(
          'After talking about a ridiculous event that happened the other day, you scold yourself and how you failed to solve it correctly. You hope that ',
        );
        show(s.girlname, '$girlname');
        text(
          " will appreciate a story about your own mistake and that it'll add a more human air around your character.",
        );
      }
      text(' ');
      if (s.descroll4 === 6) {
        text('You bring up something extraordinary that happened to you when you were younger');
        if (s.masterage >= 46) {
          text(', a long time ago');
        }
        text(', and use the punchline to make a pun about this special event.');
      }
      text(' ');
      if (s.descroll4 >= 7) {
        text(
          "After building up a more social atmosphere that'll make it easier to tell funny anecdotes, you recount something hilarious and awkward that occurred at the restaurant a few years back. ",
        );
        if (s.age <= 18) {
          show(s.girlname, '$girlname');
          text(' was probably just a small child back then but you hope ');
          if (t.sex === 0) {
            text("she'll");
          } else {
            text("he'll");
          }
          text(' appreciate the funny story anyway.');
        }
      }
      html('<br><br>');
      include('MainAffectEngine');
      text(' ');
      if (s.masterint >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (s.happiness >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.manipulate >= 50) {
        s.chance += 5;
      }
      text(' ');
      if (t.sex === 1) {
        s.chance += 15;
      }
      text(' ');
      if (s.girlid === 30) {
        s.chance += 50;
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          text('Your jovial approach has a positive effect on the ');
          if (t.sex === 0) {
            text("the girl's");
          } else {
            text("your friend's");
          }
          text(' well-being and ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' laughs heartily at the funny situation. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(" You're so good at telling your joke that you're having trouble keeping your own laughter down. ");
          show(s.girlname, '$girlname');
          text(' surprises ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(" with a giggle and a bright, genuine smile. It's clear that ");
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' finding the anecdote funny too. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your joke is so funny that both you and ');
          show(s.girlname, '$girlname');
          text(' break out in loud laughter that succeeds in disturbing the neighboring tables. ');
        }
        text(' ');
        if (s.happiness <= 9) {
          text(' Unfortunately, ');
          show(s.girlnames, '$girlnames');
          text(' depression pulls ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(
            ' back into a state of gloomy apathy after a couple of seconds. You were at least able to entice a spark of jovial frolic in ',
          );
          if (t.sex === 0) {
            text("the girl's");
          } else {
            text("the guy's");
          }
          text(' mind – which has a small but lasting effect on ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' current well-being. ');
        }
        html('<br><br>');
        if (s.willpower >= 1) {
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' However, ');
            show(s.girlnames, '$girlnames');
            text(' hatred and resentment toward you quickly pulls ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            html(' back into a moody stubbornness. <br><br>');
          }
          text(' ');
        }
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            if (s.willpower >= 1) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Haha… very funny. You had me there for a second.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  'You can be funny… You should try and apply that stuff to how you act toward other people… Especially your servants… (Grinning smile)',
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("Just stop it… I don’t want to laugh with you. You've hurt me too much to earn that pleasure.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('I don’t wanna be your friend, okay. Stop trying to be funny.');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower <= 0) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Haha… ');
                show(s.callname, '$callname');
                text("… You're so funny.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("You're the best comedian I know, ");
                show(s.callname, '$callname');
                text(
                  '. (Fake laughter) So funny. You could become a star. A… Brighter star than what you already are.',
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("You're so funny, ");
                show(s.callname, '$callname');
                text('. Please, tell me more.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('(Fake laugh) you make me laugh so hard, ');
                show(s.callname, '$callname');
                text(". You… You're such a funny guy.");
              }
              html('<br><br> You know that ');
              show(s.girlname, '$girlname');
              text(' hates you deep down, but ');
              if (t.sex === 0) {
                text("she's");
              } else {
                text("he's");
              }
              text('  trying to keep up appearances and almost succeeds in making you believe that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' appreciates your jovial tone. ');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll3 === 1) {
              text("Haha! Stop it! You're making me nauseous! ");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('(Laughter) Please, my stomach hurts! Stop it.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('(Loud laughter) That was really good! I didn’t know that!');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('(Laughs) That was a good one! Yeah, really funny.');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 40 && s.scarefactor <= 1) {
            text(' ');
            if (t.sex === 0) {
              text(' ');
              if (s.descroll3 === 1) {
                text("Haha, you're such a funny guy! Now stop it or I'll vomit!");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("You're such a fun guy to hang out with. Please… tell me more!");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("You're a really funny guy! Haha!");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('I didn’t know that! (Laughs) So funny!');
              }
              text(' ');
            } else {
              text(' ');
              t.noname = true;
              text(' ');
              t.serfdia = 104;
              text(' ');
              include('SerfSay');
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.masterlove >= 10) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Happiness ');
            if (s.girlid === 6) {
              text('(+2)');
            } else {
              text('(+1)');
            }
          });
          html(' and <strong>Affection (+1)</strong> toward you have increased! ');
          if (s.traitextro >= 75) {
            html('<br><br>');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            html(' <strong>Extroverted</strong> nature also further increases ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' <strong>Happiness (+1)</strong>. ');
            s.happiness += 1;
            text(' ');
          }
          text(' ');
          if (s.girlid === 6) {
            s.happiness += 2;
          } else {
            s.happiness += 1;
          }
          text(' ');
          s.masterlove += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll === 1) {
          text('Unfortunately, everything you say sounds a bit off and your ');
          show(t.callit, '_callit');
          text(' completely fails to understand your joke.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Unfortunately, you fail to entice your ');
          show(t.callit, '_callit');
          text('. The joke was probably over-complicated or too ridiculous for ');
          show(s.girlname, '$girlname');
          text(' to understand and appreciate. ');
          if (s.age <= 19) {
            text('Typical. Never tell jokes like that to a teenager.');
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Your final delivery misses the punchline and your joke sounds both too off and too ridiculous. You curse yourself for your unprofessionalism. ',
          );
        }
        html('<br><br>');
        if (s.happiness <= 9) {
          text(' Your ');
          show(t.callit, '_callit');
          html("'s bad mood further diminishes the possibility of getting any sincere acknowledgment. <br><br>");
        }
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.willpower <= 39) {
              text(' ');
              if (s.descroll3 === 1) {
                text(
                  "Please, don’t bother, okay. You've done enough. I don’t have to sit here and listen to your self-glorification. ",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("I'm grateful for the free dinner but you don’t have to try to be funny.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("Just stop it okay, I don’t want to talk to you. I'm grateful for the dinner but that's it. ");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  "Stop it, okay? I'm happy for the dinner but I don’t wanna sit here and talk to you after what you've done to me. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40) {
              text(' ');
              if (s.descroll3 === 1) {
                text("Hey, I appreciate the dinner, but that doesn’t mean we're friends.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Okay… ');
                if (t.npc.sex === 0) {
                  text("What are you pulling? You wanna get inside my pants? Well, you're miles away right now, Sir.");
                } else {
                  text('Funny. What do you want me to say… "ha-ha"?');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Just shut up, okay?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Just stop it, okay? I don’t wanna talk to you.');
              }
              text(' ');
              el('em', {}, () => {
                text(' ');
                s.defcount += 1;
                text(' ');
              });
            }
            text(' ');
          });
        }
        text(' ');
        if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Okay… Haha… ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Really? ');
              if (t.npc.willpower >= 40) {
                text('That wasn’t even funny. But hey, thanks for the food!');
              } else {
                text('(fake smile) Wow.');
              }
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("Okay… So… how's everything holding up in general?");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Mmh… Well, thank you for taking me out for dinner. I really appreciate it.');
            }
            text(' ');
          });
          html('<br><br>');
          show(s.girlname, '$girlname');
          text(
            ' quickly changes the subject and tries to talk about other matters, just to smooth the passing from your bad joke.  ',
          );
          if (s.descroll4 >= 7) {
            html('<br><br>');
            el('b', {}, () => {
              text("The lameness you've displayed decreases ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' Affection (-1) toward you!');
            });
            s.masterlove -= 1;
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 40 && s.scarefactor <= 1) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              if (s.willpower <= 40) {
                text('Hey, man, that wasn’t even funny! Please just ');
                if (s.willpower >= 40) {
                  text('shut up');
                } else {
                  text('be silent');
                }
                text(' and eat, okay?');
              } else {
                text('Haha… Very… funny…');
              }
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Hmm… So how are your plans for the future?');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Well… Okay… Haha… Funny… So, got any plans coming up? Adventures? Travel?');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "Haha… So… You've noticed that broken thing back home? We should do something about it before it turns worse…",
              );
            }
            text(' ');
          });
          text(' ');
          if (s.descroll3 >= 2) {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(
              ' quickly changes the subject and tries to talk about other matters, just to smooth the passing from your bad joke.  ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower <= 0) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll2 === 1) {
          text('Unfortunately, you miss out on the punchline and sound embarrassingly insecure and off. ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Sadly, you sound too off and fail to deliver a funny punchline.');
        }
        text(' ');
        if (s.descroll2 >= 3) {
          text(
            'Unfortunately, you deliver your punchline in the wrong tone and completely fail to add a comic touch to your story. ',
          );
        }
        html('<br><br>');
        if (s.descroll === 1) {
          text('Despite your apparent mistake, ');
          show(s.girlname, '$girlname');
          text(
            " exhibits an appreciation for your joke and laughs out loud in response. It's hard to tell if it's genuine, however.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('However, your submissive ');
          show(t.callit, '_callit');
          text(' seems to appreciate your joke as ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' breaks out in loud laughter. ');
          if (s.descroll4 >= 6) {
            text("But it's not hard to notice the fabrication in ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' jovial exhibition. ');
            s.masterlove -= 1;
          }
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            " breaks out in an obedient laughter, despite your apparent failure. You're able to create a self-righteous bubble around the table – declaring that you're the funniest guy on Raana, if you believe it hard enough. ",
          );
          if (s.descroll4 >= 6) {
            text('However, you notice an apparent fabrication in your ');
            show(t.callit, '_callit');
            text("'s tone as ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' continues to laugh, and you understand that ');
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(' keeping up a friendly show just to please you.');
            s.masterlove -= 1;
          }
          text('  ');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            if (s.descroll3 === 1) {
              text("You're so… funny, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('That was so… funny, ');
              show(s.callname, '$callname');
              text(". You're the best.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("You're so entertaining, sir. Please… tell me more.");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Your slave is happy that you want to tell her jokes! Haha! Very… Funny!');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10 && s.masterlove <= 39 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll3 === 1) {
              text('You make me warm inside, ');
              show(s.callname, '$callname');
              text('. With your funny jokes.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("You're a real comedian, ");
              show(s.callname, '$callname');
              text(". You should apply at the theatre! You're the best. Please, please believe me!");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("I think you're a world-class comedian, ");
              show(s.callname, '$callname');
              text('. The very best! Haha!');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("You're so funny. I laugh all the time when you act like that.");
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 40 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll3 === 1) {
              text("You're the best, ");
              show(s.callname, '$callname');
              text('! I love you!');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('You make me laugh so hard. Please, tell your ');
              show(t.callit, '_callit');
              text(' another joke!');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("You're the funniest guy on the planet, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('I really like you, ');
              show(s.callname, '$callname');
              text(". You're so funny!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.charmcount === undefined) {
        s.charmcount = 0;
      }
      text(' ');
      s.charmcount += 1;
      text(' ');
      if (s.hadfood !== true && s.descroll3 <= 2) {
        text(' ');
        s.charmcount -= 1;
        text(' ');
      }
      text(' ');
      if (s.mastercharm <= 109 && s.charmcount >= 10) {
        html('<br><br>');
        if (s.chance >= 1) {
          html('Your <strong>CHARISMA (+1)</strong> has increased!');
        } else {
          html(
            'Practice is learning – your <strong>CHARISMA (+1)</strong>' +
              ' has increased, despite the rather awkward atmosphere.',
          );
        }
        text(' ');
        s.mastercharm += 1;
        text(' ');
        s.charmcount = 0;
        text(' ');
      }
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.action3b = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 7) {
    text(' You decide to take ');
    show(s.girlname, '$girlname');
    html(
      " to the theatre and walk a couple of blocks through Redhaven over to the southern parts of Crow's End.<br>" +
        '<br> Here, in an old wooden mansion, facing the majestic Esterhazy Towers, lies <strong>' +
        "The Great Cinematic House</strong> - a popular attraction for Ikaanos' middle-class.   <br><br>" +
        ' You enter the mansion through two large brass doors and greet the guards and servants who hand out tickets and other refreshments in the lobby.  ',
    );
    if (s.ver >= 10830 && s.cinebirth !== 1 && t.npc.masterlove >= 30) {
      html('<br><br>');
      t.serfdia = 114;
      include('SerfSay');
      text(' ');
    }
    text(' ');
    if (t.npc.wear === 'hakusan' && s.faction.ikaanos.corruption >= 40) {
      html('<br><br><strong>City Corruption Effect! (40+)</strong><br> Taking ');
      show(s.girlname, '$girlname');
      html(
        ' out for a movie night wearing a fashionable Hakusan harness has increased your <strong>' +
          'Influence (+5)</strong> by a small degree! ',
      );
      s.credit += 5;
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Humiliation (+2)</strong> has increased! ');
        s.humiliation += 2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    s.seat = 0;
    text(' ');
    s.refresh = false;
    text(' ');
    s.badblow = false;
    text(' ');
    s.action = 8;
    text(' ');
    if (s.agedays === 0) {
      text(' ');
      t.birthok = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.cinebirth === 1) {
    text(' ');
    t.ran = random(1, 6);
    text(' ');
    if (s.action === 8) {
      t.noexit = true;
    }
    html(' <strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('Ta-da! Happy birthday, ');
        show(s.girlname, '$girlname');
        text(". You didn’t expect this? A movie, or whatever they're showing. Snacks? Cuddle? Haha.");
      }
      text(' ');
      if (t.ran === 2) {
        text("And here we are. Happy birthday! This is your special night. Okay, let's head inside.");
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "It's your day today, and we're gonna go watch a movie tonight. Just you and me. Okay, let's head inside.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "Here we are, the great house of cinema. Let's head inside and see what they're showing. It's your birthday and all. ",
        );
        if (t.sex === 1) {
          text('Enjoy, brother!');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 5) {
        text("It's your birthday today and you're gonna enjoy a movie. That's an order! (smile) ");
        if (t.sex === 1) {
          text('Enjoy, brother!');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 6) {
        text('Okay, head inside, ');
        if (t.npc.sex === 0) {
          text('birthday girl');
        } else {
          text('buddy');
        }
        text(", that's an order! (smile)");
      }
      text(' ');
    });
    html('<br><br>');
    if (s.happiness >= 10 && s.masterlove >= 15 && s.scarefactor <= 1) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' smile up at you and responds: ');
    } else {
      text(' ');
      show(s.girlname, '$girlname');
      text(' seems depressed or burdened by something that troubles her. The response you get is far from grateful: ');
      t.bad = true;
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.bad !== true) {
        text(' ');
        if (s.girlid !== 1 && s.girlid !== 2 && s.girlid !== 11 && s.girlid !== 9) {
          text(' ');
          if (t.ran === 1) {
            text('Snacks? Yes please! Thanks for doing this.');
          }
          text(' ');
          if (t.ran === 2) {
            text(' ');
            if (s.procbirth === 2) {
              text(
                "First that fancy dinner at the Golden Dragon and now this? Wow, you're really treating your girls like princesses.",
              );
            } else {
              text('This is fantastic. Thank you. Yeah, lets hurry before it starts.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text(' ');
            if (s.procbirth === 2) {
              text('Dinner, done. Snacks, number two on the list. Three, great movie. Four… Who knows? (smile)');
            } else {
              text('Wow! Thanks! Yeah, I wanna have some snacks before we begin.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 4) {
            text('Oh, I didn’t expect this. Thanks!');
          }
          text(' ');
          if (t.ran === 5) {
            if (s.procbirth === 2) {
              text('Golden Dragon, and then this? Wow. I feel like a true ');
              if (t.sex === 1) {
                text('nobleman');
              } else {
                text('noblewoman');
              }
              text(' today. Haha.');
            } else {
              text("Alright, that's an order I'll obey instantly. Haha.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 6) {
            if (s.willpower >= 10) {
              text('Haha, I like that tone, for once. No, just kidding. Thanks!');
            } else {
              text('I… I always obey your orders, ');
              show(s.callname, '$callname');
              text(". But sure, haha. You're funny!");
            }
          }
          text(' ');
        } else {
          text(' ');
          t.ran = random(1, 3);
          text(' ');
          if (s.girlid === 1) {
            text(' ');
            if (t.ran === 1) {
              if (s.procbirth === 2) {
                text("Wow. Thanks for taking me here, on my birthday and everything. I'm really going to enjoy this.");
              } else {
                text(
                  "You're really generous. Thanks! I never went here with Mr. Robert. He used to take me to the Golden Dragon for my birthday.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              if (s.procbirth === 2) {
                text(
                  'I just love coming here. Mr. Robert never took me out to see a movie but I did visit this place with Tori a few times.',
                );
              } else {
                text('Wow, I really appreciate this. Maybe we could buy some snacks too? ');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text('You are very generous, Sir. Thanks! This night will be great!');
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 2) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Oh, I thought we were out hunting for raiders and crazed denaar addicts. Haha. That's why you didn’t bring your armor. Alright, let's head inside and get this over with.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              if (s.procbirth === 2) {
                text('Me, a simple raider girl? What have I done? What do you want from me (chuckle)?');
              } else {
                text("Okay, you're the boss tonight. Let's head inside. Oh, and thanks, I guess.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text('Jikes. Okay. Well, I better follow suit. Ladies first.');
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 9) {
            text(' ');
            if (t.ran === 1) {
              if (s.procbirth === 2) {
                text("Hombre, you continue to impress me. Wow. (Laughs) I'll soon start to smile.");
              } else {
                text("Okay, fancy cinema. No dinner? We'll start here, hombre and see how it goes.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text('This Latina loves her entertainment. Good choice, hombre.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Oh, I like this. Yeah, let's head inside, hombre. Thanks.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 11) {
            text(' ');
            if (t.ran === 1) {
              if (s.procbirth === 2) {
                text(
                  'This isn’t away to pry secret information from my mind I hope? (Smile). What are you up to, Sir? (Smiles) Okay, lets head inside.',
                );
              } else {
                text('This was… unexpected. Thanks, I guess.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              if (s.procbirth === 2) {
                text("You really like walking around with me like a trophy, don’t you? Okay. Let's head inside.");
              } else {
                text(
                  'Showing your latest catch to the esteemed people of Whitehaven. Sure, why not (laughter). After you...',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text('Great, a good movie to turn my mind off other things. Thanks!');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text('Ehm… Okay… Thanks, I guess… But… Never mind…');
        }
        text(' ');
        if (t.ran === 2) {
          text('Special… Yeah… I guess so…');
        }
        text(' ');
        if (t.ran === 3) {
          text('Hmm… Okay… Sure…');
        }
        text(' ');
        if (t.ran === 4) {
          text('Oh. Yeah, it is… Nothing special to celebrate, though.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Ah… Okay… Well, alright. After you.');
        }
        text(' ');
        if (t.ran === 6) {
          text('Okay… Okay, sure…');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    if (t.bad !== true) {
      html('<br><br>');
      show(s.girlname, '$girlname');
      text(' appreciates the attention you give ');
      if (t.sex === 1) {
        text('him');
      } else {
        text('her');
      }
      text('. Your ');
      show(t.callit, '_callit');
      html("'s <strong>Happiness (+3)</strong> and <strong>Affection (+3)</strong> toward you have increased! ");
      s.masterlove += 3;
      text(' ');
      s.happiness += 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 8 && s.cinebirth !== 1) {
    text(' ');
    if (s.refresh === true && s.refreshdone !== true) {
      text(' You head over to the kiosk and buy some candy and popcorn before entering the auditorium.  ');
      if (t.sex === 0) {
        html('<br><br> The snacks will increase ');
        show(s.girlnames, '$girlnames');
        html(
          ' willingness to participate in intimate actions and make her a little <strong>Happier (+1)</strong>' + '. ',
        );
      }
      text(' ');
      if (s.traitsweet >= 75 && s.masterlove >= 20 && s.scarefactor <= 1) {
        t.ran = random(1, 5);
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Oh… I can eat a whole basket of these. Thanks!');
          }
          text('  ');
          if (t.ran === 2) {
            text('These are my favorites! I love them.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Sorry, waiter! Sir! Can I have an extra bowl of lard with these? Thanks!');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'Excuse me, Miss. Can you sprinkle some extra sugar over these popcorns? Yeah. Oh. Nice. Ehm, some more, please. … Perfect.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "You know what's perfect together with popcorn? Haalwood syrup. … They got some over at the food counter. I'll be right back, ",
            );
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(
          ' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong>' + ' toward you have increased due to ',
        );
        if (t.sex === 1) {
          text('his');
        } else {
          text('her');
        }
        html(' <strong>Sweet tooth</strong> trait! ');
        s.hunger += 20;
        text(' ');
        s.happiness += 1;
        s.masterlove += 1;
        text(' ');
      }
      text('  ');
      if (s.masterlove <= 14 && t.npc.status <= 2) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' very low <strong>Affection (+1)</strong> toward you has increased due to your generosity! ');
        s.masterlove += 1;
      }
      html('<br><br> Where do you place yourselves? ');
      s.happiness += 1;
      text(' ');
      s.hunger += 20;
      text(' ');
      if (s.mctraitmountain >= 100) {
        text(' ');
        s.masterhunger += 5;
        text(' ');
      } else {
        text(' ');
        s.masterhunger += 10;
        text(' ');
      }
      text(' ');
      s.refreshdone = true;
      text(' ');
    }
    text(' ');
    if (s.action1 === false) {
      text(' ');
      if (s.seat === 1 && s.refresh !== true) {
        text(' ');
        if (s.descroll4 === 1) {
          text(
            "Tonight's attraction is a standup comedian who's popular for his political satires and sexual language. ",
          );
          s.justexp = 1;
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text("Tonight is TV-night, and you're about to experience two hours of  ");
          if (s.descroll3 === 1) {
            text(
              "a popular comedy series that aired in the 2090s. It's about a family living on a large moon base and their frequent run-ins with a neighboring Neo-Soviet science station.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('an old 1990s comedy production about six friends and their relationships.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('a cult fantasy series about dragons, magic and large battles.');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('an old 1980s Robin Hood production filled with mysteries, sword fighting and magical forests.');
            s.ros = true;
          }
          text(' ');
          s.justexp = 2;
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('center', {}, () => {
            html("Tonight's attraction is a classic action movie: <br>");
            el('b', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('"Warrior\'s redoubt (2077)".');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('"Last flash (2031)".');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('"Crimson Tides (2099)".');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('"Fallout (2180)".');
              }
              text(' ');
            });
          });
          s.justexp = 3;
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('center', {}, () => {
            html("Tonight's big show is a comedy movie: <br>");
            el('b', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('"Keeping up appearances (2099)".');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('"Making Sandy Pay (2177)".');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('"Voltaire\'s mistress (2087)"');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('"Never-ending laugh (2155)".');
              }
              text(' ');
            });
          });
          s.justexp = 4;
        }
        text(' ');
        if (s.descroll4 === 5) {
          el('center', {}, () => {
            html("It's movie night, and you're about to experience a classic: <br>");
            el('b', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('"Making babies with God (2122)"');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('"Faltering dilemma (2200)"');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('"Scream (1996)"');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('"Catch me if you can (2002)"');
              }
              text(' ');
            });
          });
          s.justexp = 5;
        }
        text(' ');
        if (s.descroll4 === 6) {
          el('center', {}, () => {
            html("It's movie night, and the theatre will blast the crowd with a real classic: <br>");
            el('b', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('"Halo\'s Emergency (2050)"');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('"Designated man (2144)"');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('"Ben Hur (1959)"');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('"Innsmouth Terror (2034)"');
              }
              text(' ');
            });
          });
          text(' . ');
          s.justexp = 6;
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 7) {
          html(
            "Tonight, the usual ensemble will put up a live show - <em>Raana's destiny</em>" +
              ', and you prepare for a three-hour run of bombastic theatrical displays. ',
          );
          s.justexp = 7;
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 8) {
          html(
            "The usual ensemble will perform <em>Mother's gift</em>" +
              " tonight – a long-running show about the life of Ikaanos' poorest. ",
          );
          s.justexp = 7;
          text(' ');
        }
        html(
          '<br><br> In what part of the auditorium do you want to sit? <br><br><b>The center</b>' +
            ' will give you the best possible experience and have a higher chance of increasing ',
        );
        show(s.girlnames, '$girlnames');
        html(
          ' happiness.<br><br><b>Back row</b>' +
            ' is a secluded part where the theatre guards are less likely to detect naughty actions. ',
        );
      }
      text(' ');
      if (s.seat === 2) {
        text(
          " You place yourselves in the center of the saloon, aiming for experience rather than seclusion for tonight's show. ",
        );
        s.incine = true;
        text(' ');
        s.action1 = true;
        text(' ');
      }
      text(' ');
      if (s.seat === 3) {
        text(
          " You place yourselves at the back row, aiming for privacy rather than getting the fullest experience of tonight's show. ",
        );
        s.incine = true;
        text(' ');
        s.action1 = true;
        text(' ');
      }
      text(' ');
      if (s.seat >= 2) {
        html('<br><br>');
        if (s.justexp === 1) {
          html(
            "The standup gig start's right away when <em>Hammer Jack</em>" +
              ' enters with a joke that sends the entire auditorium into uncontrollable laughter. ',
          );
        }
        text(' ');
        if (s.justexp === 2) {
          text(
            "The 20K projector starts up with a buzzing sound and you're instantly drawn into the fantastic creations of Earth's old TV-shows. ",
          );
          if (s.ros === true) {
            text(
              "Tonight, you're embraced by the eerie mysticism surrounding Celtic lore, when a man crowned with a deer's head greets the audience.",
            );
          } else {
            text(
              'Tonight, you\'re going to "binge-watch" – a phenomenon that was very common before the severance, when shows like this were abundant.',
            );
          }
        }
        text(' ');
        if (s.justexp === 3) {
          text("The projector starts right away, and you're quickly pulled into another world as the movie begins. ");
        }
        text(' ');
        if (s.justexp === 4) {
          text('The movie begins right away, and you prepare for a good two hours of humorous entertainment.');
        }
        text(' ');
        if (s.justexp === 5) {
          text(
            "The movie starts after another ten minutes of preparation, and you're pulled into a relaxing world of entertainment that will last for a couple of hours. ",
          );
        }
        text(' ');
        if (s.justexp === 6) {
          text(
            "The movie starts almost immediately after you've nested in the red reclining chairs, and the wonderful world of entertainment pulls you and ",
          );
          show(s.girlname, '$girlname');
          text(' into a state of relaxation and marvel. ');
        }
        text(' ');
        if (s.justexp === 7) {
          text(
            'The murmur from the crowd goes silent as the first scene unfolds up on stage – and you prepare for a couple of hours of classic theatre.',
          );
        }
        html('<br><br>');
        addhours(4);
        text(' ');
        s.daycount += 40;
        text(' ');
        if (s.av_wear === 'formal' || s.av_wear === 'formal2' || s.av_wear === 'eden') {
          s.happiness += 1;
          s.masterlove += 1;
        }
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
        s.chance = s.happiness;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance += s.happiness;
        text(' ');
        if (s.give === 2) {
          s.chance += 50;
        }
        text(' ');
        if (s.willpower >= 30) {
          s.chance += 5;
        }
        text(' ');
        if (s.masterlove <= 9) {
          s.chance -= 20;
        }
        text(' ');
        if (s.masterlove <= 19) {
          s.chance -= 10;
        }
        text(' ');
        if (s.masterlove >= 40) {
          s.chance += 20;
        }
        text(' ');
        if (s.stress >= 3) {
          s.chance -= 10;
        }
        text(' ');
        if (s.scarefactor >= 2) {
          s.chance -= 10;
        }
        text(' ');
        if (s.pain >= 3) {
          s.chance -= 10;
        }
        text(' ');
        if (s.analwear >= 15) {
          s.chance -= 10;
        }
        text(' ');
        if (s.seat === 2) {
          s.chance += 15;
        }
        text(' ');
        if (s.refresh === true) {
          s.chance += 15;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.descroll === 1) {
            show(s.girlname, '$girlname');
            text(' whole-heartedly enjoys the show and it temporarily relieves ');
            if (t.sex === 1) {
              text('him');
            } else {
              text('her');
            }
            text(' from the weight of tedious chores and real-life matters. ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('The show is an excellent relief for ');
            show(s.girlname, '$girlname');
            text(', who seems to enjoy it whole-heartedly as ');
            if (t.sex === 1) {
              text('he');
            } else {
              text('she');
            }
            text(' engulfs the entertainment. ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('This was a perfect place to take ');
            show(s.girlname, '$girlname');
            text(" - who's genuinely enjoying the show. ");
          }
          html('<br><br>');
          if (t.sex === 1) {
            text('His');
          } else {
            text('Her');
          }
          html(' <strong>Stress (-2)</strong> has decreased and ');
          if (t.sex === 1) {
            text("he's");
          } else {
            text("she's");
          }
          html(' become a little <strong>happier (+1)</strong>. ');
          if (s.afraid >= 1) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Fear (-1)</strong> has decreased!');
            s.afraid -= 1;
          }
          text(' ');
          s.stress -= 2;
          text(' ');
          s.happiness += 1;
          text(' ');
          if (s.give === 2) {
            s.happiness += 2;
            s.masterlove += 1;
          }
          text(' ');
          if (s.descroll === 2 || s.masterlove <= 14) {
            html('<br><br>Your ');
            show(t.callit, '_callit');
            html("'s <strong>Affection (+1)</strong> toward you has also slightly increased.");
            s.masterlove += 1;
          }
          text(' ');
          if (s.traitextro >= 75) {
            html('<br><br>');
            if (t.sex === 1) {
              text('His');
            } else {
              text('Her');
            }
            html(' <strong>Extroverted</strong> nature further increases ');
            if (t.sex === 1) {
              text('his');
            } else {
              text('her');
            }
            html(' <strong>Happiness (+1)</strong>. ');
            s.happiness += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.descroll === 1) {
            text("There's something that makes ");
            show(s.girlname, '$girlname');
            text(' unable to relax. ');
            if (t.sex === 1) {
              text("He's");
            } else {
              text("She's");
            }
            text(' unfocused and uneasy throughout your stay at the theatre.');
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(" can't cool down - ");
            if (t.sex === 1) {
              text("he's");
            } else {
              text("she's");
            }
            text(' unfocused and ');
            if (t.sex === 1) {
              text('his');
            } else {
              text('her');
            }
            text(' mind seems to drift away repeatedly.');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Either ');
            show(s.girlname, '$girlname');
            text(" finds the show boring, or there's something else brooding inside ");
            if (t.sex === 1) {
              text('him');
            } else {
              text('her');
            }
            text(' that ');
            if (t.sex === 1) {
              text('he');
            } else {
              text('she');
            }
            text(" can't shake off. Your ");
            show(t.callit, '_callit');
            text(' is unfocused during the entire evening and fails to appreciate it properly.');
          }
          text(' ');
          if (s.happiness <= 9) {
            html('<br><br>You suspect that ');
            if (t.sex === 1) {
              text('his');
            } else {
              text('her');
            }
            text(' depressed state has something to do with it.');
          }
          html('<br><br>');
          el('b', {}, () => {
            if (t.sex === 1) {
              text("The guy's");
            } else {
              text("The girl's");
            }
            text(' Happiness and Affection toward you remain unchanged.');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.traitatt >= 93) {
          html('<br><br>');
          show(t.girlnames, '_girlnames');
          html(' <strong>Attention Whore Trait value (-1)</strong> has decreased! ');
          t.npc.traitatt -= 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.action2 === true && s.event2 === true) {
      text(' In what manner do you tell ');
      show(s.girlname, '$girlname');
      html(
        ' that you want her to give you a blowjob? <br><br> A non-machoistic girl still perceives a <b>' +
          'normal suggestion</b>' +
          " as lewd in a situation such as this, but a rejection will not do the same damage as if you would've asked it in a dominant way. <br>" +
          '<br> A <b>dominant approach</b> will decrease ',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' <b>WILLPOWER</b>' +
          " if she agrees to your proposition. You should prepare for a noticeable degradation in your relationship if the girl isn't into rough sex or doesn’t like it when someone treats her like a fuck toy. ",
      );
    }
    text(' ');
    if (s.event3 === true && s.action2 === true && s.event4 === false) {
      text(' ');
      t.noexit = true;
      text(' ');
      if (s.normsuggest) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text(
              "There's something special about givin' blowjobs at the movies. What do you say? Wanna go down on me?",
            );
          }
          text(' ');
          if (s.descroll4 === 2) {
            text(
              "You know what would make my day? Your lips wrapped around my shaft. Please, that'd make me so happy. You don’t have to, of course.",
            );
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('Hey, how about you go down on me? Here, right now, in the room? That would make my night complete!');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text(
              "This is such a perfect night… Hey, you know what would make it even better? Your mouth wrapped around my cock. Please, I'll make it up to you.",
            );
          }
          text(' ');
          if (s.descroll4 === 5) {
            text("I'd really like to have your mouth around my cock right now. … Just a quick one?");
          }
          text(' ');
          if (s.descroll4 === 6) {
            text(
              "Why don’t you go down on me here, right now in the auditorium. We'll make it really discrete. Please! A perfect gift to me from my ",
            );
            show(t.callit, '_callit');
            text('.');
          }
          text(' ');
          if (s.descroll4 === 7) {
            text("I'd be happy if you could go down on me. What do you say?");
          }
          text(' ');
          if (s.descroll4 === 8) {
            if (s.willpower <= 2) {
              text("Be a good girl now and put your mouth around my shaft. Please, that'd make my day.");
            } else {
              text("You know what would make this night perfect? A blowjob. What do you say? I'll make it up to you.");
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.domsuggest) {
        text(' ');
        if (s.descroll4 <= 3) {
          html("You grab the girl's neck and push her face against your groin.<br><br>");
          s.forced = true;
        }
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text("That's the position you'll have for the rest of the night. Blow my cock! Now!");
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('Make yourself comfortable down there. I want to shoot my jizm down your throat!');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text(
              "This is where you'll be for the reminder of the show. Between my legs! Take my cock out and start sucking it!",
            );
          }
          text(' ');
          if (s.descroll4 === 4) {
            text('I want to feel your mouth around my fucking shaft! Get down and start blowing it!');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text("Open up. That's it. Take it all the way down your throat.");
          }
          text(' ');
          if (s.descroll4 === 6) {
            text('Hey, ');
            show(t.callit, '_callit');
            text('! Take your fucking mouth and wrap it around my cock. Now!');
          }
          text(' ');
          if (s.descroll4 === 7) {
            text("It's time to do your duties. Get down between my legs and start blowing my cock. Be a good ");
            show(t.callit, '_callit');
            text(' now, okay?');
          }
          text(' ');
          if (s.descroll4 === 8) {
            text("Get down and start blowing my cock. It's what you're made to do.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event4 === true && s.action2 === true && s.event5 === false) {
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      s.gotooral = true;
      text(' ');
      include('Currentfeelingengine');
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        s.like = true;
      }
      text(' ');
      if (s.normsuggest === true) {
        s.chance = s.mastercharm;
      }
      text(' ');
      if (s.domsuggest === true) {
        s.chance = s.manipulate;
      }
      text(' ');
      if (s.like === true) {
        s.chance += 40;
      }
      text(' ');
      if (s.like === false) {
        s.chance -= 20;
      }
      text(' ');
      if (s.scarefactor >= 2 || s.masterlove <= 9 || s.happiness <= 9) {
        s.like = false;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterlove <= 9) {
        s.chance -= 20;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 29) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 49) {
        s.chance -= 5;
      }
      text(' ');
      if (s.masterlove >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterlove >= 75) {
        s.chance += 15;
      }
      text(' ');
      if (s.scarefactor >= 1) {
        s.chance -= 10;
      }
      text(' ');
      if (s.scarefactor >= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterfilth <= 9) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterfilth <= 19) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterfilth <= 29) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterage >= 40 && s.age <= 19) {
        s.chance -= 20;
      }
      text('  ');
      if (t.cumaddict === true && t.npc.scarefactor <= 24) {
        text(' ');
        s.chance += 60;
        text(' ');
        if (t.npc.traitaddictgood <= 0) {
          s.chance += t.npc.traitaddictstr;
        }
        text(' ');
      }
      text(' ');
      if (s.likeoral >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.likeoral >= 80) {
        s.chance += 20;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 20) {
        s.chance += 10;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
        s.chance += 40;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
        s.chance += 40;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 80) {
        s.chance += 60;
      }
      text(' ');
      if (s.willpower <= 5) {
        s.chance += 50;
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
      if (s.refresh === true) {
        s.chance += 10;
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.passon !== 2) {
          s.passon = 1;
        }
        text(' ');
        if (s.passon === 1) {
          text(' ');
          if (s.domsuggest === true) {
            t.mani = true;
          }
          text(' ');
          if (s.normsuggest === true) {
            t.charm = true;
          }
          text(' ');
          include('Success');
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.willpower <= 0) {
              text(' ');
              if (s.like !== true) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Alright ');
                  show(s.callname, '$callname');
                  text("… I'll do it.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Of.. Of course, ');
                  show(s.callname, '$callname');
                  text(". You watch the show… I'll… make myself useful meanwhile.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('I… Okay, ');
                  show(s.callname, '$callname');
                  text(". I'll do my best to satisfy you.");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("I'm always ready to please ");
                  show(s.callname, '$callname');
                  text(' with my mouth. ');
                  if (s.masterfilth <= 19) {
                    text("I… I've noticed (gulp) that your cock needs a cleaning. Let my tongue do that for you.");
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.like === true) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Your cock and your jizm is the best treat for me, ');
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("I'm always ready… Let me serve you… ");
                  if (t.cumaddict === true) {
                    text('(Hungry eyes) And please, ');
                    show(s.callname, '$callname');
                    text(', allow me to swallow your load. I feel I really need it.');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Yes, ');
                  show(s.callname, '$callname');
                  text(". You watch the show, I'll make myself useful in other ways! ");
                  if (t.cumaddict === true) {
                    text('I also feel I need another dose of your sacred cum.');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Of.. Of course, ');
                  show(s.callname, '$callname');
                  text('. ');
                  if (t.cumaddict === true) {
                    text('(Craving voice) Allow me to take your load in my mouth and swallow it.');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39) {
              text(' ');
              if (s.domsuggest === true) {
                text(' ');
                if (s.like !== true) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text("Okay… I'll do it.. But please, don’t be so rude to me!");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text("You don’t have to… act so mean. I'll do it!");
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text("Well, of… of course, I'll do it. You don't have to frighten me!");
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text("Please, you're scaring me. I'll do it! Just stop talking like that.");
                  }
                  text(' ');
                  if (t.cumaddict === true) {
                    text('I… I feel I need a fix anyway…');
                  }
                  text(' ');
                  s.willpower -= 1;
                  text(' ');
                }
                text(' ');
                if (s.like === true) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text(
                      "Mmh… Yes, alright, master. I'll perform my duties. (submissive smile). I'm in fact hungry for cock right now. ",
                    );
                    if (s.refresh === true) {
                      text('A better treat than that popcorn you gave me.');
                    }
                    text(' ');
                    if (t.cumaddict === true) {
                      text("In fact, there's no better treat your your cum.");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text("Sure, I'll perform my duties (aroused smile). I'm really hungry anyway");
                    if (s.refresh === true) {
                      text(', despite those snacks you gave me.');
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text("You're so sexy when you're dominant. Let me please you… Fuck it if we get caught! ");
                    if (t.cumaddict === true) {
                      text("And I can't wait to swallow your load. I need it. ");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text("This is dangerous. What if we get caught? Okay, let's try it. ");
                    if (t.cumaddict === true) {
                      text('I have such a strong urge to blow you right now…');
                    }
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 1) {
                  s.willpower -= 1;
                }
                text(' ');
              }
              text(' ');
              if (s.normsuggest === true) {
                text(' ');
                if (s.like !== true) {
                  text(' ');
                  if (t.cumaddict === true) {
                    text(
                      " Yeah. I'll do it. I need to get a fix right now. Get those pants off and cum in my mouth as quickly as possible. ",
                    );
                  } else {
                    text(' ');
                    if (s.descroll3 === 1) {
                      text("Aww… I don’t know. Well, okay then… Let's do a quick one…");
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text('Okay… I can do it, a quick one, okay? I really want to watch the show.');
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text(
                        "Please, come on, I really want to watch the show. Well, okay, I'll do it. But it's on you if we get caught.",
                      );
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text("Well, okay, I'll do it. But I don’t wanna miss too much of the show, okay? ");
                      if (s.ros === true) {
                        text('I want to see what happens when they get to the sheriff!');
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.like === true) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    if (s.ros === true) {
                      text(
                        'Mmh… I really want to know if the merry men will get the Silver Arrow back… but okay, your arrow is a lot tastier. (smiling)',
                      );
                    } else {
                      text("I thought you'd never ask… I'm feeling really horny today… (smiling)");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text("Ooww… Some naughty foreplay at the movies. Well, okay, I'll do it! ");
                    if (t.cumaddict === true) {
                      text('I feel I need another shot of your cum anyway.');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text("Sure… I'll do it, just because you asked so nicely. ");
                    if (t.cumaddict === true) {
                      text("And because I feel I'm badly in need of another shot of that spunk of yours.");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
                      text("That's just the way – ask a lady politely, and you'll turn her on. Get your pants off!");
                    } else {
                      text(
                        "Mmh… I've been dreaming about having some cock deep down my throat lately. This will be exciting. Let's do it!",
                      );
                    }
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40) {
              text(' ');
              if (s.domsuggest === true) {
                text(' ');
                if (s.like !== true) {
                  text(' ');
                  if (t.cumaddict === true) {
                    text(
                      " You don't have to be so rude. I'll do it. I… somehow feel I'm in desperate need of a shot of cum right now anyway. ",
                    );
                  } else {
                    text(' ');
                    if (s.descroll3 === 1) {
                      text("Please… Don’t hurt me. I'll fucking do it, okay!");
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text("Alright! Fuck, you don’t have to be so rude. I'll do it!");
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text("Okay, I'll do it, but don’t try anything stupid, okay?");
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text("You don’t have to be so rude. I'll… I'll do it, okay? Fuck…");
                    }
                    text(' ');
                  }
                  text(' ');
                  s.willpower -= 1;
                  text(' ');
                }
                text(' ');
                if (s.like === true) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text('I like it when you talk dirty. Come on, strip! ');
                    if (t.cumaddict === true) {
                      text("I can't wait to swallow your load.");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text("Alright! A man with action. I like it. I'll do you. (Smiles) strip. ");
                    if (t.cumaddict === true) {
                      text('I always feel so good after swallowing your load.');
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text(
                      "Ohh… I like it when you play rough. That's how a real warrior takes his woman. Let's do it! ",
                    );
                    if (t.cumaddict === true) {
                      text('I really need another shot.');
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text("Mmh… Your words really make me horny. Let's do it. Strip your pants! ");
                    if (t.cumaddict === true) {
                      text("I… I feel I need a fix… I won't spill. I promise.");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    s.willpower -= 1;
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.normsuggest === true) {
                text(' ');
                if (s.like !== true) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text('Well… okay. But only because I feel kind today. Don’t try anything stupid, okay? ');
                    if (t.cumaddict === true) {
                      text("And don't worry, I'll take it all. I feel I need it in either case.");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text(
                      "Yeah, yeah, I'll do it. Just because I'm such a nice girl. Strip. Let's do this fast. I wanna get back to the show. ",
                    );
                    if (s.ros === true) {
                      text('That new blond Robin Hood is so tasty to watch.');
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text("I'm feeling really off today, but I'll do it. ");
                    if (t.cumaddict === true) {
                      text('Just because I feel I somehow desperately need it.');
                    }
                    text(" But you owe me one for this, okay? And if we get caught, it's on you.");
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text(
                      "You're crazy, doing something like that here. Well, alright. Just because I'm feeling nice today. ",
                    );
                    if (t.cumaddict === true) {
                      text('And because I feel I need it.');
                    }
                  }
                  text(' ');
                }
                text(' ');
                if (s.like === true) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text("I've been thinking about your ");
                    if (s.cock >= 2) {
                      text('big');
                    }
                    text(' cock today.');
                    if (t.cumaddict === true) {
                      text(" And I can't wait to gobble that spunk of yours down my throat.");
                    }
                    text(" I want it. Let's do this now – come on, strip!");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    if (s.cock >= 3) {
                      text(
                        "Alright, I've been having nightmares about that huge dick of yours… It's time to face my fears (smiling). Nah, I'm actually up for it. Come on! Strip! ",
                      );
                      if (t.cumaddict === true) {
                        text('(Urging voice) I need your cum.');
                      }
                    } else {
                      text("Alright. I'm actually feeling way too horny for my own good today. I want some ");
                      if (t.cumaddict === true) {
                        text('cum in my belly');
                      } else {
                        text('cock');
                      }
                      text(', and fucking my pussy here is a bit too indiscrete, right?');
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text("I thought you'd never ask! Strip. ");
                    if (t.cumaddict === true) {
                      text('I need your cum.');
                    } else {
                      text("I'll make you cum in no time.");
                    }
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text("I'll blow you, just because I'm so fucking horny");
                    if (t.cumaddict === true) {
                      text(' and because I need a fix of that delicious cum of yours');
                    }
                    text('. But when we get back, I want you to fuck my pussy, okay? ');
                    s.specialsex = true;
                    html('<br><br>');
                    el('b', {}, () => {
                      text('Special event available! ');
                      show(s.girlname, '$girlname');
                      text(
                        ' is now much easier to persuade into having sex. The effect will last until you go to bed (End Day).',
                      );
                    });
                  }
                  text(' ');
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
        if (s.passon === 2) {
          text(' ');
          if (s.like === false) {
            text(' ');
            if (s.descroll === 1) {
              text('Despite ');
              show(s.girlnames, '$girlnames');
              text(
                " unwillingness, she goes down on you after you've placed yourself in a comfortable position that’ll give your ",
              );
              show(t.callit, '_callit');
              text(
                " total access to your penis. You're forced to suffocate a moan of pleasure when the warmth from her mouth gulps the head of your shaft - a feat that becomes even more arduous as she starts working it with thorough strokes. ",
              );
              if (s.masterfilth <= 19) {
                text(
                  "You notice a groan of disgust when she becomes aware of your cock's uncleaned state, but it doesn't stop her from continuing the oral intercourse as she's bound to honor the agreement.",
                );
                s.humiliation += 1;
                if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
                  s.masterlove -= 1;
                }
              }
            }
            text(' ');
            if (s.descroll === 2) {
              show(s.girlname, '$girlname');
              text(
                ' would probably like to skip this ordeal altogether judging from her troublesome moans, but somehow, your persuasive words force her to go through with it',
              );
              if (t.cumaddict === true) {
                text(', in addition to her unnatural craving for cum');
              }
              text(
                '. She quickly takes your shaft and lets it slide over her tongue until the cock-head slaps against her palate. ',
              );
              if (s.masterfilth <= 19) {
                text(
                  "It's all done a bit too hurriedly, however, as she notices the state of your sweat-covered cock a second too late. ",
                );
                show(s.girlname, '$girlname');
                text(
                  ' gasps as the vile taste of old body fluids fills her mouth, and she must try hard not to eject your member out of pure disgust.  ',
                );
              } else {
                text(
                  "After working your penis' underside, she starts moving up and down over the theatre seat while trying her best to stimulate the cockhead with the tip of her tongue. ",
                );
              }
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.masterfilth <= 19) {
                show(s.girlname, '$girlname');
                text(
                  ' regrets her decision the moment her mouth engulfs the upper half of your penis. Its muskiness completely overwhelms the girl, and she has to fight hard not to eject it right away.',
                );
                if (t.cumaddict === true) {
                  text(" It's probably due to her strong craving for cum that she's able to continue.");
                }
              } else {
                show(s.girlname, '$girlname');
                text(
                  ' sighs from discomfort before taking your penis in her mouth. She has climbed into position over the seat and begins a steady and hurried blowjob right away, keen on getting this done as fast as possible.',
                );
              }
              text(' But you take your time - wholly enjoying the sensation of a ');
              if (s.body <= 2) {
                text('teenage');
              } else {
                text("woman's");
              }
              text(' mouth wrapped around your shaft, and you soak the warmth and moisture from ');
              show(s.girlnames, '$girlnames');
              text(" oral cavity like she's the sun caressing your body a warm day at the beach.");
            }
            text(' ');
          }
          text(' ');
          if (s.like === true) {
            text(' ');
            if (s.descroll === 1) {
              show(s.girlname, '$girlname');
              text(' is giggling as she bends down over the seat and slides your ');
              if (s.cock === 2) {
                text('large');
              }
              if (s.cock >= 3) {
                text('massive');
              }
              if (s.cock === 1) {
                text('growing');
              }
              text(' cock all the way into the back of her throat');
              if (t.cumaddict === true) {
                text(
                  ", with the help of a cum-craving tongue that's shivering as it feels it's soon getting another fix",
                );
              }
              text('. The sensation of a ');
              if (s.age <= 19) {
                text("teenager's");
              } else {
                text("woman's");
              }
              text(
                " warm mouth fills your hardon with another burst of blood and it's incredibly hard to remain silent as she starts working the cockhead by pushing her tongue against its underside. ",
              );
              if (s.masterfilth <= 19) {
                text('At first, ');
                show(s.girlnames, '$girlnames');
                text(
                  " arousal hides the stale taste of your penis, but it only takes a couple of seconds before she bursts out in a moan of disgust as the flavor fills her mouth. Fortunately, she's too enveloped by lust right now to let this spoil the passionate moment you're experiencing together.",
                );
              }
            }
            text(' ');
            if (s.descroll === 2) {
              show(s.girlname, '$girlname');
              text(
                ' hurries down over your seat and takes your cock all the way in until it smudges against the back of her throat. ',
              );
              if (s.masterfilth <= 19) {
                text(
                  "But she immediately squints her eyes and lets out a loud gag as the taste of your unwashed penis fills her mouth. This doesn't stop her, however; instead, she continues, set on honoring the arousing words she uttered a few seconds ago. ",
                );
                if (t.cumaddict === true) {
                  text('That, in addition to her unnaturally strong craving for cum.');
                }
              } else {
                text(
                  "She moans excitedly during the entire act and places herself comfortably over the chairs while you're trying to hide her with your jacket. ",
                );
              }
              text(
                ' The oral intercourse reveals itself by a few smacking noises, but both of you do your best to stay as silent as possible, and you deliberately hold ',
              );
              show(s.girlnames, '$girlnames');
              text(" head back, so she's not doing it too swiftly.");
            }
            text(' ');
            if (s.descroll === 3) {
              show(s.girlname, '$girlname');
              text(' welcomes your penis with a swift foreplay as she lets her ');
              if (t.cumaddict === true) {
                text('cum-craving ');
              }
              text('tongue dance between your ball-sack and up toward the cockhead using long, thorough strokes. ');
              if (s.masterfilth <= 19) {
                text(
                  " It's while doing all this that she notices the foulness coming from your sweat-covered organ - and you hear moans of regret and disgust as the taste completely overwhelms her. However, she intends to honor her deal and continues without interruption, although noticeably less aroused than before. ",
                );
              } else {
                text(
                  "After the girl's produced a coat of saliva along your penis' underside, she takes the shaft in her mouth and starts blowing it intensively - but also discretely, trying to avoid attention from the theatre curators. ",
                );
              }
            }
            text(' ');
          }
          text('  ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance2 = s.masterint;
          text(' ');
          s.chance2 -= s.skillroll;
          text(' ');
          s.chance2 -= 30;
          text(' ');
          if (s.seat === 2) {
            s.chance2 += 30;
          }
          text(' ');
          if (s.oralxp >= 40) {
            s.chance2 += 15;
          }
          text(' ');
          if (s.chance2 <= 0) {
            html('<br><br>');
            if (s.descroll2 <= 2) {
              text('Unfortunately, your ');
              show(t.callit, '_callit');
              text(
                "'s gags are heard by an attentive guard, who rushes over to where you’re sitting and reprimands you for the distasteful choice of intimacy!",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Your act lasts for only a couple of minutes before a guard notices what you’re doing and surprises you from behind by tapping on your shoulder.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'Unfortunately, two guards notice your choice of intimacy and shout at you to stop right away, by threat of a permanent ban from the theatre.',
              );
            }
            text(' ');
            if (s.descroll2 <= 3) {
              html('<br><br><b>Guard:</b> ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll4 === 1) {
                  text('Hey, stop that right away! No fooling around in here!');
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text('Leave that poor girl alone, people are trying to watch the fucking show! ');
                  if (s.body <= 1) {
                    text('Besides, she doesn’t even seem to be in her teens! Sick…');
                  }
                }
                text(' ');
                if (s.descroll4 === 3) {
                  if (s.masterage >= 46 && s.body <= 1) {
                    text(
                      'What the fuck is this? Leave that young girl alone. You’re old enough to be her grandfather.',
                    );
                  } else {
                    text('Hey, keep your dirty shit to yourselves, okay? Not here!');
                  }
                  text(' I’ll not hesitate to throw you out!');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  if (s.body <= 2 && s.masterage >= 40) {
                    text('Hey, asshole, you’re free to molest young girls anywhere else, but not here, okay?');
                  } else {
                    text(
                      'Hey! People are watching the fucking show! If I get you doing something like this again, I’ll ban you for life!',
                    );
                  }
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text('What the hell are you doing? Get that dick out from her mouth or I swear I’ll throw YOU out!');
                }
                text(' ');
                if (s.descroll4 === 6) {
                  text(
                    "Hey, get your pants back up and look at the fucking show, okay? I'll throw you out if I catch you doing something like this again!",
                  );
                }
                text(' ');
                if (s.descroll4 >= 7) {
                  text('Hey, dick-twat, this is not a tavern down at the docks! Get your cock out from that poor ');
                  if (s.body <= 1) {
                    text('girl');
                  } else {
                    text('woman');
                  }
                  text(' and watch the fucking show.');
                }
                text(' ');
              });
              text(' ');
            }
            html(
              '<br><br> The blowjob meets a premature end and you’ve suffered a catastrophic drop in your <b>' +
                'Influence (-200)</b> due to getting caught! <br><br><b><em>' +
                'The theatre is not a place where you exhibit your slaves!</em></b> ',
            );
            s.credit -= 200;
            text(' ');
            s.detected = true;
            text(' ');
            s.event2 = false;
            text(' ');
            s.event3 = false;
            text(' ');
            s.event4 = false;
            text(' ');
            s.event5 = false;
            text(' ');
          }
          text(' ');
          if (s.detected !== true) {
            html('<br><br>');
            if (s.oralxp <= 12) {
              text(' ');
              if (s.descroll3 <= 2) {
                text("Unfortunately, the girl's skill is rather lackluster, which prolongs ");
                if (s.like === false) {
                  text('her predicament');
                } else {
                  text('the act');
                }
                text(
                  ' with several minutes. She does it either too hard or too soft and scrapes her teeth against your skin several times. Finally, after what feels like over an hour, you sense your man-juice boiling up inside your cock by just having a ',
                );
                if (s.body <= 2) {
                  text('teenage');
                } else {
                  text('petite');
                }
                text(' mouth like ');
                show(s.girlnames, '$girlnames');
                text(' around your shaft. You need to cum!');
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.like === true) {
                  text('The heated opening');
                } else {
                  text('The promising opening');
                }
                text(
                  ' quickly fades into a state of repetitive uneasiness as the girl is both amateurish and lacks the stamina needed to perform a blowjob like a professional. ',
                );
                if (s.body <= 1 && s.cock >= 2) {
                  show(s.girlnames, '$girlnames');
                  text(
                    " frail body, trying to gulp the full girth of your cock, is a dirty, mind-blowing scene to observe, but reveals that the shaft is too big for her to handle properly. In either case, it's enough to squirt the first drops of precum into her mouth! You need to cum!",
                  );
                } else {
                  text(' To avoid turning this scene into a risky one-hour act, you focus entirely on ');
                  show(s.girlnames, '$girlnames');
                  text(' ');
                  if (s.body <= 2) {
                    text('petite');
                  }
                  text(
                    " body as it moves back and forth - and it's enough to chase the first drops of precum up along your shaft! You need to cum!",
                  );
                }
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  "However, you conclude that the girl is lacking in both skill and stamina as the oral intercourse quickly turns repetitive, and she's taking your cock way too shallow to call this a real blowjob. After adjusting her position and pushing your groin against her mouth, you manage to work yourself into an aroused state and feel the first drops of precum jostling their way up through your shaft! You need to cum!",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.oralxp >= 13 && s.oralxp <= 39) {
              text(' ');
              if (s.descroll3 <= 2) {
                text(
                  "The girl is using a repetitive technique that's far away from godlike - but she's blown enough cocks to know how to apply enough pressure and stimulation, causing you to prematurely squirt a few drops of cum into her mouth. ",
                );
                if (s.cock >= 3) {
                  text(
                    " She's having some trouble managing your shaft's girth, however, and it looks like she's trying to eat a whole squash for dinner as you look at the pleasurable scene before you.",
                  );
                }
                html('<br><br>Suddenly, the urge to cum overwhelms you!');
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.body <= 2) {
                  text("The teenager's");
                } else {
                  text("The girl's");
                }
                text(
                  ' working your cock with long and pleasurable strokes. Your experience is nothing overly professional or godlike, but still enough to make you satisfied with her work. ',
                );
                if (s.domsuggest === true) {
                  text('You continue to dominate ');
                  show(s.girlname, '$girlname');
                  text(
                    " by pressing her head against your groin, and she's forced to fight the urge to expel loud gags when your shaft reaches too far down her throat. ",
                  );
                } else {
                  text(' The oral intercourse becomes a bit prolonged, however, as the need to hide ');
                  show(s.girlname, '$girlname');
                  text(' underneath your jacket is a constant distraction away from enjoying yourself. ');
                }
                html('<br><br> Finally, after almost 30 minutes, the first drops of semen leak out from your ');
                if (s.masterfilth <= 19) {
                  text('bitter tasting');
                }
                text(' urethra. You need to cum!');
              }
              text(' ');
              if (s.descroll3 === 4) {
                if (s.willpower <= 5) {
                  text('With her ass obediently sticking out over a neighboring, empty chair, ');
                } else {
                  text('While holding your ball-sack with one of her hands, ');
                }
                text(
                  "the girl uses all techniques she's able to muster, just to finish this act as swiftly as possible.  ",
                );
                if (s.like === true) {
                  text(
                    ' She still likes it, but you notice a trembling uneasiness in her body, brought on by what would happen if you get caught.',
                  );
                } else {
                  text("It's obvious that she's not getting herself excited about having your ");
                  if (s.masterfilth <= 19) {
                    text('dirty');
                  }
                  if (s.cock >= 3) {
                    if (s.masterfilth <= 19) {
                      text(',');
                    }
                    text(' log-like cock');
                  } else {
                    text('cock');
                  }
                  text(' inside her mouth, and that all she wants is to get back to the show.');
                }
                text('  After twenty ');
                if (s.like === false) {
                  text('agonizing');
                }
                text(' minutes, you let the first drops of semen out over her tongue! You must cum right away!');
              }
              text(' ');
            }
            text(' ');
            if (s.oralxp >= 40) {
              text(' ');
              if (s.descroll3 <= 2) {
                text(
                  "The girl's tongue flushes you with sensations that become a bit too much to take in a discrete situation like this, and you have to muster all self-control to quench a scream of pleasure from yourself. And pleasure is indeed something featured in the ride that lies in front of you - ",
                );
                show(s.girlname, '$girlname');
                text(
                  " takes your cock far down her throat and smears the shaft's sides with perfectly applied pressure. It just takes a few minutes before you feel the need to cum!",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('The skilled and wriggling performance in front of you is a delight to both observe and feel. ');
                if (s.body <= 2) {
                  text('A teenager');
                } else {
                  text('A young woman');
                }
                text(', highly proficient in the art of oral intercourse, uses her entire arsenal to serve you, ');
                if (s.like === false) {
                  text(
                    "despite her apparent reluctance and wish to continue watching the show. However, this doesn't stop her from doing a wondrous feat, which pulls you through an angelic swarm of delight and sexual pleasure. ",
                  );
                } else {
                  text(
                    "and you're thrown through many different chambers of ecstasy as her tongue works its way around your shaft and pulls you closer and closer to climax. ",
                  );
                }
                html('<br><br>Suddenly, after less than three minutes, an inevitable urge to cum overwhelms you!');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  "The girl knows what she's doing - and her skill in the art of oral intercourse overwhelms you immediately. ",
                );
                if (s.masterfilth <= 19) {
                  text(
                    "After barely a minute of whimpering, the taste of your unwashed penis has stopped troubling her, and she's able to use her entire focus to please her master",
                  );
                } else {
                  text(
                    "After trying hard to find a better position between the chairs, she's able to use her full focus to please her master",
                  );
                }
                text(
                  ' - but you only get to dance in the heavenly delight for a couple of minutes, as the urge to cum fills you too quickly! ',
                );
              }
              text(' ');
            }
            text(' ');
            s.event5 = true;
            text('  ');
          }
          text('  ');
        }
        text('  ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.domsuggest === true) {
          t.mani = true;
        }
        text(' ');
        if (s.normsuggest === true) {
          t.charm = true;
        }
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.willpower >= 1 && s.willpower <= 29) {
          text(' ');
          if (s.descroll2 === 1) {
            show(s.girlnames, '$girlnames');
            text(
              ' filled with shock and aversion in response to your daring suggestion - that she should blow you inside the theatre. She says with a whisper:',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            show(s.girlname, '$girlname');
            text(' shakes her head and looks at you with pleading eyes as she whispers:');
          }
          text(' ');
          if (s.descroll2 === 3) {
            show(s.girlname, '$girlname');
            text(
              ' refuses, although politely and carefully, not hoping to offend you by being obstinate. She whispers back:',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "The girl refuses to perform the blowjob. She's more scared than upset, however, but seems determined not to obey you at the moment.",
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
            if (s.descroll3 === 1) {
              text('Please, ');
              show(s.callname, '$callname');
              text(", not here. It's too crowded… We'll be thrown out!");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "Please, I wanna enjoy this show! I promise… I promise I'll offer myself to you when we get back home, okay? ",
              );
              s.specialsex = true;
              html('<br><br>');
              el('b', {}, () => {
                text('Special event available! ');
                show(s.girlname, '$girlname');
                text(
                  ' is now much easier to persuade into having sex. The effect will last until you go to bed (End Day).',
                );
              });
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('No, please, don’t force me into doing something like that here. I beg you! ');
              if (s.masterfilth <= 9) {
                text("Besides, you need to… you need to wash before I'd ever put that thing in my mouth, ");
                show(s.callname, '$callname');
                text('.');
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              if (s.masterfilth <= 14) {
                text(
                  "Please, no… You're very… filthy, Sir, and this place is too crowded. I won't do it. I hope you can respect that.",
                );
              } else {
                text("No, not here. Are you serious? It's too crowded! ");
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 30 && s.willpower <= 39) {
          text(' ');
          if (s.descroll2 === 1) {
            text(' The girl looks up at you with frowning eyes');
            if (s.forced === true) {
              text(' and breaks herself free from your grasp');
            }
            text(". You understand that you're far away from getting her where you want right now. ");
          }
          text(' ');
          if (s.descroll2 === 2) {
            show(s.girlname, '$girlname');
            text(' ');
            if (s.forced === true) {
              text(
                "doesn't like your sudden physical approach and pushes you away, startling some of your closest neighbors. ",
              );
            } else {
              text("frowns at you and responds with a loud whisper that's noticed by your closest neighbors. ");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('The girl shakes her head and whispers back in ');
            if (s.masterlove <= 74 || s.scarefactor >= 2) {
              text('an angry voice');
            } else {
              text('with a smile');
            }
            if (s.forced === true) {
              text(', after breaking herself free from your dominant hold');
            }
            text(':');
          }
          text(' ');
          if (s.descroll2 === 4) {
            show(s.girlnames, '$girlnames');
            text(' not impressed by your suggestion and ');
            if (s.forced === true) {
              text(' immediately breaks herself free from your grasp');
            } else {
              text('shakes her head in ');
              if (s.masterlove <= 74 || s.scarefactor >= 2) {
                text('anger');
              } else {
                text('dismissal');
              }
              text('.');
            }
            text(' She whispers back, almost too loud:');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.normsuggest === true) {
              text(' ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("Are you serious? You think I wanna give you that after what you've done? Forget it!");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("You can't be serious? I'm still very upset with you. Just let me be, okay?");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("I'm really not in the mood. Not after what you've done to me, okay?");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Just leave me alone, please. Stop bothering me!');
                }
                text(' ');
                s.defcount += 1;
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 10 && s.masterlove <= 74 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("No, not here! Are you insane? That's way too daring for me!");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("What are you suggesting? That we'll be thrown out? No way!");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Sorry, no, I won't get thrown out from here. ");
                  if (s.like === false) {
                    text('Besides, I really don’t feel like doing it, okay?');
                  }
                }
                text(' ');
                if (s.descroll3 === 4) {
                  if (s.like === true) {
                    text('Okay, I like doing it, but now here, okay?');
                  } else {
                    text('No fucking way! Dream on. ');
                    if (s.masterfilth <= 14) {
                      text('Besides, you really smell bad… Taking your… cock in my mouth would be awful!');
                    }
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 75 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("Not now, honey! Let's see what we can do when we get home, okay?");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text(
                    'Hey, stop being so desperate, honey. I might do it later, but not now. This is too entertaining. I don’t wanna miss it!',
                  );
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("No way! Haha, you're funny. That would be too embarrassing. ");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("Do it here? Come on, are you serious? We'll be thrown out!");
                }
                text(' ');
              }
              text(' ');
              if (
                s.masterlove <= 39 &&
                setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 &&
                s.likeoral <= 69
              ) {
                s.scarefactor += 1;
                s.masterlove -= 2;
                s.humiliation += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.domsuggest === true) {
              text(' ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Are you fucking serious? Please, just leave me alone, asshole!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("No fucking way. That's just perverted!");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  if (s.forced === true) {
                    text('Get your hands off me, asshole! Don’t try that again!');
                  } else {
                    text("Stop speaking to me like that! I've told you, I'm not your mindless sex toy, okay?");
                  }
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("You really don’t know how to act around a lady do you? That's just a perverted thing to say!");
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 10 && s.masterlove <= 74 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("What the fuck are you trying to do here? Let's just watch the show, okay? Let go of me!");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('No fucking way! Stop speaking to me like that! Let go of me!');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text(' ');
                  if (s.forced === true) {
                    text('Get your filthy hands off me! I don’t want to, okay?');
                  } else {
                    text("You can't be serious? Just leave me alone, okay?");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  if (s.forced === true) {
                    text('Stop touching me! Leave me alone!');
                  } else {
                    text(
                      'Speaking like that to a girl is the last thing you should do if you wanna get laid. Please, just leave me alone, okay?',
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 75 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Hey, stop being so dominant! Not now, okay?');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("You scare me when you speak like that, honey. Please, let's watch the show, okay?");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text(
                    "I'm not turned on by that play of yours right now, honey, please, don’t bother! Just watch the fucking movie instead, okay?",
                  );
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("Hey! Stop it! You're really strange sometimes!");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (s.descroll2 === 2 && s.forced === true && s.descroll4 >= 7 && s.domsuggest === true) {
            html(
              '<br><br><b>' +
                'Someone prominent takes notice of the debacle between you and your salve, causing a small drop in Influence!</b>',
            );
            s.credit -= 5;
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              show(s.girlname, '$girlname');
              text(
                ' turns her head and looks at you with irritation, obviously not interested in your suggestion. She whispers angrily:',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              show(s.girlname, '$girlname');
              text(
                ' shakes her head and looks down at the floor while chuckling at your suggestion. She turns toward you a few seconds later and whispers:',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              show(s.girlname, '$girlname');
              text(' laughs out, almost too loud, and looks at you with jovial defiance:');
            }
            text(' ');
            if (s.descroll2 === 4) {
              show(s.girlname, '$girlname');
              text(
                " shakes her head and looks at you with defiant eyes. Her response takes a few seconds since she's chuckling too intensively:",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.domsuggest === true) {
            text(' ');
            if (s.descroll === 1) {
              text(' ');
              if (s.forced === true) {
                show(s.girlname, '$girlname');
                text(
                  ' breaks herself free with fierce determination and speaks out in a loud voice, which startles your nearest neighbors:',
                );
              } else {
                show(s.girlname, '$girlname');
                text(' looks at you with resentment and whispers back:');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 2) {
              if (s.forced === true) {
                show(s.girlnames, '$girlnames');
                text(
                  ' fighting your physical dominance with full determination and immediately breaks herself free. She whispers back, almost too loud:',
                );
              } else {
                show(s.girlname, '$girlname');
                text(' laughs at you, perceiving your suggestion more pathetic than frightfully dominant. ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.forced === true) {
                show(s.girlname, '$girlname');
                text(' wriggles herself free from your grasp and speaks out with a loud voice:');
              } else {
                show(s.girlname, '$girlname');
                text(" shakes her head and laughs as if you'd said something stupid:");
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.normsuggest === true) {
              text(' ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("You're pathetic. Leave me alone and let me watch the show, okay?");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("You can't be fucking serious. Asshole. Just let me watch this, okay?");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Fucking pervert! I hate you and I'll never give you that pleasure!");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("You're fucking disgusting! ");
                  if (s.masterage >= 46 && s.age <= 18) {
                    text("You're a pedophile! You like it when teenagers blow your old cock at the theatre? Fuck off!");
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 10 && s.masterlove <= 74 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  if (s.masterage >= 40 && s.age <= 19) {
                    text("Haha, no way. Having an old man's dick in my mouth when I can watch this? You're crazy.");
                  } else {
                    text("You're crazy. No fucking way!");
                  }
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("That's disgusting. You wanna do it… Here? Like we're at Dockgrave tavern? No way.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("You can't be fucking serious! No way.");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  if (s.girlid === 2) {
                    text("I'm not a fucking cum-slave, okay? Go find that at some tavern instead!");
                  } else {
                    text("No way. I'm not a prostitute you can command like that.");
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 75 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("You're really sweet! You want my mouth so bad? Well, it'll have to wait, my dear!");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("Desperate today, are we? Well, that's a no. Not here. ");
                  if (s.like === false) {
                    text('I don’t feel like doing it, okay.');
                  }
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text(
                    "That's not gonna happen, dear. Go and jerk off at the bathroom if you're so desperate (laughter).",
                  );
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text(
                    "Haha, you're funny. Just like a small boy who longs for his candy. Well, this bowl isn't gonna get picked right now, dear!",
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.domsuggest === true) {
              text(' ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("You're such an asshole! Ikaanos' finest! Leave me alone!");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Stop it, dickhead! Leave me alone!');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Fuck off asshole! In your dreams.');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("I don’t listen to assholes like you. Stop harassing me or you'll be sorry!");
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 10 && s.masterlove <= 74 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('What the fuck are you trying to do? Don’t speak to me like that! Never again!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('You sound really lame! Like a real loser. Just let me watch this show, okay?');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Haha, fucking loser. Don’t use that tone, okay?');
                  if (s.forced === true) {
                    text('And never touch me like that again! Never!');
                  }
                }
                text(' ');
                if (s.descroll3 === 4) {
                  if (s.forced !== true) {
                    text("Haha, you're funny. I hope you're joking, right, because that's not gonna happen!");
                  } else {
                    text('Don’t fucking touch me like that again! Leave me alone, asshole!');
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.masterlove >= 75 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Hey, just stop it! I don’t like that attitude from you, okay?');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("You can try and be dominant at home. Not here, okay? That'll just make people talk!");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Don’t use that fucking attitude here, where people can see! Stupid!');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("That's just stupid! We're not doing that here, not where people can see, okay? Idiot!");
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
        s.event2 = false;
        text(' ');
        s.event3 = false;
        text(' ');
        s.event4 = false;
        text(' ');
        s.event5 = false;
        text(' ');
        el('b', {}, () => {
          text(' ');
          if (s.descroll === 2 && s.forced === true && s.descroll4 >= 7 && s.domsuggest === true && s.willpower >= 40) {
            html(
              '<br><br><b>' +
                'The debacle between you and your slave is witnessed by someone prominent, causing a small drop in Influence!</b>',
            );
            s.credit -= 5;
            text(' ');
          }
          text(' ');
          if (s.normsuggest === true && s.descroll4 >= 5) {
            html('<br><br> Your misplaced suggestion has caused a slight drop in ');
            show(s.girlnames, '$girlnames');
            text(' Affection (-1) toward you! ');
            s.masterlove -= 1;
            text(' ');
          }
          text(' ');
          if (s.domsuggest === true) {
            html('<br><br> Your dominant suggestion has completely turned ');
            show(s.girlname, '$girlname');
            text(
              ' off, disabling all attempts at oral persuasion for the rest of the day. It has also decreased her Affection (-3) toward you and her Affection (-1) toward oral sex. ',
            );
            s.blowjobfail = true;
            text(' ');
            s.nooralday = true;
            text(' ');
            s.masterlove -= 3;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            s.humiliation += 2;
            text(' ');
            s.likeoral -= 1;
            text(' ');
          }
          text(' ');
        });
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.event5 === true) {
      text(' ');
      if (s.event6 === true) {
        text(' ');
        s.cumbuild = 0;
        text(' ');
        s.hascummed = true;
        text(' ');
        if (t.cumaddict === true) {
          s.like = true;
        }
        text(' ');
        if (s.load === 1) {
          text(' ');
          if (s.domsuggest === true) {
            text(' ');
            if (s.descroll === 1) {
              text("You press the girl's head down over your shaft and squirt her ");
              if (s.body <= 2) {
                text('little');
              }
              text(' mouth full of semen!');
            }
            text(' ');
            if (s.descroll === 2) {
              html(
                'As your semen starts pumping into her mouth, you look at the girl and whisper in dominant tone: <br>' +
                  '<br><b>You:</b> ',
              );
              el('em', {}, () => {
                text(' ');
                if (s.descroll2 === 1) {
                  text('Take it, slave. Gulp it all down!');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('Have a nice treat, slave! Swallow it all!');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text("That's it. Take it. Swallow it!");
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text("Mmh... Good girl... That's it, take my fucking jizm!");
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              text("You take a firm hold around the girl's neck and shoot her mouth full of hot spunk!");
            }
            text(' ');
          }
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll === 1) {
              text(
                "You pull your arms up and let out a silent wail of pleasure as your semen starts pumping out over the girl's tongue. ",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text("You caress the girl's neck with your shivering hands as you pump her mouth full of semen.");
            }
            text(' ');
            if (s.descroll === 3) {
              text('You caress ');
              if (s.body <= 1) {
                text("the small teen's");
              } else {
                text("the girl's");
              }
              text(' head while pumping your hot jizm straight into her mouth.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.load >= 2) {
          text(' ');
          if (s.domsuggest === true) {
            text(' ');
            if (s.descroll === 1) {
              text(
                'Knowing that your massive load will overwhelm the girl, you take her head in a firm grip before the first squirt starts smearing her tongue with semen. Eight more squirts follow the first, forcing your slave to take an almost suffocating amount of jizm in her mouth.',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "You make the girl gag as you press her head further down your shaft - but it's probably needed when you begin to overwhelm her with your massive load of cum. The vile liquids instantly fill up her mouth and streams down uncontrollably over your ball-sack and onto the chair underneath.",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "You grab the girl by the hair, as she's about to become filled by a meal-size load of cum - which you shoot straight into her mouth in over ten consecutive squirts. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll === 1) {
              html('You whisper out: <br><br>');
              if (s.descroll2 === 1) {
                text("I'm cumming! Brace yourself!");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I have a big load coming! Try to keep it inside, girl!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Oh my God I'm cumming! ");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('This will be massive! Brace yourself, dear!');
              }
              html(
                '<br><br>' +
                  " A second later, you begin to plaster the girl's mouth with a huge load of semen, that completely fills her oral cavity!",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "You lean back into the seat and drift away, with your eyes closed, as you ejaculate a massive load of cum straight into the girl's mouth.",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text('You caress ');
              show(s.girlnames, '$girlnames');
              text(
                " head as you begin to shoot a massive load of cum that fills the girl's mouth and overwhelms her with the taste of ",
              );
              if (s.masterfilth <= 19 || s.scarefactor >= 2 || s.masterlove <= 29) {
                text('degrading');
              } else {
                text('oozing');
              }
              text(' jizm.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.descroll3 = random(1, 3);
        text(' ');
        if (s.like === true) {
          s.badblow = false;
          html('<br><br>');
          if (s.load === 1) {
            text(' ');
            if (
              s.willpower <= 39 ||
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30 ||
              s.likeoral >= 30 ||
              t.cumaddict === true
            ) {
              text(' ');
              if (s.descroll3 === 1) {
                text(
                  'She takes it all down without any serious effort and moves back up into the reclining chair after slurping one last runaway droplet of cum from your ball-sack. ',
                );
                if (t.cumaddict === true) {
                  text(
                    "The girl closes her eyes for several minutes, looking like she's been hit by a strong rush of denaar.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  'She remains wrapped around your cock for the duration of your ejaculation and swallows the entire load after moving up into the reclining chair again. ',
                );
                if (t.cumaddict === true) {
                  text(
                    " A couple of seconds later, the tension slowly fades from the girl's body, replaced by a calm, almost serene expression that gently settles across her face.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 >= 3) {
                text(
                  "She takes it all without any effort - and remains bent down over your cock for a short duration to clean up the mess she's left after letting a few droplets out from her mouth",
                );
                if (t.cumaddict === true) {
                  text(' - looking almost like a junkie who just dropped her last embers of denaar on the dirty floor');
                }
                text('. Good girl!');
              }
              text(' ');
              s.humiliation += 1;
              text(' ');
              if (s.oralxp <= 99) {
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>Oral skill (+1)</strong> and <strong>Humiliation (+1)</strong> have increased!');
                s.oralxp += 1;
              }
              text(' ');
              include('Swallow');
              text(' ');
              t.npc.cummouth += 1;
              text(' ');
            }
            text(' ');
            if (
              s.willpower >= 40 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.likeoral <= 29 &&
              t.cumaddict !== true
            ) {
              text(' ');
              if (s.descroll3 === 1) {
                text(
                  "She takes your load without complaint but spits it all out in a cup that someone left behind from yesterday's show. ",
                );
                show(s.girlname, '$girlname');
                text(' then returns to her chair and continues to watch the show in silence.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  'She allows you finish your ejaculation but is not happy about having to take a load of stinking cum like some prostitute. After spitting it out on the floor, ostentatiously placing it between your boots, she looks up and whispers:',
                );
              }
              text(' ');
              if (s.descroll3 >= 3) {
                show(s.girlname, '$girlname');
                text(
                  " grunts angrily as she feels her mouth fill up with hot fluids, but she's kind enough to let you finish before spitting it out on the floor beneath her.",
                );
              }
              text(' ');
              if (s.descroll3 >= 2) {
                html('<br><br>');
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(': ');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (s.descroll2 === 1) {
                    text("What the hell was that? You never said you'd do it all the way! Fuck. Gross!");
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    text('What the hell, man? Don’t dump your shit in my mouth like that ever again, okay?');
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    text(
                      "That's fucking disgusting! Never cum like that again without telling first, okay? From the beginning! I was unprepared!",
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    text('Shit that was fucking awful. Don’t do that again, okay? You have to tell me first.');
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
          if (s.load >= 2) {
            text(' ');
            if (
              s.willpower <= 29 ||
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 35 ||
              s.likeoral >= 40 ||
              t.cumaddict === true
            ) {
              text(' ');
              if (s.descroll3 === 1) {
                show(s.girlnames, '$girlnames');
                text(
                  " body reacts like she's drenched by water - and her back heaves up and down for each throbbing squirt you drop inside her. She's however either horny or obedient enough - because she gulps almost everything down and swallows the last drop with a smile. ",
                );
                if (t.cumaddict === true) {
                  text(
                    "A couple of seconds later, her smile is replaced by a total expression of ecstasy, like she's been hit by a powerful denaar rush. She remains in this state, with eyes closed, for almost fifteen minutes.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                show(s.girlnames, '$girlnames');
                text(
                  ' gagging at the sensation of having almost half a soda can of spunk dropped over her tongue, but she musters all her mental strength and swallows most of it in two gulps. She moves up from your knees and returns to watching the show after giving you a genuine smile. ',
                );
                if (t.cumaddict === true) {
                  text(
                    "A couple of seconds later, she unexpectedly stats to moan, almost as if she's having an orgasm. ",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                show(s.girlnames, '$girlnames');
                text(
                  ' breathing quickly as the unnatural amount of spunk begins to drown her tongue in a sticky mess that she struggles to gulp down',
                );
                if (t.cumaddict === true) {
                  text(
                    ', despite her cum-addicted tongue, which moves around frantically to keep everything inside her month',
                  );
                }
                text(
                  '. The girl succeeds, though, either from being overly horny or out of fear of what you might do if she spilled it over your clothes. After wiping her lips clean from a few remaining droplets, ',
                );
                show(s.girlname, '$girlname');
                text(' returns to watching the show – not really as hungry as she was before. ');
              }
              text(' ');
              s.humiliation += 2;
              text(' ');
              if (s.oralxp <= 99) {
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>Oral skill (+1)</strong> and <strong>Humiliation (+2)</strong> have increased!');
                s.oralxp += 1;
              }
              include('Swallow');
              text(' ');
              t.npc.cummouth += 1;
              text(' ');
            }
            text(' ');
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 34 &&
              s.likeoral <= 39 &&
              t.cumaddict !== true
            ) {
              text(' ');
              if (s.descroll3 === 1) {
                text('You bury all traces of ');
                show(s.girlnames, '$girlnames');
                text(
                  " arousal when you overwhelm her with your suffocating amount of spunk. She refuses to swallow and aborts the act before your last squirt has departed, causing the drops she doesn't spit out on the floor to land all over your pants. ",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Unfortunately, ');
                show(s.girlname, '$girlname');
                html(
                  ' cannot take the amount of spunk you dump inside her, and she quickly pulls away, even before the last squirt has departed from your prostate. <br>' +
                    '<br>' +
                    'You did get to ejaculate, but your slave is not happy, and you now have a terrible mess all over your clothes.',
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                show(s.girlname, '$girlname');
                text(
                  " tries to take the mouthful of spunk you're able to produce and even maintain her position until right after the last squirt departs from your penis. Unfortunately, she's not able to swallow the oozing sludge that's gathered inside her mouth, forcing her to spit it all out in a cup that's left behind in the empty seat beside you.",
                );
              }
              text(' ');
              if (s.descroll3 >= 2) {
                html('<br><br>');
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(': ');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (s.descroll2 === 1) {
                    text("What the fuck! What a mess! You're an animal! Disgusting!");
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    text("What the hell? You're like a fucking bull. Try to keep yourself under control!");
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    text("Shit… I'm speechless… I didn't have to take that!");
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    text('Please, try to control yourself. Never do that again, okay?');
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.masterlove -= 1;
              text(' ');
              s.likeoral -= 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.like === false) {
          s.badblow = true;
          html('<br><br>');
          if (s.load === 1) {
            text(' ');
            if (
              s.willpower <= 39 ||
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30 ||
              s.likeoral >= 30
            ) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Another dose of regret fills ');
                show(s.girlname, '$girlname');
                text(
                  " as you force her to experience a disgusting end to this vile debacle. When the white sludge starts dripping down the girl's lips, something inside her finds the strength to swallow it. She leans back into her seat after completing the gruesome feat, but a revulsion lingers for the duration of the show.",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('You force ');
                show(s.girlname, '$girlname');
                text(
                  ' through an unpleasant experience - she must take a smelly sludge of spunk and swallow it all down even if she doesn’t want it. She completes the feat but lingers in a state of repulsion and uneasiness for the duration of the show.',
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Despite her unwillingness to even participate in oral sex, something inside ');
                show(s.girlname, '$girlname');
                text(
                  ' finds a way to handle the disgusting end and she swallows your load without showing any obvious signs of panicked repulsion. ',
                );
              }
              text(' ');
              if (s.willpower >= 10) {
                html('<br><br>');
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(': ');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (s.descroll2 === 1) {
                    text(
                      "That's not nice, okay? Now I'm gonna have this awful taste in my mouth until we get back home…",
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    text(
                      "How could you do that? It's awful… Filling my mouth like that. And without telling me first. I'd never had agreed if I knew!",
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    text("If I'd knew you'd dump that shit in my mouth, I'd never had agreed to this!");
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    text('That was not okay… Please, try to show some respect next time. This night is ruined now.');
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              s.arousal -= 1;
              text(' ');
              s.masterlove -= 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.likeoral -= 1;
              text(' ');
              t.npc.cummouth += 1;
              text(' ');
              include('Swallow');
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(
                ' <strong>Affection (-1)</strong> toward you and her <strong>' +
                  'disposition toward oral sex (-1)</strong> have decreased! ',
              );
            }
            text(' ');
            if (
              s.willpower >= 40 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.likeoral <= 29
            ) {
              text(' ');
              if (s.descroll3 === 1) {
                show(s.girlname, '$girlname');
                text(
                  ' moves away the second she feels your cum shooting up through your glans, leaving the sticky mess all over your pants instead. She looks at you with a cocky glare and shakes her head before returning to the show.',
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                show(s.girlname, '$girlname');
                text(
                  ' yelps out loudly as the spunk starts to bathe her tongue in a sticky vileness. She immediately removes herself from you',
                );
                if (s.domsuggest === true) {
                  text(' and succeeds in breaking free from your grasp. ');
                } else {
                  text(', and looks at you with a cocky smile.');
                }
                text(' She leaves the sticky mess all over your clothes and returns to watching the show. ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                show(s.girlname, '$girlname');
                text(
                  " moans from disgust as you force the girl to taste the bitterness of your spunk exploding all over her tongue. However, she doesn't intend to swallow it; instead, she spits it out on the floor below your seat before returning to watching the show. ",
                );
              }
              s.arousal -= 2;
              s.masterlove -= 2;
              s.humiliation += 3;
              s.likeoral -= 1;
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(
                ' <strong>Affection (-2)</strong> toward you and her <strong>' +
                  'disposition toward oral sex (-1)</strong> have decreased! ',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.load >= 2) {
            text(' ');
            if (
              s.willpower <= 19 ||
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 ||
              s.likeoral >= 50
            ) {
              t.raanaRealCorrGuard109_10 =
                !setup.raanaLaraPendingV1699(t.npc) || s.willpower <= 19 || s.likesadist >= 40 || s.likeoral >= 50;
              text(' ');
              if (s.descroll3 === 1) {
                text('Instead of letting ');
                show(s.girlname, '$girlname');
                text(' watch the show, you ');
                if (s.domsuggest === true) {
                  text('force your slave to take');
                } else {
                  text('force your partner to take');
                }
                text(
                  " an unnaturally large sludge of spunk that buries her tongue in a smelly vileness. The girl's entire body is shivering from having to endure this sensation, but something makes her able to swallow it, although requiring a couple of gulps to get it all down. ",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                show(s.girlnames, '$girlnames');
                html(
                  " able to handle it, despite the unnaturally large amount of spunk you deploy over her tongue. She's gagging and frowning from disgust, however, and it takes almost twenty seconds for her to swallow all of it down.<br>" +
                    '<br> But something odd happens. You notice a shivering sensation in ',
                );
                show(s.girlnames, '$girlnames');
                text(
                  " body as she leans back into the reclining seat - and you suspect that she's found this degrading act somewhat arousing after all.",
                );
                s.arousal += 1;
              }
              text(' ');
              if (s.descroll3 === 3) {
                show(s.girlname, '$girlname');
                text(
                  " does her best not to lose control, but it's hard to manage such a massive load of cum, causing a sizeable portion of it to end up on the chair and your pants. She continues to wipe spunk away from her lips and chin after leaning back into her seat, where she attempts to continue watching your show despite the awful taste in her mouth.",
                );
              }
              text(' ');
              if (s.descroll3 !== 2) {
                s.arousal -= 2;
                s.masterlove -= 3;
                s.humiliation += 3;
                s.likeoral -= 2;
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(
                  ' <strong>Affection (-3)</strong> toward you and her <strong>' +
                    'disposition toward oral sex (-2)</strong> have decreased! ',
                );
              } else {
                text(' ');
                s.arousal += 3;
                text(' ');
                s.likeoral += 3;
                text(' ');
                if (t.raanaRealCorrGuard109_10) {
                  s.likesadist += 1;
                }
                text(' ');
                t.npc.cummouth += 1;
                text(' ');
                include('Swallow');
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(
                  ' <strong>Corruption (+1)</strong> and her <strong>disposition toward oral sex (+3)</strong>' +
                    ' have increased! ',
                );
              }
              text(' ');
            }
            text(' ');
            if (
              s.willpower >= 20 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
              s.likeoral <= 49
            ) {
              text(' ');
              if (s.descroll3 === 1) {
                show(s.girlname, '$girlname');
                html(
                  ' cannot take it. She gags from disgust and removes herself from your lap the moment her tongue tastes the awfulness you bring forth in such huge quantities.<br>' +
                    '<br>' +
                    " It's a sizable mess, left all over your pants and on the floor beneath you. You witness how strings of cum trickle down over both seats, forming a cobweb-like hodgepodge of stinking body fluids that'll make the cleaning slaves puke from disgust after today's show is done. ",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                show(s.girlnames, '$girlnames');
                text(
                  " gagging from disgust, but thankfully during an intense moment in the show that makes your naughtiness go unnoticed. She leaves the massive load squirting all over your pants and down underneath your boots, not wanting to associate with the reckless smearing you've unintendedly caused over at least four seats in the auditorium.",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.domsuggest === true) {
                  show(s.girlname, '$girlname');
                  text(
                    " fills up with horror as the massive never-ending squirts begin to drench her tongue. It's a fierce fight for a couple of seconds when you try to hold her down, but you have to give in to her flailing arms as you'll arouse too much attention if you want to keep her in position.",
                  );
                } else {
                  show(s.girlnames, '$girlnames');
                  text(
                    ' moaning out loud as the awful tongue-drenching sludge of spunk buries her in smelly vileness that almost turns her unconsciousness. ',
                  );
                }
                text(
                  ' She pierces you with an angry gaze after regaining control and spitting out the drops that made it into her mouth.',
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
                if (s.descroll2 === 1) {
                  text('That… Was fucking... Awful. Shit!');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text("You're like an animal! You should learn how to fucking control yourself!");
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Shit, look at all this… Disgusting…');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('What the fuck was that? Not okay! Disgusting!');
                }
                text(' ');
              });
              s.arousal -= 2;
              s.masterlove -= 3;
              s.humiliation += 4;
              s.likeoral -= 2;
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(
                ' <strong>Affection (-3)</strong> toward you and her <strong>' +
                  'disposition toward oral sex (-2)</strong> have decreased! ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.event2 = false;
        text(' ');
        s.event3 = false;
        text(' ');
        s.event4 = false;
        text(' ');
        s.event5 = false;
        text(' ');
      }
      text(' ');
      if (s.event7 === true) {
        text(' You decide to pull out before ejaculating, sparing ');
        show(s.girlname, '$girlname');
        html(
          ' from a sticky mess and saving your cum for later sessions. <br><br>' +
            ' However, the feeling of repression has left you unfocused, causing a raise in <b>Cumbuild</b>! ',
        );
        s.cumbuild += 2;
        text(' ');
        s.event2 = false;
        text(' ');
        s.event3 = false;
        text(' ');
        s.event4 = false;
        text(' ');
        s.event5 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === true && s.action3b === false) {
      text(' ');
      include('MainAffectEngine');
      text(' ');
      if (s.refresh === true) {
        s.chance += 15;
      }
      text(' ');
      s.chance += 5;
      text(' ');
      if (s.badblow === true) {
        s.chance -= 10;
      }
      text(' ');
      if (s.descroll2 === 1) {
        text('You think this is a perfect opportunity to get cozy with ');
        show(s.girlname, '$girlname');
        html(
          ". After intertwining your fingers with the girl's, you pull closer to her ear and whisper a couple of loving words: <br>" +
            '<br><b>You:</b> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("I really love hanging out with you. You're the best.");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('You smell fantastic. ');
            if (s.badblow === true) {
              text("I'm sorry if you didn't appreciate it, but you and your mouth have made me really happy tonight!");
            } else {
              text('Everything about you is just perfect.');
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("Never stop being you. You're perfect and I'm really in love with you.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            if (s.masterage >= 40 && s.body <= 2) {
              text(
                "I know people think you're my daughter, or niece, but that doesn't matter. I feel true love for you. ",
              );
              if (s.masterlove <= 74) {
                text("And I hope that someday, you'll be able to feel it too...");
              }
            } else {
              text("This is so nice, sitting here with you... Yeah, I'm a lucky guy!");
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('Slowly, you move in on ');
        show(s.girlname, '$girlname');
        text(
          ", and she doesn't notice that you've wrapped your arm around her neck before your fingers begin stroking her ear.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('You grab ');
        show(s.girlnames, '$girlnames');
        text(' hand and give it a gentle kiss of affection.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('You move in on ');
        show(s.girlname, '$girlname');
        text(' with both hands - one over her shoulder, and the other in between her knees. ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "The girl doesn't protest; instead, she gives in and seems to find this moment lovely and pleasant - a welcome addition to the exciting show in front of her.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'The girl turns to you with a careful smile and seems to welcome your niceness as she continues to watch the show.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "You have some trouble arousing the girl's attention, but she doesn't protest or shove you away. After less than ten minutes, she gives in and does her best to enjoy the intimate moment between the two of you. ",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "The girl's smiling back at you and moves her hand over to your lap. A long, passionate moment of kissing, touching, and holding hands unfolds, giving both of you a much-needed break from the frightful world outside.  ",
          );
        }
        text(' ');
        if (s.happiness <= 9) {
          text(
            ' And this is indeed something she’s in dire need of – love and affection, that could possibly cure her severe depression and poor mental state. ',
          );
        }
        text(' ');
        if (s.refresh === true) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.willpower >= 1) {
              text(' ');
              if (s.badblow === false && s.masterlove >= 15) {
                text(' ');
                if (s.descroll2 === 1) {
                  text('Thanks for the popcorn by the way! I love them!');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    "Thanks for the candy by the way… So yummy… I think I'll gain some weight after tonight. (laughter)",
                  );
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('These sweets were perfect. So nice! Thanks!');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('I love this chocolate bar you bought me. Just perfect.');
                }
                text(' ');
                if (s.blowjobfail === true) {
                  text(" But please, don’t use that attitude you did earlier okay? This won't make me blow you! ");
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  text('Thanks for the snacks, but to be honest, you owe me this.');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('Hey, thanks for the snacks. It will wash away the filth inside my mouth. (sarcastic tone)');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Good thing you bought me these snacks – I have a really bad taste in my mouth… ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text("I like the popcorn, but I think you owe me this, so I won't say thank you.");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower <= 0) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Your slave is very happy to eat these snacks, ');
                show(s.callname, '$callname');
                text(". You're too kind.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Thank you for the candy bars, ');
                show(s.callname, '$callname');
                text('. Your kindness is divine.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("You treat your slave so nice, giving her snacks and all. I'm glad you're finding me worth it, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'You must be happy with your slave, sir, when you give her so much to eat. I love candy. Almost as much as I love you, ',
                );
                show(s.callname, '$callname');
                text('! ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 14 || s.scarefactor >= 2) {
          html('<br><br>');
          if (s.descroll === 1) {
            text("You're a bit surprised that she let you do this to her, though, as ");
            show(s.girlname, '$girlname');
            text(
              " is still angry about how you've treated her earlier – actions that linger in the girl's tense voice and uneasy gaze.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "However, you find it surprising that she's allowing this friendly scene to play out - judging from her lingering resentment toward you. Maybe she's looking for a way to make peace?",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "Her openness and acceptance surprise you. The girl's still furious over how you've treated her, and yet, she allows you do this like you're almost a couple in love. ",
            );
          }
          text(' ');
        }
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong> for you have increased! ');
        s.masterlove += 1;
        text(' ');
        s.happiness += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.willpower <= 29) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              'The girl is not particularly interested in returning the passion, however. She remains stiff and uneasy, retracting her hand when you release it and avoids getting too close when you bend over to kiss her. ',
            );
            if (s.badblow === true) {
              text(
                'You suspect that the lingering taste of cum affects her unwillingness to participate in anything intimate.',
              );
            }
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "Your intimacy makes the girl uneasy - she's either finding you irritating or awkwardly invasive. However, she's either too afraid or too tired to put up any physical resistance, which allows you to continue your act of one-sided affection. ",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'The girl retracts her hand when you reach for it, but your devotion and resilience are more robust than her willpower, and she allows you to kiss and squeeze her body despite showing a strong aversion toward it.',
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              "You notice how the girl turns uneasy when you touch her, and she shows it by giving you a meaningful glare. However, your devotion is stronger than her willpower, and she succumbs unwillingly to the one-sided intimacy that's at least enjoyed by you for the remainder of the show.",
            );
          }
          text(' ');
          if (s.badblow === true && s.domsuggest === true && s.descroll3 >= 2 && s.willpower >= 10) {
            html(
              '<br><br>' +
                ' The taste of your cum is also a constant reminder of this unpleasant experience. She turns toward you and says on one occasion during the show:<br>' +
                '<br>',
            );
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll4 <= 2) {
                text('You’ve spoiled everything… Thanks for nothing.');
              }
              text(' ');
              if (s.descroll4 === 3) {
                text('This isn’t what I expected… Taking me out like this and treating me like garbage…');
              }
              text(' ');
              if (s.descroll4 === 4) {
                text('What are your intentions, really? You’ve just orally raped me and now this?');
              }
              text(' ');
              if (s.descroll4 === 5) {
                text('(Sobbing) You’ve just raped me in my mouth… What do you want from me now?');
              }
              text(' ');
              if (s.descroll4 === 6) {
                text(
                  'Please, I don’t want any more trouble, okay? You’ve enjoyed raping me orally right here in front of everyone. I really hope that’s enough.',
                );
              }
              text(' ');
              if (s.descroll4 >= 7) {
                text(
                  '(Sobbing) Why are you showing this kindness? Please, I know what you’re up to but don’t hurt me again… You’ve just raped me orally and you’ll have to suffice with that. I won’t put up with anything more disgraceful!',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 30) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              "The girl glares at you and shoves your hand away. She's not letting you touch her right now, obviously wanting to watch the show without any distractions.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "The girl removes your hand with firm determination while still holding her eyes fixed forward on the show. She refuses to participate in anything friendly, and you understand that the girl's mind is too robust to force her into an intimate act right now.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('The girl shoves your hand away and gives you an irritated whisper back:');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('The girl refuses! She shoves your hand away and whispers in an irritated tone:');
          }
          text(' ');
          if (s.descroll3 >= 3) {
            html('<br><br>');
            if (s.masterlove <= 9 || s.scarefactor >= 2) {
              text(' ');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.badblow === false) {
                  text(' ');
                  if (s.descroll4 <= 2) {
                    text('Get your hands off me.');
                  }
                  text(' ');
                  if (s.descroll4 === 3) {
                    text('What are you doing? Don’t think I want anything to do with you.');
                  }
                  text(' ');
                  if (s.descroll4 === 4) {
                    text(
                      'What the fuck are you doing? Leave me alone. You owe me this. Just let me watch the show, okay?',
                    );
                  }
                  text(' ');
                  if (s.descroll4 === 5) {
                    text('Don’t think I’m gonna let you crawl into my pants. This girl’s off limits!');
                  }
                  text(' ');
                  if (s.descroll4 === 6) {
                    text('I still resent you, sir, and you won’t get inside my panties no matter how hard you try!');
                  }
                  text(' ');
                  if (s.descroll4 >= 7) {
                    text('You can’t be serious? Do you think I want to cuddle with you? After all you’ve done to me?');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll4 <= 2) {
                    text(
                      'Fuck no. I still feel the taste of cum inside my mouth. I don’t want to deal with you anymore right now.',
                    );
                  }
                  text(' ');
                  if (s.descroll4 === 3) {
                    text(
                      'I still got the taste of your stinking cum inside me. Just let me be, okay? I don’t want you to remind me.',
                    );
                  }
                  text(' ');
                  if (s.descroll4 === 4) {
                    text(
                      'Please, don’t bother. This whole place still smells from your cum. Let me just have to deal with that, okay?',
                    );
                  }
                  text(' ');
                  if (s.descroll4 >= 5) {
                    text(
                      'After that disgusting shit you just did? No way, I don’t want to deal with your groping hands right now, okay? ',
                    );
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 10 && s.masterlove <= 74 && s.scarefactor <= 1) {
              text(' ');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.badblow === false) {
                  text(' ');
                  if (s.descroll4 <= 2) {
                    text('I want to watch the show! Please, stop bothering me.');
                  }
                  text(' ');
                  if (s.descroll4 === 3) {
                    text('Please, stop it. I want to watch the show, okay? ');
                    if (s.willpower >= 40) {
                      text('Leave me alone!');
                    }
                  }
                  text(' ');
                  if (s.descroll4 === 4) {
                    text('No, stop it, okay? I’m not in the mood right now.');
                  }
                  text(' ');
                  if (s.descroll4 === 5) {
                    text('What are you doing? Let’s just watch the show, okay?');
                  }
                  text(' ');
                  if (s.descroll4 === 6) {
                    text('Stop it, I wanna watch this, okay?');
                  }
                  text(' ');
                  if (s.descroll4 >= 7) {
                    text('Not now, okay, I’m feeling a bit off. Let’s just watch the show, okay?');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll4 <= 2) {
                    text(
                      'Ehm… No, I still have the taste your cum in my mouth and I don’t want to deal with anything intimate now, okay?',
                    );
                  }
                  text(' ');
                  if (s.descroll4 === 3) {
                    text(
                      'Please, stop bothering me. I still got cum stuck between my teeth. Let me just have that to deal with, okay?',
                    );
                  }
                  text(' ');
                  if (s.descroll4 === 4) {
                    text('No, stop it. I’m still tasting your cum in my mouth.');
                  }
                  text(' ');
                  if (s.descroll4 === 5) {
                    text(
                      'Leave me alone, please. You did get to cum in my mouth, that’ll have to do for you right now.',
                    );
                  }
                  text(' ');
                  if (s.descroll4 === 6) {
                    text(
                      'You can’t be serious? You want more? You just came inside my mouth! Please, leave me alone. I wanna watch this.',
                    );
                  }
                  text(' ');
                  if (s.descroll4 >= 7) {
                    text(
                      'Please, stop bothering me. I’ve just taken a shit load of cum in my mouth. That’ll have to do for now.',
                    );
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.masterlove >= 75 && s.scarefactor <= 1) {
              text(' ');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll4 <= 2) {
                  text('Honey, no, please, I wanna watch this.');
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text('Please, just let me watch this, okay?');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text('Stop it, honey. Don’t spoil this. I wanna watch the show, okay?');
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text('Stop it, this is so interesting. I really wanna watch this, okay?');
                }
                text(' ');
                if (s.descroll4 === 6) {
                  text('Sorry honey, I’m not in the mood right now, okay?');
                }
                text(' ');
                if (s.descroll4 >= 7) {
                  text('Please, don’t. I’m not in the mood right now, okay?');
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
      }
      text(' ');
      s.action3b = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action === 11) {
    text(' If you give ');
    show(s.girlname, '$girlname');
    text(' the day off, ');
    if (t.sex === 0) {
      text("she'll");
    } else {
      text("he'll");
    }
    text(' not attend school or any workplaces you might have assigned ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(" to and you'll miss out on all incomes generated from both ");
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(" daily and nightly obligations. You're not able to interact with ");
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' until tomorrow. <br><br> Giving ');
    show(s.girlname, '$girlname');
    html(
      ' the day off provides the following bonuses: <br><br><strong> <li>+5 Happiness.</li> <li>' +
        '+2 Affection (Servants and Slaves only, up to Amiable).</li> <li>+2 Health.</li> <li>-1 Anger.</li>' +
        ' <li>-4 Stress.</li> </strong> ',
    );
    if (s.action1 === false && t.sex === 0 && t.status <= 3) {
      html('<br> In what manner do you tell ');
      show(s.girlname, '$girlname');
      html(
        " that she's about to get a day's rest?<br><br> A <b>dominant tone</b> might lower the girl's <b>" +
          'WILLPOWER</b> but will also remove some of the positive effects of a <b>casual approach</b>. ',
      );
    } else {
      text(' ');
      t.casonly = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 12) {
    text(' ');
    if (s.action1 === true) {
      text(' ');
      if (s.domsuggest === true) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text(
              "It's time to rest that ass – I need it fresh and ready for tomorrow. I have something special planned for you!",
            );
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('That tushy needs some rest. I want it ready and willing tomorrow!');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text(
              "I'm about to turn up your training a notch – so I'll give you a day's rest. You're gonna need it! That body of yours will be put to the test tomorrow, slave!",
            );
          }
          text(' ');
          if (s.descroll4 === 4) {
            text(
              "I'll give you the day off – but only because I want you to put in even more effort tomorrow, okay? You'll owe me some gratitude, ",
            );
            show(t.callit, '_callit');
            text('!');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text(
              "I'm gonna do some other business today, so I'll let you off the hook until tomorrow. But I want you ready and willing when we get back on track, okay? ",
            );
          }
          text(' ');
          if (s.descroll4 >= 6) {
            text(
              "I'm gonna give you the day off, but I expect a willing mouth, an energized body, and a happy slave tomorrow, okay?",
            );
          }
          text(' ');
        });
        text(' ');
      } else {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text("I've decided to give you the day off, I think you deserve it.");
          }
          text(' ');
          if (s.descroll4 === 2) {
            text("I'm about to give you the day off. Just kick back and relax, okay? You need it!");
          }
          text(' ');
          if (s.descroll4 === 3) {
            text("I'll give you the day off, ");
            show(s.girlname, '$girlname');
            text(". Then we'll get back on track tomorrow.");
          }
          text(' ');
          if (s.descroll4 === 4) {
            text(
              'I think you deserve, or at least need, a day off. So, don’t do any chores or listen to me until tomorrow, okay?',
            );
          }
          text(' ');
          if (s.descroll4 === 5) {
            text("I think you need a day off, so I'll check back with you tomorrow, okay?");
          }
          text(' ');
          if (s.descroll4 >= 6) {
            text("You need a day off – just relax and we'll get back on track tomorrow, okay?");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.domsuggest === true) {
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
        s.chance = s.willpower;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance += 10;
        text(' ');
        if (s.kind <= 29) {
          s.chance += 5;
        }
        text(' ');
        if (s.discipline >= 35) {
          s.chance += 15;
        }
        text(' ');
        if (s.girlid === 2) {
          s.chance += 5;
        }
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
          s.chance += 30;
        }
        text(' ');
        if (s.manipulate >= 20) {
          s.chance += 5;
        }
        text(' ');
        if (s.manipulate >= 40) {
          s.chance += 5;
        }
        text(' ');
        if (s.manipulate >= 60) {
          s.chance += 5;
        }
        text(' ');
        if (s.manipulate >= 80) {
          s.chance += 5;
        }
        text(' ');
        if (s.build === 3) {
          s.chance += 5;
        }
        text(' ');
        if (s.scarefactor >= 2) {
          s.chance += 5;
        }
        text(' ');
        if (s.happiness <= 19) {
          s.chance += 5;
        }
        text(' ');
        if (s.humiliation >= 4) {
          s.chance += 5;
        }
        text(' ');
        if (s.humiliation >= 8) {
          s.chance += 15;
        }
        text(' ');
        if (s.pain >= 4) {
          s.chance += 5;
        }
        text(' ');
        if (s.respect >= 20) {
          s.chance += 15;
        }
        text(' ');
        if (s.chance >= 1) {
          html('<br><br>');
          t.mani = true;
          include('Success');
          html('<br><br>');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
            text(' Your dominant approach seems to have turned ');
            show(s.girlname, '$girlname');
            html(' on.  <br><br>');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll4 === 1) {
                text("Oh, believe me, Sir, I'll have my ass ready. (smile) Thanks!");
              }
              text(' ');
              if (s.descroll4 === 2) {
                text("I promise you it'll be more than ready. Thank you, Sir. (smile)");
              }
              text(' ');
              if (s.descroll4 === 3) {
                text("(Smiles) I can't wait! Until next time then…");
              }
              text(' ');
              if (s.descroll4 === 4) {
                text("Oh, trust me, I'm gonna show you that gratitude (wink). See you tomorrow, ");
                show(t.npc.callname, '_npc.callname');
                text('.');
              }
              text(' ');
              if (s.descroll4 === 5) {
                text("Of course, Sir. I'll be ready!");
              }
              text(' ');
              if (s.descroll4 >= 6) {
                text("I'll be waiting for you (wink). See you tomorrow.");
              }
              text(' ');
            });
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Happiness (+1)</strong> and <strong>Arousal (+3)</strong> have increased! ');
            s.arousal += 3;
            text(' ');
            s.happiness += 1;
            text(' ');
          } else {
            text(' Your dominant approach affects ');
            show(s.girlname, '$girlname');
            text(' and lowers her ');
            if (s.willpower >= 9) {
              html('<strong>WILLPOWER (-1)</strong> and');
            }
            html(' <strong>Happiness (-2)</strong> by a small degree. ');
            if (s.willpower >= 9) {
              s.willpower -= 1;
            }
            text(' ');
            s.happiness -= 2;
            text(' ');
            s.humiliation += 2;
            text(' ');
            s.masterlove -= 2;
            text(' ');
            s.happiness -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          html('<br><br>');
          t.mani = true;
          include('Fail');
          html('<br><br>');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
            text(' Even if ');
            show(s.girlname, '$girlname');
            html(' appreciates a dominant master, she isn’t positively affected by your approach. <br><br>');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll4 === 1) {
                text('Haha. You really mean that? ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text('Yeah, whatever. Thank you, Sir. (smile)');
              }
              text(' ');
              if (s.descroll4 === 3) {
                text('(Long pause) Until next time then…');
              }
              text(' ');
              if (s.descroll4 === 4) {
                text('Alright. Whatever.');
              }
              text(' ');
              if (s.descroll4 === 5) {
                text('Of course, Sir (fake smile).');
              }
              text(' ');
              if (s.descroll4 >= 6) {
                text('Whatever. See you tomorrow.');
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' Your dominant approach doesn’t affect ');
            show(s.girlname, '$girlname');
            html(
              ' at all. She shakes her head and looks at you with defiance before walking away to start her free time. <br>' +
                "<br> The girl's <strong>Affection (-3)</strong> toward you has decreased! ",
            );
            s.masterlove -= 3;
            text(' ');
            if (s.scarefactor <= 0) {
              s.scarefactor += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        if (s.latentgift === 2) {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                "It's so nice to know that someone listens to me sometimes. I've really earned it, and I'll soak up every minute! Goodbye! ",
              );
              if (s.masterlove <= 9) {
                text(
                  "And this is not like you. You're normally an asshole. Good to know that things are changing around here.",
                );
              }
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('As requested. Thank you.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.body <= 1) {
                text("Wonderful. Just as you said you would. I'll spend the day out playing on the yard, okay. ");
              } else {
                text('Thank you. Our agreement is complete. ');
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Thank you, sir. It's good to know that you're a man of your word. ");
              if (s.masterlove <= 14) {
                text('Although you need to work some more on your manners…');
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 2) {
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text("Really! Thank you. I think I deserve it. After all you've done to me.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("That's highly appropriate after what you've done.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.body <= 1) {
                  text("That's… That's good. Because you've been really, really mean to me!");
                } else {
                  text('Nice, I need to rest. Get my mind off you!');
                }
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("That's the least you can give!");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10 && s.masterlove <= 19 && s.scarefactor <= 1) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text("Ehm… Okay, thanks. I see what I'll do.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("That's good. I need to rest… ");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Yes, I really think I deserve it, too.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Okay. Well, thanks I guess.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 20 && s.masterlove <= 74 && s.scarefactor <= 1) {
            text(' ');
            if (s.ver >= 10830) {
              text(' ');
              t.crawlers = 0;
              text(' ');
              for (t.crawl of values(s.npc)) {
                text(' ');
                if (t.crawl.title === 5) {
                  t.crawlers += 1;
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.sex === 0) {
                text(' ');
                if (s.descroll3 === 1) {
                  text("Thank you. I'll see what I'll do. ");
                  if (s.hygiene <= 20) {
                    text("I guess I'll start with a hot ");
                    if (s.bathroom <= 2) {
                      text('shower!');
                    } else {
                      text('bath!');
                    }
                  } else {
                    text('Maybe spend some time outside underneath our oak tree in the yard.');
                  }
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("I really appreciate it. Thank you! I think I'll just kick back and relax.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("That's really nice! I didn't sleep well last night so I'm in need of it.");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("That's so kind! ");
                  if (s.girlid === 1) {
                    text("Master Robert never gave me any time off, so I guess I've ended up in a better place.");
                  } else {
                    text("I'll just lay on the couch all day I guess.");
                  }
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Thanks, dude. I appreciate it.');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  if (s.girlid === 26) {
                    text('Thanks, brother. ');
                    if (t.crawlers >= 1) {
                      text("I'm just gonna occupy myself with that floor crawler all day. Catch you tomorrow.");
                    } else {
                      text("I'm just gonna jerk-off and read some magazines. Catch you tomorrow.");
                    }
                  } else {
                    text("That's very kind of you, Mr. ");
                    show(s.pcLastName, '$pcLastName');
                    text('. See you tomorrow.');
                  }
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Alright. Thank you. Catch you later.');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Yeah, not much going on around here anyway. See you tomorrow.');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 75 && s.scarefactor <= 1) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text("Oh thank you sweetie! I'll go out and do some shopping with a few dollars I've saved up.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("That's really nice, dear. I'll read up on that book I tried to crunch yesterday.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Sure, honey. Thank you!');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("I really appreciate it. I'll do my best just doing nothing (laughter).");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 1) {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("Master is very kind. I'll… just… place myself in the bedroom and get some sleep.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("You're so kind, ");
              show(s.callname, '$callname');
              text(". I'll just… sleep and prepare myself for tomorrow's adventures and obligations.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("You're a really kind master… I'll go rest. As you command me.");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('If that is your wish, ');
              show(s.callname, '$callname');
              text(". Tomorrow I'll be more than ready to ");
              if (t.sex === 0) {
                text('take your cock');
              } else {
                text('serve you');
              }
              text(' again. ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      el('b', {}, () => {
        text("You've given ");
        show(s.girlname, '$girlname');
        text(' a day off! Your ');
        show(t.callit, '_callit');
        text(' be available again tomorrow!');
      });
      text(' ');
      if (s.latentgift === 2) {
        html(
          '<br><br><b>Promise fulfilled!</b><br><br>' +
            " You've kept your word and avoided the consequences of a broken agreement. ",
        );
        s.latentgift = 0;
      }
      text(' ');
      s.busy = 5;
      text(' ');
      t.npc.dayoff = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 13) {
    text(' ');
    if (s.action1 === false && s.action2 === false && s.action3 === false) {
      text(' What kind of treat do you want to offer ');
      show(s.girlname, '$girlname');
      text('? ');
      if (s.ownchoco <= 0 && s.owncandybowl <= 0) {
        html("<br><br><b><em>You're out of candy! Visit the market if you want to stock up on sweets!</em></b>");
      }
      html('<br><br><b><em>Note! Overeating might cause unwanted weight gain!</em></b> ');
    }
    text(' ');
    if (s.hunger <= 99) {
      text(' ');
      if (s.action1 === true && s.action2 === false) {
        text(' You give ');
        show(s.girlname, '$girlname');
        html(' a nice chocolate bar. <br><br> Her hunger has decreased. ');
        s.ownchoco -= 1;
        text(' ');
        s.hunger += 10;
        text(' ');
        if (s.descroll4 <= 2) {
          s.happiness += 1;
        }
        text(' ');
        if (s.hunger >= 100) {
          s.aw += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.action1 === false && s.action2 === true) {
        text(' You give ');
        show(s.girlname, '$girlname');
        html(' a big bowl of candy. <br><br> Her hunger has decreased. ');
        s.owncandybowl -= 1;
        text(' ');
        s.hunger += 20;
        text(' ');
        if (s.descroll4 <= 3) {
          s.happiness += 1;
        }
        text(' ');
        if (s.hunger >= 100) {
          s.aw += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.latentgift === 1) {
        html('<br><br><b>Promise fulfilled!</b><br><br>');
        if (s.descroll4 !== 2) {
          show(s.girlname, '$girlname');
          text(
            " is happy about her much-deserved treat. The girl's affection for you remains unchanged, but you avoid making her angry due to an unkept agreement.",
          );
        } else {
          html(
            'The gift has raised her <b>Happiness (+1)</b> and <strong>Affection (+1)</strong>' +
              ' for you by a small degree! ',
          );
          s.happiness += 1;
          s.masterlove += 1;
        }
        text(' ');
        s.latentgift = 0;
      }
      text(' ');
    }
    text(' ');
    if (s.hunger >= 100) {
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(" cannot eat anymore candy! She's full!");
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
        if (s.descroll2 === 1) {
          text("No more, okay? Phew… I'm so satisfied.");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('That was one piece too much. Please, no more!');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text("No more… That's enough.");
        }
        text(' ');
        if (s.descroll2 === 4) {
          text("That's enough, I feel like an elephant!");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
}
