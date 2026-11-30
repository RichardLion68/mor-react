// Migrated from Twine passage "GenSexDesc".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'GenSexDesc', tags: [] };

export default function p_GenSexDesc() {
  if (s.action3 === true) {
    s.chance = s.bondskill;
  }
  text(' ');
  if (s.mastercharm <= 20) {
    s.chance -= 10;
  }
  text(' ');
  if (s.mastercharm >= 70) {
    s.chance += 10;
  }
  text(' ');
  if (s.manipulate >= 70) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal <= -8) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal <= -7) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -5) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -3) {
    s.chance -= 7;
  }
  text(' ');
  if (s.arousal <= -1) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 12;
  }
  text(' ');
  if (s.like === true) {
    s.chance += 20;
  }
  text(' ');
  if (s.like === false) {
    s.chance -= 10;
  }
  text(' ');
  if (s.likesadist <= 3) {
    s.chance -= 5;
  }
  text(' ');
  if (s.likesadist >= 5) {
    s.chance += 5;
  }
  text(' ');
  if (s.likesadist >= 35) {
    s.chance += 8;
  }
  text(' ');
  if (s.masterlove <= 0) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 19) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 39) {
    s.chance -= 12;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterage >= 46) {
    s.chance -= 3;
  }
  text(' ');
  if (s.willpower >= 74) {
    s.chance -= 8;
  }
  text(' ');
  if (s.happiness <= 19) {
    s.chance -= 6;
  }
  text(' ');
  if (s.skillroll === 1) {
    s.chance += 60;
  }
  text(' ');
  if (s.skillroll === 100) {
    s.chance -= 60;
  }
  text(' ');
  if (s.action3 === true && s.fingerbutt === 0) {
    text(' ');
    if (s.likeanal <= 19) {
      s.chance -= 5;
    }
    text(' ');
    if (s.likeanal >= 50) {
      s.chance += 5;
    }
    text(' ');
    if (s.likeanal >= 80) {
      s.chance += 15;
    }
    text(' ');
    if (s.descroll === 1) {
      if (s.body >= 2) {
        text('You stop thrusting ');
        show(s.girlnames, '$girlnames');
        text(' ass for a moment and decide to press your finger through her anus, alongside your inserted penis.');
      } else {
        text('In a show of sadistic savagery, you decide to stress ');
        show(s.girlnames, '$girlnames');
        text(" tight anus even further by pushing your finger inside, while it's already occupied with ");
        if (s.cock >= 3) {
          text('a massive');
        } else {
          text('a large');
        }
        text(" cock. You're not giving any thought about her young age. ");
      }
    }
    text(' ');
    if (s.descroll === 2) {
      text('Despite already being occupied by');
      if (s.cock >= 3) {
        text(" a massive, agonizing rod that's expanding her ass to the limit");
      } else {
        text('a large cock');
      }
      text(', you decide to press your finger inside ');
      show(s.girlnames, '$girlnames');
      text(' anus.');
    }
    text(' ');
    if (s.descroll === 3) {
      text('You stop ass-fucking ');
      show(s.girlname, '$girlname');
      text(
        " for a moment and let your shaft's entire length rest inside her. The short respite she thought would come is interrupted when you force your index finger through her already expanded anus and continue fucking her in this new position.",
      );
    }
    text(' ');
    if (s.descroll === 4) {
      if (s.body >= 2) {
        text('Quickly and unexpectedly, you press your finger through ');
        show(s.girlnames, '$girlnames');
        text(' anus and hold it alongside your inserted cock.');
      } else {
        text('Wishing to ravage and abuse ');
        show(s.girlnames, '$girlnames');
        text(
          ' young body further, you decide to push your finger inside her anus, and let it rest alongside your inserted penis while you continue to fuck her.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.descroll === 5) {
      show(s.girlnames, '$girlnames');
      text(
        " sphincter becomes even more stressed as you press your finger through her anus while still holding your cock buried inside it. The new exertion creates a fantastic sensation as the girl's rectal muscles strangle your shaft with a never-ending flow of cramps. ",
      );
      s.fuckcount -= 1;
    }
    html('<br><br>');
    if (s.chance >= 1 || s.likesadist >= 50) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          'However, despite this unnatural way of having sex, she responds with pleasurable moans and by sticking her ass out even more. ',
        );
        show(s.girlnames, '$girlnames');
        text(' clearly aroused by your actions.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          "She cries out and trembles violently in response to your actions. But as her body adapts and somehow learns to appreciate this unexpected cruelty, excited moans slowly replace her agony and she's catapulted into a state of sexual delight. ",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('She yelps out in shock, but ');
        if (s.likesadist <= 49) {
          text('somehow');
        }
        text(' seems to appreciate your actions despite their perverted cruelty. Tremors of excitement rock ');
        show(s.girlnames, '$girlnames');
        text(' body and she sticks out her ass even more than before, begging you to fuck her ');
        if (s.body === 1) {
          text('teenage ass');
        }
        text(' harder!');
        s.arousal += 1;
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'She responds with a primal howl that resonates between pain and pleasure before landing in a more permanent state of excitement. ',
        );
        show(s.girlname, '$girlname');
        text(' really likes this!');
      }
      text(' ');
      if (s.descroll2 === 5) {
        html('Your finger succeeds in touching on just the right spot!  <br><br>');
        if (s.arousal >= -1) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Yeah, that’s it… please ');
              show(s.callname, '$callname');
              text(', fuck me harder…');
            });
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmh… Sooo nice. Go on, fuck me…</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.body >= 2) {
                text('Yeah, stretch my ass out… fuck me, fuck me harder!');
              } else {
                text('Oww…. Yes…. Fuck my little teenage ass harder… Go on… MMmh….');
              }
            });
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.body >= 2) {
                text('Mmmh… that’s it. You’re doing it just right.');
              } else {
                text('Oow… Your cock is sooo big… So big inside my young, teenage ass… Please, be careful!');
              }
            });
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>My God! Yes! Hold it there!</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.arousal <= -2) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing)… mmh, that’s better. Please, be gentle. Don’t move too fast.</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Ahh, Ahh! Ooouch! Yes… that’s better. Please, be careful! I’m gonna tear if you fuck me too hard!</em>',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Yeah, much better… Don’t… don’t press too hard now…</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmmh… yeees…. Hold it still. I’m very sore… be careful.</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ooh… (sobbing)… Mmmh… yes… much better… But be careful. I’m still very sore…</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.arousal += 1;
      text(' ');
      s.fingerbutt = 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.likesadist <= 49 && s.willpower <= 39) {
      text(' ');
      t.bond = true;
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.descroll2 === 1) {
        text(
          'The girl cries out in pain! Your actions have made her very uncomfortable but she doesn’t try to resist you right now.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        if (s.cock >= 3) {
          text(
            'The girl cries out when her ass is stretched to the limit of what it can handle. Your gigantic penis was agonizing enough but this new, terrifying ordeal catapults her into an even deeper state of despair.',
          );
        } else {
          text('The girl cries out in pain. Your actions have made her more uncomfortable then before.');
        }
        text(
          " Despite this, she tries her best to endure her new agonizing ordeal, hoping that it'll be over soon if you get to do what you want.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'She responds with a cry of pain but tries to endure her new predicament for now. Your actions have made her very uncomfortable, however. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text("The girl cries out in pain. You've caused her extreme discomfort with your choice of action.");
      }
      text(' ');
      if (s.descroll2 === 5) {
        text('Your action catapults the ');
        if (s.age <= 19) {
          text('young');
        }
        text(' girl into ');
        if (s.arousal <= 0) {
          text('an even deeper state of despair');
        } else {
          text('a much less favorable state of arousal than before');
        }
        text('.');
      }
      html('<br><br>');
      if (s.descroll >= 4) {
        text(' ');
        if (s.descroll === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing)… Nooo, please!</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Ahh, Ahh. Ooouch! Take it out, ');
            show(s.callname, '$callname');
            text('. Please!');
          });
        }
        text(' ');
        if (s.descroll === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Sobbing) No! It hurts. It really, really hurts. Please ');
            show(s.callname, '$callname');
            text(', show mercy! Take out out!');
          });
        }
        text(' ');
        if (s.descroll === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Ooouch! Nooo! ');
            if (s.willpower >= 5) {
              text('Take it out, please!');
            }
          });
        }
        text(' ');
        if (s.descroll === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(
              'Ouch! (sobbing)… Please! I’ll do anything if you take it out! Let me… (sobbing)… let me blow your cock instead! ',
            );
            s.promisedoral = true;
          });
        }
        text(' ');
      }
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.fingerbutt = 2;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.likesadist <= 49 && s.willpower >= 40) {
      text(' ');
      t.mani = true;
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.descroll2 === 1) {
        text('The girl twitches and wiggles from discomfort, agitated and upset over your actions.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('The girl cries out in pain and wiggles her butt violently enough to expel your finger.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Your actions have made the girl very uncomfortable. She cries out in pain:');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text("You've failed to increase the girl's arousal with your actions. She's very upset as she yells:");
      }
      text(' ');
      if (s.descroll2 === 5) {
        text('The girl arches her back in a violent attempt to get you out from her ass entirely.');
      }
      html('<br><br>');
      if (s.descroll === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>(Sobbing)… Are you insane! Get it out!</em>');
      }
      text(' ');
      if (s.descroll === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Ouch! You sick ');
          if (s.masterage >= 46) {
            text('old');
          }
          text(' pervert! Get that finger out of my ass!');
        });
      }
      text(' ');
      if (s.descroll === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>(Sobbing) No! It fucking hurts! Get it out!</em>');
      }
      text(' ');
      if (s.descroll === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ooouch! Nooo! What the fuck? Get it out or you’ll be sorry!</em>');
      }
      text(' ');
      if (s.descroll === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ouch! (sobbing)… This is insane! My ass burns! Get it out!</em>');
      }
      text(' ');
      s.arousal -= 3;
      text(' ');
      s.fingerbutt = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.oralnow === true && s.action2 === true && s.action2b === false) {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll2 = random(1, 5);
    text(' ');
    s.skillroll = random(1, 100);
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
      text(' ');
      if (s.masterwill < t.npc.willpower) {
        s.chance -= 100;
        text(' ');
      } else if (s.masterwill < t.npc.willpower + 40) {
        s.chance -= 30;
        text(' ');
      }
    }
    text(' ');
    if (s.willpower >= 35) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 25) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 15) {
      s.chance -= 3;
    }
    text(' ');
    if (s.likesadist >= 10) {
      s.chance += 5;
    }
    text('  ');
    if (t.npc.likesadist <= 24 && (t.npc.masterlove <= 59 || t.npc.afraid >= 6)) {
      text('  ');
      if (t.npc.daysabond >= 1) {
        s.chance += 20;
      }
      text(' ');
      if (t.npc.daysabond >= 3) {
        s.chance += 20;
      }
      text(' ');
      if (t.npc.daysabond >= 5) {
        s.chance += 20;
      }
      text(' ');
      if (t.npc.daysabond >= 8) {
        s.chance += 20;
      }
      text(' ');
    }
    text(' ');
    if (s.action5 === false) {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<strong>You:</strong> <em>' +
            'I’m not gonna ask you again. Take my cock in your mouth or I’ll have to whip that little ass of yours.</em>',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<strong>You:</strong> <em>' +
            'If you don’t taste my cock, I’ll let your ass taste my belt. Do you understand?</em>',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'Take my cock in your mouth. Now! I promise you’ll be really sorry if you disobey me again!</em>',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            "Open up. Now! If you don't, we can do this session down in the dungeon. You'd like that?</em>",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('You know what happens if a ');
          show(t.callit, '_callit');
          text(' disobeys her ');
          show(t.callyou, '_callyou');
          text('? We got strict rules around here. Take it in your mouth now or you’ll be sorry!');
        });
      }
      text(' ');
    }
    text(' ');
    if (s.action5 === true) {
      text(' ');
      s.action2b = true;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        s.action4 = true;
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll2 === 1) {
          text('You thwart ');
          show(s.girlname, '$girlname');
          text(
            ' with your words and she’s unable to respond. The girl looks down on the floor for a couple of seconds before finally taking your cock in her shivering mouth.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(
            ' looks down on the floor, obviously broken and frightened by your threatening words. After less than five seconds, she grabs your cock and inserts it obediently into her mouth.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('You thwart ');
          show(s.girlname, '$girlname');
          text(
            ' with your words and make her comply. Before inserting your shaft, the girl tries to excuse her disobedient behavior by saying:',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('Before inserting your cock in her mouth, ');
          show(s.girlname, '$girlname');
          text(' utters in a pleading voice:');
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' is deeply frightened by your words and immediately grabs your cock with her hands. She gives you a submissive look while saying:',
          );
          s.descroll += 2;
        }
        text(' ');
        if (s.descroll2 >= 3) {
          html('<br><br>');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No. Please, I beg you, don’t do that to me. I’ll blow you, okay?</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No, please don’t hurt me, I’ll, I’ll do it. Okay?</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I… I’m really sorry, I’ll do as you say. I’m sorry I disobeyed you, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('It wasn’t my intention to disobey you. Please, forgive me, ');
              show(s.callname, '$callname');
              text(". I’ll blow you, I promise I'll make you happy.");
            });
          }
          text(' ');
          if (s.descroll >= 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I’m really sorry, ');
              show(s.callname, '$callname');
              text('. Your… your servant didn’t mean to upset you.');
            });
          }
          text(' ');
        }
        html(
          '<br><br> Her <strong>WILLPOWER (-2)</strong> and <strong>Affection (-2)</strong>' +
            ' toward you have decreased! ',
        );
        s.willpower -= 2;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.arousal -= 3;
        text(' ');
        s.humiliation += 3;
        text(' ');
        s.happiness -= 2;
        text(' ');
        if (t.npc.afraid <= 5) {
          html('<br><br> Her <strong>Fear (+1)</strong> has increased! ');
          s.afraid += 1;
          text(' ');
        }
        text(' ');
        s.putin = true;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br> The girl continues with her disobedience. ');
        s.action2 = false;
        s.action4 = false;
        t.nolick = true;
        html('<br><br>');
        if (s.descroll === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>No is a no! I will not take that disgusting thing in my mouth. You can't scare me!</em>");
        }
        text(' ');
        if (s.descroll === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Please, I’m not in the mood. You can't change my mind!</em>");
        }
        text(' ');
        if (s.descroll === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'You can’t scare me! Sure, go ahead, punish me, but it can’t be worse than having your cock down my throat!</em>',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No! Go ahead and spank me, it can’t be worse than taking that filthy cock in my mouth. </em>');
        }
        text(' ');
        if (s.descroll === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("Never. I'd rather take your belt than your ");
            if (s.masterage >= 45) {
              text('old');
            }
            text(' cock down my throat!');
          });
        }
        html('<br><br> Her <strong>Affection (-2)</strong> toward you has decreased! ');
        s.scarefactor += 2;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.arousal -= 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
