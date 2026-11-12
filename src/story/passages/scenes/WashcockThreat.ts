// Migrated from Twine passage "WashcockThreat".
import { el, html, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'WashcockThreat', tags: [] };

export default function p_WashcockThreat() {
  if (s.iswashingcock === true && s.action5 === true) {
    text(' ');
    s.washtimetotal += s.preoraltime;
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    s.descroll2 = random(1, 6);
    text(' ');
    if (s.washcockrounds === 1) {
      text(' ');
      s.descroll = random(1, 6);
      text(' ');
      if (s.firstclean === true) {
        text(' ');
        if (s.descroll === 1) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('Hey! Not so fast! Listen now. I’m gonna teach you something important. I like it when a ');
            show(t.callit, '_callit');
            text(' cleans her ');
            show(t.callyou, '_callyou');
            html(
              "'s cock before the blowjob begins. <br><br>" +
                ' So, get your tongue down there and show me what you can do.',
            );
          });
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<strong>You:</strong> <em>' +
              'Wait! Don’t be so fucking eager! I like to get my genitals cleaned before a girl blows me.<br><br>' +
              ' So, let me see what you can do with your tongue first!</em>',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<strong>You:</strong> <em>' +
              'Before we begin, I want you to lick my balls clean. I thought you said they needed to get washed?</em>',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            '<strong>You:</strong> <em>' +
              'I’m gonna be really kind. Since you didn’t like the smell of my cock, I want you to clean it before we start. And you’re gonna do it with your tongue!</em>',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            '<strong>You:</strong> <em>' +
              'Haha! Not so fast! You’re a naughty, cock-hungry little girl, aren’t you? You’re gonna get your fair amount of cock. I promise. But you’ll have to do something about my sweaty balls before we begin. Get your tongue in there and clean them really good.</em>',
          );
        }
        text(' ');
        if (s.descroll === 6) {
          html(
            '<strong>You:</strong> <em>' +
              "Wait! I want your face planted in my ball-sack first. Lick my balls clean. I'll tell you when the blowjob begins.</em>",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.firstclean === false) {
        text(' ');
        if (s.descroll2 === 1) {
          html(
            '<strong>You:</strong> <em>' +
              'So, you think I smell bad? Well, get your tongue in there then and clean it before we begin!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html(
            '<strong>You:</strong> <em>' +
              'Wash my cock with your tongue before we begin. Then it won’t taste so bad when you blow it.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            '<strong>You:</strong> <em>' +
              'Wait! I need to get rid of all the ball-sweat before we begin, don’t you think? Lick my balls! </em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          html(
            '<strong>You:</strong> <em>' +
              'Hey, get your tongue in there and clean my cock first! We both know it needs a good wash.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          html(
            '<strong>You:</strong> <em>' +
              'Wait, wait, wait! You think I smell bad? Well, let’s do something about that. Get your tongue on my ball-sack and start licking it!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 6) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('Hey, not so fast! Get your cute little tongue around my shaft and clean it first! ');
            if (s.age <= 19) {
              text(
                "Hehe, I know how cock-hungry teenagers can be. You're gonna get your fair share of manliness, I promise. ",
              );
            }
          });
        }
        text(' ');
      }
      html('<br><br>');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        html(
          " removes your penis from her mouth. You notice how trails of tears have begun to stream down her cheeks. She's obviously become even further abhorred by your new degrading command.<br>" +
            '<br>' +
            ' A string of salty precum connects your shaft with her lips for a couple of seconds before the girl smears the sludge over your cock’s underside, as she reluctantly begins to clean it with her tongue.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        show(s.girlname, '$girlname');
        html(
          ' removes your cock from her mouth and looks up at you with pleading eyes – asking you one last time to let her off the hook. The girl lets out a sigh after failing to wake your mercy and starts reluctantly to lick the underside of your shaft. <br>' +
            '<br>' +
            "Her moans and trembling eyelids tell you that she’s utterly repulsed by having to go through such a degrading act. But she's doing it, probably afraid of how you might act against disobedience. ",
        );
        s.masterlove -= 3;
      }
      text(' ');
      if (s.descroll === 3) {
        show(s.girlname, '$girlname');
        text(
          " shakes her head and tries to plead with you one last time, hoping that you’ll show her mercy. But she submits after you've physically forced the girl's face closer to your pungent cock, and she starts licking its underside with obedient, shivering laps. ",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(' Horrified by your degrading command, ');
        show(s.girlname, '$girlname');
        html(
          ' does her best not to retch as she starts to lick the underside of your penis, after fruitlessly giving you one last pleading look. <br>' +
            '<br>' +
            ' Her tongue shivers as it works its way up and down your shaft, and unpleasant moans reveal the girl’s aversion toward the ordeal you force her to go through. ',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl looks at you with watery eyes and utters:');
      }
      text(' ');
      if (s.descroll === 6) {
        text('The girl becomes horrified by your command and says out loud:');
      }
      text(' ');
      if (s.descroll >= 5) {
        s.descroll3 = random(1, 4);
        html('<br><br>');
        if (s.descroll3 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No! No, please! I just can’t! That’s so disgusting!</em>');
        }
        text(' ');
        if (s.descroll3 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('No! Please, ');
            show(s.callname, '$callname');
            text(', I’ll let you fuck me anyway you want! Just don’t let me do something so disgusting!');
          });
        }
        text(' ');
        if (s.descroll3 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No, please! Do I really have to?</em>');
        }
        text(' ');
        if (s.descroll3 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Sobbing) No, no ');
            show(s.callname, '$callname');
            text(', I’m gonna throw up if you force me to do that!');
          });
        }
        html('<br><br> But her pleads are futile. After you’ve shown ');
        show(s.girlname, '$girlname');
        text(
          ' that she must obey her master, the girl begins to kiss and lick your genitals while fighting the urge to puke as the salty taste of ',
        );
        if (s.masterage >= 40) {
          text("old-man's");
        } else {
          text('manly');
        }
        text(' sweat fills her mouth. ');
      }
      text(' ');
      s.willpower -= 2;
      text(' ');
      s.masterlove -= 2;
      text(' ');
      s.firstclean = false;
      text(' ');
      if (s.likesadist <= 29) {
        s.arousal -= 2;
      }
      text(' ');
      s.humiliation += 2;
      text(' ');
      s.scarefactor += 1;
      text(' ');
      s.oralwear += 1;
      text(' ');
    }
    text(' ');
    if (s.washcockrounds === 2) {
      text(' ');
      if (s.descroll === 1) {
        text(' After physically assimilating the taste of your penis, ');
        show(s.girlname, '$girlname');
        text(
          ' expands her area and moves her tongue down over the lower part of your ball-sack. She caresses it gently with a set of pouting lips before planting her nose and mouth around the root of your shaft.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('Slimy strings of precum and saliva connect ');
        show(s.girlnames, '$girlnames');
        html(
          " lips with the head of your penis, as she has to pull herself backward repeatedly due to becoming overwhelmed by your cock's muskiness.<br>" +
            '<br>' +
            ' But after mustering all her willpower, she successfully continues the degrading act, although still trying to avoid the worst spots of filth.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        show(s.girlname, '$girlname');
        html(
          ' coughs and moans as she’s forced to continue drilling her tongue inside the smelly crevasses of your groin.<br>' +
            '<br>' +
            'The girl moves her mouth all over your genital area in an attempt to both please you and hopefully end this ordeal as soon as possible. She scrapes her lips along the shaft’s over- and undersides, sucks at your ball-sack, and licks up every drop of sweat and body fluids she can find. After her total do-over, ',
        );
        show(s.girlname, '$girlname');
        text(' looks up at you with pleading eyes, hoping that you deem her finished.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('You pull your foreskin back and make the entire glans available for ');
        show(s.girlname, '$girlname');
        html(
          ' to clean. She accepts the salty explosion of man-taste in her mouth and starts to move her tongue around it with tenacious motions. <br>' +
            '<br>' +
            'After giving it a thorough cleaning, strings of viscous saliva connect her lips with your cockhead as she pulls it out and looks at you with pleading eyes, hoping that the ordeal is over.',
        );
        s.happiness -= 2;
        if (s.willpower >= 15) {
          s.willpower -= 1;
        }
      }
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.humiliation += 2;
      text(' ');
    }
    text(' ');
    if (s.washcockrounds === 3) {
      text(' ');
      if (s.descroll === 1) {
        text('As ');
        show(s.girlname, '$girlname');
        html(
          " continues to slurp around the root of your shaft, a sludge of bodily slime expels from the girl's mouth and streams down over her breasts before settling in the crevasses of her groin.<br>" +
            '<br>' +
            'She doesn’t seem to care about the sloppiness, though, and shifts her focus to your scrotum by licking and sucking its sides, while trying to avoid the flailing strings of precum that’s still hanging from your penis.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        show(s.girlname, '$girlname');
        html(
          ' lets out a retch as the muskiness becomes too much for her to endure. She gathers herself and continues but holds her nose to escape the horrible taste.<br>' +
            '<br>' +
            ' The girl’s tongue works its way down your scrotum and over at its sides during the following five minutes. But her focus is constantly disturbed by uncontrollable shivers, that are actually pretty arousing; especially when you force her ',
        );
        if (s.body <= 2) {
          text('little');
        }
        html(
          ' face against your genitals and plant it deep into the warmth between your cock and ball-sack. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Mmmh… Ooouch…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Mmnn… Nnno…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Pl… N…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Nnnn…. (sobbing)');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Whh… Mmm… Ooww…');
          }
          text(' ');
          if (s.descroll2 === 6) {
            text('Oow… Nn…');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        show(s.girlname, '$girlname');
        text(
          ' focuses solely on the root of your penis as she continues to clean your genitals; especially the upper side, where her tongue laps your pubic hair clean from sweat and grime.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        show(s.girlname, '$girlname');
        html(
          ' takes an unallowed break from the appalling act you’re forcing her through, and turns her face away from your sweat-laced penis. She tries to hold on to your shaft with shivering hands while coughing uncontrollably, due to the putridness surrounding your groin area.<br>' +
            '<br>' +
            " But the pause is only temporary - you force the girl back into the grimy mess between your legs, and she'll have to continue pleasing you with her tongue until you say otherwise.",
        );
      }
      text(' ');
      if (s.likesadist <= 39) {
        s.arousal -= 1;
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (s.washcockrounds === 4) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlnames, '$girlnames');
        text(
          " becoming more and more exhausted. She has to catch her breath frequently between the revolting sessions you force her to endure, which by now is nothing more than a sloppy display of savagery and sadism. The girl’s sweat-covered face and empty eyes tell you that you’ve pushed her way too far and that your abuse has made a dent in your relationship that'll take a long time to repair. ",
        );
        s.masterlove -= 2;
      }
      text(' ');
      if (s.descroll === 2) {
        text('You force ');
        show(s.girlname, '$girlname');
        text(
          ' to continue by grabbing her by the temples and taking full control over her mission. No sloppiness is allowed; you make sure the girl’s tongue stays tenaciously pressed against your genitals, and that it licks every last drop of sweat away.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('Understanding that her predicament isn’t over, ');
        show(s.girlname, '$girlname');
        html(
          ' makes tired tugs with her mouth along the root of your shaft while holding your slimy ball-sack gently with one of her hands. <br>' +
            '<br>' +
            "She continues by giving your package a good run with her tongue after smearing the area with saliva, before finally looking up at you with pleading eyes, asking if it's over now?",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        show(s.girlname, '$girlname');
        text(
          " works her tired tongue around the head of your penis after you've commanded her to continue. She's constantly moaning in disgust and seems utterly fatigued. Every part of her body wants you to put this ordeal to an end.",
        );
      }
      html('<br><br>');
      s.descroll2 = random(1, 3);
      if (s.descroll2 === 1) {
        text('A trail of saliva has created a glistering tie of fluid that stretches from ');
        show(s.girlnames, '$girlnames');
        text(' chin down to her pussy.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('Strings of precum and saliva hangs from ');
        show(s.girlnames, '$girlnames');
        text(' chin. A number of drops have also gathered in an oozing pool on the floor beneath her.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        if (s.descroll !== 4) {
          show(s.girlnames, '$girlnames');
          text(' face is covered in tears, sweat and saliva.');
        } else {
          text(' Precum and saliva continuously stream down over the girl’s chin, landing on the floor beneath her. ');
        }
      }
      text(' ');
      if (s.likesadist <= 39) {
        s.arousal -= 1;
        s.scarefactor += 1;
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.oralwear += 1;
      text(' ');
    }
    text(' ');
    if (s.washcockrounds >= 5) {
      text(' ');
      if (s.descroll === 1) {
        text('You decide to let ');
        show(s.girlname, '$girlname');
        text(' continue cleaning your genitals, which by now has become far less dirty than ');
        show(s.washtimetotal, '$washtimetotal');
        html(' minutes ago when you first forced the girl to wrap her tongue around your cock.<br><br>You let ');
        show(s.girlname, '$girlname');
        text(
          ' lick your shaft one more time before becoming completely satisfied. The girl has eaten every last drop of filth after five excruciating minutes, leaving your cock sparkling clean and ready for a long blowjob.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        show(s.girlname, '$girlname');
        html(
          ' strokes her cramping tongue along the sides of your penis while expelling faint sobs of despair. She continues to perform what you commanded her to do, despite an obvious exhaustion, and goes through your entire ball-sack one more time with her mouth.<br>' +
            '<br> By now, you feel satisfied with the ',
        );
        if (s.age <= 19) {
          text('teenager’s');
        } else {
          text('girl’s');
        }
        text(' work. She has left your genitals sparkling clean and ready for a long blowjob.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You force ');
        show(s.girlname, '$girlname');
        html(
          ' to continue her degrading act. The girl’s exhausted tongue tries its best to wrap around your hardon but you’re feeling a notable loss in vigor. Her motions are faint and devoid of any real effort.<br>' +
            '<br> But your genitals are clean by now, so you decide to grab ',
        );
        show(s.girlname, '$girlname');
        html(' by her chin and tell her: <br><br>');
        s.descroll2 = random(1, 3);
        if (s.descroll2 === 1) {
          text('Now that wasn’t so hard, was it? You’ve done a really good job!');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('What a good, little ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' slut you are!');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('You like the taste of your master? I think you do!');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'As you motion the exhausted girl to continue her cleaning chores, she effortlessly moves her tongue all over your shaft as it begins to expel a few drops of precum. The bitter taste of your secretions reaches ',
        );
        show(s.girlnames, '$girlnames');
        html(
          ' mouth, but her reaction is only a faint shiver of disgust as the girl is too exhausted to express any real aversion.<br>' +
            '<br>Her last effort leaves your genitals sparkling clean, though, and you feel you’re ready to let ',
        );
        show(s.girlname, '$girlname');
        text(' blow your cock.');
      }
      text(' ');
      if (s.likesadist <= 39) {
        s.arousal -= 1;
      }
      text(' ');
    }
    text(' ');
    s.tempstamina -= 1;
    text(' ');
    s.masterfilth += 1;
    text(' ');
    s.masterlove -= 1;
    text(' ');
    if (s.masterfilth <= 10) {
      s.cleancounter += 2;
    }
    text(' ');
    if (s.masterfilth <= 24) {
      s.cleancounter += 1;
    }
    text(' ');
    if (s.masterfilth <= 49) {
      s.cleancounter += 1;
    }
    text(' ');
    addmins(6);
    s.daycount += 1;
    html('<br><br><b><em>Your hygiene has improved!</em></b><br><br><strong>Total wash time:</strong> ');
    show(s.washtimetotal, '$washtimetotal');
    text(' minutes. ');
  }
  text(' ');
  if (s.action5b === true) {
    text(' ');
    s.descroll2 = random(1, 6);
    text(' ');
    if (s.descroll2 === 1) {
      html('<b>You:</b> ');
      el('em', {}, () => {
        text('You’ve been such a good');
        if (s.body <= 2) {
          text(', little');
        }
        text(' girl! Now, take my cock in your mouth and make me cum.');
      });
    }
    text(' ');
    if (s.descroll2 === 2) {
      html(
        '<b>You:</b> <em>' +
          'That’s good. I’m satisfied with your work. Now, take my cock in your mouth and make me cum.</em>',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      html('<b>You:</b> ');
      el('em', {}, () => {
        text('Perfect. Now I wanna have a taste of that juicy ');
        if (s.body <= 2) {
          text('little');
        }
        text(' mouth of yours. Blow me!');
      });
    }
    text(' ');
    if (s.descroll2 === 4) {
      html('<b>You:</b> <em>Aaahh… Yes! Now, take it down your throat and start blowing me.</em>');
    }
    text(' ');
    if (s.descroll2 === 5) {
      html('<b>You:</b> ');
      el('em', {}, () => {
        text("It’s time for you to get your treat. You've been so good. Blow me and I’ll cum in that cute ");
        if (s.body <= 1) {
          text('little');
        }
        text(' mouth of yours. If I don’t change my mind.');
      });
    }
    text(' ');
    if (s.descroll2 === 6) {
      html("<b>You:</b> <em>Now take my cock down your throat. It's time to give your master some head!</em>");
    }
    html('<br><br>');
    if (s.descroll === 1) {
      text('Still overly disgusted, ');
      show(s.girlname, '$girlname');
      text(' takes her hand around the root of your ');
      if (s.cock >= 3) {
        text('massive');
      } else {
        text('huge');
      }
      html(
        ' penis and starts pushing it into her mouth. <br><br>' +
          ' She gags violently as the cock-head slams against her uvula, but your mind pays little attention to ',
      );
      show(s.girlnames, '$girlnames');
      text(
        ' obvious aversion; instead, the feeling of her soft tongue pressed against your shaft makes you drift away into a selfish, sexual ecstasy. ',
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text('While moaning from nausea, ');
      show(s.girlname, '$girlname');
      text(' presses your shaft into her mouth after some hesitation');
      if (s.cock >= 3) {
        text(', due to the sheer size of your cock.');
      } else {
        text('.');
      }
      html(
        '<br><br>' +
          "She’s overcome by disgust as it goes a bit too far down her throat, but the broken and fearful girl regains her ability to perform and readies herself for what's coming up next.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      show(s.girlname, '$girlname');
      html(
        ' pushes your shaft deep inside her mouth with a hasty move and starts blowing it right away. <br>' +
          '<br>' +
          "She has to pause for a couple of seconds as the nausea overwhelms her, but the girl is on it again after just a second's delay. ",
      );
    }
    text(' ');
    if (s.descroll === 4) {
      html(
        ' After letting out a sigh of disgust, the girl takes your cock and slides into her mouth while holding your ball-sack with her hands. <br>' +
          '<br>',
      );
      show(s.girlname, '$girlname');
      text(
        ' gags involuntarily as your penis wedges itself past her soft palate. This retch-inducing event summons an oozing sludge of saliva that drenches your shaft in a sticky, welcoming warmness. ',
      );
    }
    text(' ');
  }
}
