// Migrated from Twine passage "ThreeTexts" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ThreeTexts', tags: ['nobr'] };

export default function p_ThreeTexts() {
  t.ran = random(1, 5);
  t.ran2 = random(1, 5);
  t.ran3 = random(1, 3);
  t.ran4 = random(1, 3);
  t.skillroll2 = random(1, 100);
  include('DiceRolls');
  text('   ');
  t.chance = t.npc.lesbian;
  text(' ');
  t.chance -= s.skillroll;
  text(' ');
  t.chance += t.npc.likesadist / 2;
  text(' ');
  if (t.npc.traitvanilla >= 51) {
    t.chance -= 20;
  }
  text(' ');
  if (t.npc.traitpure >= 75 && t.npc.lesbian <= 29) {
    t.chance -= 20;
  }
  text(' ');
  if (t.npc.lesbian <= 9 && t.npc.willpower >= 20) {
    t.chance -= 10;
  }
  text('  ');
  t.chance2 = t.other.lesbian;
  text(' ');
  t.chance2 -= s.skillroll;
  text(' ');
  t.chance2 += t.other.likesadist / 2;
  text(' ');
  if (t.other.traitvanilla >= 51) {
    t.chance2 -= 20;
  }
  text(' ');
  if (t.other.traitpure >= 75 && t.other.lesbian <= 29) {
    t.chance2 -= 20;
  }
  text(' ');
  if (t.other.lesbian <= 9 && t.other.willpower >= 20) {
    t.chance2 -= 10;
  }
  text('  ');
  if (s.action === 25 || s.action === 9 || s.action === 24) {
    text('  ');
    t.chance1 = t.npc.likeoral;
    text(' ');
    t.chance1 += t.npc.likesadist;
    text(' ');
    t.chance1 += t.npc.masterlove;
    text(' ');
    t.chance1 /= 3;
    text(' ');
    if (t.npc.masterlove <= 4) {
      t.chance1 -= 40;
    }
    text(' ');
    if (t.npc.traitvanilla >= 51) {
      t.chance1 -= 20;
    }
    text(' ');
    if (t.npc.traitpure >= 75) {
      t.chance1 -= 20;
    }
    text(' ');
    if (t.npc.traitperv >= 51) {
      t.chance1 += 30;
    }
    text(' ');
    if (t.npc.traitoralfix >= 51) {
      t.chance1 += 30;
    }
    text(' ');
    if (t.npc.lesbian >= 75 && t.npc.willpower >= 20) {
      t.chance1 -= 10;
    }
    text(' ');
    if (t.npc.lesbian >= 90 && t.npc.willpower >= 20) {
      t.chance1 -= 10;
    }
    text('  ');
    t.chance2 = t.other.likeoral;
    text(' ');
    t.chance2 += t.other.likesadist;
    text(' ');
    t.chance2 += t.other.masterlove;
    text(' ');
    t.chance2 /= 3;
    text(' ');
    if (t.other.masterlove <= 4) {
      t.chance2 -= 40;
    }
    text(' ');
    if (t.other.traitvanilla >= 51) {
      t.chance2 -= 20;
    }
    text(' ');
    if (t.other.traitpure >= 75) {
      t.chance2 -= 20;
    }
    text(' ');
    if (t.other.traitperv >= 51) {
      t.chance2 += 30;
    }
    text(' ');
    if (t.other.traitoralfix >= 51) {
      t.chance2 += 30;
    }
    text(' ');
    if (t.other.lesbian >= 75 && t.other.willpower >= 20) {
      t.chance2 -= 10;
    }
    text(' ');
    if (t.other.lesbian >= 90 && t.other.willpower >= 20) {
      t.chance2 -= 10;
    }
    text(' ');
  }
  text('  ');
  t.chance = Math.round(t.chance);
  text(' ');
  t.chance1 = Math.round(t.chance1);
  text(' ');
  t.chance2 = Math.round(t.chance2);
  text('  ');
  t.fchance = s.fuckskill;
  text(' ');
  t.fchance -= t.skillroll2;
  text(' ');
  if (s.tired === true) {
    t.fchance -= 10;
  }
  text(' ');
  if (s.stampoints <= 5) {
    t.fchance -= 10;
  }
  text(' ');
  if (s.masterhealth <= 15) {
    t.fchance -= 10;
  }
  text('  ');
  if (s.action !== 9) {
    s.dblowround = 0;
  }
  text(' ');
  if (s.action === 1) {
    text(' ');
    if (t.ran === 1) {
      text('You move ');
      show(t.npc.girlname, '_npc.girlname');
      text(' and ');
      show(t.other.girlname, '_other.girlname');
      text(' into your bedroom and tell them to undress.');
    }
    text(' ');
    if (t.ran === 2) {
      show(t.npc.girlname, '_npc.girlname');
      text(' and ');
      show(t.other.girlname, '_other.girlname');
      text(' start to undress after the three of you make it into your bedroom.');
    }
    text(' ');
    if (t.ran === 3) {
      text("The girls start to undress after you've moved into your bedroom.");
    }
    text(' ');
    if (t.ran === 4) {
      text('You tell the girls to follow you into the bedroom, where they start to undress.');
    }
    text(' ');
    if (t.ran === 5) {
      text('You command ');
      show(t.npc.girlname, '_npc.girlname');
      text(' and ');
      show(t.other.girlname, '_other.girlname');
      text(' to undress, which they do, slowly; almost hesitantly.');
    }
    html('<br><br>');
    t.ran = random(1, 20);
    html('<strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('(Smile) I think both of you know exactly what I expect tonight.');
      }
      text(' ');
      if (t.ran === 2) {
        text("Alright, girls. It's time for the three of us to have some fun.");
      }
      text(' ');
      if (t.ran === 3) {
        text("I've been looking forward to having both of you to myself tonight. This is going to be so nice…");
      }
      text(' ');
      if (t.ran === 4) {
        text("Tonight, my lovely girls, you're both the center of my attention. You should feel honored. ");
      }
      text(' ');
      if (t.ran === 5) {
        text('Two beautiful girls, both eager to please me. Life certainly has its rewards.');
      }
      text(' ');
      if (t.ran === 6) {
        text('I expect nothing less than your very best tonight, girls.');
      }
      text(' ');
      if (t.ran === 7) {
        text("I've had a long day and I intend to enjoy every moment of this session.");
      }
      text(' ');
      if (t.ran === 8) {
        text("There's something deeply satisfying about having two lovely girls devoted to my happiness. Let's begin.");
      }
      text(' ');
      if (t.ran === 9) {
        text('Both of you belong here, by my side, in my bed. Yeah. Exactly where I like you.');
      }
      text(' ');
      if (t.ran === 10) {
        text("I have rather high expectations for this session, girls. Let's not disappoint each other.");
      }
      text(' ');
      if (t.ran === 11) {
        text("I trust you both understand how fortunate you are to share this bed with me. Let's begin.");
      }
      text(' ');
      if (t.ran === 12) {
        text("I'm quite certain the two of you will find a way to make your Master happy. Let's begin.");
      }
      text(' ');
      if (t.ran === 13) {
        text("There's nothing I enjoy more than seeing my girls getting along and making me proud.");
      }
      text(' ');
      if (t.ran === 14) {
        text('This session is about pleasure, girls. And I intend to have my fair share of it.');
      }
      text(' ');
      if (t.ran === 15) {
        text(
          "I must say, seeing the two of you together naked… is a rather tempting sight. I'm almost losing control here.",
        );
      }
      text(' ');
      if (t.ran === 16) {
        text("I've been waiting for a suitable opportunity to enjoy the company of both my favorite girls.");
      }
      text(' ');
      if (t.ran === 17) {
        text(
          "I have a feeling you'll both be working rather hard to earn my approval. Working those tongues and bodies… Mmh… I'm so looking forward to it.",
        );
      }
      text(' ');
      if (t.ran === 18) {
        text(
          'Two lovely girls and a bed all to ourselves. I intend to make the most of it. This will be a hard, sweaty session…',
        );
      }
      text(' ');
      if (t.ran === 19) {
        text('I take great pleasure in knowing that both of you are so devoted to me.');
      }
      text(' ');
      if (t.ran === 20) {
        text("Girls, I expect to be thoroughly impressed by both of you. And I won't let you down either, trust me.");
      }
      text(' ');
    });
    text(' ');
    if (t.npc.belted >= 1) {
      html('<br><br>');
      el('div', { class: 'blink_me' }, () => {
        el('strong', {}, () => {
          if (t.npc.belted === 1) {
            text('Chastity');
          } else {
            text('Dildo');
          }
          text(' belt (');
          show(t.npc.girlname, '_npc.girlname');
          text(') has been temporarily removed!');
        });
      });
      s.take = 1;
    }
    text(' ');
    if (t.other.belted >= 1) {
      html('<br><br>');
      el('div', { class: 'blink_me' }, () => {
        el('strong', {}, () => {
          if (t.other.belted === 1) {
            text('Chastity');
          } else {
            text('Dildo');
          }
          text(' belt (');
          show(t.other.girlname, '_other.girlname');
          text(') has been temporarily removed!');
        });
      });
      s.take = 1;
    }
    html('<br><br>');
    if (t.michad === true) {
      html(
        ' Michelle smiles at you before glancing toward her girlfriend Adrienne. <br><br><strong>' +
          'Michelle:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text('This will be so good. And Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". It's okay if you just want to watch.");
        }
        text(' ');
        if (t.ran2 === 2) {
          text("Hey, Adri, I hope you won't faint this time (smile).");
        }
        text(' ');
        if (t.ran2 === 3) {
          text("So, Adri, we're gonna take Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(' here on a ride or not?');
        }
        text(' ');
        if (t.ran2 === 4) {
          text("You want us girls to start with each other? I'll make Adri really juiced up and ready.");
        }
        text(' ');
        if (t.ran2 === 5) {
          text(
            "Sir, I know exactly how to warm up Adri. I'll make her wet and ready if you allow us to start on each other?",
          );
        }
        text(' ');
      });
      html('<br><br><strong>Adrienne:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text('(Laughter) I would advice him to use ear protection though.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text("Oh, I can't control myself once you're all over me. You know that, dear.");
        }
        text(' ');
        if (t.ran2 === 3) {
          if (s.npc.av28.willpower <= 14 || s.npc.av28.likesadist >= 50) {
            text('Mmh… I dunno. I hope ');
            show(s.npc.av28.callname, '$npc.av28.callname');
            text(' will ravage us (smile).');
          } else {
            text("Yeah. Let's give him a something he'll remember!");
          }
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Yeah. That would be so hot. Please ');
          show(s.npc.av28.callname, '$npc.av28.callname');
          text('!');
        }
        text(' ');
        if (t.ran2 === 5) {
          text("Please, Sir. I've been craving Michelle's tongue all day (smile).");
        }
        text(' ');
      });
      text(' ');
    } else if (t.smrthree === true) {
      html(' <strong>Arizona:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text("I can't wait to have this cute little rebel licking my pussy. I know she's looking forward to it.");
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "I know your mouth is, or was, good at talking back in the days, Swallow. Now let's put it to good use. ",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "I've heard all the rumors, about the lesbian orgies you had over at the rebel camp before attacking USS Seneca. Now prove those rumors are true, Swallow.",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text('(Laughs) This is like heaven, ');
          show(s.pcFirstName, '$pcFirstName');
          text(". You and I, together with The Swallow. Let's make her remember this day.");
        }
        text(' ');
        if (t.ran2 === 5) {
          text(
            "Look. The Swallow's smiling. I know she's looking forward to serve the new ruling family of Ikaanos – with her mouth, her body, and her soul.",
          );
        }
        text(' ');
      });
      html('<br><br><strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text("I am, my Lady. I promise I'll serve you and Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(' with nothing but pure devotion.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('I… I am looking forward to prove myself, Lady Adler. Just let me know where and how you want me.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('I… I will, my Lady. ');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('I am very happy to be of service, my Lady.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Oh, I am, my Lady. Very much. I am ready for anything, just command me.');
        }
        text(' ');
      });
      text(' ');
    } else if (t.ariari === true) {
      text(' ');
      if (t.other.girlid === 213) {
        t.will = t.other.willpower;
        t.cor = t.other.likesadist;
      } else {
        t.will = t.npc.willpower;
        t.cor = t.npc.likesadist;
      }
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text('Are you ready to taste some rebel pussy, Arizona?');
        }
        text(' ');
        if (t.ran2 === 2) {
          html("Now let's show Arizona how it feels like to <strong>give</strong> and not receive.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "Let's put Miss Adler's mouth to use. It's been blabbering over at The Palace for way too long. Need to find other uses for it.",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            "We're gonna stuff your holes really good, Arizona. Now you'll know how your dad's sex slaves felt like up at The Mastersphere.",
          );
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Time to screw a real princess, ');
          show(s.pcFirstName, '$pcFirstName');
          text(". Let's put her on the bed, fully accessible.");
        }
        text(' ');
      });
      html('<br><br><strong>Arizona:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.will <= 24 && t.cor <= 59) {
          text(' ');
          if (t.ran2 === 1) {
            text("I… I'm ready, Miss Bianchi. (submissive gaze)");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("I never… (Long pause) Alright. I'm ready.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("H… Have I offended you in any way? (Long pause) Alright. I'm ready, Sir. And… Miss.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("I never had anything to do with that. Please, you can't hold me accountable. Alright, I'm ready.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text('(Gasp) Aw… Fuck…');
          }
          text(' ');
        } else if (t.cor >= 60) {
          text(' ');
          if (t.ran2 === 1) {
            text('Yes, I am, Mistress Bianchi. Just tell me how you want me.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("I'm ready to give. With my pussy, ass and mouth.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('I am nothing but your pussy-licking slave, Miss Bianchi.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('(Submissive gaze) I humbly take on the role as your sex slave, Mistress Bianchi.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("I hope I'll serve you really good, Mistress Bianchi, and Master ");
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text('(Laughter) Fuck you.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('(Mumbling) You wish… Bitch…');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("You're really funny, Aria.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Well you should know, right?');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("Don’t try anything. You're gonna regret it. Alright, let's get this over with.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.brothree === true) {
      text(' ');
      if (t.other.girlid === 56) {
        t.will = t.other.willpower;
        t.cor = t.other.likesadist;
      } else {
        t.will = t.npc.willpower;
        t.cor = t.npc.likesadist;
      }
      html(' <strong>Stacey:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text(
            "(Smiles) Mmmh… I can't want to taste that young pussy of yours, Katey. Now let's make our Master proud.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text("Are you nervous, Kateryna? (Smiles) You're shaking.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text('I and ');
          if (s.npc.av45.willpower >= 15) {
            show(s.pcFirstName, '$pcFirstName');
          } else {
            show(s.npc.av45.callname, '$npc.av45.callname');
          }
          text(' here are going to give you the experience of a life time, Kateryna.');
        }
        text(' ');
        if (t.ran2 === 4) {
          text("Just lean back and enjoy yourself. I know, deep down, that you've been craving this, Katey.");
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Now ready that cute mouth of yours, Kateryna. And stick your butt out for our ');
          if (s.npc.av45.willpower >= 15) {
            text('stallion');
          } else {
            text('Master');
          }
          text(' here. He wants you as badly as I.');
        }
        text(' ');
      });
      html('<br><br><strong>Kateryna:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.will <= 24 && t.cor <= 59) {
          text(' ');
          if (t.ran2 === 1) {
            text('(Submissive gaze) Of… of course. Lead me, Stacey.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('(Shivering smile) I… I am. Please, be gentle with me. (Gazes submissively toward you) Both of you.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('(Nervous smile) Looking… forward to it.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("I… I'm always open for new… adventures (nervous smile)…");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("(Nervous sigh) I… I hope I won't disappoint you, Mistress… (Gazes toward you) Master…");
          }
          text(' ');
        } else if (t.cor >= 60) {
          text(' ');
          if (t.ran2 === 1) {
            text("Oooh… Yes… Please, eat me, Mistress… I've been a good girl. I deserve it…");
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              '(Smiles) Oh… well, you never know what the two of you are up to… But I am certain I will enjoy myself either way…',
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text('(Submissive gaze) I know you will, Mistress. Thank you!');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Of course, Mistress. Licking your pussy is one of my sacred duties around here.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "(Submissive smile) I will not disappoint you, Mistress… Master. Use my body in any way you want. It's yours.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text('(Fake smile) O… Oh… Okay… ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Of… Of course I'm nervous. I don’t know if this is… right…");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("(Sighs) Well, I hope that experience won't… traumatize me too much…");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Oooh… I don’t know… (Nervous, fake smile)…');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('(Nervous gaze, mumbles something that sounds like a prayer)…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.badcop === true) {
      text(' ');
      if (s.npc.av2.willpower >= s.npc.av50.willpower) {
        html(' <strong>Rebecca:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(
              "I've never had a cop lick my pussy before I met you, Ellen. (Laughs) But you've earned it. Now, make sure to enjoy yourself.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "I bet you never thought you'd be licking raider pussy when you enrolled at SGPD, Ellen. (Smirks) Well… the time has finally come.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text("I'm gonna destroy that mouth of yours, cop.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Let's put this this cute little cop to the test, ");
            show(s.npc.av2.callname, '$npc.av2.callname');
            text('. She deserves it. ');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('You hammer her ass, ');
            show(s.npc.av2.callname, '$npc.av2.callname');
            text(', while I force her cute lips deep inside my pussy. ');
          }
          text(' ');
        });
        html('<br><br><strong>Ellen:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('(Nervous) I guess…I hope I will…');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("(Pauses) I… I'm sure I'll appreciate it…");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('(Nervous smile) My mouth can take more than you think… Mistress…');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("(Nervous gaze) Don't forget we're two girls here, ");
            show(s.npc.av50.callname, '$npc.av50.callname');
            text('…');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('(Short pause) My ass and mouth are ready… You know I can take it.');
          }
          text(' ');
        });
        text(' ');
      } else {
        html(' <strong>Ellen:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(
              "You're a lucky bandit, Rebecca. Instead of a life-time at a workcamp, you're here, licking pussy and taking cock up your butt all day long. ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Mmh… You're not that special, Rebecca. Just a simple raider. (Smiles) But you got really cute lips…");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('What do you say, ');
            show(s.npc.av50.callname, '$npc.av50.callname');
            text(
              "? Let's punish this raider with a really good fuck – I know her body can take a lot so we don't have to hold back on anything.",
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Are you sure you can take this, Rebecca?');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('Screwing cute raider girls has always been a wet dream of mine…');
          }
          text(' ');
        });
        html('<br><br><strong>Rebecca:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('(Smirks) I… I guess I am lucky, Mistress.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Oh… Thanks for the compliment… Cop…');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("(Nervous smile) I'm ready. Give me your best shot.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("(Smiles) Always… I'm hardier than you think.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("(Smiles) You're fill of surprises, Mistress.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else if (t.catmai === true) {
      html(' Caitlin gives you a brief, obedient nod of approval before turning to her friend: <br><br>');
      if (t.other.girlid === 12) {
        t.will = t.other.willpower;
        t.cor = t.other.likesadist;
      } else {
        t.will = t.npc.willpower;
        t.cor = t.npc.likesadist;
      }
      html('<strong>Caitlin:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text('(');
          if (t.cor >= 50) {
            text('Smiles');
          } else {
            text('Obedient smile');
          }
          text(
            ") Let's service our Master, Mai-Lynn. We're both obedient women by heart who know how to make him happy.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "(Studies Mai-Lynn's expression and smiles) You're looking a little nervous, Mai-Lynn. Don't worry, I'll be right here beside you.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "(Smiles) Master deserves our very best tonight, Mai-Lynn. Let's show him what two devoted women can accomplish together.",
          );
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            "(Gently touches Mai-Lynn's shoulder) Let's put those cute Hakusani lips to good use. Follow my lead, Mai.  ",
          );
        }
        text(' ');
        if (t.ran2 === 5) {
          text("Let's make this a night to remember, Mai-Lynn. I… expect you to give Master your full attention.");
        }
        text(' ');
      });
      html('<br><br><strong>Mai-Lynn:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.will <= 24 && t.cor <= 59) {
          text('  ');
          if (t.ran2 === 1) {
            text("(Submissive gaze) Of… of course, Caitlin. I'll do my best to please him.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("(Shivering smile) I… I am a little nervous. Thank you, Caitlin. I'll try to relax.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("(Nervous smile) I'll… I'll certainly try. I hope Master will be pleased with us.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("(Lowers her gaze) Yes, Caitlin. I'll… I'll follow your lead. I promise.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("(Nervous sigh) I… I won't disappoint you, Caitlin. (Gazes toward you) Or you, Master.");
          }
          text(' ');
        } else if (t.cor >= 60) {
          text('  ');
          if (t.ran2 === 1) {
            text(
              "(Eager smile) Oh, yes! Let's make Master proud of his two obedient girls… I hope he fucks us both really, really hard…",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('(Smiles) Nervous? Maybe a little… (Smiles) But mostly excited…');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('(Submissive gaze) Of course, Caitlin. Master deserves nothing less than our absolute best.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "(Smiles warmly) You don't have to tell me twice, Caitlin. I'm perfectly happy letting you… handle things.",
            );
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "(Submissive smile) Oh, I intend to, Caitlin. Master won't have any reason to complain about either of us.",
            );
          }
          text(' ');
        } else {
          text('  ');
          if (t.ran2 === 1) {
            text('(Forced smile) I… suppose we should at least try to make him happy…');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("(Uneasy smile) Well, of course I'm nervous, Caitlin. This isn't exactly something I'm used to…");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("(Sighs nervously) I… I just hope Master understands that I'm doing my best.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("(Hesitates) I would rather make my own decisions, but… fine. I'll follow along.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "(Glances uneasily toward you) I'll give him my attention, Caitlin. You don't have to give me an order.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else if (t.aifar === true) {
      text(' ');
      if (t.other.girlid === 17) {
        t.will = t.other.willpower;
        t.cor = t.other.likesadist;
      } else {
        t.will = t.npc.willpower;
        t.cor = t.npc.likesadist;
      }
      text(
        ' Farah gives you a faint smile before slowly moving up behind her friend. She leans closer and whispers something into her ear. ',
      );
      include('DiceRolls');
      t.int = true;
      s.chance = s.masterint;
      s.chance -= s.skillroll;
      if (s.masterage <= 29) {
        s.chance += 15;
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          "<br><br> Despite their hushed voices, you're close enough to make out what they're saying. <br><br>" +
            '<strong>Farah:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(
              "(Nervous smile) Well, Aisha… Here we are, serving the same Master. Life certainly has a strange sense of humor, doesn't it?",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('I think Master expects us to make this a pleasant evening. I… I hope we can manage that together.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              '(Smiles shyly) You always taught me to be attentive, Aisha. Perhaps those lessons will come in handy for both of us tonight.',
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Now let's make our Master really proud, Aisha. I know we can do it.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("(Gently touches Aisha's arm) Whatever happens tonight, we're in this together.");
          }
          text(' ');
        });
        html('<br><br><strong>Aisha:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.will <= 24 && t.cor <= 59) {
            text('  ');
            if (t.ran2 === 1) {
              text(
                '(Lowers her gaze, whispers) Yes… It is strange. I still find it difficult to believe how much our lives have changed…',
              );
            }
            text(' ');
            if (t.ran2 === 2) {
              text("(Nervous smile) I… I hope so too. I'm glad you're here with me, Farah. Truly.");
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                "(Blushes) Oh… yes. I suppose I did teach you a few things. I never imagined we'd be using those lessons together…",
              );
            }
            text(' ');
            if (t.ran2 === 4) {
              text("(Shy smile) I'll stay close to you… I hope… I hope he just wants the two of us to play together…");
            }
            text(' ');
            if (t.ran2 === 5) {
              text("We… We are… We'll keep each other safe…");
            }
            text(' ');
          } else if (t.cor >= 60) {
            text('  ');
            if (t.ran2 === 1) {
              text('(Laughs, short pause) Well… I rather like our new life. And we get to live it together.');
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                "(Smile) Oh, I'm sure we will! Master is fortunate to have both of us, and I intend to make him appreciate that.",
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                "(Playful grin) Indeed! Though I don't recall teaching you quite everything you've learned since coming here, my dear Farah… You've been keeping yourself busy too.",
              );
            }
            text(' ');
            if (t.ran2 === 4) {
              text("Oh, I'm sure we will… I am going to devote myself fully to both him and you, my dear.");
            }
            text(' ');
            if (t.ran2 === 5) {
              text('(Warm smile) And that makes me so happy…');
            }
            text(' ');
          } else {
            text('  ');
            if (t.ran2 === 1) {
              text(
                "(Whispers) Yes, Farah. Strange indeed. Though I confess I don't find our change in circumstances particularly amusing.",
              );
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                '(Sighs) I understand what he expects, Farah. I simply wish things were a little less… complicated.',
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                '(Sighs) I taught you proper manners, Farah. I hardly imagined those lessons would be put to use under circumstances like these. Serving… another man together… ',
              );
            }
            text(' ');
            if (t.ran2 === 4) {
              text('(Low voice) I hope this will be over fast.');
            }
            text(' ');
            if (t.ran2 === 5) {
              text("(Looks at Farah for a moment) I know. We'll share the burden, just as we always have. ");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You can't quite make out what they're saying, but it sounds like ordinary girlish gossip or a few whispered words of encouragement. ",
        );
      }
      text('  ');
    } else {
      text(' ');
      if (t.npc.likesadist >= 50 || t.npc.traitperv >= 70 || t.npc.traitnymfo >= 70 || t.npc.lesbian >= 75) {
        text(' ');
        t.aro = true;
        text(' ');
        if (t.ran3 === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(' looks very excited, almost shaking from nervousness and arousal. ');
          t.npc.arousal += 1;
        }
        text(' ');
        if (t.ran3 === 2) {
          text("The thought of what's about to happen has increased ");
          show(t.npc.girlnames, '_npc.girlnames');
          html(' <strong>Arousal (+2)</strong>. She looks very eager, almost shaking from excitement. ');
          t.npc.arousal += 2;
        }
        text(' ');
        if (t.ran3 === 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(' wiggles her naked body in front of ');
          show(t.other.girlname, '_other.girlname');
          text(' and says:');
        }
        text(' ');
        if (t.ran3 === 3) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran4 === 1) {
              text('You want to taste my pussy, ');
              show(t.other.girlname, '_other.girlname');
              text('? I know you want to! Come on (smile).');
            }
            text(' ');
            if (t.ran4 === 2) {
              text('You like what you see, ');
              show(t.other.girlname, '_other.girlname');
              text('?');
            }
            text(' ');
            if (t.ran4 === 3) {
              text('My pussy is so wet already and you haven’t even touched me yet (smile).');
            }
            text(' ');
          });
          text(' ');
          t.arousedsay = true;
          text(' ');
        }
        text(' ');
      } else if (t.npc.willpower <= 19) {
        text(' ');
        t.nerv = true;
        text(' ');
        if (t.ran3 === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(" looks a bit nervous, obviously having mixed emotions about what's going to happen.");
        }
        text(' ');
        if (t.ran3 === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' looks pretty nervous, her eyes wandering between you and ');
          show(t.other.girlname, '_other.girlname');
          text('.');
        }
        text(' ');
        if (t.ran3 === 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            " takes a deep breath and closes her eyes. She's obviously having mixed emotions regarding what's about to happen.",
          );
        }
        text(' ');
        if (t.npc.lesbian <= 9) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text('(Whisper), please, ');
              show(t.npc.callname, '_npc.callname');
              text(', I don’t feel like going down on ');
              show(t.other.girlname, '_other.girlname');
              text('. Can we do something that doesn’t involve that?');
            }
            text(' ');
            if (t.ran2 === 2) {
              text("I hope this'll end soon, ");
              show(t.npc.callname, '_npc.callname');
              text('. I have other chores to do.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('(Whisper) Please don’t force me to taste ');
              show(t.other.girlnames, '_other.girlnames');
              text(" pussy. I… I'm not really a lesbian.");
            }
            text(' ');
            if (t.ran2 === 4) {
              text('H… How long will this take?');
            }
            text(' ');
            if (t.ran2 === 5) {
              text('Please, ');
              show(t.npc.callname, '_npc.callname');
              text('. Can we hurry this up?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran3 === 1) {
          text("It's hard to deduce ");
          show(t.npc.girlnames, '_npc.girlnames');
          text(' mindset. ');
          if (t.other.likesadist >= 70 || t.other.lesbian >= 75) {
            show(t.other.girlnames, '_other.girlnames');
            text(' aroused moans and suggestive body-wiggling does however help with enticing ');
            show(t.npc.girlname, '_npc.girlname');
            html(' by a small degree <strong>Arousal +1)</strong>.');
            t.npc.arousal += 1;
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(" smiles at you but it's hard to deduce her true mindstate regarding what's about to happen.");
        }
        text(' ');
        if (t.ran3 === 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is standing ready, her eyes closed, face expressionless.');
        }
        text(' ');
      }
      html('<br><br>');
      if (t.other.likesadist >= 50 || t.other.traitperv >= 70 || t.other.traitnymfo >= 70 || t.other.lesbian >= 75) {
        text(' ');
        if (t.aro === true) {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            html(" shares her friend's excitement, caressing her body suggestively. <br><br>");
            el('strong', {}, () => {
              show(t.other.girlname, '_other.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran4 === 1) {
                text('You want to go first (smile)?');
              }
              text(' ');
              if (t.ran4 === 2) {
                text("You're so beautiful, ");
                show(t.npc.girlname, '_npc.girlname');
                text('.');
              }
              text(' ');
              if (t.ran4 === 3) {
                text('(Whispers to ');
                show(t.npc.girlname, '_npc.girlname');
                text(') You want me to make you wet?');
              }
              text(' ');
            });
            html('<br><br>');
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran4 === 1) {
                text('Sure, honey.');
              }
              text(' ');
              if (t.ran4 === 2) {
                text("Thank you. You too. And you're really hot!");
              }
              text(' ');
              if (t.ran4 === 3) {
                text('(Whispers back) Yes, please! (smile)');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.other.girlname, '_other.girlname');
            text(' smiles back at ');
            show(t.npc.girlname, '_npc.girlname');
            text(", obviously sharing her friend's excitement.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            text(' looks really excited, almost shaking from arousal.');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("There's no question about ");
            show(t.other.girlnames, '_other.girlnames');
            text(" arousal, however, as she's almost shaking from excitement and eagerness.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.arousedsay === true) {
            show(t.other.girlname, '_other.girlname');
            text(' smiles at ');
            show(t.npc.girlname, '_npc.girlname');
            text(' and responds:');
          } else {
            show(t.other.girlname, '_other.girlname');
            text(' takes the initiative and places herself on the bed, wriggling her body suggestively.');
          }
        }
        text(' ');
        if (t.ran3 === 3 && t.arousedsay === true) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.beauty >= 40 && t.npc.age <= 35) {
              text(' ');
              if (t.ran4 === 1) {
                text('You want to go first (smile)?');
              }
              text(' ');
              if (t.ran4 === 2) {
                text("I do. And I'm so looking forward fucking you.");
              }
              text(' ');
              if (t.ran4 === 3) {
                text("Oh (laughter).That pussy will be like a river when I'm done with it (smile). Trust me.");
              }
              text(' ');
            } else if (t.npc.beauty <= 39) {
              text(' ');
              if (t.ran4 === 1) {
                text('Sure, honey. But you go first.');
              }
              text(' ');
              if (t.ran4 === 2) {
                text('Well, sure. As long as you put that ugl… that... face of yours between my legs.');
              }
              text(' ');
              if (t.ran4 === 3) {
                text('I can imagine (smile). Considering my hot, sexy body.');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran4 === 1) {
                text("I like older women. They're so experienced.");
              }
              text(' ');
              if (t.ran4 === 2) {
                text("I'd prefer to start with you, honey.");
              }
              text(' ');
              if (t.ran4 === 3) {
                text('I can imagine. ');
                if (t.other.age <= 27) {
                  text("I guess you're into younger girls? (smile)");
                }
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else if (t.other.willpower <= 19) {
        text(' ');
        if (t.ran3 === 1) {
          show(t.other.girlname, '_other.girlname');
          text(' is fiddling nervously with her fingers. Her mind seems to be miles away right now.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text("There's no question about ");
          show(t.other.girlnames, '_other.girlnames');
          text(
            " nervousness – she's fiddling with her fingers, trying to focus on something else that isn't related to what is about to happen.",
          );
        }
        text(' ');
        if (t.ran3 === 3) {
          show(t.other.girlname, '_other.girlname');
          text(' is obviously nervous');
          if (t.nerv === true) {
            text(' too');
          }
          text(', trying to focus on something unrelated to what she and ');
          show(t.npc.girlname, '_npc.girlname');
          text(' are about to experience together. ');
        }
        text(' ');
        if (t.ran3 === 3 && t.arousedsay === true) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran4 === 1) {
              text('Ehm… I… I don’t know…');
            }
            text(' ');
            if (t.ran4 === 2) {
              text('Well… I guess so.');
            }
            text(' ');
            if (t.ran4 === 3) {
              text('Oh… Okay…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(" It's really hard to tell what ");
        show(t.other.girlname, '_other.girlname');
        text(' feels about the carnal voyage she and ');
        show(t.npc.girlname, '_npc.girlname');
        text(' is about to venture out on together. ');
        if (t.ran3 === 3 && t.arousedsay === true) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran4 === 1) {
              text("Ehm. Oh. Well, it's really… nice-looking.");
            }
            text(' ');
            if (t.ran4 === 2) {
              text("I do. You're a beautiful woman, ");
              show(t.npc.girlname, '_npc.girlname');
              text('.');
            }
            text(' ');
            if (t.ran4 === 3) {
              text('(Nervous laughter) I guess you don’t need me then?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('   ');
  if (s.action === 2) {
    text(' ');
    if (s.kissround === 1) {
      html(' <strong>You:</strong>  ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I want to see the two of you kiss. Get those lips really wet and warm now.');
        }
        text(' ');
        if (t.ran === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text('. Kiss ');
          show(t.other.girlname, '_other.girlname');
          text('. I want to see some real love between the two of you (smile).');
        }
        text(' ');
        if (t.ran === 3) {
          text('Alright, girls. I want you to kiss. With real passion! Come on. ');
          show(t.other.girlname, '_other.girlname');
          text(', you go first!');
        }
        text(' ');
        if (t.ran === 4) {
          text("I want the two of you to play with each other's tongues. Kiss. Come on, ");
          show(t.npc.girlname, '_npc.girlname');
          text('. Show ');
          show(t.other.girlname, '_other.girlname');
          text(' that you really mean it.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'Alright, get those two tongues of you connected. I love watching two women doing some heated, wholesome romance. Come on!',
          );
        }
        text(' ');
      });
      html('<br><br> The girls do as you command them and start to kiss each other. ');
    }
    text(' ');
    if (s.kissround === 2) {
      text(' ');
      if (t.ran === 1) {
        text('The girls continue to kiss, pressing their bodies tightly against each other.');
      }
      text(' ');
      if (t.ran === 2) {
        text('The girls press their bodies tightly against each other and continue to kiss.');
      }
      text(' ');
      if (t.ran >= 3) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text("Mmmh… You're so hot together (smile).");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("You two would make a good painting. Wow, you're gorgeous!");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("That's it. Continue!");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Go on. You're enjoying each other?");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("Wow. You're absolutely…  breathtaking. I could watch this all day.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran3 <= 1) {
        t.npc.tempstamina -= 1;
        t.other.tempstamina -= 1;
      }
      text(' ');
      s.lickround = 0;
      text(' ');
      s.lickround2 = 0;
      text(' ');
    }
    html('<br><br>');
    if (t.chance <= -30) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' seems appalled by the situation <strong>(Arousal: -2)</strong>' +
          ' and does everything in her power to avoid getting too deep into ',
      );
      show(t.other.girlnames, '_other.girlnames');
      text(' mouth. ');
      t.npc.arousal -= 2;
      html('<br><br>');
      if (t.chance2 <= -30) {
        text('The same goes for ');
        show(t.other.girlname, '_other.girlname');
        html(
          ' <strong>(Arousal: -2)</strong>' +
            ", who's at least somewhat relieved by her friend's unwillingness to kiss back thoroughly.",
        );
        t.other.arousal -= 2;
      }
      text(' ');
      if (t.chance2 <= -10 && t.chance2 >= -29) {
        show(t.other.girlname, '_other.girlname');
        text(' shares ');
        show(t.npc.girlnames, '_npc.girlnames');
        html(
          ' unwillingness <strong>(Arousal: -1)</strong>' + ' and does everything to keep things from going overboard.',
        );
        t.other.arousal -= 1;
      }
      text(' ');
      if (t.chance2 >= -9 && t.chance2 <= 0) {
        text('And ');
        show(t.npc.girlname, '_npc.girlname');
        text(' doesn’t get much back in response - ');
        show(t.other.girlname, '_other.girlname');
        text(' seems rather stiff and reluctant.');
      }
      text(' ');
      if (t.chance2 >= 1 && t.chance2 <= 29) {
        text('Her friend seems rather turned on, however, and tries to arouse ');
        show(t.npc.girlname, '_npc.girlname');
        text(' by touching her breasts and caressing her body.');
      }
      text(' ');
      if (t.chance2 >= 30) {
        text('The opposite is true for ');
        show(t.other.girlname, '_other.girlname');
        text(' ');
        if (t.other.arousal <= 7) {
          html('(<strong>Arousal: +1)</strong> ');
          t.other.arousal += 1;
        }
        text(' who moans suggestively and does everything in her power to arouse ');
        show(t.npc.girlname, '_npc.girlname');
        text(' by touching her ');
        if (t.npc.age <= 21) {
          text('young');
        }
        text(' body and squeezing her breasts.');
        if (t.ran <= 2 && t.npc.arousal <= 7) {
          text('You notice that ');
          show(t.other.girlnames, '_other.girlnames');
          text(' attempt actually succeeds ');
          el('strong', {}, () => {
            text('(Arousal (');
            show(t.npc.girlname, '_npc.girlname');
            text('): +1)');
          });
          t.npc.arousal += 1;
          text(' when ');
          show(t.npc.girlname, '_npc.girlname');
          text(' utters a moan of excitement.');
        }
      }
      text(' ');
    }
    text('  ');
    if (t.chance <= -10 && t.chance >= -29) {
      text(' Unfortunately, ');
      show(t.npc.girlname, '_npc.girlname');
      text(" isn't very excited about having to kiss ");
      show(t.other.girlname, '_other.girlname');
      html(
        ' (<strong>Arousal: -1)</strong>' +
          '. She performs what you asked of her, although with a noticeable reluctance.   ',
      );
      t.npc.arousal -= 1;
      html('<br><br>');
      if (t.chance2 <= -30) {
        show(t.other.girlname, '_other.girlname');
        html(
          ' seems even more reluctant (<strong>Arousal: -1)</strong>' +
            ' and tries her best to avoid getting too deep into ',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(' mouth.');
        t.other.arousal -= 1;
      }
      text(' ');
      if (t.chance2 <= -10 && t.chance2 >= -29) {
        show(t.other.girlname, '_other.girlname');
        html(
          " shares her friend's reluctance (<strong>Arousal: -1)</strong>" +
            ' and answers back with the same soulless affection as ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text('. ');
        t.other.arousal -= 1;
      }
      text(' ');
      if (t.chance2 >= -9 && t.chance2 <= 0) {
        text("It's hard to tell whether ");
        show(t.other.girlname, '_other.girlname');
        text(
          ' is excited or not. She displays a little less reluctance than her friend but doesn’t do anything to further entice the situation. ',
        );
      }
      text(' ');
      if (t.chance2 >= 1 && t.chance2 <= 29) {
        show(t.other.girlname, '_other.girlname');
        text(' seems to actually be enjoying herself ');
        if (t.other.arousal <= 7) {
          html('(<strong>Arousal: +1)</strong> ');
          t.other.arousal += 1;
        }
        text(" and answers back with a passion that far outmatches her friend's. ");
      }
      text(' ');
      if (t.chance2 >= 30) {
        show(t.other.girlname, '_other.girlname');
        text(' seems very aroused, however, ');
        if (t.other.arousal <= 7) {
          html('(<strong>Arousal: +1)</strong> ');
          t.other.arousal += 1;
        }
        text(' and answers back with a passion that almost startles her friend.');
      }
      text(' ');
    }
    text(' ');
    if (t.chance >= -9 && t.chance <= 0) {
      text(" It's hard to tell what ");
      show(t.npc.girlname, '_npc.girlname');
      text(' feels about having to kiss ');
      show(t.other.girlname, '_other.girlname');
      html(
        ". She's not obviously disgusted but seems rather distant while digging around inside her friend's mouth with her tongue.   <br>" +
          '<br>',
      );
      if (t.chance2 <= -30) {
        text("And she's not getting much positive response back from ");
        show(t.other.girlname, '_other.girlname');
        html(', who seems rather appalled <strong>(Arousal: -2)</strong> by the situation. ');
        if (t.other.willpower >= 20) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Mmphf… Not there…');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Disgusted moans)…');
            }
            text(' ');
            if (t.ran === 3) {
              text('N… Not there…');
            }
            text(' ');
            if (t.ran === 4) {
              text('P… Please… don’t overdo it.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Ummpf… C… Can we move this on?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.chance2 <= -10 && t.chance2 >= -29) {
        text('The same goes for ');
        show(t.other.girlname, '_other.girlname');
        text(", who looks like she'd appreciate if everything could move on.");
      }
      text(' ');
      if (t.chance2 >= -9 && t.chance2 <= 0) {
        show(t.other.girlname, '_other.girlname');
        text(' seems to share ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' soulless affection and does very little to help further entice the scene playing out in front of you.');
      }
      text(' ');
      if (t.chance2 >= 1 && t.chance2 <= 29) {
        show(t.other.girlname, '_other.girlname');
        html(' <em>is not</em> distant, however. On the contrary, she seems rather aroused ');
        if (t.other.arousal <= 7) {
          html('(<strong>Arousal: +1)</strong> ');
          t.other.arousal += 1;
        }
        text(' and moans suggestively while touching herself and ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' body. ');
        if (t.npc.arousal <= 7 && t.npc.lesbian >= 10) {
          text(' And it actually works – her friend utters a faint shriek of excitement (');
          el('strong', {}, () => {
            text('Arousal (');
            show(t.npc.girlname, '_npc.girlname');
            text('): +1)');
          });
          text(' when ');
          show(t.other.girlname, '_other.girlname');
          text(' gently gropes her pussy.');
          t.npc.arousal += 1;
        }
      }
      text(' ');
      if (t.chance2 >= 30) {
        show(t.other.girlname, '_other.girlname');
        text(' seems more excited, however, and even tries to excite ');
        show(t.npc.girlname, '_npc.girlname');
        text(' by touching her body and squeezing her ');
        if (t.npc.age <= 20) {
          text('young');
        }
        text(' breasts. ');
        if (t.npc.arousal <= 7 && t.npc.lesbian >= 10) {
          text('And her attempts are actually successful (');
          el('strong', {}, () => {
            text('Arousal (');
            show(t.npc.girlname, '_npc.girlname');
            text('): +1)');
          });
          text('! ');
          t.npc.arousal += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.chance >= 1 && t.chance <= 29) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' seems genuinely excited ');
      if (t.npc.arousal <= 7) {
        html('(<strong>Arousal: +1)</strong> ');
        t.npc.arousal += 1;
      }
      text("  and moans suggestively as she's swirling her tongue inside ");
      show(t.other.girlnames, '_other.girlnames');
      html(' mouth.  <br><br>');
      if (t.chance2 <= -30) {
        text('Unfortunately, ');
        show(t.other.girlname, '_other.girlname');
        html(
          " doesn’t share her friend's excitement <strong>(Arousal: -2)</strong>" + ' – she does everything to avoid ',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(' attempts at arousing the situation.');
        t.other.arousal -= 2;
      }
      text(' ');
      if (t.chance2 <= -10 && t.chance2 >= -29) {
        text('The same cannot be said for ');
        show(t.other.girlname, '_other.girlname');
        html(' <strong>(Arousal: -1)</strong>, who remains stiff and unresponsive as ');
        show(t.npc.girlname, '_npc.girlname');
        text(' tries to enliven their passionate(lacking) session.');
        t.other.arousal -= 1;
      }
      text(' ');
      if (t.chance2 >= -9 && t.chance2 <= 0) {
        text('Her friend doesn’t respond back but also doesn’t seem too disgusted by the situation.');
      }
      text(' ');
      if (t.chance2 >= 1 && t.chance2 <= 29) {
        text('Her friend responds back with the same heated passion ');
        if (t.other.arousal <= 7) {
          html(' (<strong>Arousal: +1)</strong>');
          t.other.arousal += 1;
        }
        text(', while moaning and groping ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' private parts.');
      }
      text(' ');
      if (t.chance2 >= 30) {
        text('Her friend is even more excited ');
        if (t.other.arousal <= 7) {
          html(' (<strong>Arousal: +1)</strong>');
          t.other.arousal += 1;
        }
        html(' and responds back with passionate arousal. <br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('You taste so good, ');
            show(t.npc.girlname, '_npc.girlname');
            text('.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Mmmh… Touch me…');
          }
          text(' ');
          if (t.ran === 3) {
            text("Mmmh… Yeah, that's it… Touch me!");
          }
          text(' ');
          if (t.ran === 4) {
            text('I want to feel your body. Mmmh… yes!');
          }
          text(' ');
          if (t.ran === 5) {
            text("You're such a sweet, sexy girl, ");
            show(t.npc.girlname, '_npc.girlname');
            text('. ');
            if (t.npc.age >= 35 && t.other.age <= 27) {
              text('A mature girl! Oh, I love older women!');
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.chance >= 30) {
      text(' ');
      if (t.ran3 === 1) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' seems very excited ');
        if (t.npc.arousal <= 7) {
          html('<strong>(Arousal: +2)</strong>');
          t.npc.arousal += 2;
        }
        text(' and presses her naked body against ');
        show(t.other.girlname, '_other.girlname');
        text(", while her swirling tongue digs deeper and deeper into her friend's mouth.  ");
      }
      text(' ');
      if (t.ran3 === 2) {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' arousal cannot be questioned. She moves around inside ');
        show(t.other.girlnames, '_other.girlnames');
        text(" mouth like a hurricane, almost eating her friend's face while doing it");
        if (t.npc.arousal <= 7) {
          html(' <strong>(Arousal: +2)</strong>');
          t.npc.arousal += 2;
        }
        text('. ');
      }
      text(' ');
      if (t.ran3 === 3) {
        text(" There's no question about ");
        show(t.npc.girlnames, '_npc.girlnames');
        text(" arousal. She's almost overly-excited, eating ");
        show(t.other.girlnames, '_other.girlnames');
        text(' mouth like a dessert, while suggestively caressing her own and ');
        show(t.other.girlnames, '_other.girlnames');
        text(' body');
        if (t.npc.arousal <= 7) {
          html(' <strong>(Arousal: +2)</strong>');
          t.npc.arousal += 2;
        }
        text('.  ');
      }
      html('<br><br>');
      if (t.chance2 <= -30) {
        text('The opposite is unfortunately true for ');
        show(t.other.girlname, '_other.girlname');
        text(", who's fighting hard to keep ");
        show(t.npc.girlname, '_npc.girlname');
        text(' from getting too deep into her almost-abused mouth.');
      }
      text(' ');
      if (t.chance2 <= -10 && t.chance2 >= -29) {
        show(t.other.girlname, '_other.girlname');
        text(' doesn’t share ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(" passion, however, and she has to fight hard to keep herself from choking on her partner's tongue.");
      }
      text(' ');
      if (t.chance2 >= -9 && t.chance2 <= 0) {
        show(t.other.girlname, '_other.girlname');
        text(' remains unresponsive to ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          " overly-excited actions. She kisses back and tries to match her friend's lustful gestures but doesn’t share the same spark. At least not right now.",
        );
      }
      text(' ');
      if (t.chance2 >= 1 && t.chance2 <= 29) {
        text(' ');
        if (t.ran3 === 1) {
          text('While ');
          show(t.other.girlname, '_other.girlname');
          text(
            " doesn’t match her partner's passion, she responds back with a genuine arousal, kissing and touching all over ",
          );
          show(t.npc.girlnames, '_npc.girlnames');
          text(' body.');
        }
        text(' ');
        if (t.ran3 === 2) {
          show(t.other.girlname, '_other.girlname');
          text(' responds back with the same passion ');
          if (t.other.arousal <= 7) {
            html('<strong>(Arousal: +1)</strong>');
            t.other.arousal += 1;
          }
          text(" and enjoys her partner's body to the fullest with her wet lips and groping hands.");
        }
        text(' ');
        if (t.ran3 === 3) {
          text('And ');
          show(t.other.girlname, '_other.girlname');
          text(' responds back with a matching excitement ');
          if (t.other.arousal <= 7) {
            html('<strong>(Arousal: +2)</strong>');
            t.other.arousal += 2;
          }
          text(' that propels both of them into a state of sexual ecstasy ');
          if (t.npc.arousal <= 12) {
            el('strong', {}, () => {
              text('(Arousal (');
              show(t.npc.girlname, '_npc.girlname');
              text('): +2)');
            });
            t.npc.arousal += 2;
          }
          text('.');
        }
        text(' ');
      }
      text(' ');
      if (t.chance2 >= 30) {
        text(' ');
        if (t.ran3 === 1) {
          text('And ');
          show(t.other.girlname, '_other.girlname');
          text(" looks like she's genuinely enjoying it");
          if (t.other.arousal <= 7) {
            html(' <strong>(Arousal: +2)</strong>');
            t.other.arousal += 2;
          }
          text(', answering back with a heated passion that matches ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(
            ". They seem to be completely taken away by the ecstasy, almost forgetting that you're present in the room.",
          );
        }
        text(' ');
        if (t.ran3 === 2) {
          text('And ');
          show(t.other.girlname, '_other.girlname');
          text(' doesn’t mind ');
          if (t.other.arousal <= 7) {
            html('<strong>(Arousal: +1)</strong>');
            t.other.arousal += 2;
          }
          text(
            ". She responds back with the same sexual hunger, their tongues looking like they're fighting each other to the death.",
          );
        }
        text(' ');
        if (t.ran3 === 3) {
          show(t.other.girlname, '_other.girlname');
          text(" excitement matches her friend's ");
          if (t.other.arousal <= 7) {
            html('<strong>(Arousal: +2)</strong>');
            t.other.arousal += 2;
          }
          text(' and both girls are immediately propelled into a state of pure, sexual ecstasy ');
          if (t.npc.arousal <= 12) {
            el('strong', {}, () => {
              text('(Arousal (');
              show(t.npc.girlname, '_npc.girlname');
              text('): +2)');
            });
            t.npc.arousal += 2;
          }
          text('.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.action === 3) {
    text(' ');
    t.acti = t.npc.girlid;
    text(' ');
    t.type = 3;
    text(' ');
    if (s.lickround === 1) {
      text(' ');
      if (t.npc.lesbian <= 4) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' moves down and places her face right over ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy. She does it with a strong notion of hesitation, however, due to her lacking lesbian devotion. ');
      } else if (t.npc.lesbian <= 24) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' moves down and places her face right over ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy, which she dives into with a small notion of hesitation. ');
      } else if (t.npc.lesbian <= 74) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' moves down and places her face right over ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy, which she begins working on with a mild notion of eagerness. ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' moves down and places her face right over ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy,  which she begins working on with eager passion.  ');
      }
      text(' ');
    }
    text(' ');
    if (s.lickround === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Man, this is really hot. Fuck… (big smile)');
        }
        text(' ');
        if (t.ran === 2) {
          text("Go on ladies! I think you're really enjoying this.");
        }
        text(' ');
        if (t.ran === 3) {
          text('Don’t stop, please (smile).');
        }
        text(' ');
        if (t.ran === 4) {
          if (t.other.arousal >= 5) {
            text('I think ');
            show(t.other.girlname, '_other.girlname');
            text(' is really close now, Go on, ');
            show(t.npc.girlname, '_npc.girlname');
            text(". You're doing a good job.");
          } else {
            text('Work her harder, ');
            show(t.npc.girlname, '_npc.girlname');
            text('. Move that tongue into ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy. Deeper!');
          }
        }
        text(' ');
        if (t.ran === 5) {
          text('Mmh... So, this is how The Moon Heaven looks like. ');
          if (s.mcrel.faith === 4) {
            text('At least after being overtaken by the daughters of Frey (laughter).');
          }
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.lickround === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Go on. ');
          show(t.other.girlname, '_other.girlname');
          text(' is begging for it. Make her cum!');
        }
        text(' ');
        if (t.ran === 2) {
          text("That's it. Go on!");
        }
        text(' ');
        if (t.ran === 3) {
          text('I could listen to that slurping sound all day. Continue, ');
          show(t.npc.girlname, '_npc.girlname');
          text('. I know ');
          show(t.other.girlname, '_other.girlname');
          text(' wants more of it!');
        }
        text(' ');
        if (t.ran === 4) {
          text('Wow. This is so hot. Go on, ');
          show(t.npc.girlname, '_npc.girlname');
          text('!');
        }
        text(' ');
        if (t.ran === 5) {
          text('Mmh... Continue!');
        }
        text(' ');
      });
      text(' ');
    }
    text('  ');
    if (s.lickround === 3) {
      text(' ');
      s.lickround2 = 0;
      text(' ');
      s.kissround = 0;
      text(' ');
    }
    text(' ');
    if (t.ran3 <= 2) {
      t.npc.tempstamina -= 1;
      t.npc.oralwear += 1;
      text(' ');
      if (t.npc.girlid === 213) {
        t.npc.humilation += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.action === 4) {
    text(' ');
    t.acti = t.other.girlid;
    text(' ');
    t.type = 3;
    text(' ');
    if (s.lickround2 === 1) {
      text(' ');
      if (t.other.lesbian <= 4) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(' moves down and places her face right over ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy. She does it with a strong notion of hesitation, however, due to her lacking lesbian devotion. ');
      } else if (t.other.lesbian <= 24) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(' moves down and places her face right over ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy, which she dives into with a small notion of hesitation. ');
      } else if (t.other.lesbian <= 74) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(' moves down and places her face over ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy, which she begins working with a mild notion of eagerness. ');
      } else {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(' moves down and places her face right over ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy,  which she begins working with eager passion.  ');
      }
      text(' ');
    }
    text(' ');
    if (s.lickround2 === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Go on! I like what I see!');
        }
        text(' ');
        if (t.ran === 2) {
          text('This is so fucking hot. Please, continue.');
        }
        text(' ');
        if (t.ran === 3) {
          text("That's it, ");
          show(t.other.girlname, '_other.girlname');
          text(", you're doing good! Continue.");
        }
        text(' ');
        if (t.ran === 4) {
          text("I love watching you two girls play. I can't have enough of this!");
        }
        text(' ');
        if (t.ran === 5) {
          text('Please, continue. This is so hot!');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.lickround2 === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("I know your tongue's aching, ");
          show(t.other.girlname, '_other.girlname');
          text('. Just a little more!');
        }
        text(' ');
        if (t.ran === 2) {
          text('Come on, ');
          show(t.other.girlname, '_other.girlname');
          text('. Make her cum!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Okay a quick breather, 30 seconds, then dive back in, ');
          show(t.other.girlname, '_other.girlname');
          text('. I know your jaws are aching. Just a little more.');
        }
        text(' ');
        if (t.ran === 4) {
          text('More! Work her really good, ');
          show(t.other.girlname, '_other.girlname');
          text('. I know you can make her cum.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Continue!');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.ran3 <= 2) {
      t.other.tempstamina -= 1;
      t.other.oralwear += 1;
      if (t.other.girlid === 213) {
        t.other.humilation += 1;
      }
      text('  ');
    }
    text(' ');
  }
  text('   ');
  if (s.action === 5) {
    text(' ');
    t.acti = t.npc.girlid;
    text(' ');
    s.hadpussy = true;
    text(' ');
    t.type = 5;
    text(' ');
    if (s.hadanal === true) {
      s.round = 0;
      delete s.hadanal;
    }
    text(' ');
    if (t.npc.lesbian >= 75) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.npc.lesbian >= 90) {
      t.fchance -= 10;
    }
    text(' ');
    if (s.masterfilth <= 19) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.npc.arousal <= -1) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.npc.arousal >= 2) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.arousal >= 4) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.arousal >= 8) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.likepussy <= 9) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.npc.likepussy >= 75) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.masterlove >= 75) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.traitnymfo >= 80) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.traitperv >= 80) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.likesadist >= 60) {
      t.fchance += 10;
    }
    text(' ');
    if (t.fchance >= 1) {
      t.npc.arousal += 1;
    }
    text(' ');
    if (t.fchance <= -15) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (s.round === 0) {
      text('  ');
      if (t.ran3 === 1) {
        text('You place yourself behind ');
        show(t.npc.girlname, '_npc.girlname');
        text(' and plow your cock deep into her pussy.');
      }
      text(' ');
      if (t.ran3 === 2) {
        text('You place yourself on the bed and start fucking ');
        show(t.npc.girlname, '_npc.girlname');
        text(' from behind after lifting her hips into position.');
      }
      text(' ');
      if (t.ran3 === 3) {
        text('You move up behind ');
        show(t.npc.girlname, '_npc.girlname');
        text(' and plow your cock deep into her pussy.');
      }
      text(' ');
      if (t.npc.virgin === true) {
        html('<br><br>');
        el('strong', {}, () => {
          text('You have taken ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' virginity!');
        });
        t.npc.likepussy += t.npc.arousal;
        if (t.npc.arousal >= 5) {
          t.npc.likepussy += 5;
        }
        if (t.npc.arousal >= 8) {
          t.npc.likepussy += 25;
          t.npc.traitperv += 5;
        }
        s.missiontake = true;
        t.npc.virgin = false;
        t.npc.pussyxp += 1;
        t.virginspec = true;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.girlid === 1) {
            text(' Nooo! Aww… Mr. Ro…. Fuuuuck…. ');
          } else if (t.npc.willpower <= 9) {
            text(' ');
            if (t.ran === 1) {
              text('Oh, ');
              show(t.npc.callname, '_npc.callname');
              text('.., I… I love your cock! ');
              if (t.npc.likesadist <= 19) {
                text('(sobbing)');
              }
            }
            text(' ');
            if (t.ran === 2) {
              text('Noooo! Awww…. Master…');
            }
            text(' ');
            if (t.ran === 3) {
              text('Ahhh. Please be careful!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Ouch! Noo… Please, be careful!');
            }
            text(' ');
            if (t.ran === 5) {
              text('Woooow…. ');
              t.npc.arousal += 5;
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('YES! Please! Fuck me harder! ');
              t.npc.arousal += 6;
            }
            text(' ');
            if (t.ran === 2) {
              text('Woooooow!!');
            }
            text(' ');
            if (t.ran === 3) {
              text('Ouch! Fuck!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Ah, Ah… Be careful!');
            }
            text(' ');
            if (t.ran === 5) {
              text('By the Moons! Fuuuuck!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text('You continue to fuck ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' from behind, moving slowly but firmly in and out of her pussy with thrusts that park themselves over her cervix.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You shift your position and manage to thrust even deeper inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(" pussy. The girl's shrieking and moaning from the sensation of having your ");
        if (s.cock >= 3) {
          text('massive');
        }
        text(' manhood plowing through her snatch over and over again.');
      }
      text(' ');
      if (t.ran === 3) {
        text('The notion of time fades away as you continue to fuck ');
        show(t.npc.girlname, '_npc.girlname');
        text(' from behind, plowing deep inside her groin with your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(' cock, which is throbbing violently from the scene playing out in front of you.');
      }
      text(' ');
      if (t.ran === 4) {
        text('Your thrusts continue to plant themselves in ');
        show(t.npc.girlname, '_npc.girlname');
        text(', whose bobbing head transfers the kinetic energy into ');
        show(t.other.girlname, '_other.girlname');
        text('. The three of you are like one organism, moving like a sailing ship through a sea of lust.');
      }
      text(' ');
      if (t.ran === 5) {
        text('You moan out loud as you continue to fuck ');
        show(t.npc.girlname, '_npc.girlname');
        text(' from behind, your thrusts and pulls causing her to jolt back and forward into ');
        show(t.other.girlnames, '_other.girlnames');
        text(' groin.');
      }
      text(' ');
    }
    text(' ');
    t.npc.tempstamina -= 1;
    text('  ');
    if (t.npc.arousal >= 12) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Suddenly, ');
        show(t.npc.girlname, '_npc.girlname');
        text(" screams out loud as she's ridden by an orgasm!");
      });
      text(' ');
      if (t.npc.orgtoday === undefined) {
        text(' ');
        t.npc.orgtoday = 0;
        text(' ');
        t.npc.orgtot = 0;
        text(' ');
      }
      text(' ');
      t.npc.orgtoday += 1;
      text(' ');
      t.npc.orgtot += 1;
      text(' ');
      if (t.npc.pussyxp <= 89) {
        t.npc.pussyxp += 1;
      }
      text(' ');
      if (t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likepussy',
          t.npc.likepussy <= 99 && t.ran <= 2,
          true,
          t.npc.likepussy,
          100,
        )
      ) {
        t.npc.likepussy += 1;
      }
      text(' ');
      t.npc.arousal = 3;
      text(' ');
    }
    text(' ');
    s.round += 1;
    text(' ');
  }
  text('  ');
  if (s.action === 6) {
    text(' ');
    t.acti = t.npc.girlid;
    text(' ');
    t.type = 6;
    text(' ');
    s.hadanal = true;
    text(' ');
    if (s.hadpussy === true) {
      s.round = 0;
      delete s.hadpussy;
    }
    text(' ');
    if (t.npc.lesbian >= 75) {
      t.fchance -= 15;
    }
    text(' ');
    if (t.npc.lesbian >= 90) {
      t.fchance -= 15;
    }
    text(' ');
    if (s.masterfilth <= 19) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.npc.arousal <= -5) {
      t.fchance -= 20;
    }
    text(' ');
    if (t.npc.arousal <= -1) {
      t.fchance -= 20;
    }
    text(' ');
    if (t.npc.arousal >= 2) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.arousal >= 4) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.arousal >= 8) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.likeanal <= 9) {
      t.fchance -= 20;
    }
    text(' ');
    if (t.npc.likeanal >= 75) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.masterlove >= 75) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.traitnymfo >= 80) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.traitperv >= 80) {
      t.fchance += 10;
    }
    text(' ');
    if (t.npc.likesadist >= 60) {
      t.fchance += 20;
    }
    text(' ');
    if (t.fchance >= 10) {
      t.npc.arousal += 1;
    }
    text(' ');
    if (t.fchance <= -5) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (s.round === 0) {
      text(' ');
      if (t.ran3 === 1) {
        text('You place yourself behind ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' and warm up her ass by pressing your thumb slowly in and out of her rectal cavity. Then, after a minute or two, you surprise ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text(' by pushing your cock into her ass in one hard thrust.');
      }
      text(' ');
      if (t.ran3 === 2) {
        text('You place yourself behind ');
        show(t.npc.girlname, '_npc.girlname');
        text(' and slowly start to churn your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(' cock into her ass.');
      }
      text(' ');
      if (t.ran3 === 3) {
        text('You move up behind ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' and start to move your cock up and down between her ass-cheeks. After 30 seconds or so, you shift your angle and press your manhood through her tight anus.',
        );
      }
      text(' ');
      if (t.npc.analvirgin === true) {
        html('<br><br>');
        el('strong', {}, () => {
          text('You have taken ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' anal virginity!');
        });
        t.npc.likeanal += t.npc.arousal;
        if (t.npc.arousal >= 5) {
          t.npc.likeanal += 5;
        }
        if (t.npc.arousal >= 8) {
          t.npc.likeanal += 25;
          t.npc.traitperv += 5;
        }
        s.missiontake = true;
        t.npc.analvirgin = false;
        t.npc.analxp += 2;
        t.analvirginspec = true;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.girlid === 1) {
            text(' Ooouch! Not th…. Awww! ');
          } else if (t.npc.willpower <= 9) {
            text(' ');
            if (t.ran === 1) {
              text('Oh, ');
              show(t.npc.callname, '_npc.callname');
              text(".., You're so fucking big! ");
              if (t.npc.likesadist <= 19) {
                text('(sobbing)');
              }
            }
            text(' ');
            if (t.ran === 2) {
              text('Noooo! Awww….');
            }
            text(' ');
            if (t.ran === 3) {
              text('Aww… Pleae be careful!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Shiiit! (scared eyes)');
            }
            text(' ');
            if (t.ran === 5) {
              text('Nooo! Oww! ');
              t.npc.arousal += 1;
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('Fuuuck! ');
              t.npc.arousal -= 2;
            }
            text(' ');
            if (t.ran === 2) {
              text('Moons! Je….aww!');
            }
            text(' ');
            if (t.ran === 3) {
              text('Ouch! Fuck!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Ah, noo! Be fucking careful now, okay!');
            }
            text(' ');
            if (t.ran === 5) {
              text('By the Moons! Ouch! Fuuuuck!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text('You continue to fuck ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' ass with deep thrusts while holding her hips in an up bent position. ');
        if (t.npc.analxp <= 19) {
          text('Her ass is deliciously tight and you make sure to savor every part of this special moment.');
        }
      }
      text(' ');
      if (t.ran === 2) {
        text('You shift position and impale ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' ass from a completely different angle, causing her to moan out loud as new parts of her rectal cavity are getting expanded by your ',
        );
        if (s.cock >= 3) {
          text('massive');
        }
        text(' hardon.');
      }
      text(' ');
      if (t.ran === 3) {
        text('You spread ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' legs apart, causing her hips to move down a couple of inches. This gives you a better angle to impale her ass from above - and the next 100 thrusts or so hit her even deeper than before, flushing her with a new set of depraved, corruption-inducing sensations. ',
        );
        t.cor = true;
      }
      text(' ');
      if (t.ran === 4) {
        text('You continue to penetrate ');
        show(t.npc.girlnames, '_npc.girlnames');
        html(
          ' ass, playing with her convulsing anus by pulling out your cock and inserting it again, just to make her <em>' +
            'feel it</em> as much as possible.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text('You continue to fuck ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' with determined thrusts that park your manhood deep inside her intestines.  <br><br><strong>' +
            'You:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text('! Your ass is so fucking nice!');
          }
          text(' ');
          if (t.ran === 2) {
            text('Bend your hips up. You can do better! I want to be inside you!');
          }
          text(' ');
          if (t.ran === 3) {
            text('Fuuck! What a nice piece of ass!');
          }
          text(' ');
          if (t.ran === 4) {
            text("You're suck a lucky girl today, ");
            show(t.npc.girlname, '_npc.girlname');
            text('. Getting your ass rammed like this. You love it, don’t you??');
          }
          text(' ');
          if (t.ran === 5) {
            text('Wooow! Fucking Moons I love this ass!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.cor === true && t.ran2 <= 2 && t.npc.likesadist <= 39 && t.npc.arousal >= -2) {
      html('<br><br>');
      show(t.npc.girlnames, '_npc.girlnames');
      html(' <strong>Corruption (+1)</strong> has increased! ');
      t.npc.likesadist += 1;
      text(' ');
    }
    text('  ');
    if (t.npc.arousal >= 13) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Suddenly, ');
        show(t.npc.girlname, '_npc.girlname');
        text(" screams out loud as she's ridden by an orgasm!");
      });
      text(' ');
      if (t.npc.orgtoday === undefined) {
        text(' ');
        t.npc.orgtoday = 0;
        text(' ');
        t.npc.orgtot = 0;
        text(' ');
      }
      text(' ');
      t.npc.orgtoday += 1;
      text(' ');
      t.npc.orgtot += 1;
      text(' ');
      if (t.npc.analxp <= 89) {
        t.npc.analxp += 1;
      }
      text(' ');
      if (t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likeanal',
          t.npc.likeanal <= 99 && t.ran <= 2,
          true,
          t.npc.likeanal,
          100,
        )
      ) {
        t.npc.likeanal += 1;
      }
      text(' ');
      t.npc.arousal = 3;
      text(' ');
    }
    text(' ');
    t.npc.tempstamina -= 1;
    text(' ');
    s.round += 1;
    text(' ');
  }
  text('  ');
  if (s.action === 7) {
    text(' ');
    t.acti = t.other.girlid;
    text(' ');
    t.type = 5;
    text(' ');
    if (s.hadanal === true) {
      s.round = 0;
      delete s.hadanal;
    }
    text(' ');
    if (t.other.lesbian >= 75) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.other.lesbian >= 90) {
      t.fchance -= 10;
    }
    text(' ');
    if (s.masterfilth <= 19) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.other.arousal <= -1) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.other.arousal >= 2) {
      t.fchance += 10;
    }
    text(' ');
    if (t.other.arousal >= 4) {
      t.fchance += 10;
    }
    text(' ');
    if (t.other.arousal >= 8) {
      t.fchance += 10;
    }
    text(' ');
    if (t.other.likepussy <= 9) {
      t.fchance -= 10;
    }
    text(' ');
    if (t.other.likepussy >= 75) {
      t.fchance += 10;
    }
    text(' ');
    if (t.other.masterlove >= 75) {
      t.fchance += 10;
    }
    text(' ');
    if (t.other.traitnymfo >= 80) {
      t.fchance += 10;
    }
    text(' ');
    if (t.other.traitperv >= 80) {
      t.fchance += 10;
    }
    text(' ');
    if (t.other.likesadist >= 60) {
      t.fchance += 10;
    }
    text(' ');
    if (t.fchance >= 1) {
      t.other.arousal += 1;
    }
    text(' ');
    if (t.fchance <= -15) {
      t.other.arousal -= 1;
    }
    text(' ');
    if (s.round === 0) {
      text(' ');
      if (t.ran3 === 1) {
        text('You place yourself behind ');
        show(t.other.girlname, '_other.girlname');
        text(' and plow your cock deep into her pussy.');
      }
      text(' ');
      if (t.ran3 === 2) {
        text('You climb up behind ');
        show(t.other.girlname, '_other.girlname');
        text(', rub your cock between her ass-cheeks for a couple of seconds and then push the ');
        if (s.cock >= 3) {
          text('huge');
        }
        text(' thing deep into her womb.');
      }
      text(' ');
      if (t.ran3 === 3) {
        show(t.other.girlname, '_other.girlname');
        text(
          ' utters a surprised moan as you sneak up behind the two girls and press your cock deep into her womb, without giving any heads up.',
        );
      }
      text(' ');
      if (t.other.virgin === true) {
        html('<br><br>');
        el('strong', {}, () => {
          text('You have just taken ');
          show(t.other.girlnames, '_other.girlnames');
          text(' virginity!');
        });
        t.other.likepussy += t.npc.arousal;
        if (t.other.arousal >= 5) {
          t.other.likepussy += 5;
        }
        if (t.other.arousal >= 8) {
          t.other.likepussy += 25;
          t.other.traitperv += 5;
        }
        s.missiontake = true;
        t.other.virgin = false;
        t.other.pussyxp += 1;
        t.virginspec = true;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.girlid === 1) {
            text(' Mooooons! Nooo! Fu…. ');
          } else if (t.other.willpower <= 9) {
            text(' ');
            if (t.ran === 1) {
              text('Awww!!! ');
              show(t.other.callname, '_other.callname');
              text('! ');
              if (t.other.likesadist <= 39) {
                text('What are you doing?');
              }
            }
            text(' ');
            if (t.ran === 2) {
              text('Aw, please! Please, be careful!');
            }
            text(' ');
            if (t.ran === 3) {
              text('Fuuuu! Please ');
              show(t.other.callname, '_other.callname');
              text(', be careful.');
            }
            text(' ');
            if (t.ran === 4) {
              text('OUCH! Oh… ');
              show(t.other.callname, '_other.callname');
              text(', I… I love your cock!');
            }
            text(' ');
            if (t.ran === 5) {
              text('Awwww!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('What the f….!');
            }
            text(' ');
            if (t.ran === 2) {
              text('Ouch! Please, be careful now, okay? Aww…');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Loud shriek) Fuuuuck!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Wh…. Nooo! Fuck!');
            }
            text(' ');
            if (t.ran === 5) {
              text('OUCH! Be fucking careful now, okay?');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text('You continue to fuck ');
        show(t.other.girlname, '_other.girlname');
        text(
          ' from behind, using deep and thorough thrusts that leave every part of her womb filled with throbbing man-flesh.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You continue to move in and out of ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy, appreciating every fiber of her warm body as it embraces your shaft.');
      }
      text(' ');
      if (t.ran === 3) {
        text('Another ten minutes or so pass quickly as you continue to fuck ');
        show(t.other.girlname, '_other.girlname');
        text(' from behind.');
      }
      text(' ');
      if (t.ran === 4) {
        text("It's hard to keep yourself quiet as you continue to move in and out of ");
        show(t.other.girlnames, '_other.girlnames');
        text(
          " pussy, which embraces your shaft with an irresistible warmth that's beckoning you to fill her up with manjuice. ",
        );
        s.fuckcount -= 1;
      }
      text(' ');
      if (t.ran === 5) {
        text("You can't keep yourself from increasing the intensity while pounding ");
        show(t.other.girlnames, '_other.girlnames');
        text(
          " sweat-covered body – it's too damn sexy and every fiber of your body wants to fill it with manjuice - as quickly as possible. ",
        );
        t.npc.pussywear += 1;
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('You like when I fuck you this hard, ');
            show(t.other.girlname, '_other.girlname');
            text('?');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("I'm gonna pound you so hard, ");
            show(t.other.girlname, '_other.girlname');
            text('! This pussy is mine!');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Your fucking pussy is mine!');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Oh yeah! Feel my hardon! I'm gonna pound you senseless!");
          }
          text(' ');
          if (t.ran2 === 5) {
            text('You like this? You like it when I fuck you like a sex slave? I know you do!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.other.arousal >= 12) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Suddenly, ');
        show(t.other.girlname, '_other.girlname');
        text(" screams out loud as she's ridden by an orgasm!");
      });
      text(' ');
      if (t.other.orgtoday === undefined) {
        text(' ');
        t.other.orgtoday = 0;
        text(' ');
        t.other.orgtot = 0;
        text(' ');
      }
      text(' ');
      t.other.orgtoday += 1;
      text(' ');
      t.other.orgtot += 1;
      text(' ');
      if (t.other.pussyxp <= 89) {
        t.other.pussyxp += 1;
      }
      text(' ');
      if (t.other.masterlove <= 59) {
        t.other.masterlove += 1;
      }
      text(' ');
      t.other.happiness += 1;
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.other,
          'likepussy',
          t.other.likepussy <= 99 && t.ran <= 2,
          true,
          t.other.likepussy,
          100,
        )
      ) {
        t.other.likepussy += 1;
      }
      text(' ');
      t.other.arousal = 3;
      text(' ');
    }
    text(' ');
    if (t.ran2 <= 2) {
      t.other.pussywear += 1;
    }
    text('  ');
    if (t.ran3 <= 2) {
      t.other.tempstamina -= 1;
      text(' ');
      t.other.pussywear += 1;
      text(' ');
    }
    text(' ');
    s.round += 1;
    text(' ');
  }
  text('  ');
  if (s.action === 8) {
    text(' ');
    t.acti = t.other.girlid;
    text(' ');
    t.type = 6;
    text(' ');
    if (s.round === 0) {
      text(' ');
      if (t.ran3 === 1) {
        text('You climb up behind ');
        show(t.other.girlname, '_other.girlname');
        text(', grab her hips firmly and push your manhood in between her ass-cheeks. Her butt swallows the ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(
          " shaft with a surprising hunger, but the action sends a shiver through the girl's body, a shiver strong enough for even ",
        );
        show(t.npc.girlname, '_npc.girlname');
        text(' to feel it.');
      }
      text(' ');
      if (t.ran3 === 2) {
        text('You place yourself behind ');
        show(t.other.girlname, '_other.girlname');
        text(
          ' and press your cock slowly in between her outstretched ass-cheeks. She utters a shriek of surprise due to being fully focused on pleasuring ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text('.');
      }
      text(' ');
      if (t.ran3 === 3) {
        text('You warm up ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' ass with your thumb for a minute or two before piercing it with your throbbing shaft in one quick, thorough push.',
        );
      }
      text(' ');
      if (t.other.analvirgin === true) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(' has just lost her anal virginity!');
        });
        s.missiontake = true;
        t.analvirginspec = true;
        t.other.analvirgin = false;
        t.other.analxp += 1;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.girlid === 1) {
            text(' Nooo!!! That hurts! ');
          } else if (t.other.willpower <= 9) {
            text(' ');
            if (t.ran === 1) {
              text('Please, ');
              show(t.other.callname, '_other.callname');
              text('! ');
              if (t.other.likesadist <= 39) {
                text('Take it easy!');
              }
            }
            text(' ');
            if (t.ran === 2) {
              text('Oooooh! Fuu….');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Panting and sobbing) Y… You like my ass, ');
              show(t.other.callname, '_other.callname');
              text("? It's… It's yours!");
            }
            text(' ');
            if (t.ran === 4) {
              text('OUCH!');
            }
            text(' ');
            if (t.ran === 5) {
              text('(Loud shriek)');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('What the! Fuck!');
            }
            text(' ');
            if (t.ran === 2) {
              text('Ouch! Please, be careful now, okay?');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Loud shriek) That fucking hurts!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Wh…. Nooo!');
            }
            text(' ');
            if (t.ran === 5) {
              text('OUCH! ');
              if (t.other.likesadist <= 29) {
                text('Not there!!');
              }
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text('You continue pushing your cock in and out of ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' ass using slow,  careful motions – partly to spare her from pain but mostly to savor this moment for as long as you possibly can.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You continue fucking ');
        show(t.other.girlname, '_other.girlname');
        text(
          " with careful thrusts. Your thrusts are deep, however, and you get to experience her ass' every part as you move in and out of her in a slow, monotonous spree that lasts for at least ten minutes.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You lose yourself in the steaming, hot union between you, ');
        show(t.other.girlname, '_other.girlname');
        text(' and ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ". It's like time doesn’t exist – it's just three naked bodies floating around in an endless space, held together by the squeezing sensation of ",
        );
        show(t.other.girlnames, '_other.girlnames');
        text(' tight rectal cavity.');
      }
      text(' ');
      if (t.ran === 4) {
        text('You continue moving your cock in and out of ');
        show(t.other.girlnames, '_other.girlnames');
        text(' ass with determined thrusts, greatly enjoying how her ');
        if (t.other.age <= 19) {
          text('young');
        }
        text(' anus squeezes your shaft.');
      }
      text(' ');
      if (t.ran === 5) {
        text('You ramp up your intensity as you continue to fuck ');
        show(t.other.girlname, '_other.girlname');
        html(
          ", your hips slamming loudly against the girl's ass with each thrust, that also pushes your shaft unnaturally deep inside her. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist <= 39 && t.npc.analxp <= 79) {
            text(' ');
            if (t.ran2 === 1) {
              text('Ouch! That hurts!');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Ouff!');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('(Painful shriek)');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('IIeee!');
            }
            text(' ');
            if (t.ran2 === 5) {
              text('OUCH!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran2 === 1) {
              text('(Moaning)');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('oooh!');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Oooh, wow!!');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('Ouch…');
            }
            text(' ');
            if (t.ran2 === 5) {
              text('Mmmmh!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.other.arousal >= 13) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Suddenly, ');
        show(t.other.girlname, '_other.girlname');
        text(" screams out loud as she's ridden by an orgasm!");
      });
      text(' ');
      if (t.other.orgtoday === undefined) {
        text(' ');
        t.other.orgtoday = 0;
        text(' ');
        t.other.orgtot = 0;
        text(' ');
      }
      text(' ');
      t.other.orgtoday += 1;
      text(' ');
      t.other.orgtot += 1;
      text(' ');
      if (t.other.analxp <= 89) {
        t.other.analxp += 1;
      }
      text(' ');
      if (t.other.masterlove <= 59) {
        t.other.masterlove += 1;
      }
      text(' ');
      t.other.happiness += 1;
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.other,
          'likeanal',
          t.other.likeanal <= 99 && t.ran <= 2,
          true,
          t.other.likeanal,
          100,
        )
      ) {
        t.other.likeanal += 1;
      }
      text(' ');
      t.other.arousal = 3;
      text(' ');
    }
    text(' ');
    if (t.ran >= 4) {
      t.other.analwear += 1;
    }
    text(' ');
    t.other.tempstamina -= 1;
    text(' ');
    s.round += 1;
    text(' ');
  }
  text('  ');
  if (s.action === 9) {
    text(' ');
    if (t.skillroll2 <= 50) {
      text(' ');
      t.acti = t.npc.girlid;
      text(' ');
      t.type = 9;
      text(' ');
    } else {
      text(' ');
      t.acti = t.other.girlid;
      text(' ');
      t.type = 9;
      text(' ');
    }
    text(' ');
    t.chance1 -= random(1, 60);
    text(' ');
    t.chance2 -= random(1, 60);
    text(' ');
    if (t.chance1 >= 30 && t.npc.arousal <= 9 && t.ran >= 3) {
      t.npc.arousal += 1;
    }
    text(' ');
    if (t.chance1 <= -5) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (t.chance2 >= 30 && t.other.arousal <= 9 && t.ran <= 3) {
      t.other.arousal += 1;
    }
    text(' ');
    if (t.chance2 <= -5) {
      t.other.arousal -= 1;
    }
    text(' ');
    if (s.dblowround === 0) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          if (s.cock >= 3) {
            text('Alright ladies. Time to focus on "the monster" – he wants some attention!');
          } else {
            text('Alright! I want a blowjob, from the both of you. Get over here.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('Time to give me a blowjob! Get over here.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Alright! Now you ladies are gonna blow my cock. And I want you to mean it! ');
          if (t.npc.lesbian >= 70 && t.other.lesbian >= 70) {
            text("I know you're real cunt-lickers. I want you to show me that passion!");
          }
        }
        text(' ');
        if (t.ran === 4) {
          text('Alright, time for a blowjob! Get over here, please.');
        }
        text(' ');
        if (t.ran === 5) {
          if (s.cock >= 3) {
            text(
              "Okay, time to give my shaft some attention. See if you can deepthroat it (laughter). Who'll do it first?",
            );
          } else {
            text('I think the both of you need some cock right now. Get over here and open those pretty mouths!');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br> The two girls position themselves on the floor right next to your bed. <br><br>');
      if (t.npc.arousal >= 8) {
        text(' And ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' dives straight into the musky softness of your groin, obviously eager to share this special moment with ',
        );
        show(t.other.girlname, '_other.girlname');
        text(". In fact, she's almost trembling from arousal. ");
      } else if (t.npc.arousal >= 4) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(' goes down on her knees and looks up at your with eager eyes.  <br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(' ');
            if (s.cock >= 3 && t.npc.masterlove >= 75) {
              text("Mmh… I love the monster. He's my sweetheart.");
            } else {
              text("(Smiles) Okay! We'll not let you down, Sir.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text('Sure thing! (Smiles) (Whisper) ');
            show(t.other.girlname, '_other.girlname');
            text(". Focus on his ball-sack. I'll start at the top. ");
            t.answer = 1;
          }
          text(' ');
          if (t.ran === 3) {
            show(t.other.girlname, '_other.girlname');
            text(', you wanna start with his ball-sack?');
          }
          text(' ');
          if (t.ran === 4) {
            text(' ');
            if (t.michad === true) {
              text('(Whisper) ');
              show(t.other.girlname, '_other.girlname');
              text(". Let's do that swirling tongue thing the witch mother taught us!");
              t.answer = 2;
              text(' ');
            } else {
              text("Oh, you're saying please? What a gentleman you are (smiles).");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            text('Alright, ');
            show(t.other.girlname, '_other.girlname');
            text(". (Faint voice) I'll start with his manhood. Lick his balls. He'll cum in no time.");
            t.answer = 3;
          }
          text(' ');
        });
        text(' ');
      } else if (t.npc.arousal >= 1) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' closes her eyes and starts rubbing your ball-sack, smiling faintly at ');
        show(t.other.girlname, '_other.girlname');
        text(' as her friend joins her from the other side. ');
      } else if (t.npc.arousal >= -2) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " goes down without hesitation but has her eyes shut. The girl's mind is obviously somewhere else right now.  ",
        );
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grabs your ball-sack with trembling hands. She doesn’t look particularly aroused right now. ');
      }
      html('<br><br>');
      if (t.other.arousal >= 8) {
        text(' ');
        if (t.answer >= 1) {
          text(' ');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.answer === 1) {
              text('(Aroused voice) Sure. But leave something for me, honey.');
            }
            text(' ');
            if (t.answer === 2) {
              text("(Aroused voice) But that'll make him cum in like two seconds? ");
              if (t.other.willpower >= 1) {
                text("(Whipser) Maybe that's a good thing, haha!");
              }
            }
            text(' ');
            if (t.answer === 3) {
              text('(Suggestive smile) Sounds good, honey.');
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (t.npc.arousal >= 4) {
            show(t.other.girlname, '_other.girlname');
            text(" is also looking very excited, throwing herself over your manhood like there's no tomorrow.");
          } else {
            show(t.other.girlname, '_other.girlname');
            text(
              ' on the other hand dives wholeheartedly into the warmness of your groin and wraps her lips around your throbbing shaft.',
            );
          }
          text(' ');
        }
        text(' ');
      } else if (t.other.arousal >= 4) {
        text(' ');
        if (t.answer >= 1) {
          text(' ');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.answer === 1) {
              text('Sounds good, honey. Make that tongue of yours swirl.');
            }
            text(' ');
            if (t.answer === 2) {
              text("Alright. (Whisper) I hope he's ready for it.");
            }
            text(' ');
            if (t.answer === 3) {
              text('I like the sound of that. Tell me when you wanna shift.');
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (t.npc.arousal >= 4) {
            show(t.other.girlname, '_other.girlname');
            text(
              ' is also looking very aroused, either from the thought of blowing your cock or from doing this together with her friend.',
            );
          } else {
            show(t.other.girlname, '_other.girlname');
            text(
              " is definitely looking more eager than her friend, almost throwing herself over your shaft just seconds after you've commanded them to kneel in front of you.",
            );
          }
          text(' ');
        }
        text(' ');
      } else if (t.other.arousal >= 1) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(
          ' looks up at you with a smile on her face and starts swirling her tongue all over your throbbing manhood. ',
        );
      } else if (t.other.arousal >= -2) {
        text(' ');
        if (t.npc.arousal >= 4) {
          show(t.other.girlname, '_other.girlname');
          html(
            ' is not looking very aroused, however, seeming relieved that her friend is willing to do most of the <em>' +
              'hard</em> work.',
          );
        } else {
          show(t.other.girlname, '_other.girlname');
          text(" sighs out loud, obviously not very excited about what's about to happen");
          if (t.npc.arousal <= 0) {
            text(' - a feeling she shares with her friend');
          }
          text('.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.answer >= 1) {
          text(' ');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.answer === 1) {
              text('(Sigh) Yeah, please. You can do all the hard work. ');
            }
            text(' ');
            if (t.answer === 2) {
              text('(Whisper) Good. We have to make him cum right away so we can dive back into… better stuff.');
            }
            text(' ');
            if (t.answer === 3) {
              text('Sounds good. ');
              if (t.other.willpower >= 5) {
                text('(Whisper) Do me a favor and make him cum as quickly as possible');
              } else {
                text('We have to… satisfy our Master and make him fill our mouths… As quickly as possible');
              }
              text('.');
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (t.npc.arousal >= 4) {
            show(t.other.girlname, '_other.girlname');
            text(
              ' seems to be on the other side of the spectrum – looking neither aroused nor excited about what is about to happen.',
            );
          } else {
            show(t.other.girlname, '_other.girlname');
            text(' sights out loud, looking very unexcited about having to blow your hardon. ');
          }
          if (t.other.willpower <= 4) {
            text('Her obedient words tell a completely different story, however:');
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.other.willpower >= 5) {
              text(' ');
              if (t.ran3 === 1) {
                text('You want us to make you cum? I really hope so!');
              }
              text(' ');
              if (t.ran3 === 2) {
                text("Alright, let's get this show over with.");
              }
              text(' ');
              if (t.ran3 === 3) {
                text('Almost there, ');
                show(t.npc.girlname, '_npc.girlname');
                text('. Just a few more minutes.');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran3 === 1) {
                text('I love your manhood, ');
                show(t.other.callname, '_other.callname');
                text('.');
              }
              text(' ');
              if (t.ran3 === 2) {
                text("I… I hope you'll be satisfied by my mouth, ");
                show(t.other.callname, '_other.callname');
                text('. I love… blowing your cock.');
              }
              text(' ');
              if (t.ran3 === 3) {
                text("We're gonna make you cum. And… Please, ");
                show(t.other.callname, '_other.callname');
                text("… C… Can I have your cum when you're finished? You know I wanna be a good girl.");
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
    }
    text(' ');
    if (s.dblowround >= 1) {
      text('  ');
      if (t.ran === 1) {
        text(
          'The girls continue working your hardon for another five minutes, slurping and kissing it gently as your arousal grows.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'The two girls continue their chore – working your manhood with their mouths, hands and tongues, while you try your best to steer them away from causing any discomfort.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'The girls continue working your cock with their mouths. The scene has quickly turned sloppy, with spit and other bodily fluids clinging from your shaft and spilling over their breasts. ',
        );
        t.npc.hygiene -= 1;
        t.other.hygiene -= 1;
      }
      text(' ');
      if (t.ran >= 4) {
        text('Another five minutes pass as the two girls continue working your cock with their mouths and tongues.');
      }
      html('<br><br>');
      if (t.npc.arousal >= 8) {
        text(' ');
        if (t.ran3 === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(' does it with a pleasant eagerness, obviously enjoying herself.');
        }
        text(' ');
        if (t.ran3 === 2) {
          text("There's no question ");
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' enjoys this moment – her eyes are constantly fixed at yours, while her tongue and lips do their magic on your manhood',
          );
          if (t.npc.oralxp <= 19) {
            text(' - even if her oral skills still leave some things to be desired');
          }
          text('. ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.npc.oralxp >= 60) {
            text(' The combination of ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              " arousal and oral skills are almost too much – she throws herself over your shaft's head whenever the moment appears, pushing you dangerously close to an uncontrolled ejaculation. ",
            );
            s.fuckcount -= 1;
          } else {
            show(t.npc.girlname, '_npc.girlname');
            text(
              " throws herself over your shaft's head whenever she gets the chance, pushing you dangerously close to an uncontrolled ejaculation.",
            );
          }
        }
        text(' ');
      } else if (t.npc.arousal >= 4) {
        text(' ');
        if (t.ran3 === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' smiles at you while shifting between your ball-sack and your shaft, looking very pleased and aroused. ',
          );
        }
        text(' ');
        if (t.ran3 >= 2) {
          if (t.npc.oralxp >= 60) {
            show(t.npc.girlname, '_npc.girlname');
            text(
              ' oral skills are almost dangerously close to bring you to ejaculation, and you have to hold her head back several times in order to avoid an end to this very pleasant moment. ',
            );
            s.fuckcount -= 1;
          } else {
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              " focus shifts between your cock's underside and your ball-sack, which she works with genuine devotion, even if she's pretty far from a personal climax at the moment.",
            );
          }
        }
        text(' ');
      } else if (t.npc.arousal >= 0) {
        text(' ');
        if (t.ran3 === 1) {
          show(t.npc.girlname, '_npc.girlname');
          html(' does a relatively good performance but lacks the <em>spirit</em> to make it truly magical.');
        }
        text(' ');
        if (t.ran3 === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' performs well, even if her mind sometimes seems to be drifting away elsewhere.');
        }
        text(' ');
        if (t.ran3 === 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' does a decent performance, slurping and licking your shaft with a devotion that swings between being truly aroused to more chore-like. ',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.oralxp >= 60) {
          text('Even if ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            " seems to occasionally enjoy herself, the girl's oral skills make up for any lack in devotion she might show as she's slurping and licking your manhood, shifting positions casually with ",
          );
          show(t.other.girlname, '_other.girlname');
          text('.');
        } else {
          text('Even if ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' throws you an occasional smile and utters a moan of excitement, she seems to be a bit distant as she works your manhood, mostly preferring licking its sides while ',
          );
          show(t.other.girlname, '_other.girlname');
          text(' has it inside her mouth.');
        }
        text(' ');
      }
      html('<br><br>');
      if (t.other.arousal >= 8) {
        text(' ');
        if (t.ran3 === 1) {
          text(' ');
          show(t.other.girlname, '_other.girlname');
          text(' ');
          if (t.npc.arousal >= 4) {
            text('also');
          }
          text(
            ' looks tremendously aroused by the situation and does her best to please you, working in unison with her friend. ',
          );
        }
        text(' ');
        if (t.ran3 === 2) {
          show(t.other.girlname, '_other.girlname');
          text(' moves her lips diligently up and down your shaft, ');
          if (t.npc.arousal >= 4) {
            text('also');
          }
          text(' being very excited over the situation. ');
        }
        text(' ');
        if (t.ran3 === 3) {
          show(t.other.girlname, '_other.girlname');
          text(", who's ");
          if (t.npc.arousal >= 4) {
            text('also');
          }
          text(
            ' looking very excited, seems to be enjoying working your manhood from below by sucking your ball-sack and moving her lips around the root of your penis. ',
          );
        }
        text(' ');
      } else if (t.other.arousal >= 4) {
        text(' ');
        if (t.ran3 === 1) {
          show(t.other.girlname, '_other.girlname');
          text(' works your penis with sincere diligence, doing her best to give you a satisfying experience. ');
        }
        text(' ');
        if (t.ran3 === 2) {
          text("There's no question ");
          show(t.other.girlname, '_other.girlname');
          text(' is ');
          if (t.npc.arousal >= 4) {
            text('also');
          }
          text(
            " enjoying herself, uttering loud moans and touching her friend's pussy, breasts and belly with one of her hands.",
          );
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.other.oralxp >= 70) {
            show(t.other.girlname, '_other.girlname');
            text(
              " works your penishead with a skill that's almost too good – you have to hold the girl's head back in order not to cum prematurely. In either case, it's a very nice experience.",
            );
          } else {
            show(t.other.girlnames, '_other.girlnames');
            text(' main focus is on your cock-head, which she works with an uttermost diligence and craving appetite.');
          }
        }
        text(' ');
      } else if (t.other.arousal >= 0) {
        text(' ');
        if (t.ran3 === 1) {
          show(t.other.girlname, '_other.girlname');
          text(
            ' seems a bit distant but does a pretty good job at maintaining your hardon, her wet lips stroking the sides of your penis like a soft brush.',
          );
        }
        text(' ');
        if (t.ran3 >= 2) {
          text('While ');
          show(t.other.girlname, '_other.girlname');
          text(' throws you an occasional aroused glance, she seems far away from a personal climax right now. ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.other.oralxp >= 60) {
          text("It's clear that ");
          show(t.other.girlname, '_other.girlname');
          text(
            ' isn’t enjoying herself. The girls skills are however more than enough to make up for that lacking excitement as she gobbles your penis and strokes her soft tongue along the sides of its head.',
          );
        } else {
          show(t.other.girlname, '_other.girlname');
          html(
            ' is not enjoying herself very much and has to <em>really</em>' +
              ' concentrate on pushing through this rather unpleasant moment.',
          );
        }
        text(' ');
      }
      text('  ');
      if (
        t.npc.arousal >= 5 &&
        t.other.arousal <= 1 &&
        t.ran >= 4 &&
        t.npc.likesadist >= 20 &&
        (t.other.lesbian >= 10 || t.other.likesadist >= 10)
      ) {
        html('<br><br><strong>(Corruption/Lesbian effect)</strong> ');
        if (t.ran4 === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(' uses her hands to stimulate ');
          show(t.other.girlnames, '_other.girlnames');
          html(' pussy, which succeeds in increasing her <strong>Arousal (+1)!</strong>');
        }
        text(' ');
        if (t.ran4 >= 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' moves her hand down in between ');
          show(t.other.girlnames, '_other.girlnames');
          html(' legs, which succeeds in increasing her <strong>Arousal (+1)</strong>.');
        }
        text(' ');
        t.other.arousal += 1;
        text(' ');
      }
      text('  ');
      if (
        t.other.arousal >= 5 &&
        t.npc.arousal <= 1 &&
        t.ran <= 2 &&
        t.other.likesadist >= 20 &&
        (t.npc.lesbian >= 10 || t.npc.likesadist >= 10)
      ) {
        html('<br><br><strong>(Corruption/Lesbian effect)</strong> ');
        if (t.ran4 === 1) {
          show(t.other.girlname, '_other.girlname');
          text(' notices ');
          show(t.npc.girlnames, '_npc.girlnames');
          html(
            " lacking excitement and moves her hand down in between her legs, which successfully increases her friend's <strong>" +
              'Arousal (+1)</strong>.',
          );
        }
        text(' ');
        if (t.ran4 >= 2) {
          show(t.other.girlname, '_other.girlname');
          html(' tries her best, and succeeds, to stimulate <strong>(Arousal +1)</strong> ');
          show(t.npc.girlname, '_npc.girlname');
          text(' with her hands.');
        }
        text(' ');
        t.npc.arousal += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.dblowround >= 1) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'oralxp',
          t.ran === 1 && t.npc.oralxp <= 99 && t.chance1 >= 5 && t.ran3 === 1,
          true,
          t.npc.oralxp,
          100,
        )
      ) {
        html('<br><br>');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' <strong>Oral skill (+1)</strong> has increased!');
        t.npc.oralxp += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likesadist',
          t.ran === 3 && t.npc.likesadist <= 49 && t.chance1 >= 5 && t.ran3 === 1,
          true,
          t.npc.likesadist,
          50,
        )
      ) {
        html('<br><br>');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' <strong>Corruption (+1)</strong> has increased!');
        t.npc.likesadist += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.other,
          'oralxp',
          t.ran === 2 && t.other.oralxp <= 99 && t.chance2 >= 5 && t.ran3 === 1,
          true,
          t.other.oralxp,
          100,
        )
      ) {
        html('<br><br>');
        show(t.other.girlnames, '_other.girlnames');
        html(' <strong>Oral skill (+1)</strong> has increased!');
        t.other.oralxp += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.other,
          'likesadist',
          t.ran === 4 && t.other.likesadist <= 49 && t.chance2 >= 5 && t.ran3 === 2,
          true,
          t.other.likesadist,
          50,
        )
      ) {
        html('<br><br>');
        show(t.other.girlnames, '_other.girlnames');
        html(' <strong>Corruption (+1)</strong> has increased!');
        t.other.likesadist += 1;
      }
      text(' ');
    }
    text(' ');
    s.dblowround += 1;
    text(' ');
    s.fuckcount -= 1;
    text(' ');
    if (s.fuckcount <= 0) {
      s.dblowactive = true;
    }
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
  }
  text('  ');
  if (s.action === 20) {
    text(' ');
    t.type = 5;
    text(' ');
    t.acti = t.npc.girlid;
    text('  ');
    if (t.ran3 === 1) {
      if (s.load >= 2) {
        text('You drop a massive load inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' womb. The sheer amount of jizm is quickly expelled and paints her inner thighs in a wet carpet of manjuices.',
        );
      } else {
        text('You grab hold of ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' hips and place your load deep inside her womb.');
      }
    }
    text(' ');
    if (t.ran3 === 2) {
      if (s.load >= 2) {
        text('You eject a huge load of spunk inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          " womb, which isn't large enough to hold it all. As you pull out, a curtain of glistering semen starts to trickle down her inner thighs, soiling the bedsheets below. ",
        );
      } else {
        text('You lean over ');
        show(t.npc.girlname, '_npc.girlname');
        text(' and hold her in a firm grip as your spunk is ejected into her womb in three consecutive squirts.');
      }
    }
    text(' ');
    if (t.ran3 === 3) {
      if (s.load >= 2) {
        text('You park your manhood deep inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' womb and fill it to the brim with seven large squirts. The moment you pull out, the semen starts to flow down between her pussy lips and onto the bedsheets beneath her. ',
        );
      } else {
        text('You utter a loud cry of relief as your throbbing manhood starts to fill ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' womb with hot manjuice. You pull out after a couple of seconds and lean against the foot of the bed with sweat streaming down your face.',
        );
      }
    }
    html('<br><br>');
    if (t.npc.arousal >= 3 && t.npc.lesbian <= 79) {
      text(' ');
      if (t.ran4 === 1) {
        text('The girl responds with a tirade of lustful moans, obviously enjoying taking your jizm.');
      }
      text(' ');
      if (t.ran4 === 2) {
        text('The girl looks up at you with a smile, her face covered in ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy-juices. She obviously enjoyed getting creampied. ');
      }
      text(' ');
      if (t.ran4 === 3) {
        text('The girl laughs and utters a lustful moan, obviously enjoying getting filled by you. ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran4 === 1) {
        text('The girl continues working ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy without commenting what just happened.');
      }
      text(' ');
      if (t.ran4 === 2) {
        text('The girl is more focused on ');
        show(t.other.girlname, '_other.girlname');
        text(' and doesn’t react to what just happened.');
      }
      text(' ');
      if (t.ran4 === 3) {
        text('The girl makes no notion of what just happened, being obviously more focused on ');
        show(t.other.girlname, '_other.girlname');
        text('.');
      }
      text(' ');
      if (t.npc.arousal <= -2) {
        text("Although you suspect she's probably glad that part of the threesome is over.");
      }
      text(' ');
    }
    text(' ');
    if (s.load >= 2) {
      t.npc.hygiene -= 5;
    }
    text(' ');
    t.npc.cumpussy += 1;
    text(' ');
    t.npc.seload += 1;
    text(' ');
    if (s.load >= 3) {
      t.npc.seload += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.action === 21) {
    text(' ');
    t.type = 6;
    text(' ');
    t.acti = t.npc.girlid;
    text(' ');
    if (t.ran3 === 1) {
      if (s.load >= 2) {
        text('You dump a massive load inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' ass, which is not big enough to hold all of it – as you pull out, a stream of oozing jizm streams down over her pussy-lips, also soiling the bedsheets below her.',
        );
      } else {
        text('You utter a loud cry of relief and dump your load inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' ass in three large squirts.');
      }
    }
    text(' ');
    if (t.ran3 >= 2) {
      if (s.load >= 2) {
        text('You dump a huge load inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' ass, which is quickly filled with an unnatural amount of hot manjuice. As you pull out a few second later, the oozing jizm begins to stream down her thighs, soiling everything – the girl, her pussy and your bedsheets.',
        );
      } else {
        text('You push yourself inside ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' one last time and dump your load deep inside her intestines. It takes almost a minute before you pull out, leaving a small string of bodily fluids over her asscheeks.',
        );
      }
    }
    html('<br><br>');
    if (t.npc.arousal >= 3) {
      text(' ');
      t.npc.arousal += 1;
      text(' ');
      if (t.ran4 === 1) {
        html(
          'The girl wiggles her hips suggestively, obviously enjoying getting her <em>behind</em>' +
            " stuffed with a man's semen.",
        );
      }
      text(' ');
      if (t.ran4 === 2) {
        text('The girl moans suggestively, signaling that she thoroughly enjoyed getting filled up like this.');
      }
      text(' ');
      if (t.ran4 === 3) {
        text(
          'The girl utters a loud moan and takes a second to look up at you with a smile – her lips reddish from working ',
        );
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy.');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran4 === 1) {
        text('The girl moans out loud');
        if (t.npc.arousal <= -2) {
          text(", probably from relief that you're no longer hammering her ass,");
        }
        text(' but makes no other comments or notions about what just happened.');
      }
      text(' ');
      if (t.ran4 === 2) {
        if (t.npc.lesbian >= 80) {
          text("The girl sighs from relief, happy that she's now able to focus solely on ");
          show(t.other.girlnames, '_other.girlnames');
          text(' pussy.');
        } else {
          text(
            'The girl seems oblivious to what just happened – making no comments or sounds about having her intestines filled with spunk.',
          );
        }
      }
      text(' ');
      if (t.ran4 === 3) {
        if (t.npc.lesbian >= 90) {
          text(
            "The girl, who you know is a stout lesbian, utters a sigh of relief as your shaft leaves her ass, obviously happy that she's now able to focus solely on ",
          );
          show(t.other.girlname, '_other.girlname');
          text('.');
        } else {
          html(
            "The girl seems relieved that she's now able to rest her hips and focus on the task <em>ahead</em>" +
              ", expressing to satisfaction that you've just cummed inside her.",
          );
        }
      }
      text(' ');
    }
    text(' ');
    if (s.load >= 2) {
      t.npc.hygiene -= 5;
    }
    text(' ');
    t.npc.cumass += 1;
    text(' ');
  }
  text(' ');
  if (s.action === 22) {
    text(' ');
    t.type = 5;
    text(' ');
    t.acti = t.other.girlid;
    text(' ');
    if (t.ran3 === 1) {
      if (s.load >= 2) {
        text('You pull up ');
        show(t.other.girlnames, '_other.girlnames');
        text(' hips one last time and dump an unnaturally large load inside her womb. At least ');
        if (s.measure === 1) {
          text('half a deciliter of spunk streams');
        } else {
          text('two fl. ounces of spunk stream');
        }
        text(" out from her gaping pussy before you've even pulled out, soiling the bedsheets below.");
      } else {
        text('You utter a loud cry of relief as you spray ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          " womb with hot, sticky semen. You're able to enjoy another dozen thrusts before finally pulling out, now with a better view of the two girls performing their intimate act in front of you.",
        );
        t.rela = true;
      }
    }
    text(' ');
    if (t.ran3 === 2) {
      if (s.load >= 2) {
        text('You dump a sizeable load inside ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' womb and enjoy another dozen thrusts or so before pulling out. The spunk is quickly expelled, however, hanging like a tangle of whiteish tentacles from her pussy.',
        );
      } else {
        text('You ramp up your intensity even further as you begin to fill ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' womb with manjuice, providing her another 50 or so hard thrusts before your cock finally turns flaccid. ',
        );
        t.other.pussywear += 1;
      }
    }
    text(' ');
    if (t.ran3 === 3) {
      if (s.load >= 2) {
        text('You utter a cry of satisfaction as you begin to spray ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' womb with sizeable load of spunk. The mess is everywhere after you pull out; semen streaming down along her thighs, soiling the bedsheets and even smudging your own legs. Having a radiation-enhanced prostate is not always an easy thing.',
        );
      } else {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran4 === 1) {
            text("I'm about to cum!");
          }
          text(' ');
          if (t.ran4 === 2) {
            text('Ohh… Fuck, I love your tight pussy!');
          }
          text(' ');
          if (t.ran4 === 3) {
            text('Fuuuck yeah!');
          }
          text(' ');
        });
        html('<br><br> After another dozen thrusts, you grab firmly around ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' waist, park your cock deep inside her womb and fill it with a large load of spunk in four consecutive squirts. It takes almost a minute before you turn flaccid and have to pull out from her pussy, which is still pulsating from the intense intercourse. ',
        );
      }
    }
    html('<br><br>');
    if (t.other.arousal >= 3 && t.other.lesbian <= 74) {
      text(' ');
      if (t.ran4 === 1) {
        text('The girl gives you a satisfying smile before diving back into ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy.');
      }
      text(' ');
      if (t.ran4 >= 2) {
        text('The girl looks up at you for a second, her smiling face almost completely covered with ');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' pussy-juices: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Mmmh… That felt great, ');
            show(t.other.callname, '_other.callname');
            text('.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Ohh… Please… Don’t stop.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I love your cock, ');
            show(t.other.callname, '_other.callname');
            text('!');
          }
          text(' ');
          if (t.ran === 4) {
            text('My pussy is ready anytime if you want to fuck me again!');
          }
          text(' ');
          if (t.ran === 5) {
            text('Mmmh… I love it when you fuck me, ');
            show(t.other.callname, '_other.callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran4 === 1) {
        text('The girl sighs, obviously ');
        if (t.rela === true) {
          text('also');
        }
        text(" from relief, happy that she's now able to focus on making ");
        show(t.npc.girlname, '_npc.girlname');
        text(' have an orgasm instead.');
      }
      text(' ');
      if (t.ran4 === 2) {
        text(' ');
        if (t.other.lesbian >= 75) {
          html(
            "The girl seems relieved that the ordeal is over. She's now able to fully focus on pleasuring her friend without being distracted by a large cock. <br>" +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.michad === true) {
              text(' ');
              if (t.ran === 1) {
                text("Mmmh… Now there's just you and me, ");
                show(t.other.girlname, '_other.girlname');
                text('.');
              }
              text(' ');
              if (t.ran === 2) {
                text("You're such a good girl, ");
                show(t.other.girlname, '_other.girlname');
                text('. I love you.');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  'Go on, don’t stop, honey. Do that thing with your tongue that you\'re so good at. The "witch hands". Yeah, that\'s it. Mmmh…',
                );
              }
              text(' ');
              if (t.ran === 4) {
                text('Mmmmh… Honey… Do the "witch hands". Mmh… You\'re so good, ');
                show(t.other.girlname, '_other.girlname');
                text('.');
              }
              text(' ');
              if (t.ran === 5) {
                text('Fuuuck… Go on, don’t stop!');
              }
              text(' ');
            } else if (t.npc.likesadist >= 60) {
              text(' ');
              if (t.ran === 1) {
                text('Lick harder! I wanna cum too!');
              }
              text(' ');
              if (t.ran === 2) {
                text('Go on, bitch! Deeper!');
              }
              text(' ');
              if (t.ran === 3) {
                text("Mmmh… I love getting licked by girls that's dripping with cum juices!");
              }
              text(' ');
              if (t.ran === 4) {
                text("Harder! That's it, get your little tongue in there.");
              }
              text(' ');
              if (t.ran === 5) {
                text('Mmmh… Don’t fucking stop! Yeeeah…');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('Mmmh…');
              }
              text(' ');
              if (t.ran === 2) {
                text('Ooh…');
              }
              text(' ');
              if (t.ran === 3) {
                text('(Faint moans)');
              }
              text(' ');
              if (t.ran === 4) {
                text('Mmmh… ');
                if (t.npc.arousal >= 4) {
                  text('Yes!');
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 5) {
                text('Mmmh… ');
                if (t.npc.arousal >= 4) {
                  text('That’s a good girl! Lick me harder!');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        } else {
          text(
            "The girl seems happy that she's now able to rest her hips – making no positive comments or sounds regarding what just happened.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran4 === 3) {
        if (t.other.lesbian >= 85) {
          text(
            "The girl utters a liberating sigh as she's now able to focus solely on her friend's pussy. At least until you've recovered your libido. ",
          );
        } else {
          text(
            "The girl seems more pleased that she's now able to relax her hips, making no positive remarks about what just happened.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.load >= 2) {
      t.other.hygiene -= 5;
    }
    text(' ');
    t.other.cumpussy += 1;
    text(' ');
    t.other.seload += 1;
    text(' ');
    if (s.load >= 3) {
      t.other.seload += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.action === 23) {
    text(' ');
    t.type = 6;
    text(' ');
    t.acti = t.other.girlid;
    text(' ');
    if (t.ran3 === 1) {
      if (s.load >= 2) {
        text('You increase your intensity when the first squirts leave your cock, filling up ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          " ass like a water hose, cum splattering all over her buttchecks and streaming down in between her pussy lips. It's a messy but glorious sight as you lean back, panting from exertion. ",
        );
      } else {
        text('You park your cock deep inside ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' intestines one last time and fill it up with hot manjuice in three large squirts, pulling out long after your cock turns flaccid.',
        );
      }
    }
    text(' ');
    if (t.ran3 === 2) {
      if (s.load >= 2) {
        text('You scream out in relief and begin to fill ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          " ass with a sickening amount of load, causing a never-ending stream of sticky goo coming out from her cramping sphincter for well over a minute after you've finished. What a mess.",
        );
      } else {
        text('You lean over ');
        show(t.other.girlname, '_other.girlname');
        text(
          ' and grab her by the neck as you fill her ass with three large squirts of semen. It takes over two minutes before your cock turns flaccid, almost as if her cramping sphincter used "life support" to keep it going.',
        );
      }
    }
    text(' ');
    if (t.ran3 === 3) {
      if (s.load >= 2) {
        text('You bend down over ');
        show(t.other.girlname, '_other.girlname');
        text(', almost pushing her head into ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          " womb, and fill her ass with ten large loads of spunk. You're able to feel how the juices are gushing out from her cramping sphincter as your cock turns flaccid. What a mess.",
        );
      } else {
        text('You look ');
        show(t.npc.girlname, '_npc.girlname');
        text(" straight in the eyes as you fill up her friend's ass with cum. The two of you are in full control of ");
        show(t.other.girlname, '_other.girlname');
        text(', who can only offer her holes and not do much else to affect the situation.');
      }
    }
    html('<br><br>');
    if (t.other.arousal >= 3 && t.other.lesbian <= 74) {
      text(' ');
      t.other.arousal += 1;
      text(' ');
      if (t.ran4 === 1) {
        text("The girl utters a satisfying moan when she feels how she's filled up – it was obviously appreciated.");
        t.other.arousal += 1;
      }
      text(' ');
      if (t.ran4 === 2) {
        text("The girl moves her hips suggestively as she takes your jizm – she's obviously finding it very arousing.");
      }
      text(' ');
      if (t.ran4 === 3) {
        text(
          "The girl utters a loud sigh of arousal, moving her hips suggestively, almost begging you for more. Hopefully, the wait won't be that long.",
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran4 === 1) {
        text(
          "The girl doesn't say or do anything that would tell you she enjoyed getting her intestines sprayed – she only lets out a loud sigh of relief and lowers her shivering hips into a more comfortable position.",
        );
      }
      text(' ');
      if (t.ran4 === 2) {
        text(
          "The girl utters a sigh of relief and lowers her hips into a more comfortable position. She's obviously happy about no longer having to take a ",
        );
        if (s.cock >= 3) {
          text('large');
        }
        text(' cock up her ass.');
      }
      text(' ');
      if (t.ran4 === 3) {
        html(
          'The girl seems invigorated – not by actually <em>having</em>' +
            ' your oozing jizm inside her, more because the ordeal of being anally exploited by a large cock is finally over. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.load >= 2) {
      t.other.hygiene -= 5;
    }
    text(' ');
    t.other.cumass += 1;
    text(' ');
  }
  text('  ');
  if (s.action >= 2 && s.action <= 4 && s.fuckcount <= 9) {
    text(' ');
    if (t.ran === 1) {
      s.fuckcount += 1;
    }
    text(' ');
  }
  text('  ');
  if (s.action >= 5 && s.action <= 9) {
    text(' ');
    if (s.fuckcount === 1 || s.fuckcount === 2) {
      html("<br><br><strong>You're about to cum!</strong> ");
    }
    text(' ');
    if (s.fuckcount <= 0 && s.hascummed !== true && s.mouthready === undefined) {
      html('<br><br><div class="red"><strong>You need to cum right now!</strong></div>');
      t.needcum = true;
      s.cumbuild = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.action === 24) {
    text(' ');
    if (s.mouthready === 1) {
      text(' ');
      if (s.dblowactive === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Girls! I'm about to cum! Get up on the bed and ready your mouths for me!</em>  ",
        );
        delete s.dblowactive;
        text(' ');
      } else {
        text(
          " You stop what you were doing and place yourself in front of the two girls, who somehow understand what's coming up. ",
        );
      }
      html('<br><br>');
      if (t.npc.likesadist >= 50 || t.npc.traitperv >= 51 || t.npc.likeoral >= 100 || t.npc.traitnymfo >= 60) {
        text(' ');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Me! Me! Please!');
          }
          text(' ');
          if (t.ran === 2) {
            text('Please let me take your spunk, ');
            show(t.npc.callname, '_npc.callname');
            text('!');
          }
          text(' ');
          if (t.ran === 3) {
            text('My mouth is ready! Let me!');
          }
          text(' ');
          if (t.ran === 4) {
            text('Pick me, please!');
          }
          text(' ');
          if (t.ran === 5) {
            text('Me! Please! (Opens her mouth willingly)');
          }
          text(' ');
        });
        text(' ');
        t.willy = true;
        text(' ');
      } else if (t.npc.likesadist >= 25 && t.npc.lesbian <= 74) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " looks expressionless. She'd probably want to pass but wouldn't be completely repusled if you choose her for the task of taking your jizm. ",
        );
      } else {
        text(" It's obvious that ");
        show(t.npc.girlname, '_npc.girlname');
        text(" hopes you won't choose her for the unpleasant task of having to take your jizm orally. ");
      }
      html('<br><br>');
      if (t.other.likesadist >= 50 || t.other.traitperv >= 51 || t.other.likeoral >= 100 || t.other.traitnymfo >= 60) {
        text(' ');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.willy === true) {
            text(' ');
            if (t.ran2 === 1) {
              text("I'm also ready, Sir!");
            }
            text(' ');
            if (t.ran2 === 2) {
              text("I'm craving your manjuices! Please, choose me!");
            }
            text(' ');
            if (t.ran2 === 3) {
              if (t.ran === 4) {
                text('No, please, Sir, take me instead!');
              } else {
                text("Choose me, I'm so hungry!");
              }
            }
            text(' ');
            if (t.ran2 === 4) {
              text('I want it too! Please!');
            }
            text(' ');
            if (t.ran2 === 5) {
              text("I'm also soo ready for your manjuices, ");
              show(t.other.callname, '_other.callname');
              text('!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('Let me do the honor, Sir!');
            }
            text(' ');
            if (t.ran === 2) {
              text('This mouth is ready, ');
              show(t.other.callname, '_other.callname');
              text('.');
            }
            text(' ');
            if (t.ran === 3) {
              text('My mouth is so ready, Sir!');
            }
            text(' ');
            if (t.ran === 4) {
              text('Pick me! I want it!');
            }
            text(' ');
            if (t.ran === 5) {
              text("You want me to take your load, Sir? (smile) I'll do it!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      } else if (t.other.likesadist >= 25 && t.other.lesbian <= 74) {
        text(' ');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('(Incoherent mumblings)…');
          }
          text(' ');
          if (t.ran === 2) {
            text('Mmmmh… (opens mouth)');
          }
          text(' ');
          if (t.ran === 3) {
            text('(Opens mouth) Aaahh…');
          }
          text(' ');
          if (t.ran === 4) {
            text('This girl is ready! (opens mouth)');
          }
          text(' ');
          if (t.ran === 5) {
            text('(Opens mouth)');
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        html(' <em> (Opens mouth silently) </em> ');
      }
      html("<br><br> In which girl's mouth do you place your load? ");
      t.needcum = true;
      text(' ');
    }
    text(' ');
    if (s.mouthready === 2 && s.cumcom === undefined) {
      text(' ');
      t.needcum = true;
      text(' ');
      t.type = 12;
      text(' ');
      t.acti = t.npc.girlid;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = t.npc.likeoral;
      text(' ');
      s.chance += t.npc.oralxp / 2;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (t.npc.traitvanilla >= 1) {
        s.chance -= 15;
      }
      text(' ');
      if (s.masterfilth <= 9) {
        s.chance -= 15;
      }
      text(' ');
      if (s.load >= 3) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.likesadist >= 40) {
        s.chance += 25;
      }
      text(' ');
      t.oral = true;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text('. Open up!');
        }
        text(' ');
        if (t.ran === 2) {
          text("You're the lucky girl today, ");
          show(t.npc.girlname, '_npc.girlname');
          text('. Open that ');
          if (t.npc.age <= 21) {
            text('young');
          } else {
            text('sweet');
          }
          text(' mouth of yours!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Alright, ');
          show(t.npc.girlname, '_npc.girlname');
          text(". It's your turn. Open up!");
        }
        text(' ');
        if (t.ran === 4) {
          show(t.npc.girlname, '_npc.girlname');
          text(". Open your cute lips! You're the lucky girl today.");
        }
        text(' ');
        if (t.ran === 5) {
          show(t.npc.girlname, '_npc.girlname');
          text(". You're the lucky girl today!");
        }
        text(' ');
      });
      html('<br><br> You grab ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' head and push your cock deep into her mouth, which you start to fill with ');
      if (s.load >= 3) {
        text('a massive load');
      } else {
        text('a sticky load');
      }
      html(' of hot semen. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.chance >= 30) {
          text(' The girl takes your cum in her mouth without even a flinch. ');
        } else {
          text(" The girl's able to take your cum without any noticeable signs of hesitation. ");
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html("<br><br> Unfortunately, the girl can't take your jizm and spits it out almost instantly. ");
        delete s.mouthready;
        text(' ');
        s.hascummed = true;
        text(' ');
        delete t.needcum;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mouthready === 3 && s.cumcom === undefined) {
      text(' ');
      t.needcum = true;
      text(' ');
      t.type = 12;
      text(' ');
      t.acti = t.other.girlid;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = t.other.likeoral;
      text(' ');
      s.chance += t.other.oralxp / 2;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (t.other.traitvanilla >= 1) {
        s.chance -= 15;
      }
      text(' ');
      if (s.masterfilth <= 9) {
        s.chance -= 15;
      }
      text(' ');
      if (s.load >= 3) {
        s.chance -= 15;
      }
      text(' ');
      if (t.other.likesadist >= 40) {
        s.chance += 25;
      }
      text(' ');
      t.oral = true;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          show(t.other.girlname, '_other.girlname');
          text('. Open up!');
        }
        text(' ');
        if (t.ran === 2) {
          text("You're the lucky girl today, ");
          show(t.other.girlname, '_other.girlname');
          text('. Open that ');
          if (t.other.age <= 21) {
            text('young');
          } else {
            text('sweet');
          }
          text(' mouth of yours!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Alright, ');
          show(t.other.girlname, '_other.girlname');
          text(". It's your turn. Open up!");
        }
        text(' ');
        if (t.ran === 4) {
          show(t.other.girlname, '_other.girlname');
          text(". Open your cute lips! You're the lucky girl today.");
        }
        text(' ');
        if (t.ran === 5) {
          show(t.other.girlname, '_other.girlname');
          text(". You're the lucky girl today!");
        }
        text(' ');
      });
      html('<br><br> You take a firm hold around ');
      show(t.other.girlnames, '_other.girlnames');
      html(' head and guide it toward your cock, which you push deep into her mouth. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.chance >= 30) {
          text(' The girl takes your cum in her mouth without even a flinch. ');
        } else {
          text(" The girl's able to take your cum without any noticeable signs of hesitation. ");
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html("<br><br> Unfortunately, the girl can't take your jizm and spits it out almost instantly. ");
        delete s.mouthready;
        text(' ');
        s.hascummed = true;
        text(' ');
        delete t.needcum;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.cumcom === 1 && s.mouthready >= 2) {
      text(' ');
      if (s.mouthready === 2) {
        text(' ');
        delete s.mouthready;
        text(' ');
        delete s.cumcom;
        text(' ');
        if (s.load >= 3) {
          t.chance1 -= 15;
        }
        text(' ');
        if (t.npc.likesadist >= 60) {
          t.chance1 += 20;
        }
        text(' ');
        if (t.chance1 >= 50) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          html(
            ' swallows your entire load with a broad smile on her face, obviously enjoying every protein molecule that you dumped in her mouth. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Thank you, ');
              show(t.npc.callname, '_npc.callname');
              text('. You taste so good (smile).');
            }
            text(' ');
            if (t.ran === 2) {
              text('Mmmh… I love how you taste, ');
              show(t.npc.callname, '_npc.callname');
              text('.');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Smile) Thank you, Sir.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Ooh… You taste so good!');
            }
            text(' ');
            if (t.ran === 5) {
              text("Mmmh… Tell us when you're ready again (smile).");
            }
            text('  ');
          });
          text(' ');
          t.npc.arousal += 2;
          text(' ');
        } else if (t.chance1 >= 30) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' eagerly swallows your load when you command her. She seems to enjoy every moment of it, smiling genuinely at you when the spunk has reached her stomach.  ',
          );
          t.npc.arousal += 1;
          text(' ');
        } else if (t.chance1 >= 10) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(" swallows your load and smiles up at you after it's reached her stomach.  ");
        } else if (t.chance1 >= 1) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(' swallows your load – showing neither appreciation or disgust. ');
        } else if (t.chance1 >= -15) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' swallows the entire load but looks both nauseous and exhausted by the ordeal. It obviously took a toll on her – both physically and mentally. ',
          );
          t.npc.arousal -= 2;
          text(' ');
          t.npc.tempstamina -= 2;
          text(' ');
        } else {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          html(' is able to swallow it all down, although with a noticeable sign of disgust on her face. <br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 4) {
              text(' ');
              if (t.ran === 1) {
                text('(Faint sobbing) Thank you, ');
                show(t.npc.callname, '_npc.callname');
                text('. Thank you so much!');
              }
              text(' ');
              if (t.ran === 2) {
                text('(Fake smile) T… Thank you!');
              }
              text(' ');
              if (t.ran === 3) {
                text('(Fake smile) I love… your cum, ');
                show(t.npc.callname, '_npc.callname');
                text('.');
              }
              text(' ');
              if (t.ran === 4) {
                text('Mmmmhh… (fake smile).');
              }
              text(' ');
              if (t.ran === 5) {
                text("I… I'm thankful for getting fed, ");
                show(t.npc.callname, '_npc.callname');
                text('.');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('Yeew… Fuck…');
              }
              text(' ');
              if (t.ran === 2) {
                text('Awww. Gods… A towel, please, ');
                show(t.other.girlname, '_other.girlname');
                text('.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Craaap! Fuck that was… Awful!');
              }
              text(' ');
              if (t.ran === 4) {
                text("(Fake smile) Fuck the Moons. I think I'm done!");
              }
              text(' ');
              if (t.ran === 5) {
                text('Ewww… Fuck…');
              }
              text(' ');
            }
            text('  ');
          });
          text(' ');
          t.npc.arousal -= 3;
          text(' ');
          t.npc.tempstamina -= 2;
          text(' ');
        }
        text(' ');
        include('SwallowNew');
        text(' ');
        t.npc.cummouth += 1;
        text(' ');
      }
      text(' ');
      if (s.mouthready === 3) {
        text(' ');
        delete s.mouthready;
        text(' ');
        delete s.cumcom;
        text(' ');
        if (s.load >= 3) {
          t.chance2 -= 15;
        }
        text(' ');
        if (t.other.likesadist >= 60) {
          t.chance2 += 20;
        }
        text(' ');
        if (t.chance2 >= 50) {
          text(' ');
          show(t.other.girlname, '_other.girlname');
          html(
            ' swallows your load with aroused hunger, making sure to enjoy every last swimmer before they reach her stomach. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Mmmh… That was really tasty.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Mmmh… Thank you for choosing me, Sir (smile).');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Smile) Thank you, Sir.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Ooh… You taste so good!');
            }
            text(' ');
            if (t.ran === 5) {
              text("Mmh… That'll give me a lot of energy for when you're ready again, Sir.");
            }
            text('  ');
          });
          text(' ');
        } else if (t.chance2 >= 30) {
          text(' ');
          show(t.other.girlname, '_other.girlname');
          html(' instantly swallows your load, gulping down every last drop of it before smiling up at you. <br><br>');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          html(' <em> Thank you, Sir. </em> ');
        } else if (t.chance2 >= 10) {
          text(' ');
          show(t.other.girlname, '_other.girlname');
          text(" smiles as she gulps down your semen. She's obviously enjoying herself. ");
        } else if (t.chance2 >= 1) {
          text(' ');
          show(t.other.girlname, '_other.girlname');
          text(' looks emotionless as she swallows your ');
          if (s.load >= 3) {
            text('massive');
          }
          text(' load, neither smiling or showing signs of disgust.  ');
        } else if (t.chance2 >= -15) {
          text(' ');
          show(t.other.girlname, '_other.girlname');
          text(
            " has to struggle to gulp it all down. She's looking slightly nauseous after finishing her task, which has drained her both physically and emotionally. ",
          );
          t.other.tempstamina -= 2;
          text(' ');
          t.other.arousal -= 2;
          text(' ');
        } else {
          text(' ');
          show(t.other.girlname, '_other.girlname');
          text(' almost fails in her task to swallow your ');
          if (s.load >= 3) {
            text('massive');
          }
          text(
            ' load, looking extremely nauseous and exhausted. After completing the ordeal, she looks up at you with tired eyes. ',
          );
          t.other.tempstamina -= 2;
          text(' ');
          t.other.arousal -= 3;
          text(' ');
        }
        text(' ');
        if (s.load === 3) {
          text(' ');
          t.other.semenswallowed += 70;
          text(' ');
          t.other.hunger += 10;
          text(' ');
        } else {
          text(' ');
          t.other.semenswallowed += 3;
          text(' ');
          t.other.hunger += 1;
          text(' ');
        }
        text(' ');
        t.other.cummouth += 1;
        text('  ');
        if (t.other.traitaddict === 66) {
          text(' ');
          t.other.traitaddictstr += random(2, 12);
          text(' ');
          t.other.traitaddictgood = 1;
          text('  ');
        }
        text(' ');
      }
      text(' ');
      s.hascummed = true;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.action === 25) {
    text(' ');
    t.bad = 0;
    text(' ');
    delete s.mouthready;
    text(' ');
    if (t.ran === 1) {
      text("The girls spend several minutes slurping each other's mouths, orally exchanging the ");
      if (s.load >= 3) {
        text('sickening amount of');
      }
      text(" fluid you've just ejaculated after fucking them. ");
    }
    text(' ');
    if (t.ran === 2) {
      text(
        'The girls perform a dangerously sexy make out scene in front of you – swirling their tongues as they bathe in the oozing whiteness of your cum. Bodily fluids quickly stream out from their mouths and onto their naked breasts, looking like expanding tentacles that finally trail down between their legs.',
      );
    }
    text(' ');
    if (t.ran === 3) {
      text('The girls take turns gobbling your ');
      if (s.load >= 3) {
        text('enormous');
      }
      text(
        ' load, exchanging it between their mouths while bathing their tongues as it becomes more and more bubbly. After another three minutes, the mess is all over their naked breasts, and several small streams have even trailed down to their pussies. ',
      );
    }
    text(' ');
    if (t.ran >= 4) {
      if (s.load >= 3) {
        text(
          'The sheer amount of cum the two girls need to handle makes for a messy, although tremendously sexy scene playing out in front of you. They swirl their tongues, exchange fluids and press tightly against each other as the whiteish mess soils their breasts, stomachs and even streams down to their pussies and onto the bedsheets.',
        );
      } else {
        text(
          'The girls start right away, kissing, swirling their tongues, with bodies pressed tightly against each other, all while they exchange your load between their mouths. The whiteish mess goes back and forth between ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text(' and ');
        show(t.other.girlname, '_other.girlname');
        html(
          ', with an increasing amount trailing down their naked bodies. <br><br>' +
            "It's a marvelously sexy scene playing out in front of you.",
        );
      }
    }
    html('<br><br>');
    if (t.chance1 <= -30) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(" seems disgusted – she's not liking this at all, shivering from discomfort while fighting her nausea.  ");
      t.bad = 1;
      text(' ');
    } else if (t.chance1 <= -10) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(" seems very uncomfortable, definitely not enjoying having to do what you've asked of her. ");
      t.bad = 1;
      text(' ');
    } else if (t.chance1 <= 0) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' has her eyes closed, obviously trying to withstand the onset of nausea, which she does, although with great effort. ',
      );
    } else if (t.chance1 <= 10) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' makes an occasional smile, obviously enjoying the moment. ');
    } else {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' seems very aroused by the situation, glancing and smiling at her friend');
      if (t.chance2 <= 0) {
        text(", who's obviously not sharing ");
        show(t.npc.girlnames, '_npc.girlnames');
        text(' appreciation');
      }
      text(', while appreciating the taste of your jizm as it moves around inside her mouth. ');
    }
    html('<br><br>');
    if (t.chance1 <= -30) {
      text(' ');
      if (t.bad === 1) {
        show(t.other.girlname, '_other.girlname');
        text(' is also appalled, trying her best to make ');
        show(t.npc.girlname, '_npc.girlname');
        html(' take the largest <em>burden</em>, causing even more of the juices to spill out over their bodies. ');
        t.npc.hygiene -= 2;
        t.other.hygiene -= 2;
        text(' ');
      } else {
        show(t.other.girlname, '_other.girlname');
        text(' looks very disgusted, however, trying her best to keep most of the spunk inside ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' mouth');
        if (t.chance1 >= 20) {
          text(' - which she definitely doesn’t mind');
        }
        text('. ');
      }
      text(' ');
      t.bad += 1;
      text(' ');
    } else if (t.chance1 <= -10) {
      text(' ');
      if (t.bad === 1) {
        show(t.other.girlname, '_other.girlname');
        text(
          " shares her friend's revulsion and the situation quickly turns into a match where both girls try to keep the spunk out of each other's mouths.",
        );
      } else {
        show(t.other.girlname, '_other.girlname');
        text(' seems appalled, however, trying her best to expel the spunk rather than taking it in her mouth. ');
        t.other.hygiene -= 2;
      }
      text(' ');
      t.bad += 1;
      text(' ');
    } else if (t.chance1 <= 0) {
      text(' ');
      if (t.bad === 1) {
        text('Fortunately, ');
        show(t.other.girlname, '_other.girlname');
        text(
          " doesn’t share her friend's repugnance. She doesn’t seem to like it, but is able to handle your junk without throwing up.",
        );
      } else {
        show(t.other.girlname, '_other.girlname');
        text(
          ' has her eyes elsewhere, trying her best to focus on getting through the moment while also not displeasing you by spitting it out.',
        );
      }
      text(' ');
    } else if (t.chance1 <= 10) {
      text(' ');
      if (t.bad === 1) {
        show(t.other.girlname, '_other.girlname');
        text(
          " is however a lot more aroused than her friend, gladly taking the biggest burden. She uses her hand to smear whatever spills on her body, while moaning passionately as she's spitting the load back into ",
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(' mouth.');
      } else {
        show(t.other.girlname, '_other.girlname');
        text(' enjoys herself, moaning and smiling passionately as the bubbling fluids goes from mouth to mouth. ');
        if (t.other.arousal >= 5 || t.other.likesadist >= 60) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.other.girlname, '_other.girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Mmmh… I(blob) love y(blob)our spunk, ');
              show(t.other.callname, '_other.callname');
              text('. ');
            }
            text(' ');
            if (t.ran === 2) {
              text('(faint mumblings) Yo(blob)ur turn, ');
              show(t.npc.girlname, '_npc.girlname');
              text('.');
            }
            text(' ');
            if (t.ran === 3) {
              text('I(blob) love c(blob)um…');
            }
            text(' ');
            if (t.ran === 4) {
              text('(almost incoherent mumblings) Mmmh… Touch my breasts, ');
              show(t.npc.girlname, '_npc.girlname');
              text('.');
            }
            text(' ');
            if (t.ran === 5) {
              text('(almost incoherent mumblings) Touch my pussy, ');
              show(t.npc.girlname, '_npc.girlname');
              text('.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.bad === 1) {
        show(t.other.girlname, '_other.girlname');
        text(
          " on the other hand is moaning suggestively, obviously appreciating this perverted moment. She's gladly holding your load while smearing whatever streams out over her own and ",
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(' shivering body.');
      } else {
        show(t.other.girlname, '_other.girlname');
        text(' smiles passionately at ');
        show(t.npc.girlname, '_npc.girlname');
        text(', ');
        if (t.chance1 >= 20) {
          text('also ');
        }
        text('enjoying every second of this very perverted moment.');
      }
      text(' ');
    }
    html('<br><br>');
    if (t.chance1 > t.chance2) {
      text(' ');
      if (t.chance1 < 0) {
        text('Despite her obvious distaste for the whole thing, ');
        show(t.npc.girlname, '_npc.girlname');
        text(" has swallowed most (75%) of your load when there's nothing more for the girls to share.");
      } else {
        text('In the end, it turns out that ');
        show(t.npc.girlname, '_npc.girlname');
        text(" has taken most of your load (75%) when there's nothing left to swap.");
      }
      text(' ');
      t.sw = 1;
      text(' ');
    } else if (t.chance2 > t.chance1) {
      text(' ');
      if (t.chance2 < 0) {
        text('Even if ');
        show(t.other.girlname, '_other.girlname');
        text(
          " doesn’t enjoy herself that much, it turns out she's swallowed the majority of your load (75%) when the two girls have finished.",
        );
      } else {
        text('When your girls have finished, it turns out ');
        show(t.other.girlname, '_other.girlname');
        text(' took most of the load (75%) – as she was obviously more aroused than her friend');
        if (t.chance1 >= 30) {
          text(', even if ');
          show(t.npc.girlname, '_npc.girlname');
          text(' also displayed a ravenous hunger to taste your spunk');
        }
        text('.');
      }
      text(' ');
      t.sw = 2;
      text(' ');
    } else {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' and ');
      show(t.other.girlname, '_other.girlname');
      text(" have shared the load equally between each other when there's no more spunk to swap. ");
      t.sw = 3;
      text(' ');
    }
    text(' ');
    if (t.chance1 >= 30 && t.npc.traitperv <= 99 && t.ran3 === 1) {
      html('<br><br>');
      show(t.npc.girlnames, '_npc.girlnames');
      html(' <strong>Perverted trait value (+1)</strong> has increased! ');
      t.npc.traitperv += 1;
      text(' ');
    }
    text(' ');
    if (t.chance2 >= 30 && t.other.traitperv <= 99 && t.ran3 === 1) {
      html('<br><br>');
      show(t.other.girlnames, '_other.girlnames');
      html(' <strong>Perverted trait value (+1)</strong> has increased! ');
      t.other.traitperv += 1;
      text(' ');
    }
    html('<br><br>');
    if (t.sw === 1) {
      t.npc.cummouth += 1;
      text(' ');
      if (s.load === 1) {
        text(' ');
        t.npc.semenswallowed += 2;
        t.other.semenswallowed += 1;
        text(' ');
      } else {
        t.npc.semenswallowed += 40;
        t.other.semenswallowed += 10;
        text(' ');
      }
    }
    if (t.sw === 2) {
      t.other.cummouth += 1;
      text(' ');
      if (s.load === 1) {
        text(' ');
        t.other.semenswallowed += 2;
        t.npc.semenswallowed += 1;
        text(' ');
      } else {
        t.other.semenswallowed += 40;
        t.npc.semenswallowed += 10;
        text(' ');
      }
    }
    if (t.sw === 3) {
      t.npc.cummouth += 1;
      t.other.cummouth += 1;
      text('  ');
      if (s.load === 1) {
        text(' ');
        t.npc.semenswallowed += 1;
        t.other.semenswallowed += 1;
        text(' ');
      } else {
        t.npc.semenswallowed += 30;
        t.other.semenswallowed += 30;
        text(' ');
      }
    }
    if (t.other.traitaddict === 66 && t.sw >= 1) {
      text(' ');
      t.other.traitaddictstr += random(2, 12);
      text(' ');
      t.other.traitaddictgood = 1;
      text('  ');
    }
    t.npc.hygiene -= 6;
    t.other.hygiene -= 6;
    if (s.load >= 3) {
      t.npc.hygiene -= 6;
      t.other.hygiene -= 6;
    }
  }
  text('   ');
  if (s.action === 3 || s.action === 5 || s.action === 6) {
    html('<br><br>');
    s.chance = t.npc.oralxp;
    s.chance += t.npc.kissingxp;
    s.chance /= 2;
    if (t.npc.lesbian >= 25) {
      s.chance += 10;
    }
    if (t.npc.lesbian >= 75) {
      s.chance += 10;
    }
    if (t.npc.lesbian >= 90) {
      s.chance += 10;
    }
    if (t.npc.traitsmr >= 1) {
      s.chance += 50;
    }
    s.chance += t.npc.arousal;
    if (t.npc.arousal >= 8) {
      s.chance += 20;
    }
    if (t.npc.girlid === 6 && t.other.girlid === 28) {
      s.chance += 30;
      text(' ');
      if (t.other.happiness <= 99 && t.ran <= 2) {
        t.other.happiness += 1;
      }
    }
    if (t.other.lesbian <= 14) {
      s.chance -= 10;
    }
    if (t.other.lesbian <= 4) {
      s.chance -= 30;
    }
    if (t.other.hygiene <= 9) {
      s.chance -= 10;
    }
    if (t.other.hygiene <= 19) {
      s.chance -= 5;
    }
    s.chance += t.other.arousal;
    if (t.other.arousal >= 8) {
      s.chance += 10;
    }
    if (t.other.lesbian <= 14) {
      text(' ');
      if (t.other.traitvanilla >= 1) {
        s.chance -= 25;
      }
      text(' ');
      if (t.other.traitvanilla >= 80) {
        s.chance -= 25;
      }
      text(' ');
    }
    s.chance = Math.round(s.chance);
    t.lick = true;
    if (t.virginspec === true) {
      text(' ');
      if (t.chance <= -30) {
        text(' Having her virginity taken by your cock while also being pushed down between ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' legs, create a ripple that runs through her body, caused by an odd mix of confusion, humiliation and arousal. ',
        );
      } else if (t.chance <= -10) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' screams out loud as your cock plows through her virgin pussy, even if her cries are mostly muffled by ');
        show(t.other.girlnames, '_other.girlnames');
        text(' pussy-lips. ');
      } else if (t.chance <= 0) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' fails to hold her composure as your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(
          " cock plows into her virgin pussy. She's shaking from nervousness and the surge of new emotions that run through her ",
        );
        if (t.npc.age <= 20) {
          text('young');
        }
        text(' body.   ');
      } else if (t.chance <= 10) {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          " experiences a strong, tingling sensation inside her belly that she's never felt before. The feeling grows into a surge of ecstasy that forces her to expel a slur of aroused moans and cries. ",
        );
        t.npc.arousal += 3;
        text(' ');
        t.npc.likepussy += 15;
        t.npc.lesbian += 5;
        text(' ');
      } else {
        text(' A few seconds after having her virginity taken, ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " utters a primal cry that gives away her obvious arousal – the girl's hips are almost begging you to fuck her harder, while her sweat-covered face quickly returns to its duty between ",
        );
        show(t.other.girlnames, '_other.girlnames');
        text(' legs.  ');
        t.npc.arousal += 5;
        text(' ');
        t.npc.likepussy += 25;
        t.npc.lesbian += 8;
        text(' ');
      }
      html('<br><br>');
      if (t.chance2 <= -15) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(" isn't particularly aroused by the situation playing out in front of her. She's looking almost afraid ");
        show(t.npc.girlname, '_npc.girlname');
        text(' will accidentally bite her.  ');
      } else if (t.chance2 <= 0) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(
          " closes her eyes, neither embracing or repelling the magical moment that's playing out in front of her. The moment fades just a few seconds later, however, and ",
        );
        show(t.other.girlname, '_other.girlname');
        text(' grabs hold of ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' head, pressing the newly deflowered girl deeper into her pussy.  ');
      } else if (t.chance2 <= 15) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        html(
          ' seems tremendously <strong>Aroused (+2)</strong>' +
            " by the situation, being part of a traditional Hakusan sex rite – a virgin who loses her virginity while licking another girl's pussy.  ",
        );
        t.other.arousal += 2;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist >= 60) {
            text(" Mmmh… You're such a good little slave, aren’t you, ");
            show(t.npc.girlname, '_npc.girlname');
            text('? You like this? I know you do. ');
          } else {
            text(' What a good girl you are, ');
            show(t.npc.girlname, '_npc.girlname');
            text(". Don’t stop… We're not finished. ");
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        html(
          ' is deeply <strong>Aroused (+3)</strong>' +
            ' by this magical moment – having a virgin girl licking her pussy in the same <em>moment</em>' +
            ' she actually loses her virginity.  ',
        );
        t.other.arousal += 3;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text("That's it, ");
              show(t.npc.girlname, '_npc.girlname');
              text(". Don’t stop licking. You're my slave. Go on!");
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Oh, you like it, don’t you? You like your Master's cock? Don’t stop licking! We'll be doing this for hours.",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Mmmh… Open your mouth. Take your Master's cock. Mmmh… That's it! Move it faster!");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text("I'm so proud of you, honey. You're doing really good.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Oh yeah… Don’t stop working my cunt. Mmh… You're such a good girl.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text("You're doing really good, honey. That's it. Now you're ours (Smile).");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    } else if (t.analvirginspec === true) {
      text('  ');
      if (t.chance <= -30) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' continues to moan and yelp for at least a couple of minutes. Having her anal virginity taken while working ',
        );
        show(t.other.girlnames, '_other.girlnames');
        text(
          ' pussy seems to have completely struck her off balance and she doesn’t seem know how to handle the situation. ',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        html(
          ' <strong>Submissive Trait Value (+10)</strong> and <strong>WILLPOWER (-2)</strong>' +
            ' have been modified. ',
        );
        t.npc.traitsub += 10;
        t.npc.willpower -= 2;
        text(' ');
      } else if (t.chance <= -10) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' continues to shiver for at least a couple of minutes. The odd sensation of having her anal virginity taken while also licking ',
        );
        show(t.other.girlnames, '_other.girlnames');
        text(" pussy is something that'll leave permanent psychological marks. ");
        show(t.npc.girlnames, '_npc.girlnames');
        html(' <strong>Submissive Trait Value (+20)</strong>');
        if (t.npc.arousal >= 1) {
          html(', <strong>Perverted Trait Value (+5)</strong>');
          t.npc.traitperv += 5;
        }
        html(' and <strong>WILLPOWER (-3)</strong> have been modified. ');
        t.npc.traitsub += 20;
        t.npc.willpower -= 3;
        text(' ');
      } else if (t.chance <= 0) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' twitches and moans from an odd mix of humiliation and excitement. Having to experience anal sex for the very first time when licking another girl is obviously not very common. <br>' +
            '<br>',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        html(' <strong>Submissive Trait Value (+20)</strong>');
        if (t.npc.arousal >= 1) {
          html(', <strong>Perverted Trait Value (+10)</strong>');
          t.npc.traitperv += 10;
        }
        html(' and <strong>WILLPOWER (-3)</strong> have been modified. ');
        t.npc.traitsub += 20;
        t.npc.willpower -= 3;
        text(' ');
      } else if (t.chance <= 10) {
        text(' After a minute of nervous discomfort, ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' works up a surprisingly strong excitement that causes shivers of lust to run through her ');
        if (t.npc.age <= 20) {
          text('young');
        } else {
          text('sweat-covered');
        }
        html(' body. <br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text('Ooh… Oh… ');
              show(t.npc.callname, '_npc.callname');
              text('… Fuck me…');
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Oooh… yeees….');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Mmmh… Ouch! Yes…');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text("Mmmh… Please, be careful. That's it. Slowly.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Oh… you're so big, ");
              show(t.npc.callname, '_npc.callname');
              text('.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Fuuuck… I didn't… Mmm… ");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        t.npc.arousal += 5;
        text(' ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " screams out loud in response to the expanding sensation in her anus. It's partly because of the pain, but mostly due to her rumbling excitement that builds up to an uncontrollable force that causes her to shake from ecstasy.  ",
        );
        t.npc.masterlove += 10;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text('YES! Please, ');
              show(t.npc.callname, '_npc.callname');
              text(", fuck my harder! I'm your anal princess! I love you!");
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Oh, YES! Please! Fuck me!');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Mmmmh! FUCK ME! YES!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text('OH Moons. Fuuuck!');
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Yes, Yes! YES! That's it! Fuck me, ");
              show(t.npc.callname, '_npc.callname');
              text('.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Ooh… Ooh… Oh… Yes… Mmmh…!');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' <strong>Submissive Trait Value (+20)</strong>');
        if (t.npc.arousal >= 1) {
          html(', <strong>Perverted Trait Value (+5)</strong>');
          t.npc.traitperv += 5;
        }
        html(' and <strong>WILLPOWER (-1)</strong> have been modified. ');
        t.npc.traitsub += 20;
        t.npc.willpower -= 1;
        text(' ');
        t.npc.arousal += 5;
        text(' ');
        t.npc.likeanal += 25;
        t.npc.lesbian += 8;
        text(' ');
      }
      html('<br><br>');
      if (t.chance2 <= -15) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(" doesn’t look particularly aroused by the situation playing out in front of her. She's keeping ");
        show(t.npc.girlnames, '_npc.girlnames');
        text(" head at a distance, afraid she'll accidentally get scraped by her friend's teeth.  ");
      } else if (t.chance2 <= 0) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(
          ' closes her eyes, neither embracing or repelling the special situation playing out in front of her. The moment fades just a few seconds later, however, and ',
        );
        show(t.other.girlname, '_other.girlname');
        text(' grabs hold of ');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' head, pressing her friend deeper into her pussy.  <br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist >= 60) {
            text(' Don’t forget your chores up here, ');
            show(t.npc.girlname, '_npc.girlname');
            text(". That's it. Go deeper with your tongue! ");
          } else {
            text(" You're such a good girl, ");
            show(t.npc.girlname, '_npc.girlname');
            text('. ');
          }
          text(' ');
        });
        text(' ');
      } else if (t.chance2 <= 15) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        html(' seems tremendously <strong>Aroused (+2)</strong> by the situation and almost suffocates ');
        show(t.npc.girlname, '_npc.girlname');
        text(" by pressing her friend's head unnaturally deep into her pussy. ");
        t.other.arousal += 2;
        text(' ');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist >= 60) {
            text(' Mmmh… You like getting pounded in the ass while licking my cunt? I know you do.  ');
          } else {
            text(' What a good girl you are, ');
            show(t.npc.girlname, '_npc.girlname');
            text(". Don’t stop… We're far from finished. ");
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        html(
          ' is extremely <strong>Aroused (+4)</strong>' +
            " by the moment and presses her friend's face unnaturally deep into her pussy. A few seconds later, she bends forward and utters into the shivering girl's ear: ",
        );
        t.other.arousal += 4;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text("That's it, ");
              show(t.npc.girlname, '_npc.girlname');
              text(". Don’t stop licking. You're our slave. Go on!");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("I hope you're really feeling that cock in your ass. Lick harder!");
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Mmmh… Don’t stop! You still have to perform your duty up here even if ');
              show(t.other.callname, '_other.callname');
              text(' is pounding your ass.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text("I'm so proud of you, honey. You're doing really good.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Oh yeah… Don’t stop working my cunt!');
            }
            text(' ');
            if (t.ran3 === 3) {
              text("You're doing really good, honey. Keep going!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    } else if (s.lickround >= 2 || s.action >= 5) {
      text(' ');
      if (t.chance <= -30) {
        text(' ');
        t.npc.arousal -= 1;
        text(' ');
        if (t.ran3 === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(' seems appalled when she continues to lick ');
          show(t.other.girlnames, '_other.girlnames');
          text(' pussy, which she does with a painful slowness');
          if (s.action >= 5) {
            text(" - even if your hammering thrusts more or less force her to mouthfuck her friend's groin");
          }
          text('.');
        }
        text(' ');
        if (t.ran3 === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' bites her tongue while licking ');
          show(t.other.girlnames, '_other.girlnames');
          text(
            ' pussy, holding it like a piece of meat with her teeth to distance herself from the unavoidable intimacy shared with her female friend. ',
          );
          if (s.action >= 5) {
            text(
              "You hammering her from behind helps somewhat in shifting her focus away from the act she's obviously not very keen on performing.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (s.action >= 5) {
            text('With your cock hammer her body, ');
            show(t.npc.girlname, '_npc.girlname');
          } else {
            show(t.npc.girlname, '_npc.girlname');
          }
          html(
            ' has her face buried deep <em>into</em>' +
              ' her female friend as she continues the act, although with an expression of <em>distance</em>' +
              " that's very noticeable. ",
          );
          if (t.ran2 <= 2) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(':');
            });
            html(' <em>(Troubled moans)</em>');
          }
        }
        text(' ');
      }
      text(' ');
      if (t.chance <= -10 && t.chance >= -29) {
        text('  ');
        t.npc.arousal -= 1;
        text('  ');
        if (s.action >= 5) {
          text(' ');
          if (t.ran3 === 1) {
            text('With your manhood throbbing deep inside her, ');
            show(t.npc.girlname, '_npc.girlname');
            text(' continues to lick ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy – it looks sloppy and animalistic, with very little loving intimacy.');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("It's hard to tell how ");
            show(t.npc.girlname, '_npc.girlname');
            text(' is faring while her tongue goes in and out of ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy. She doesn’t look particularly aroused, however.');
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' shrieks and moans while her head moves up and down ');
            show(t.other.girlnames, '_other.girlnames');
            text(
              ' pussy. Your thrusts cause her to lose focus and it becomes more of a chore than a loving display of intimacy between her and her female friend.',
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(' doesn’t look particularily comfortable in her position and continues to work ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy more like a chore than with real intimacy.');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.npc.girlnames, '_npc.girlnames');
            text(" moans and stiffness reveal that she's probably a bit uncomfortable while licking ");
            show(t.other.girlnames, '_other.girlnames');
            text(" pussy. She's biting her tongue to distance herself.");
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is pretty expressionless while working ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy. Looking at her outstretched ass is more than enough to entice you, however. ');
            if (s.cumbuild >= 3) {
              s.cumbuild -= 1;
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.chance >= -9 && t.chance <= 0) {
        text(' ');
        if (s.action >= 5) {
          text(' ');
          if (t.ran3 === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(' looks like a fuck toy, moving back and forth into ');
            show(t.other.girlnames, '_other.girlnames');
            text(
              " pussy while you're thrusting her from behind. It's hard to tell how she's feeling about all this – she doesn’t look overly aroused, however.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' works ');
            show(t.other.girlnames, '_other.girlnames');
            text(
              " pussy with expressionless devotion, focusing on either pleasuring her female friend or taking your thrusts from behind. It's hard to tell whether she's enjoying herself or not, however.",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' seems to be too busy parrying your incoming thrusts than actually enjoying herself. She licks ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy but does it more like a chore than an intimate action.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(' moves her head further down, trying to snake herself deeper into ');
            show(t.other.girlnames, '_other.girlnames');
            text(
              " pussy. You don’t know if it's because she's enjoying herself or just want the session to end with her friend's orgasm. ",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' continues to lick ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy, rather expressionless but still with a firm determination to make her friend cum.');
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' moves her tongue up and down between ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy lips, using thorough strokes that she hopes will make her friend orgasm as soon as possible.');
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (t.chance >= 1 && t.chance <= 29) {
        text(' ');
        if (s.action >= 5) {
          text(' ');
          if (t.ran3 === 1) {
            text("While you're thrusting yourself in and out of ");
            show(t.npc.girlnames, '_npc.girlnames');
            text(" body, she's keeping herself busy licking ");
            show(t.other.girlname, '_other.girlname');
            text(' with genuine devotion – trying her best to entice her friend and make her orgasm. ');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' tries her best to focus on pleasuring ');
            show(t.other.girlname, '_other.girlname');
            text(
              ', even if your constant thrusting and pulling make it hard for her to perform any advanced techniques. ',
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' grabs ');
            show(t.other.girlname, '_other.girlname');
            text(
              " firmly around her hips so she can focus on pleasuring her friend when you're simultaneously thrusting and pulling her body from behind.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(' devotes herself eagerly on pleasuring ');
            show(t.other.girlname, '_other.girlname');
            text(", whom she's holding firmly around the hips");
            if (t.other.likesadist >= 60 || t.other.arousal >= 3) {
              text(' - while ');
              show(t.other.girlnames, '_other.girlnames');
              text(" busy pushing her friend's face deeper and deeper inside her groin.");
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' seems to genuinely enjoy herself while pleasuring ');
            show(t.other.girlname, '_other.girlname');
            text(', ');
            if (t.chance2 <= 0) {
              text('who unfortunately remains a bit distant.');
            } else {
              text('who also throws herself into the fray of sloppy mouths, moans and bodily fluids.');
            }
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' smiles and slurps her mouth over ');
            show(t.other.girlnames, '_other.girlnames');
            text(' groin, obviously enjoying herself.');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.chance >= 30) {
        text('  ');
        if (s.action >= 5) {
          text(' ');
          if (t.ran3 === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(
              ' is moaning, almost screaming, from pleasure as you hammer her from behind while pushing her face deeper and deeper into ',
            );
            show(t.other.girlnames, '_other.girlnames');
            text(' groin.');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.npc.girlnames, '_npc.girlnames');
            text(' wriggling her ');
            if (t.npc.age <= 20) {
              text('young');
            }
            text(" body while you're hammering it from behind. She's obviously enjoying herself and having to lick ");
            show(t.other.girlname, '_other.girlname');
            text(' only seems to make her more enticed. ');
          }
          text(' ');
          if (t.ran3 === 3) {
            text("You're able to feel how ");
            show(t.npc.girlname, '_npc.girlname');
            text(
              " is shaking from arousal as you're holding firmly around her hips. There's no question she's enjoying herself, a joy that she does her best to pass on to ",
            );
            show(t.other.girlname, '_other.girlname');
            text('.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(' smiles and moans from pleasure as she continues to lick ');
            show(t.other.girlname, '_other.girlname');
            text(
              '. She also does her best to keep eye contact with her friend, using her best submissive gaze to show ',
            );
            show(t.other.girlname, '_other.girlname');
            html(" that <em>she's</em> serving her right now.");
          }
          text(' ');
          if (t.ran3 === 2) {
            text("There's no question ");
            show(t.npc.girlname, '_npc.girlname');
            text(' is enjoying herself while slurping and wetting ');
            show(t.other.girlname, '_other.girlname');
            text(' with her mouth. She also tries her best to act submissively, pushing her hips up and allowing ');
            show(t.other.girlname, '_other.girlname');
            text(' to control her head.');
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' eats ');
            show(t.other.girlname, '_other.girlname');
            text(
              " like she's a dish, moaning suggestively and touching her friend's belly and clitoris with her hands while making sure her mouth doesn’t leave ",
            );
            show(t.other.girlnames, '_other.girlnames');
            text(" groin for even a second. There's no question ");
            show(t.npc.girlname, '_npc.girlname');
            text(' is enjoying herself.');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
    }
    text(' ');
    if (t.virginspec !== true && t.analvirginspec !== true) {
      text('  ');
      if (s.chance >= 1) {
        text(' ');
        if (t.other.arousal >= 9 && t.ran2 <= 2) {
          t.other.arousal += 1;
          t.up = true;
        }
        text(' ');
        if (t.other.arousal <= 8) {
          t.other.arousal += 1;
          t.up = true;
        }
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.chance <= -16) {
          text(' ');
          if (t.ran === 1) {
            text('Despite her obvious disgust, ');
            show(t.npc.girlname, '_npc.girlname');
            text(' actually manages to arouse ');
            show(t.other.girlname, '_other.girlname');
            html(' with her tongue! <br><br>');
            el('strong', {}, () => {
              show(t.other.girlname, '_other.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.other.likesadist >= 60) {
                text(' ');
                if (t.ran3 === 1) {
                  text("You're gonna learn to enjoy this, ");
                  show(t.npc.girlname, '_npc.girlname');
                  text('. ');
                  if (t.npc.age <= 19) {
                    text("You're still young. Easily molded (wry smile).");
                  }
                }
                text(' ');
                if (t.ran3 === 2) {
                  text(
                    "Lick it! Harder! We'll be doing this a lot. Your mind will only be thinking about pussy in a couple of weeks.",
                  );
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Mmmh… I'll teach you to appreciate this. Trust me.");
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran3 === 1) {
                  text('Wooow….');
                }
                text(' ');
                if (t.ran3 === 2) {
                  text('Mmmh… (pleasurable moans)');
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Oh… Oh… Easy. That's it.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text('It might be the forced situation that turns ');
            show(t.other.girlname, '_other.girlname');
            text(' on, or just her love for lesbian sex, but ');
            show(t.npc.girlname, '_npc.girlname');
            text(' actually manages to entice her partner!');
          }
          text(' ');
          if (t.ran === 3) {
            text('Despite her disgust, ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' tongue actually manages to entice ');
            show(t.other.girlname, '_other.girlname');
            text(', who moans out loud from pleasure');
            if (t.other.lesbian <= 9) {
              text(' - despite her general unwillingness to participate in anything that isn’t heterosexual');
            }
            text('.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Even if ');
            show(t.npc.girlname, '_npc.girlname');
            text(' doesn’t seem particularily aroused, she actually manages to perform a good job on ');
            show(t.other.girlname, '_other.girlname');
            text(', who soaks the lustful situation');
            if (t.other.lesbian >= 15) {
              text(' wholeheartedly');
            } else {
              text(' - at least for a second');
            }
            text('.');
          }
          text(' ');
          if (t.ran === 5) {
            text("You don’t know if it's the depraved situation playing out in front of her or if it's purely ");
            show(t.npc.girlnames, '_npc.girlnames');
            text(' tongue, but ');
            show(t.other.girlname, '_other.girlname');
            text(' seems to have been enticed - moaning out loud while carefully pressing ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' head deeper into her pussy. ');
            if (t.other.arousal >= 3 || t.other.lesbian >= 40 || t.other.likesadist >= 60) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.other.girlname, '_other.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.other.likesadist >= 60) {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("That's it, ");
                    show(t.npc.girlname, '_npc.girlname');
                    text(". You're my little slave (smile). Work it harder. Yeees!");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text("Lick it! Harder! Yes, you're my filthy little slave!");
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text('Mmmh… Open your mouth. Wider! Take it all in. Eat my crotch!');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("That's it honey, you're doing good. Sooo good!");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text("Work your little tongue. Yes. That's it.");
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Mmmh… Honey… I love it… Open wider. Move your tongue up a bit. Yes, that's it.");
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
        }
        text(' ');
        if (t.chance <= 0 && t.chance >= -15) {
          text(' ');
          if (t.ran === 1) {
            text('Despite her motionless expression, ');
            show(t.npc.girlname, '_npc.girlname');
            text(' manages to entice ');
            show(t.other.girlname, '_other.girlname');
            text(', who cannot hide her arousal!');
          }
          text(' ');
          if (t.ran === 2) {
            text('The scene playing out in front of ');
            show(t.other.girlname, '_other.girlname');
            text(
              ' – a submissive girl performing oral sex with her naked ass-cheeks up in the air, is enough to entice her. She moans from pleasure as ',
            );
            show(t.npc.girlname, '_npc.girlname');
            text(' moves her tongue up and down between her pussy lips');
            if (t.other.lesbian <= 9) {
              text(', even if she doesn’t want to admit it.');
            } else {
              html(
                " and she can't keep herself from pushing her friend's face deeper into her warm and juice-soaked groin. <br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                show(t.other.girlname, '_other.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.other.likesadist >= 60) {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("That's it, ");
                    show(t.npc.girlname, '_npc.girlname');
                    text('. Work it harder. Yeees!');
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text('Lick it! Harder!');
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Mmmh… That's it. Open your mouth. Eat my pussy!");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("You're doing good, baby.");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text('Mmmh… Work my pussy… Yes… That’s it.');
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Ohhh… Yes… You're so good.");
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
          }
          text(' ');
          if (t.ran === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' succeeds in her attempt to arouse ');
            show(t.other.girlname, '_other.girlname');
            text(', although she doesn’t express much arousal herself. ');
          }
          text(' ');
          if (t.ran === 4) {
            text('Despite ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              " lackluster performance, she actually manages to arouse her friend, who's moaning and shaking from excitement",
            );
            if (t.other.lesbian <= 9) {
              text(' - even if she tries to hide her emotions.');
            }
          }
          text(' ');
          if (t.ran === 5) {
            show(t.npc.girlname, '_npc.girlname');
            text(' actually manages to arouse her female friend, despite her rather mediocre attempt. ');
            if (t.other.arousal >= 4) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.other.girlname, '_other.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.other.likesadist >= 60) {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("You're doing good. But you can do better. Move that tongue deeper inside my pussy. Mmh…");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text("What's that? You're not comfortable? Dig deeper!");
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Mmmh… That's it. Eat my pussy! Lick my clit. ");
                    if (t.other.clitpir >= 1) {
                      text('Move that metal with your tongue.');
                    }
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("Mh… You're such a good girl, ");
                    show(t.npc.girlname, '_npc.girlname');
                    text('.');
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text('I love that tongue of yours. Yeees!');
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Ohhh… Yes… You're doing so good.");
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
        }
        text(' ');
        if (t.chance >= 1) {
          text(' ');
          if (t.ran === 1) {
            show(t.npc.girlnames, '_npc.girlnames');
            text(' tongue is actually doing wonders while working ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy.');
          }
          text(' ');
          if (t.ran === 2) {
            show(t.npc.girlnames, '_npc.girlnames');
            text(' tongue touches on just the rights spots - moving like a feather over ');
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy.');
          }
          text(' ');
          if (t.ran === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(' focuses on ');
            show(t.other.girlnames, '_other.girlnames');
            text(
              ' clitoris by pressing gently along its sides with her tongue. Every other minute, she shifts her focus by either sucking it or moving down a few inches so she can press her tongue deeper into ',
            );
            show(t.other.girlnames, '_other.girlnames');
            text(' pussy. ');
          }
          text(' ');
          if (t.ran === 4) {
            show(t.npc.girlname, '_npc.girlname');
            text(' touches on just the rights spots; sucking, licking and working ');
            show(t.other.girlname, '_other.girlname');
            text(' with her tongue');
            if (s.action >= 5) {
              text(" - while you're busy hammering her from behind");
            }
            text('.');
          }
          text(' ');
          if (t.ran === 5) {
            show(t.npc.girlname, '_npc.girlname');
            text(' ');
            if (s.action >= 5) {
              text('also');
            }
            text(" manages to entice her partner's arousal by touching on just the right spots with her tongue.");
          }
          text(' ');
          if (t.other.arousal >= 3) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.other.girlname, '_other.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.other.likesadist >= 60) {
                text(' ');
                if (t.ran3 === 1) {
                  text('Yeah baby. Oooh… I love your cute little mouth.');
                }
                text(' ');
                if (t.ran3 === 2) {
                  text('Lick it! Harder!');
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Mmmh… You're such a good girl, ");
                  show(t.npc.girlname, '_npc.girlname');
                  text('.');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran3 === 1) {
                  text("Mmmh… Move your tongue up a bit. Yes. That's it.");
                }
                text(' ');
                if (t.ran3 === 2) {
                  text("Mmmh... You're really good.");
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Ahh… Yes, baby. That's it.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.up === true && t.other.arousal <= 10) {
            html('<br><br>');
            show(t.other.girlnames, '_other.girlnames');
            html(' <strong>Arousal (+1)</strong> has increased! ');
          }
          text(' ');
        }
        text('   ');
        if (t.other.arousal >= 11) {
          html('<br><br>');
          el('strong', {}, () => {
            text('Suddenly, ');
            show(t.other.girlname, '_other.girlname');
            text(" bursts out in a loud cry as she's taken by an orgasm!");
          });
          text(' ');
          t.other.happiness += 1;
          text(' ');
          if (t.other.orgtoday === undefined) {
            text(' ');
            t.other.orgtoday = 0;
            text(' ');
            t.other.orgtot = 0;
            text(' ');
          }
          text(' ');
          t.other.orgtoday += 1;
          text(' ');
          t.other.orgtot += 1;
          text(' ');
          if (t.other.lesbian <= 73 && t.ran2 <= 2) {
            html('<br><br> Her <strong>Lesbian Devotion (+1)</strong> has increased! ');
            t.other.lesbian += 1;
            text(' ');
            t.stop = true;
            text(' ');
          }
          text('  ');
          if (
            t.other.lesbian <= 99 &&
            t.ran2 <= 1 &&
            t.stop !== true &&
            t.other.masterlove <= 74 &&
            t.other.traitvanilla <= 0 &&
            (t.other.traitperv >= 51 || t.other.traitnymfo >= 51)
          ) {
            html('<br><br> Her <strong>Lesbian Devotion (+1)</strong> has increased! ');
            t.other.lesbian += 1;
            text(' ');
          }
          text(' ');
          t.other.tempstamina -= 1;
          text(' ');
          t.other.arousal = 3;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        if (t.other.lesbian <= 9) {
          t.ran2 += 1;
        }
        html('<br><br>');
        if (t.ran2 <= 1) {
          show(t.other.girlname, '_other.girlname');
          text(" seems relaxed but isn't noticeably aroused by ");
          show(t.npc.girlnames, '_npc.girlnames');
          text(' tongue.');
        }
        text(' ');
        if (t.ran2 === 2) {
          show(t.other.girlname, '_other.girlname');
          text(' remains expressionless, her eyes shut.');
        }
        text(' ');
        if (t.ran2 >= 3) {
          show(t.other.girlname, '_other.girlname');
          text(" seems very uncomfortable. It's either something ");
          show(t.npc.girlname, '_npc.girlname');
          text(' does or just a lacking feeling of arousal.');
        }
        text(' ');
        if (t.other.arousal >= -6 && t.ran2 >= 3) {
          t.other.arousal -= 1;
        }
        text(' ');
      }
      text('  ');
    }
    text('   ');
    if (t.npc.arousal <= -3) {
      t.npc.tempstamina -= 1;
    }
    text(' ');
  }
  text('  ');
  if (s.action === 2) {
    text(' ');
    if (t.npc.arousal >= 11) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Suddenly, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' bursts out in a loud cry as ');
        show(t.other.girlnames, '_other.girlnames');
        text(' hands make her orgasm!');
      });
      text(' ');
      if (t.npc.orgtoday === undefined) {
        text(' ');
        t.npc.orgtoday = 0;
        text(' ');
        t.npc.orgtot = 0;
        text(' ');
      }
      text(' ');
      t.npc.orgtoday += 1;
      text(' ');
      t.npc.orgtot += 1;
      text(' ');
      if (t.npc.lesbian <= 73 && t.ran4 <= 2) {
        html('<br><br> Her <strong>Lesbian Devotion (+1)</strong> has increased! ');
        t.npc.lesbian += 1;
        text(' ');
        t.stop = true;
        text(' ');
      }
      text(' ');
      t.npc.arousal = 3;
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      t.npc.tempstamina -= 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.action === 4 || s.action === 7 || s.action === 8) {
    html('<br><br>');
    s.chance = t.other.oralxp;
    s.chance += t.other.kissingxp;
    s.chance /= 2;
    if (t.other.lesbian >= 25) {
      s.chance += 10;
    }
    if (t.other.lesbian >= 75) {
      s.chance += 10;
    }
    if (t.other.lesbian >= 90) {
      s.chance += 10;
    }
    if (t.other.traitsmr >= 1) {
      s.chance += 50;
    }
    s.chance += t.other.arousal;
    if (t.other.arousal >= 8) {
      s.chance += 20;
    }
    if (t.other.girlid === 6 && t.npc.girlid === 28) {
      s.chance += 30;
      text(' ');
      if (t.npc.happiness <= 99 && t.ran <= 2) {
        t.npc.happiness += 1;
      }
      text(' ');
    }
    if (t.npc.lesbian <= 14) {
      s.chance -= 10;
    }
    if (t.npc.lesbian <= 4) {
      s.chance -= 30;
    }
    if (t.npc.hygiene <= 9) {
      s.chance -= 10;
    }
    if (t.npc.hygiene <= 19) {
      s.chance -= 5;
    }
    s.chance += t.npc.arousal;
    if (t.npc.arousal >= 8) {
      s.chance += 10;
    }
    if (t.npc.lesbian <= 14) {
      text(' ');
      if (t.npc.traitvanilla >= 1) {
        s.chance -= 25;
      }
      text(' ');
      if (t.npc.traitvanilla >= 80) {
        s.chance -= 25;
      }
      text(' ');
    }
    s.chance = Math.round(s.chance);
    t.lick = true;
    if (t.virginspec === true) {
      text(' ');
      if (t.chance <= -30) {
        text(' Having her virginity taken by your cock while also being pushed down between ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' legs, create a ripple that runs through her body, caused by an odd mix of confusion, humiliation and arousal. ',
        );
      } else if (t.chance <= -10) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(' screams out loud as your cock plows through her virgin pussy, even if her cries are mostly muffled by ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' pussy-lips. ');
      } else if (t.chance <= 0) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(' fails to hold her composure as your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(
          " cock plows into her virgin pussy. She's shaking from nervousness and the surge of new emotions that run through her ",
        );
        if (t.other.age <= 20) {
          text('young');
        }
        text(' body.   ');
      } else if (t.chance <= 10) {
        text(' ');
        show(t.other.girlnames, '_other.girlnames');
        text(
          " experiences a strong, tingling sensation inside her belly that she's never felt before. The feeling grows into a surge of ecstasy that forces her to expel a slur of aroused moans and cries. ",
        );
        t.other.arousal += 3;
        text(' ');
        t.other.likepussy += 15;
        t.other.lesbian += 5;
        text(' ');
      } else {
        text(' A few seconds after having her virginity taken, ');
        show(t.other.girlname, '_other.girlname');
        text(
          " utters a primal cry that gives away her obvious arousal – the girl's hips are almost begging you to fuck her harder, while her sweat-covered face quickly returns to its duty between ",
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(' legs.  ');
        t.other.arousal += 5;
        text(' ');
        t.other.likepussy += 25;
        t.other.lesbian += 8;
        text(' ');
      }
      html('<br><br>');
      if (t.chance2 <= -15) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(" isn't particularly aroused by the situation playing out in front of her. She's looking almost afraid ");
        show(t.other.girlname, '_other.girlname');
        text(' will accidentally bite her.  ');
      } else if (t.chance2 <= 0) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " closes her eyes, neither embracing or repelling the magical moment that's playing out in front of her. The moment fades just a few seconds later, however, and ",
        );
        show(t.npc.girlname, '_npc.girlname');
        text(' grabs hold of ');
        show(t.other.girlnames, '_other.girlnames');
        text(' head, pressing the newly deflowered girl deeper into her pussy.  ');
      } else if (t.chance2 <= 15) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' seems tremendously <strong>Aroused (+2)</strong>' +
            " by the situation, being part of a traditional Hakusan sex rite – a virgin who loses her virginity while licking another girl's pussy.  ",
        );
        t.npc.arousal += 2;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(" That's it, ");
            show(t.other.girlname, '_other.girlname');
            text('. Dig deeper with that little tongue of yours! ');
          } else {
            text(' Oh… Honey… Please… Don’t stop. ');
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' is deeply <strong>Aroused (+3)</strong>' +
            ' by this magical moment – having a virgin girl licking her pussy in the same <em>moment</em>' +
            ' she actually loses her virginity.  ',
        );
        t.npc.arousal += 3;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "Better get used to this, bitch. All you'll ever do from now on is working like the sex slave you are!",
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "I won't accept a second's sloppiness even with a throbbing cock inside you! Continue! That's it. Lick harder. Mmmh…",
              );
            }
            text(' ');
            if (t.ran3 >= 3) {
              text("Mmmh, that's it, slave. Lick me wet!");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text("Mmmh… That's it.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("You're such a good ");
              if (t.other.age <= 19) {
                text('little');
              }
              text(' girl, ');
              show(t.other.girlname, '_other.girlname');
              text('!');
            }
            text(' ');
            if (t.ran3 >= 3) {
              text("You're doing really good, honey. Mmmh… open wider. Taste my pussy!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    } else if (t.analvirginspec === true) {
      text('   ');
      if (t.chance2 <= -30) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(
          ' continues to moan and yelp for at least a couple of minutes. Having her anal virginity taken while working ',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' pussy seems to have completely struck her off balance and she doesn’t seem know how to handle the situation. ',
        );
        show(t.other.girlnames, '_other.girlnames');
        html(
          ' <strong>Submissive Trait Value (+10)</strong> and <strong>WILLPOWER (-2)</strong>' +
            ' have been modified. ',
        );
        t.other.traitsub += 10;
        t.other.willpower -= 2;
        text(' ');
      } else if (t.chance2 <= -10) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(
          ' continues to shiver for at least a couple of minutes. The odd sensation of having her anal virginity taken while also licking ',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(" pussy is something that'll leave permanent psychological marks. ");
        show(t.other.girlnames, '_other.girlnames');
        html(' <strong>Submissive Trait Value (+20)</strong>');
        if (t.other.arousal >= 1) {
          html(', <strong>Perverted Trait Value (+5)</strong>');
          t.other.traitperv += 5;
        }
        html(' and <strong>WILLPOWER (-3)</strong> have been modified. ');
        t.other.traitsub += 20;
        t.other.willpower -= 3;
        text(' ');
      } else if (t.chance2 <= 0) {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        html(
          ' twitches and moans from an odd mix of humiliation and excitement. Having to experience anal sex for the very first time when licking another girl is obviously not very common. <br>' +
            '<br>',
        );
        show(t.other.girlnames, '_other.girlnames');
        html(' <strong>Submissive Trait Value (+20)</strong>');
        if (t.other.arousal >= 1) {
          html(', <strong>Perverted Trait Value (+10)</strong>');
          t.other.traitperv += 10;
        }
        html(' and <strong>WILLPOWER (-3)</strong> have been modified. ');
        t.other.traitsub += 20;
        t.other.willpower -= 3;
        text(' ');
      } else if (t.chance2 <= 10) {
        text(' After a minute of nervous discomfort, ');
        show(t.other.girlnames, '_other.girlnames');
        text(' works up a surprisingly strong excitement that causes shivers of lust to run through her ');
        if (t.other.age <= 20) {
          text('young');
        } else {
          text('sweat-covered');
        }
        html(' body. <br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text('Ooh… Oh… ');
              show(t.other.callname, '_other.callname');
              text('… Fuck me…');
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Oooh… yeees….');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Mmmh… Ouch! Yes…');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text("Mmmh… Please, be careful. That's it. Slowly.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Oh… you're so big, ");
              show(t.other.callname, '_other.callname');
              text('.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Fuuuck… I didn't… Mmm… ");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        t.other.arousal += 5;
        text(' ');
      } else {
        text(' ');
        show(t.other.girlname, '_other.girlname');
        text(
          " screams out loud in response to the expanding sensation in her anus. It's partly because of the pain, but mostly due to her rumbling excitement that builds up to an uncontrollable force that causes her to shake from ecstasy.  ",
        );
        t.other.masterlove += 10;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.other.girlname, '_other.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.other.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text('YES! Please, ');
              show(t.other.callname, '_other.callname');
              text(", fuck my harder! I'm your anal princess! I love you!");
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Oh, YES! Please! Fuck me!');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Mmmmh! FUCK ME! YES!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text('OH Moons. Fuuuck!');
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Yes, Yes! YES! That's it! Fuck me, ");
              show(t.other.callname, '_other.callname');
              text('.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Ooh… Ooh… Oh… Yes… Mmmh…!');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        show(t.other.girlnames, '_other.girlnames');
        html(' <strong>Submissive Trait Value (+20)</strong>');
        if (t.other.arousal >= 1) {
          html(', <strong>Perverted Trait Value (+5)</strong>');
          t.other.traitperv += 5;
        }
        html(' and <strong>WILLPOWER (-1)</strong> have been modified. ');
        t.other.traitsub += 20;
        t.other.willpower -= 1;
        text(' ');
        t.other.arousal += 5;
        text(' ');
        t.other.likeanal += 25;
        t.other.lesbian += 8;
        text(' ');
      }
      html('<br><br>');
      if (t.chance2 <= -15) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(" doesn’t look particularly aroused by the situation playing out in front of her. She's keeping ");
        show(t.other.girlnames, '_other.girlnames');
        text(" head at a distance, afraid she'll accidentally get scraped by her friend's teeth.  ");
      } else if (t.chance2 <= 0) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' closes her eyes, neither embracing or repelling the special situation playing out in front of her. The moment fades just a few seconds later, however, and ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text(' grabs hold of ');
        show(t.other.girlnames, '_other.girlnames');
        html(' head, pressing her friend deeper into her pussy.  <br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(' Don’t forget your chores up here, ');
            show(t.other.girlname, '_other.girlname');
            text(". That's it. Go deeper with your tongue! ");
          } else {
            text(" You're such a good girl, ");
            show(t.other.girlname, '_other.girlname');
            text('. ');
          }
          text(' ');
        });
        text(' ');
      } else if (t.chance2 <= 15) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(' seems tremendously <strong>Aroused (+2)</strong> by the situation and almost suffocates ');
        show(t.other.girlname, '_other.girlname');
        text(" by pressing her friend's head unnaturally deep into her pussy. ");
        t.npc.arousal += 2;
        text(' ');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(' Mmmh… You like getting pounded in the ass while licking my cunt? I know you do.  ');
          } else {
            text(' What a good girl you are, ');
            show(t.other.girlname, '_other.girlname');
            text(". Don’t stop… We're far from finished. ");
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' is extremely <strong>Aroused (+4)</strong>' +
            " by the moment and presses her friend's face unnaturally deep into her pussy. A few seconds later, she bends forward and utters into the shivering girl's ear: ",
        );
        t.npc.arousal += 4;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(' ');
            if (t.ran3 === 1) {
              text("That's it, ");
              show(t.other.girlname, '_other.girlname');
              text(". Don’t stop licking. You're our slave. Go on!");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("I hope you're really feeling that cock in your ass. Lick harder!");
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Mmmh… Don’t stop! Even if ');
              show(t.npc.girlname, '_npc.girlname');
              text(' is pounding your sweet, little ass, you still have to perform your duty up here.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text("I'm so proud of you, honey. You're doing really good.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Oh yeah… Don’t stop working my cunt!');
            }
            text(' ');
            if (t.ran3 === 3) {
              text("You're doing really good, honey. Keep going!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    } else if (s.lickround2 >= 2 || s.action >= 7) {
      text(' ');
      if (t.chance2 <= -30) {
        text(' ');
        t.other.arousal -= 1;
        text(' ');
        if (t.ran3 === 1) {
          show(t.other.girlname, '_other.girlname');
          text(' seems appalled when she continues to lick ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' pussy, which she does with a painful slowness');
          if (s.action >= 5) {
            text(" - even if your hammering thrusts more or less force her to mouthfuck her friend's groin");
          }
          text('.');
        }
        text(' ');
        if (t.ran3 === 2) {
          show(t.other.girlname, '_other.girlname');
          text(' bites her tongue while licking ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' pussy, holding it like a piece of meat with her teeth to distance herself from the unavoidable intimacy shared with her female friend. ',
          );
          if (s.action >= 5) {
            text(
              "You hammering her from behind helps somewhat in shifting her focus away from the act she's obviously not very keen on performing.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (s.action >= 5) {
            text('With your cock hammering her body, ');
            show(t.other.girlname, '_other.girlname');
          } else {
            show(t.other.girlname, '_other.girlname');
          }
          html(
            ' has her face buried deep <em>into</em>' +
              ' her female friend as she continues the act, although with an expression of <em>distance</em>' +
              " that's very noticeable. ",
          );
          if (t.ran2 <= 2) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.other.girlname, '_other.girlname');
              text(':');
            });
            html(' <em>(Troubled moans)</em>');
          }
        }
        text(' ');
      }
      text(' ');
      if (t.chance2 <= -10 && t.chance2 >= -29) {
        text('  ');
        t.other.arousal -= 1;
        text(' ');
        if (s.action >= 7) {
          text(' ');
          if (t.ran3 === 1) {
            text('With your manhood throbbing deep inside her, ');
            show(t.other.girlname, '_other.girlname');
            text(' continues to lick ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy – it looks sloppy and animalistic, with very little loving intimacy.');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("It's hard to tell how ");
            show(t.other.girlname, '_other.girlname');
            text(' is faring while her tongue goes in and out of ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy. She doesn’t look particularly aroused, however.');
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' shrieks and moans while her head moves up and down ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              ' pussy. Your thrusts cause her to lose focus and it becomes more of a chore than a loving display of intimacy between her and her female friend.',
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            text(' doesn’t look particularly comfortable in her position and continues to work ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy more like a chore than with real intimacy.');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.other.girlnames, '_other.girlnames');
            text(" moans and stiffness reveal that she's probably a bit uncomfortable while licking ");
            show(t.npc.girlnames, '_npc.girlnames');
            text(" pussy. She's biting her tongue to distance herself.");
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' is pretty expressionless while working ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy. Looking at her outstretched ass is more than enough to entice you, however. ');
            if (s.cumbuild >= 3) {
              s.cumbuild -= 1;
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.chance2 >= -9 && t.chance2 <= 0) {
        text(' ');
        if (s.action >= 7) {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            text(' looks like a fuck toy, moving back and forth into ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              " pussy while you're thrusting her from behind. It's hard to tell how she's feeling about all this – she doesn’t look overly aroused, however.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.other.girlname, '_other.girlname');
            text(' works ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              " pussy with expressionless devotion, focusing on either pleasuring her female friend or taking your thrusts from behind. It's hard to tell whether she's enjoying herself or not, however.",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' seems to be too busy parrying your incoming thrusts than actually enjoying herself. She licks ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy but does it more like a chore than an intimate action.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            text(' moves her head further down, trying to snake herself deeper into ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              " pussy. You don’t know if it's because she's enjoying herself or just want the session to end with her friend's orgasm. ",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.other.girlname, '_other.girlname');
            text(' continues to lick ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy, rather expressionless but still with a firm determination to make her friend cum.');
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' moves her tongue up and down between ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy lips, using thorough strokes that she hopes will make her friend orgasm as soon as possible.');
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (t.chance2 >= 1 && t.chance2 <= 29) {
        text(' ');
        if (s.action >= 7) {
          text(' ');
          if (t.ran3 === 1) {
            text("While you're pushing yourself in and out of ");
            show(t.other.girlnames, '_other.girlnames');
            text(' body, she keeps herself busy licking ');
            show(t.npc.girlname, '_npc.girlname');
            text(' with genuine devotion – trying her best to entice her friend and make her orgasm. ');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.other.girlname, '_other.girlname');
            text(' tries her best to focus on pleasuring ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              ', even if your constant thrusting and pulling make it hard for her to perform any advanced techniques. ',
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' grabs ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " firmly around her hips so she can focus on pleasuring her friend when you're simultaneously thrusting and pulling her body from behind.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            text(' devotes herself eagerly on pleasuring ');
            show(t.npc.girlname, '_npc.girlname');
            text(", whom she's holding firmly around the hips");
            if (t.npc.likesadist >= 60 || t.npc.arousal >= 3) {
              text(' - while ');
              show(t.npc.girlnames, '_npc.girlnames');
              text(" busy pushing her friend's face deeper and deeper inside her wet groin");
            }
            text('.');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.other.girlname, '_other.girlname');
            text(' seems to genuinely enjoying herself while pleasuring ');
            show(t.npc.girlname, '_npc.girlname');
            text(', ');
            if (t.chance2 <= 0) {
              text('who unfortunately remains a bit distant.');
            } else {
              text('who also throws herself into the fray of sloppy mouths, moans and bodily fluids.');
            }
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' smiles and slurps her mouth over ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' groin, obviously enjoying herself.');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.chance2 >= 30) {
        text('  ');
        if (s.action >= 7) {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            text(
              ' is moaning, almost screaming, from pleasure as you hammering her from behind while pushing her face deeper and deeper into ',
            );
            show(t.npc.girlnames, '_npc.girlnames');
            text(' groin.');
          }
          text(' ');
          if (t.ran3 === 2) {
            show(t.other.girlnames, '_other.girlnames');
            text(' wriggling her ');
            if (t.other.age <= 20) {
              text('young');
            }
            text(" body while you're hammering it from behind. She's obviously enjoying herself and having to lick ");
            show(t.npc.girlname, '_npc.girlname');
            text(' only seems to make her more enticed. ');
          }
          text(' ');
          if (t.ran3 === 3) {
            text("You're able to feel how ");
            show(t.other.girlname, '_other.girlname');
            text(
              " is shaking from arousal as you're holding firmly around her hips. There's no question she's enjoying herself, a joy that she does her best to pass on to ",
            );
            show(t.npc.girlname, '_npc.girlname');
            text('.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran3 === 1) {
            show(t.other.girlname, '_other.girlname');
            text(' smiles and moans from pleasure as she continues to lick ');
            show(t.npc.girlname, '_npc.girlname');
            html(
              '. She also does her best to keep her eyes on her friend, using a submissive gaze that signals she has her <em>' +
                'full attention</em> right now.',
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text("There's no question ");
            show(t.other.girlname, '_other.girlname');
            text(' is enjoying herself while slurping and wetting ');
            show(t.npc.girlname, '_npc.girlname');
            text(' with her mouth. She also tries her best to act submissively, pushing her hips up and allowing ');
            show(t.npc.girlname, '_npc.girlname');
            text(' to control her head.');
          }
          text(' ');
          if (t.ran3 === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' eats ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " like she's a dish, moaning suggestively and touching her friend's belly and clitoris with her hands while making sure her mouth doesn’t leave ",
            );
            show(t.npc.girlnames, '_npc.girlnames');
            text(" groin for even a second. There's no question ");
            show(t.other.girlname, '_other.girlname');
            text(' is enjoying herself.');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
    }
    text(' ');
    if (t.virginspec !== true && t.analvirginspec !== true) {
      text('  ');
      if (s.chance >= 1) {
        text(' ');
        if (t.npc.arousal >= 9 && t.ran2 <= 2) {
          t.npc.arousal += 1;
          t.up = true;
        }
        text(' ');
        if (t.npc.arousal <= 8) {
          t.npc.arousal += 1;
          t.up = true;
        }
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.chance <= -16) {
          text(' ');
          if (t.ran === 1) {
            text('Despite her obvious disgust, ');
            show(t.other.girlname, '_other.girlname');
            text(' actually manages to arouse ');
            show(t.npc.girlname, '_npc.girlname');
            html(' with her tongue! <br><br>');
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.npc.likesadist >= 60) {
                text(' ');
                if (t.ran3 === 1) {
                  text("You're gonna learn to enjoy this, ");
                  show(t.other.girlname, '_other.girlname');
                  text('. ');
                  if (t.other.age <= 19) {
                    text("You're still young. So much to learn.");
                  }
                }
                text(' ');
                if (t.ran3 === 2) {
                  text(
                    "Lick it! Harder! We'll be doing this a lot. Your mind will only be thinking about pussy in a couple of weeks.",
                  );
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Mmmh… I'll teach you to appreciate this. Trust me.");
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran3 === 1) {
                  text('Wooow….');
                }
                text(' ');
                if (t.ran3 === 2) {
                  text('Mmmh… (pleasurable moans)');
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Oh… Oh… Easy. That's it.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text('It might be the forced situation that turns ');
            show(t.npc.girlname, '_npc.girlname');
            text(' on, or just her love for lesbian sex, but ');
            show(t.other.girlname, '_other.girlname');
            text(' actually manages to entice her partner!');
          }
          text(' ');
          if (t.ran === 3) {
            text('Despite her disgust, ');
            show(t.other.girlnames, '_other.girlnames');
            text(' tongue actually manages to entice ');
            show(t.npc.girlname, '_npc.girlname');
            text(', who moans out loud from pleasure');
            if (t.npc.lesbian <= 9) {
              text(' - despite her general unwillingness to participate in anything that isn’t heterosexual');
            }
            text('.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Even if ');
            show(t.other.girlname, '_other.girlname');
            text(' doesn’t seem particularly aroused, she actually manages to perform a good job on ');
            show(t.npc.girlname, '_npc.girlname');
            text(', who soaks the lustful situation');
            if (t.npc.lesbian >= 15) {
              text(' wholeheartedly');
            } else {
              text(' - at least for a second');
            }
            text('.');
          }
          text(' ');
          if (t.ran === 5) {
            text("You don’t know if it's the depraved situation playing out in front of her or if it's purely ");
            show(t.other.girlnames, '_other.girlnames');
            text(' tongue, but ');
            show(t.npc.girlname, '_npc.girlname');
            text(' seems to have been enticed - moaning out loud while carefully pressing ');
            show(t.other.girlnames, '_other.girlnames');
            text(' head deeper into her pussy. ');
            if (t.npc.arousal >= 3 || t.npc.lesbian >= 40 || t.npc.likesadist >= 60) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.npc.girlname, '_npc.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.npc.likesadist >= 60) {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("That's it, ");
                    show(t.other.girlname, '_other.girlname');
                    text(". You're my little slave (smile). Work it harder. Yeees!");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text("Lick it! That's it. Slither that tongue all the way inside.");
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text('Mmmh… Deeper. I wanna fell that tongue of yours all the way inside me.');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("That's it honey, you're doing good. Sooo good!");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text("Work your little tongue. Yes. That's it.");
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Mmmh…. Honey… I love it… Open wider. Move your tongue up a bit. Yes, that's it.");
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
        }
        text(' ');
        if (t.chance <= 0 && t.chance >= -15) {
          text(' ');
          if (t.ran === 1) {
            text('Despite her motionless expression, ');
            show(t.other.girlname, '_other.girlname');
            text(' manages to entice ');
            show(t.npc.girlname, '_npc.girlname');
            text(', who cannot hide her arousal!');
          }
          text(' ');
          if (t.ran === 2) {
            text('The scene playing out in front of ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              ' – a submissive girl performing oral sex with her naked ass-cheeks up in the air, is enough to entice her. She moans from pleasure as ',
            );
            show(t.other.girlname, '_other.girlname');
            text(' moves her tongue up and down between her pussy lips');
            if (t.npc.lesbian <= 9) {
              text(', even if she doesn’t want to admit it.');
            } else {
              html(
                " and she can't keep herself from pushing her friend's face deeper into her warm and juice-soaked groin. <br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                show(t.npc.girlname, '_npc.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.npc.likesadist >= 60) {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("That's it, ");
                    show(t.other.girlname, '_other.girlname');
                    text('. Work it harder. Yeees!');
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text('Lick it! Harder!');
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Mmmh… That's it. Open your mouth. Eat my pussy!");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("You're doing good, baby.");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text('Mmmh… Work my pussy… Yes… That’s it.');
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Ohhh… Yes… You're so good.");
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
          }
          text(' ');
          if (t.ran === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' succeeds in her attempt to arouse ');
            show(t.npc.girlname, '_npc.girlname');
            text(', although she doesn’t express much arousal herself. ');
          }
          text(' ');
          if (t.ran === 4) {
            text('Despite ');
            show(t.other.girlnames, '_other.girlnames');
            text(
              " lackluster performance, she actually manages to arouse her friend, who's moaning and shaking from excitement",
            );
            if (t.npc.lesbian <= 9) {
              text(' - even if she tries to hide her emotions.');
            }
          }
          text(' ');
          if (t.ran === 5) {
            show(t.other.girlname, '_other.girlname');
            text(' actually manages to arouse her female friend, despite her rather mediocre attempt. ');
            if (t.npc.arousal >= 4) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.npc.girlname, '_npc.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.npc.likesadist >= 60) {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("You're doing good. But you can do better. Move that tongue deeper inside my pussy. Mmh…");
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text("What's that? You're not comfortable? Dig deeper!");
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Mmmh… That's it. Eat my pussy! Lick my clit. ");
                    if (t.npc.clitpir >= 1) {
                      text('Move that metal with your tongue.');
                    }
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran3 === 1) {
                    text("Mh… You're such a good girl, ");
                    show(t.other.girlname, '_other.girlname');
                    text('.');
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text('I love that tongue of yours. Yeees!');
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("Ohhh… Yes… You're doing so good.");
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
        }
        text(' ');
        if (t.chance >= 1) {
          text(' ');
          if (t.ran === 1) {
            show(t.other.girlnames, '_other.girlnames');
            text(' tongue is doing wonders while working ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy.');
          }
          text(' ');
          if (t.ran === 2) {
            show(t.other.girlnames, '_other.girlnames');
            text(' tongue touches on just the rights spots - moving like a feather over ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy.');
          }
          text(' ');
          if (t.ran === 3) {
            show(t.other.girlname, '_other.girlname');
            text(' focuses on ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              ' clitoris by pressing gently along its sides with her tongue. Every other minute, she shifts her focus by either sucking it or moving down a few inches so she can press her tongue deeper into ',
            );
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy. ');
          }
          text(' ');
          if (t.ran === 4) {
            show(t.other.girlname, '_other.girlname');
            text(' touches on just the rights spots; sucking, licking and working ');
            show(t.npc.girlname, '_npc.girlname');
            text(' with her tongue');
            if (s.action >= 5) {
              text(" - while you're busy hammering her from behind");
            }
            text('.');
          }
          text(' ');
          if (t.ran === 5) {
            show(t.other.girlname, '_other.girlname');
            text(' ');
            if (s.action >= 5) {
              text('also');
            }
            text(' manages to entice her partner by touching on just the right spots with her tongue.');
          }
          text(' ');
          if (t.npc.arousal >= 3) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.npc.likesadist >= 60) {
                text(' ');
                if (t.ran3 === 1) {
                  text('Deeper! Mmmh, yeah!');
                }
                text(' ');
                if (t.ran3 === 2) {
                  text('Good girl. Go on!');
                }
                text(' ');
                if (t.ran3 === 3) {
                  text('Open up! Stuff your mouth full with my pussy lips!');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran3 === 1) {
                  text('Oh… Honey…');
                }
                text(' ');
                if (t.ran3 === 2) {
                  text("Yeah… That's it!");
                }
                text(' ');
                if (t.ran3 === 3) {
                  text('MMmh… Honey…');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.up === true && t.npc.arousal <= 10) {
            html('<br><br>');
            show(t.npc.girlnames, '_npc.girlnames');
            html(' <strong>Arousal (+1)</strong> has increased! ');
          }
          text(' ');
        }
        text('   ');
        if (t.npc.arousal >= 11) {
          html('<br><br>');
          el('strong', {}, () => {
            text('Suddenly, ');
            show(t.npc.girlname, '_npc.girlname');
            text(" bursts out in a loud cry as she's taken by an orgasm!");
          });
          text(' ');
          t.npc.happiness += 1;
          text(' ');
          if (t.npc.lesbian <= 73 && t.ran2 <= 2) {
            html('<br><br> Her <strong>Lesbian Devotion (+1)</strong> has increased! ');
            t.npc.lesbian += 1;
            text(' ');
            t.stop = true;
            text(' ');
          }
          text('  ');
          if (
            t.npc.lesbian <= 99 &&
            t.ran2 <= 1 &&
            t.stop !== true &&
            t.npc.masterlove <= 74 &&
            t.npc.traitvanilla <= 0 &&
            (t.npc.traitperv >= 51 || t.npc.traitnymfo >= 51)
          ) {
            html('<br><br> Her <strong>Lesbian Devotion (+1)</strong> has increased! ');
            t.npc.lesbian += 1;
            text(' ');
          }
          text(' ');
          t.npc.tempstamina -= 1;
          text(' ');
          t.npc.arousal = 3;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        if (t.npc.lesbian <= 9) {
          t.ran2 += 1;
        }
        html('<br><br>');
        if (t.ran2 <= 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(" seems relaxed but isn't noticeably aroused by ");
          show(t.other.girlnames, '_other.girlnames');
          text(' tongue.');
        }
        text(' ');
        if (t.ran2 === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' remains expressionless, her eyes shut.');
        }
        text(' ');
        if (t.ran2 >= 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(" seems very uncomfortable. It's either something ");
          show(t.other.girlname, '_other.girlname');
          text(' does or just a lacking feeling of arousal.');
        }
        text(' ');
        if (t.npc.arousal >= -6 && t.ran2 >= 3) {
          t.npc.arousal -= 1;
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (t.other.arousal <= -3) {
      t.other.tempstamina -= 1;
    }
    text(' ');
  }
}
