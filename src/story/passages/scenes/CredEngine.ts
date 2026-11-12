// Migrated from Twine passage "CredEngine".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'CredEngine', tags: [] };

export default function p_CredEngine() {
  s.descroll = random(1, 10);
  text(' ');
  s.descroll2 = random(1, 10);
  text(' ');
  s.skillroll = random(1, 100);
  text(' ');
  s.gavecred = false;
  text(' ');
  include('MainAffectEngine');
  text(' ');
  t.charm = true;
  text(' ');
  if (s.arousal <= -2) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 40 && s.willpower <= 79) {
    text(' ');
    s.chance -= 4;
    text(' ');
  }
  text(' ');
  if (s.willpower >= 80) {
    text(' ');
    s.chance -= 6;
    text(' ');
  }
  text(' ');
  if (s.skillroll === 100) {
    text(' ');
    s.chance -= 100;
    text(' ');
    s.masterlove -= 1;
    text(' ');
  }
  text(' ');
  if (s.chance >= 1) {
    text(' ');
    if (s.masterlove <= 69 || s.traitstarlet >= 51) {
      s.masterlove += 1;
    }
    text(' ');
    if (s.happiness <= 79 || s.traitstarlet >= 51) {
      s.happiness += 1;
    }
    text(' ');
    if (s.analnow === true && s.likeanal <= 49) {
      s.likeanal += 1;
    }
    text(' ');
    if (s.oralnow === true && s.likeoral <= 59) {
      s.likeoral += 1;
    }
    text(' ');
    if (s.pussynow === true && s.likepussy <= 69) {
      s.likepussy += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.chance <= 0) {
    text(' ');
    if (s.willpower >= 69) {
      s.masterlove -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.analnow) {
    text(' ');
    if (s.descroll === 1) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("Your ass is so nice. I don't think I've ever seen a ");
        if (s.body <= 2) {
          text('girl');
        } else {
          text('woman');
        }
        text(' as sexy as you. ');
        if (t.npc.status === 10) {
          text("I'm so glad I chose you to be my wife (smile).");
        }
        text(' ');
      });
    }
    text(' ');
    if (s.descroll === 2) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're incredible… So sexy, so smart. Everything a ");
        if (t.npc.status === 10) {
          text('husband');
        } else {
          text('man');
        }
        text(' needs!');
      });
    }
    text(' ');
    if (s.descroll === 3) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Everything about you is so perfect – your ');
        if (s.body <= 2) {
          text('tight');
        }
        text(' ass, your body, your face. I love you!');
      });
    }
    text(' ');
    if (s.descroll === 4) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("I could fuck this ass all day - it's the sexiest thing I've ever seen. You're absolutely stunning. ");
        if (t.npc.status === 10) {
          text('And you really know how to please your husband.');
        }
        text(' ');
      });
    }
    text(' ');
    if (s.descroll === 5) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're fucking HOT! I love you! ");
        if (t.npc.status === 10) {
          text("I've really found the best wife I could think of.");
        }
        text(' ');
      });
    }
    text(' ');
    if (s.descroll === 6) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're the hottest ");
        if (s.age <= 19) {
          text('girl');
        } else {
          text('woman');
        }
        text(" I've ever had sex with!");
      });
    }
    text(' ');
    if (s.descroll === 7) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        if (s.body === 1) {
          text('This little butt of yours is so sexy! So small, but can take so much!');
        } else {
          text("Mmh… Your butt is incredible. It's freaking perfect! I love everything about you.");
        }
      });
    }
    text(' ');
    if (s.descroll === 8) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're the hottest ");
        if (s.age <= 19) {
          text(' teenager');
        } else {
          text('woman');
        }
        text(" on Raana. You're the sexiest girl I've ever laid my eyes on.");
      });
    }
    text(' ');
    if (s.descroll === 9) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      html(
        ' <em>' + "I'm so lucky to have you. It's incredible! You and I are gonna have many good days together.</em>",
      );
    }
    text(' ');
    if (s.descroll === 10) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      html(
        ' <em>' +
          "Oohhh... we're gonna do this again. Your ass is the best thing I know. You're so sexy. So beautiful.</em>",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.oralnow) {
    text(' ');
    if (s.descroll === 1) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("Girl... You're so incredibly sexy. Those ");
        if (s.body <= 2) {
          text('tiny');
        }
        text(" lips... mmh... so fantastic... That's it, do it like that...");
      });
    }
    text(' ');
    if (s.descroll === 2) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Your mouth is the sexiest thing I know! ');
        if (s.age <= 19) {
          text('Despite your young age, you can take a large cock just like that.');
        }
        text(" That's it, ohh... you're so good at what you're doing… ");
      });
    }
    text(' ');
    if (s.descroll === 3) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Ohh, ');
        show(s.girlname, '$girlname');
        text(", you should know that you're fantastic. Your mouth, your body. Everything about you is so perfect.");
      });
    }
    text(' ');
    if (s.descroll === 4) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're so perfect. Your tongue feels magic! ");
        if (s.body <= 2) {
          text("It's unbelievable that such a small mouth can make me so satisfied!");
        }
        text(" Keep on doing it, that's it! That's just right…");
      });
    }
    text(' ');
    if (s.descroll === 5) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('This right here is the sexiest thing I know, a ');
        if (s.body <= 2) {
          text('small');
        }
        text(
          " girl giving me a blowjob. And she does it so good. Ohh, yes, you’re the loveliest woman I've ever known! Oh... you're perfect...",
        );
      });
    }
    text(' ');
    if (s.descroll === 6) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          "Oohh, your mouth is so sexy and sooo warm. Keep doing it... Yeah... You're really, really good… That's it… ",
        );
        if (t.npc.status === 10) {
          text('Make your husband proud.');
        }
        text(' ');
      });
    }
    text(' ');
    if (s.descroll === 7) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're so incredible. You and I are gonna have many fine moments together. And this ");
        if (s.body <= 2) {
          text('little');
        }
        text(" mouth will be put to work, doing what it's best at doing...");
      });
    }
    text(' ');
    if (s.descroll === 8) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      html(" <em>You're the sexiest girl I know. I love every little inch of you!</em>");
    }
    text(' ');
    if (s.descroll === 9) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're so hot! Your ");
        if (s.body <= 2) {
          text('little');
        }
        text(' neck, your lovely');
        if (s.body <= 2) {
          text(', little ');
        }
        text(' mouth, your diligent tongue... Everything about you is perfect.');
      });
    }
    text(' ');
    if (s.descroll === 10) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      html(" <em>You're the most beautiful and sexiest girl I know. I fucking love you!</em>");
    }
    text(' ');
  }
  text(' ');
  if (s.pussynow) {
    text(' ');
    if (s.descroll === 1) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're so incredibly sexy! This ");
        if (s.body <= 2) {
          text('tight');
        }
        text(' pussy of yours... wow!');
      });
    }
    text(' ');
    if (s.descroll === 2) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're mine… Mmh… I love your warm, ");
        if (s.body <= 2) {
          text('little');
        } else {
          text('delicious');
        }
        text(' body so much. I worship it. I could fuck it forever. ');
        if (t.npc.status === 10) {
          text("I'm so lucky to have you as my wife.");
        }
        text(' ');
      });
    }
    text(' ');
    if (s.descroll === 3) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        show(s.girlname, '$girlname');
        text(", you're amazing! Your body is perfect and I love you. ");
        if (t.npc.status === 10) {
          text("I've married the best woman on Raana.");
        }
        text(' ');
      });
    }
    text(' ');
    if (s.descroll === 4) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("Your body is sooo perfect. You're perfect! I'm so lucky to have you");
        if (t.npc.status === 10) {
          text(' as my wife');
        }
        text('!');
      });
    }
    text(' ');
    if (s.descroll === 5) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          "Oohh... your cunt... it's so lovely... and warm... You're the best thing that's happened to me. My sexy, ",
        );
        if (s.body >= 3) {
          text('cute');
        } else {
          text('little');
        }
        text(' girl!');
      });
    }
    text(' ');
    if (s.descroll === 6) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're so sexy, ");
        show(s.girlname, '$girlname');
        text('. Every other girl must be envious of you.');
      });
    }
    text(' ');
    if (s.descroll === 7) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text("You're incredibly beautiful. I'm amazed by you! And your ");
        if (s.body <= 2) {
          text('little');
        }
        text(
          " cunt, it's so soft and so fucking perfect. We're gonna spend many fine moments together and your pussy will work really hard doin' what it's created to do.",
        );
      });
    }
    text(' ');
    if (s.descroll === 8) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      html(" <em>You're the cutest girl I know about. You should be really proud!</em>");
    }
    text(' ');
    if (s.descroll === 9) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      html(' <em>Ooww... your sooo HOT! I love you. Please, never disappoint me...</em>');
    }
    text(' ');
    if (s.descroll === 10) {
      text(' ');
      el('strong', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(':');
      });
      html(
        ' <em>' +
          "Girl, you're amazing. Totally, fucking amazing! I love you so much. Please, never make me disappointed. You're too good for that!</em>",
      );
    }
    text(' ');
  }
  html('<br><br>');
  if (s.skillroll <= 99) {
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.descroll2 <= 3) {
        text("It's hard to tell if ");
        if (t.npc.status === 10) {
          text('your wife');
        } else {
          text('the girl');
        }
        text(
          ' has been positively affected by your praise. She seems relatively unfocused and you fail to make eye contact with her. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        show(s.girlname, '$girlname');
        text(' seems sincerely affected by your praise and smiles back at you.');
      }
      text(' ');
      if (s.descroll2 === 5) {
        show(s.girlname, '$girlname');
        text(' smiles back at you, obviously affected by your words.');
      }
      text(' ');
      if (s.descroll2 === 6) {
        show(s.girlname, '$girlname');
        text(' closes her eyes and smiles, sincerely appreciating your words.');
      }
      text(' ');
      if (s.descroll2 === 7) {
        show(s.girlname, '$girlname');
        text(' gives you a sincere smile in response. She’s been positively affected by your nice words.');
      }
      text(' ');
      if (s.descroll2 >= 8) {
        show(s.girlname, '$girlname');
        text(' blushes and gives you a sincere smile in return. You’ve obviously succeeded in affecting her. ');
      }
      text(' ');
      if (s.descroll2 >= 4 && t.npc.masterlove >= 60 && t.npc.scarefactor <= 1) {
        t.ran = random(1, 20);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Oh… I love you too...');
          }
          text(' ');
          if (t.ran === 2) {
            text('Mmmh… You make me feel beautiful when you say that.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Say it again... I love hearing it from you.');
          }
          text(' ');
          if (t.ran === 4) {
            text("Oh… I've never felt so seen before.");
          }
          text(' ');
          if (t.ran === 5) {
            text("MMh… I think you're great too, ");
            show(s.pcFirstName, '$pcFirstName');
            text('…');
          }
          text(' ');
          if (t.ran === 6) {
            text('MMmh… I love you too…');
          }
          text(' ');
          if (t.ran === 7) {
            text('Please… take me…');
          }
          text(' ');
          if (t.ran === 8) {
            text("I'm happy you've chosen me, ");
            show(t.callyou, '_callyou');
            text('…');
          }
          text(' ');
          if (t.ran === 9) {
            text("Don't stop... I need to feel more of you.");
          }
          text(' ');
          if (t.ran === 10) {
            text('Mmmh… Yes…');
          }
          text(' ');
          if (t.ran === 11) {
            text("Mmh… You're so hard, ");
            show(t.callyou, '_callyou');
            text('…');
          }
          text(' ');
          if (t.ran === 12) {
            text('Thank you… I love you too…');
          }
          text(' ');
          if (t.ran === 13) {
            text("Mmmm… You're the only one who’s ever made me feel this way…");
          }
          text(' ');
          if (t.ran === 14) {
            text('I love you too…');
          }
          text(' ');
          if (t.ran === 15) {
            text("(Laughs) You're not just saying that, right?");
          }
          text(' ');
          if (t.ran === 16) {
            text('Mmh… I want this moment to last forever.');
          }
          text(' ');
          if (t.ran === 17) {
            text("You're so good to me... Please, never abandon me.");
          }
          text(' ');
          if (t.ran === 18) {
            text('Let me show you how much I love you too.');
          }
          text(' ');
          if (t.ran === 19) {
            text("(Laughs) It's like you read my heart.");
          }
          text(' ');
          if (t.ran === 20) {
            text('MMh… Being with you feels so good, ');
            show(s.callname, '$callname');
            text('…');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 74) {
        html('<br><br> Her <strong>Affection (+1)</strong> toward you has increased! ');
        s.masterlove += 1;
        text(' ');
      }
      text(' ');
      if (s.willpower <= 49 && s.descroll <= 3) {
        html('<br><br> Her <strong>WILLPOWER (+1)</strong> has ');
        if (s.masterlove <= 75) {
          text('also');
        }
        text(' increased! ');
        s.willpower += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.descroll2 <= 5) {
        text("It's hard to tell if ");
        if (t.npc.status === 10) {
          text('your wife');
        } else {
          text('the girl ');
        }
        text(' has been positively affected by your praise. She seems relatively unfocused.');
      }
      text(' ');
      if (s.descroll2 === 6) {
        text('Judging from the look in ');
        show(s.girlnames, '$girlnames');
        text(" eyes, she doesn't seem to appreciate your praise - which might have had an opposite effect. ");
      }
      text(' ');
      if (s.descroll2 === 7) {
        show(s.girlname, '$girlname');
        text(' seems stiff and uncomfortable. To be honest, your words didn’t sound particularly good.');
      }
      text(' ');
      if (s.descroll2 >= 8) {
        text('Unfortunately, your words sounded a bit too much. You’ve failed to positively affect ');
        show(s.girlname, '$girlname');
        text('. ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.skillroll === 100 && s.willpower <= 79) {
    html(' <strong>Critical failure!</strong><br><br>');
    if (t.npc.status === 10) {
      text('Your wife');
    } else {
      show(s.girlname, '$girlname');
    }
    text(' glances at you with a dismissive look - your attempt at praising her has only made you seem desperate. ');
  }
  text(' ');
  if (s.skillroll === 100 && s.willpower >= 80) {
    html('<div class="red">Critical failure!</div><br><br>');
    if (s.descroll2 <= 5) {
      if (t.npc.status === 10) {
        text('Your wife');
      } else {
        show(s.girlname, '$girlname');
      }
      text(
        ' gives you a dismissive look. She bursts out in laughter and shakes her head. Your attempt at praising her has only made you more desperate in her eyes.',
      );
      s.masterlove -= 2;
    }
    text(' ');
    if (s.descroll2 >= 6) {
      show(s.girlname, '$girlname');
      text(' becomes very uncomfortable, clearly negatively affected by your attempt at praising her. ');
    }
    text(' ');
    s.masterlove -= 1;
    text(' ');
    s.willpower += 1;
    text(' ');
  }
}
