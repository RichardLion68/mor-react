// Migrated from Twine passage "KymText".
import { el, html, include, s, t, text } from '../../api';

export const meta = { name: 'KymText', tags: [] };

export default function p_KymText() {
  if (s.disp_kym <= 5) {
    text(' ');
    if (s.disp_kym === 1 && s.mq === 0) {
      text(' ');
      s.intalk = true;
      html(
        " Two lobby guards, one of them a young female, glare at you from behind a steel counter - almost like you're a trespasser they need to deal with and throw off the grounds. But the tense situation quickly subsides when a cordial male voice echoes out in the hallway: <br>" +
          "<br><b>Unknown:</b> <em>Ah, my friend! Welcome. I've been expecting you.</em><br><br>" +
          " A man dressed in formal attire, likely worth more than an ordinary worker's annual salary, enters through a side passage concealed behind an ornate wall hanging. A lightly dressed woman follows him out, but quickly turns to the right and ascends a nearby staircase. <br>" +
          '<br>' +
          ' The guards leave their combat-ready positions and pull back into a more relaxed stance as the man walks up toward you. <br>' +
          "<br><b>Unknown:</b> <em>You must be Joseph's little brother, right?</em> ",
      );
    }
    text(' ');
    if (s.mq === 1) {
      text(' ');
      if (s.br1talk === 1) {
        html(
          ' <b>You:</b> <em>' +
            "Yes, that's correct. He left me his house after passing into the beyond, and a letter sayin' I should join you. So here I am, just checking this place out.</em>" +
            '<br><br> You let your eyes wander confidently between the man and the two guards. <br><br><b>' +
            'Unknown:</b> <em>' +
            "Joseph was a valuable member, and that goes for the rest of his family too, of course! You're most welcome, and if you want to start right away, we're swamped with issues, problems, and other things that need attention.</em>" +
            '<br><br>' +
            ' The man leads you over to a pair of comfortable leather armchairs in a secluded corner of the great hall.  <br>' +
            "<br><em>I'm Ralph Derwin, by the way. Kymanto's personnel manager and HR rep.</em> ",
        );
      }
      text(' ');
      if (s.br1talk === 2) {
        html(
          ' <b>You:</b> <em>And who the fuck are you? How did you know that Joseph was my brother?</em><br><br>' +
            ' The man tries to calm you by holding his hands up while smiling confidently:  <br><br><em>' +
            "Hey, hey, easy there! I see that you've inherited his temper. And his paranoia. Chill out. Don’t you think we keep tabs on a potential member? Ikaanos isn’t that big you know, and your new house is kind of right next door. <br>" +
            '<br>' +
            " I'm Ralph Derwin. HR rep and personal manager. We'll be working closely together if you decide to join us. Joseph was a valuable member, and I'm sure you've inherited not only his hot blood but also his aptitude and intelligence. <br>" +
            "<br> Please, come, sit down with me. Let's have a talk. </em><br><br>" +
            ' Mr. Derwin leads you over to a pair of comfortable armchairs in a secluded corner of the great hall. ',
        );
      }
      text(' ');
      if (s.br1talk === 3) {
        html(
          ' After pouring yourself a generous glass of mineral water from a pitcher next to the armchairs, you speak out in an almost demeaning tone: <br>' +
            '<br><em>' +
            "It's no secret that Kymanto Hall is losing ground. I'm a bit surprised that you're still alive and kicking, although who knows for how long the other great houses will let you continue.</em>" +
            '<br><br> Mr. Derwin smiles at you for a couple of seconds, before answering calmly: <br><br><em>' +
            "Well, that's where most idiots misunderstand us. We're not losing. We're not fucking losing anything! We're just changing our strategies and adapting to new ways of making business.<br>" +
            "<br>If you ever join us, I think you'll understand what I mean! </em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 2) {
      text(' ');
      if (s.br1talk === 1 && s.br2talk === 0) {
        text(' ');
        if (s.event1b === true || s.event2b === true) {
          html(
            ' <b>You:</b> <em>' +
              "Yeah, wherever this boat is sailing, I guess I'm interested in 'administrating' some of its cargo. Tell me what you got for me.</em>" +
              ' ',
          );
        } else {
          html(" <b>You:</b> <em>I'm ready to start right away, just tell me what you got for me.</em> ");
        }
        html('<br><br>');
        if (s.event1b === true) {
          text('Mr. Derwin gives you another one of his cryptic smiles and refills your glass of mineral water:');
        } else {
          text('Mr. Derwin gives you a satisfactory smile:');
        }
        html('<br><br>');
        el('em', {}, () => {
          text('Excellent! ');
          if (s.event1b === true) {
            text("That's nice to hear. Let me prove to you that Kymanto is still very much alive.");
          }
          html(
            ' Welcome onboard. <br><br>' +
              " For starters, I'm gonna give you an easy task. I need a satchel of stem grains delivered to one of our clients. They're about to establish a new farm and we need to supply them with enough materials to get their business up and going.  <br>" +
              '<br>  What do you say? ',
          );
        });
        text(' ');
      }
      text(' ');
      if (s.br2talk === 2) {
        text(' ');
        if (s.event1b === true) {
          html(
            'You empty your glass of water, leave the armchair, and walk over to a nearby oil painting portraying two naked females sitting on a garden bench, kissing each other.<br>' +
              '<br>Your answer with the same tone you would to a market salesman: ',
          );
        } else {
          text('You shake your head and look apologetically at Mr. Derwin:');
        }
        html("<br><br><em>Hmm, I don’t know. I'm a bit bogged down right now. I might do it later.</em><br><br>");
        if (s.event1b === true) {
          text(
            "Judging from the look on Mr. Derwin's face, you suspect he's almost regretting what he said about your family earlier. His response is still holding an air of accommodation, however:",
          );
        } else {
          text(
            "Mr. Derwin's having trouble keeping up appearances. You spot a notion of irritation running through his face when he answers back:",
          );
        }
        html(
          '<br><br><em>' +
            "Eh, well, alright. It's no rush, really. Just fetch it when you're ready, fancy-pants. I'll keep it here in the lobby for you.</em>" +
            ' ',
        );
        s.intalk = false;
        text(' ');
        s.comesfromchange = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.mq === 3) {
      text(' ');
      if (s.br2talk === 1) {
        html(
          ' <b>You:</b> <em>Alright, I\'ll deliver it, no worries.</em><br><div class="tex7px"><br></div><b>' +
            'Derwin:</b> <em>Wonderful. Wait just a sec and I\'ll fetch it for you! </em><br><div class="tex7px">' +
            '<br></div>' +
            ' Derwin heads back into the hidden entrance from where he came and leaves you alone with the two guards. One of them, a female warrior with tribal tattoos, looks at you with a predatory smile that begs you to do something unexpected, so the duo of leather-clad grunts can jump in and save the day. <br>' +
            '<div class="tex5px"><br></div>' +
            " The HR rep returns, however, and hands over a leather satchel that's surprisingly heavy. It's adorned with an ancient rune that looks a lot like the knick-knacks you'd find at Redhaven market. <br>" +
            '<div class="tex5px"><br></div><b>Derwin:</b> <em>' +
            "Here you go! It's bound for Grandwell House between north and south Whitehaven. Just tell the guys it's the expected delivery from Mr. Kiduro. That's our head chief. The boss. If you didn’t know that. Oh, and hand the bag over to a Jeff Grandwell – that's our main contact regarding this investment. </em>" +
            '    ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 4) {
      html('<br><br>');
      t.questname = 'The shrouded house';
      include('QuestStart');
      text(' ');
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
      s.intalk = false;
      text(' ');
      s.kymsatchel = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.comesfromchange === true) {
    text(' ');
    s.br1talk = 0;
    text(' ');
    s.br2talk = 0;
    text(' ');
    s.comesfromchange = false;
    text(' ');
  }
  html('<br>');
}
