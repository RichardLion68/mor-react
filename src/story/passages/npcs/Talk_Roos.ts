// Migrated from Twine passage "Talk_Roos".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'Talk_Roos', tags: [] };

export default function p_Talk_Roos() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 4);
  text(' ');
  if (s.intalk === true && s.disp_roos === 20 && s.talk1 === true) {
    html(
      ' After honing in on a familiar mumbling sound, you turn left into one of the aisles where you catch <em>' +
        'Abbot Roo</em>' +
        '. He’s a stocky shopkeeper in his late 50s, with reddish eyes glaring obsessively at everything around him. He smells of old tobacco and sweat, emanating from the unkept hair sticking out like weed underneath his shirt.<br>' +
        '<br>',
    );
    if (s.background !== 105 && s.background !== 104) {
      html(
        " It’s been over a year since you last saw the old man – but he seems to have aged almost a decade. You suspect that the constant cigar in the corner of his mouth is probably responsible for the man's rapid decline. <br>" +
          '<br><strong>Abbot:</strong> ',
      );
      el('em', {}, () => {
        text('Yes? How can I help you');
        if (s.masterage <= 30) {
          text(' young man');
        }
        text('?');
      });
      text(' ');
      if (t.anselhere === true) {
        html(
          " Abbot's eyes suddenly land on Ansel Motte, who's standing nervously behind you. <br><br><strong>" +
            "Abbot:</strong> <em> Hey, that man's a thief. He's not welcome here. Get out!</em><br><br><strong>" +
            'Ansel: </strong>',
        );
        el('em', {}, () => {
          text("Hey. That's years ago. I'm a different man now. (Long Pause) Alright, I'll just wait outside");
          if (s.weatherroll <= 4) {
            text(', in the rain');
          }
          text('.');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.background === 105) {
      html(
        " It takes a moment for the old man to recognize who've just entered his store, but once he realizes he's standing in front of one of Ikaanos' top businessmen, his obsequious words pour out like syrup: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text('Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ", what an honor to have you here! I just heard we've become neighbors. And that gladdens me. Your brother was a trusted customer of mine and I hope my simple goods can provide your household with the same basic necessities as they did Mr. Joseph ",
        );
        show(s.pcLastName, '$pcLastName');
        html('. <br><br> Just tell me if you need anything. ');
      });
      html('<br><br><strong>You have an active business opportunity at this location!</strong> ');
    }
    text(' ');
    if (s.background === 104) {
      html(
        " The old man immediately drops what he's doing and hurries over to service you. <br><br><strong>" +
          'Abbot:</strong> ',
      );
      el('em', {}, () => {
        text(' Hey, Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          "! Or can I call you Mr. Tendstim? Haha, only joking. But there's no question that you are my biggest tendstim customer. And I've just received a new batch if you want to fill up your stock (smile). <br>" +
            '<br>' +
            " By the way, I heard we've become neighbors! Fantastic news. Redhaven just got a new guardian angel.    ",
        );
      });
      text(' ');
    }
    text(' ');
    s.talk1 = false;
    text(' ');
  }
  text(' ');
  if (s.intalk === true && s.disp_roos >= 21 && s.talk2 === false && s.talk3 === false && s.talk1 === true) {
    text(' ');
    if (s.descroll === 1) {
      text("You find old Abbot going through some inventory over at the sex toy's department.");
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'The old shopkeeper stands behind the counter, looking at a dying fly that’s crawling about on top of his cash register.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'Abbot is currently reading an old book behind the counter. A half empty cup of coffee stands in front of him, with two dead flies floating on the milk-dotted surface.',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text(
        'After calling out Abbot’s name a couple of times, the old man comes running from the storage area, noticeably winded. ',
      );
      if (s.npc.av1.dayblock === 1 && s.weatherroll === 1) {
        text(
          'A sloppy attempt at hiding his hardon reveals that you probably caught him in the act of doing something with your store-assigned worker. The growing suspicion is confirmed when you notice Lovisa walking out from the same area not more than 30 seconds later, wiping some spit away from her chin.',
        );
      }
    }
    text(' ');
    if (s.descroll === 5) {
      text('You find old Abbot dusting off some old camp gear on a shelf behind the counter.');
    }
    html('<br><br>');
    if (s.descroll2 === 1) {
      html('<strong>Abbot:</strong> ');
      el('em', {}, () => {
        text('Yes, my friend? ');
        if (s.mcpower >= 15) {
          text(
            "Always nice having one of Redhaven's Elite over for a visit. Help yourself. I'll give you a special price on tendstims. I know you like em, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('.');
        }
      });
    }
    text(' ');
    if (s.descroll2 === 2) {
      html('<strong>Abbot:</strong> ');
      el('em', {}, () => {
        text('Ehm… how can I help you, sir? ');
        if (s.weatherroll <= 3 && s.saidweather !== true) {
          text("A towel perhaps? I see you've been runnin' through the rain outside. ");
          if (s.mcpower >= 100) {
            text("That's no place for a socialite like you, ");
            show(s.mctitle, '$mctitle');
            text('.');
          }
          text(' ');
          s.saidweather = true;
          text(' ');
        }
      });
    }
    text(' ');
    if (s.descroll2 === 3) {
      html('<strong>Abbot:</strong> ');
      el('em', {}, () => {
        if (s.weatherroll <= 3 && s.saidweather !== true) {
          text('Hello! Ghastly weather outside! So…');
          s.saidweather = true;
          text(' ');
        }
        text(' How can I be of service, ');
        show(s.mctitle, '$mctitle');
        text('.');
      });
    }
    text(' ');
    if (s.descroll2 === 4) {
      html('<strong>Abbot:</strong> ');
      el('em', {}, () => {
        text('Anything I can help you with? ');
        if (s.mcpower >= 25) {
          text("Do help yourself to our popular tendstims. I'll make a special price for you, ");
          show(s.mctitle, '$mctitle');
          text('.');
        }
        text(' ');
        if (s.quest_dengi === 4) {
          text(
            "I hope I have what you're looking for. Those dengis are making it hard to run my business. Straalsund has been absolutely destroyed. Terrible. Another dark age is upon us. ",
          );
          if (s.courtlevel >= 4) {
            text('I know The Senate is doing their best but I have a bad feeling about this.');
          }
        }
      });
    }
    text(' ');
    if (s.roobus >= 1 && (s.pirate4 >= 1 || s.pirate3 >= 1)) {
      html(
        '<br><br><em>' +
          "Oh, and I'm terribly sorry about the recent lack of delivered funds. The Red River pirates have cut my delivery chains and are increasing the price of goods – especially tendstims. My hands are tied.</em>" +
          ' ',
      );
    }
    text(' ');
    s.talk1 = false;
    text(' ');
  }
  text(' ');
  if (s.talk2 === true) {
    text(' ');
    if (s.quest1 !== 100 && s.quest1 !== 3) {
      html(
        ' You try to have a normal conversation with Abbot, talking about his business and stuff in general, hoping to reveal some useful information about the neighborhood.  <br>' +
          '<br>',
      );
    }
    text(' ');
    if (s.quest1 !== 0 && s.quest1 !== 3 && s.quest1 !== 100) {
      text(
        ' Your talk doesn’t reveal anything interesting, though, and you quickly try to steer the conversation to an end when you realize he just wants to socialize.  ',
      );
    }
    text(' ');
    if (s.quest1 === 0) {
      html(
        " After asking him about his current suppliers, the old man becomes agitated and describes in detail how a gang from a neighboring district won't stop harassing him. <br>" +
          '<br>',
      );
      if (s.background !== 105) {
        html(' <strong>Abbot:</strong> ');
        el('em', {}, () => {
          html(
            'It’s so fucking annoying! My mistakes always come back to haunt me, just because I’ve made some bad deals in the past. And they never seem to get buried and forgotten… Now I gotta have these damn freebooters asking me for protection money and threatening me with a murderous end if I don’t comply. <br>' +
              '<br> Hey… you don’t happen to be interested in earning some extra cash? ',
          );
          if (s.background === 104) {
            text("I know you've helped many people with problems like this before.");
          }
        });
        text(' ');
      } else {
        html(' <strong>Abbot:</strong> ');
        el('em', {}, () => {
          html(
            "Sir… I know you have a lot on your mind, but it's really annoying. Just because I've made some bad deals in the past, these freebooters never stop harassing me – asking for protection money and threatening me with a murderous fate if I don’t give it to them. <br>" +
              '<br> Hey, Mr. ',
          );
          show(s.pcLastName, '$pcLastName');
          text(
            ', ehm, you don’t happen to possess a group of fighters, do you? I know you magnates often keep an armed guard ready. Would they, or you, be interested in earning some extra cash? ',
          );
        });
        text(' ');
      }
      text(' ');
      s.quest1 = 1;
      text(' ');
    }
    text(' ');
    if (s.quest1 === 100) {
      html(
        ' You have a normal conversation with Abbot, asking him about stuff in general and what kind of goods that currently are in demand.  <br>' +
          '<br>' +
          ' An occurring topic is his problem with the freebooters, though, and he asks you again if you’re willing to help. ',
      );
    }
    text(' ');
    if (s.quest1 >= 3 && s.quest1 <= 8) {
      html(
        ' <strong>Abbot:</strong> <em>' +
          'How’s it going with those freebooters? Thanks again for helpin’ me out!</em><br><br>' +
          ' You respond politely that you’re still working on the case. ',
      );
    }
    text(' ');
    s.talk2 = false;
    text(' ');
    s.talk2b = true;
    text(' ');
  }
  text(' ');
  if (s.quest1 === 2) {
    html(
      ' <b>You:</b> <em>Alright, I’ll help you. Tell me all the details.</em><br><br><b>Abbot:</b> <em>' +
        'Wonderful! Fantastic. (Smiles) I can give you the short version because I reckon you’re not interested in a history lesson today.  <br>' +
        '<br>' +
        ' Anyways, due to some… call it "misunderstandings" about a trade I did with this fellow called Johnny Jackson, a.k.a. "the Headkiller", I’m now being shaken down by his gang. If this continues, I’ll go out of business. </em>' +
        '<br><br> Abbot takes a deep breath and relights his cigar before continuing: <br><br><em>' +
        ' Taking me out is probably what they intend, but they wanna make it slow, they wanna suck the life outta me. If you’d go to their little hideout and take care of the problem, I’d be more than willing to pay you.<br>' +
        '<br>Here, let me show you their place on a map. </em><br><br><br>',
    );
    t.questname = "Headkiller's crew";
    include('QuestStart');
    text(' ');
    s.quest1 = 3;
    text(' ');
  }
  text(' ');
  if (s.quest1 === 99) {
    html(
      ' <strong>You:</strong> <em>' +
        "Nah, I think I'll pass. Got enough personal stuff to take care of first.</em><br><br><strong>" +
        'Abbot:</strong> <em>Too bad. Tell me if you change your mind.</em> ',
    );
    s.quest1 = 100;
    text(' ');
  }
  text(' ');
  if (s.talk3 === true) {
    text(' ');
    if (s.dayblock !== 1) {
      text(' ');
      if (s.slave_roos === 0) {
        text(' ');
      }
      text(' ');
      if (s.slave_roos === 1) {
        html(' <strong>Abbot:</strong> <em>Yeah, did you manage to find any young meat for me?</em><br><br>');
      }
      text(' ');
      if (s.slave_roos === 2) {
        html(
          ' <strong>Abbot:</strong> <em>' +
            'You’ve changed your mind? Teenagers are hard to find – very good workers! (chuckle)</em><br><br>',
        );
      }
      text(' ');
      if (s.slave_roos === 0) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text('You need any slaves? ');
          if (s.avatars === 0) {
            text("I don't have anything right now, but I might get my hands on a suitable girl in the future.");
          } else {
            text("I happen to have some resources that I'm thinking about puttin' to work soon.");
          }
        });
        html(
          '<br><div class="tex8px"><br></div><strong>Abbot:</strong> <em>' +
            'Yeah, I could use some extra help around here. I like’em firm, agile and eye pleasing for the customers.<br>' +
            ' <div class="tex9px"><br></div> If you have a <strong>teenage girl</strong>' +
            ", I’d be more than interested in letting her work here. For a pay of course, that I’ll deliver daily to your house. All I want is her helping hands. There might be an occasional blowjob if I find she's slackin' behind, but I'll never violate her.</em>" +
            ' ',
        );
      }
      html('<br><div class="tex9px"><br></div>');
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
              '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
              '</div> <div class="tex6px"><br></div> <strong>Income: </strong> $25/day<br> <strong>Risks:</strong>' +
              ' <div class="green">Low</div><br> <strong>Age:</strong> 19 or younger<br> <strong>' +
              'MAX WILLPOWER:</strong> Normal<br> </div> </center> </div>',
          );
          el('div', { class: 'vendorright' }, () => {
            if (s.workroo === undefined) {
              text(' ');
              include('VendDisc');
              text(' ');
              s.workroo = 0;
              text(' ');
            }
          });
        });
      });
      if (s.slave_roos === 0) {
        s.slave_roos += 1;
      }
    }
    text(' ');
    s.talk3 = false;
    text(' ');
    s.talk3b = true;
    text(' ');
  }
  text(' ');
  if (s.talk4 === true) {
    html(
      ' <strong>You:</strong> <em>' +
        'I have just the thing! An obedient teenager that can start working right away.</em><br><br>',
    );
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(' is now employed at Roo’s general store.');
    });
    html('<br><br>' + 'Your slave will be unavailable for interaction during the hours of 9 a.m. to 4 p.m. each day. ');
    s.talk4 = false;
    text(' ');
  }
  text(' ');
  if (s.talk5 === true) {
    html(' You tell old Abbot that you need your slave back. <br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(' has lost her employment at Roo’s general store.');
    });
    text(' ');
    s.talk5 = false;
    text(' ');
    s.talk5b = true;
    text(' ');
    s.talk3b = true;
    text(' ');
    s.slave_roos = 2;
    text(' ');
  }
  text(' ');
  if (s.quest1 === 10) {
    html(
      ' You walk up toward Abbot Roo, smiling, and bring him the good news: <br><br><em>' +
        'Problem solved! Those freebooters will not disturb you again.</em><br><br>' +
        " The old man laughs out loud in relief. He looks like he's just won the big lottery when he responds: <br>" +
        '<br><em>' +
        'Fantastic! Incredible. You did it. I owe you one! Here. Take this pouch of gold dollars, as compensation for a job well done. </em>' +
        '<br><br><br>',
    );
    t.reward = 400;
    t.credgain = 20;
    include('MissionComp');
    text(' ');
    s.quest1 = 11;
    text(' ');
  }
}
