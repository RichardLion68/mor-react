// Migrated from Twine passage "NikaText".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'NikaText', tags: [] };

export default function p_NikaText() {
  if (s.action12 === true) {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll2 = random(1, 5);
    text(' ');
    if (s.disp_nika >= 3) {
      text(' You approach Nikolai.  ');
      if (s.descroll === 1) {
        text("He's currently occupied with inspecting some newly arrived goods in one of the aisles.");
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          "He's currently talking to one of his many Russian contacts that provide him with new wares from Westside's clothing factories. <br>" +
            '<br><strong>Nika: </strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("Sdelay eto pravil'no na etot raz, khorosho!");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Ty medlennyy… (shaking head)');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Slishkom medlenno!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('YA znayu, gde zhivet tvoya sestra. Pomnite eto!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Plokhoye kachestvo…');
          }
          html('<br><br> Oh, sorry, just speaking with a friend here. How can I help you, brother? ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "He's currently taking notes in a ledger behind his counter and continues doing so while looking up at you with a service minded smile.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text("He's currently talking to another customer, but wraps it up quickly and turns toward you, smiling.");
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          "The man's currently down on his knees wiping the floor at the entrance, looking like a busy factory-grunt and not as the successful merchant he really is.",
        );
      }
      text(' ');
      if (s.descroll !== 2) {
        html('<br><br><strong>Nika: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Hello friend! Sorry. So much to do. How can I help you?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Is there anything I help you with friend?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I help you! What do you want?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('A nice customer I always help. What are you looking for?');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Hello brother. How may I serve you?');
          }
          text(' ');
        });
      }
      text(' ');
    }
    text(' ');
    if (s.disp_nika === 2) {
      html(
        ' Nikolai is known to be a very busy man working hours that no normal person would endure for longer than a month. Despite this, he greets you with a relaxed smile as you approach him in one of the aisles. The proud Russian-descendant gentleman continues with his meticulous hanging of laced underwear while speaking out: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text(' Oh, hello, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. How can I help a fellow merchant brother? ');
      });
      text('   ');
      s.disp_nika = 3;
      text(' ');
    }
    text(' ');
    s.action12 = false;
    text(' ');
  }
  text(' ');
  if (s.action5 === true) {
    text(' ');
    if (s.action === 0) {
      text(' ');
      if (s.disp_nika >= 4) {
        text('xx ');
      }
      text(' ');
      if (s.disp_nika === 3) {
        html(
          '<strong>You: </strong><em>' +
            "It's so good seein' you back in business, Nika. We've missed you. How's it been? Why did you close? Must've been over six months ago I saw you here?</em>",
        );
        s.disp_nika = 5;
        html(
          '<br><br> The friendly merchant shrugs and gives you an apologetic smile: <br><br><em>' +
            "I'm so sorry for not able to serve my great customers in Westside. I have had some personal issues to attend to. But… Now that I am back, things are not the same. Trouble still here.</em>" +
            '  ',
        );
        s.disp_nika = 4;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      html(
        " <strong>You: </strong><em>You're having trouble? Someone's messing with you, Nika?</em><br><br>" +
          ' Nikolai walks over to one of his windows and stares out at the busy street outside. <br><br>' +
          '<strong>Nika: </strong>',
      );
      el('em', {}, () => {
        html(
          "It's those Cyker grunts. They are trying to run me out of business by taking my shipments. They are everywhere. Taking over businesses. Confiscating important goods. Soon I have to move to Watery Eyes if I wanna continue. And then I lose customers. <br>" +
            '<br> Hey, ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(", I know you're a freebooter. You want to help me with something? ");
      });
      text(' ');
    }
    text(' ');
    if (s.action === 5) {
      html(
        ' <strong>You: </strong><em>' +
          "I'm having troubles on my own. Don’t wanna involve anyone, and don’t wanna get involved in anyone's stresses either. Sorry.</em>" +
          '<br><br><strong>Nika: </strong><em>' +
          'Alright. Understand. Come back if you change your mind. I need all help I can get.</em> ',
      );
      s.disp_nika = 6;
      text(' ');
    }
    text(' ');
    if (s.action === 4) {
      html(
        " <strong>You:</strong> <em>No one's gonna mess with our Nikolai. Tell me what to do.</em><br><br>" +
          ' Nikolai breaks out in a laugher of relief. <br><br><em>' +
          "I know I could count on old friends. Thank you. There is not much to do about House Cyker. They are too powerful. Even if I'd nothing more like to see red flames dancing over Crow's End, burning up that castle they live in. But if someone could get back the property they've taken from me, my new start here would be boosted. Cyker's grunts confiscated an important shipment a week ago, containing a special holiday dress that I was about to send off to the Mastersphere next month. <br>" +
          '<br>' +
          " My shipment is stuck in one of their great warehouses in the Docks. If you return this to me, I'll reward you. Not only with cash, but also a sample of nice dress. I advise you speak to Sergei Belov first. He can provide information. He is worker in Cyker Shipping building. I'll mark his apartment on your map. But he's at work until 5 pm. After that he's always up. Either fucking girls or drinking vodka.  </em>" +
          '<br><br>',
      );
      t.questname = 'A Holiday Gift';
      include('QuestStart');
      text(' ');
      s.disp_nika = 7;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action6 === true) {
    html(
      " <strong>You: </strong><em>You don't happen to need any servants for this fine establishment?</em>" +
        '<br><br><strong>Nikolai:</strong> <em>' +
        'I am actually look for a girl who can help here. I need cute devochka to show customers my wares. She must know some of modern Ikaanian fashion. Do you have any? I can only pay so much right now.</em>' +
        '<br><br><strong>You: </strong><em>Alright. Good to know if I find someone suitable.</em>',
    );
    el('div', { class: 'storybottom' }, () => {
      el('div', { class: 'row' }, () => {
        html(
          '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
            '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
            '</div> <div class="tex6px"><br></div> <strong>Income: </strong> $30/day<br> <strong>Risks:</strong>' +
            ' <div class="green">Low</div><br> <strong>Age:</strong> Any<br> </div> </center> </div>',
        );
        el('div', { class: 'vendorright' }, () => {
          el('div', { class: 'padd10right' }, () => {
            if (s.worknika === undefined) {
              text(' ');
              include('VendDisc');
              text(' ');
              s.worknika = 0;
              text(' ');
            }
          });
        });
      });
    });
  }
  text(' ');
  if (s.action7 === true) {
    el('center', {}, () => {
      el('strong', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(" is now employed at Nika's clothes!");
        });
      });
    });
    s.action7 = false;
  }
  text(' ');
  if (s.action8 === true) {
    el('center', {}, () => {
      el('strong', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(" is no longer employed at Nika's clothes!");
        });
      });
    });
    s.action8 = false;
  }
  text(' ');
  if (s.action9 === true) {
    html(
      " <strong>You: </strong><em>Now I have a gift for you, my friend. Here. I hope it's all of them.</em>" +
        '<br><br>' +
        " Nikolai throws himself over the duffle bag and pulls its contents out on his workbench, inspecting each garment like it's a newborn child. <br>" +
        '<br><strong>Nika:</strong> ',
    );
    el('em', {}, () => {
      text(
        "Absolutely fantastic, brother. It's… incredible. How you manage pull this off, hey? We've been friends for long, now you are my brother for real. Here, take one of these. They are from very rare material. And a little cash to buy ",
      );
      if (s.avatars >= 1) {
        text('that girl of yours');
      } else {
        text('a future girl');
      }
      text(' some nice gift.');
    });
    html('<br><br><strong>Attire: HOLIDAY DRESS added to inventory!</strong><br><br>');
    t.reward = 200;
    t.credgain = 20;
    include('MissionComp');
    text(' ');
    s.disp_nika = 10;
    text(' ');
    delete s.ownclothing;
    text(' ');
    s.ownholiday += 1;
    text(' ');
    t.onelast = true;
    text(' ');
    s.action9 = false;
    text(' ');
  }
  text(' ');
  if (s.action10 === true) {
    html(
      ' <strong>You: </strong><em>' +
        "Hey, Nika. I risked my life for you. What's this? It might cover a couple of tendstims. But that's it? I know this batch o' clothes are worth at least eight thousand.</em>" +
        '<br><br> Nika looks at you apologetically.  <br><br><em>' +
        "I'm sorry if I offend you, brother. But I have very hard times right now.  <br><br>" +
        ' (Sigh) Alright… Here, here, let me give you my last gold dollars. Okay, I want you to leave my store happy.</em>' +
        "<br><br><strong>You:</strong> <em>Alright. I guess it's something at least.</em><br><br><strong><em>" +
        '200 dollars added to inventory!</em></strong> ',
    );
    s.cash += 200;
    text(' ');
  }
}
