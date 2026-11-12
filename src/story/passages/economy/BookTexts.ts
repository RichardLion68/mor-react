// Migrated from Twine passage "BookTexts" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'BookTexts', tags: ['nobr'] };

export default function p_BookTexts() {
  s.descroll3 = random(1, 4);
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 4);
  if (s.mq === 0) {
    html(" You decide to search for the bookstore's owner, Diana Bouchard. <br><br>");
    if (s.descroll === 1) {
      html(
        "You catch her in one of the store's many aisles, where she's trying to sell a book to a customer. <br>" +
          '<br><b>Diana:</b> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text("This one is priceless. You'll have so much fun reading it!");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('I think this will suit him just perfect. To get his mind off things. Shall I wrap it up?');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'This will be a nice gift for your little girl, don’t you think? Colorful and easy to read, but also packed with interesting information!',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text("I think you'd like this one! Here, look through it and tell me what you think!");
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' After talking to her customer for another minute, and closing a sale, Mrs. Bouchard turns toward you with a smile that a normal person would only give to a very close friend: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          if (s.weatherroll <= 3 && s.saidweather !== true) {
            text(
              "Well hello! I haven't seen many customers today. The rain's probably keeping them away. How can I assist you, friend? ",
            );
            s.saidweather = true;
          } else {
            text(' And how can I be of service, friend? ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('How may I help you, my dear?');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('Hello honey! ');
          if (s.weatherroll <= 3 && s.saidweather !== true) {
            text("Oww, stay as long as you want. Weather outside's a killer.");
            s.saidweather = true;
            text(' ');
          }
          text(' How can I help you?');
        }
        text(' ');
        if (s.descroll3 === 4) {
          if (s.weatherroll <= 3 && s.saidweather !== true) {
            text(
              'Hello, friend! (Smile) Terrible weather today. The storms seem to appear more and more often lately. So, how can I help you, other than providing you with shelter?',
            );
            s.saidweather = true;
          } else {
            text(' Hello! How can I help you my dear?  ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.descroll === 2) {
      html(
        "She's currently rummaging through some papers behind the counter but stops immediately and looks up when you approach her: <br>" +
          '<br><em>Hello! Is there anything I can help you with?</em> ',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      html(
        "She's hard to find, however, and it's only after searching through an entire maze of book shelves that you stumble upon the neatly dressed woman in one of the isles. She turns around and gives you an almost awkwardly large smile: <br>" +
          '<br><em>Ow, hello! How can I help you?</em> ',
      );
    }
    text(' ');
    if (s.descroll === 4 && s.talkedslave !== true) {
      html(
        'Her loud voice makes the task easy, despite the stores labyrinthine furnishings and cluttered walkways of never-ending bookshelves. <br>' +
          '<br>' +
          'After honing in on the sound of an intense discussion, you find Bouchard in one of the isles talking to a young girl that you suspect is a hired worker or servant of some sort. Diana stops the conversation immediately and looks up at you when you with a professional smile: <br>' +
          '<br><em>Oh hello! Can I help you?</em> ',
      );
      s.talkedslave = true;
      text(' ');
      t.noshowdown = true;
      text(' ');
    }
    text(' ');
    if (s.descroll === 4 && s.talkedslave === true && t.noshowdown !== true) {
      html(
        ' You catch her going through some inventory together with one of her girl-maids. The maid quickly leaves and disappears behind a curtain, almost looking like a scared animal. <br>' +
          '<br>Diana greets you with service minded confidence, however: <br><br>',
      );
      el('em', {}, () => {
        if (s.weatherroll <= 3 && s.saidweather !== true) {
          text(
            "Hello there! Sorry, we're going through a shipment that got damaged by the storm. Ghastly weather today. It's been rainin' from early morning! How may I be of service?",
          );
          s.saidweather = true;
        } else {
          text(' Hello my dear! How can I help you?');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mq === 1) {
    text(' ');
    if (s.br1talk === 0) {
      text(' What do you want to ask about? ');
    }
    text(' ');
    if (s.br1talk === 1 && s.br2talk === 0) {
      text(' ');
      s.descroll3 = random(1, 3);
      html(
        ' <b>You:</b> <em>' +
          "Just out of curiosity, do you have a lot of customers? How's business here in Whitehaven?</em><br>" +
          '<br>' +
          " You understand that Diana is a person who loves to talk, and she's not at all dismayed or offended by your invasive question regarding her store: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "It's blooming! Never been better! People really like to read! Things are calming down since the war, and I think folks just looking more and more for stuff that'll make them relaxed now that they don’t have to worry about getting fire-bombed or shot to death. We sell at least half a dozen books each day!",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "It's fantastic. The war's over, the cinema is up and running again, and people just want to find ways to entertain themselves. Books are a perfect escape from reality and I'm here to serve the folks of Ikaanos with whatever they want to indulge themselves in! Well, at least when it comes to books. I don’t offer any more services, except providing customers with a small collection of jewelry and incense.  ",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Ikaanos is booming everywhere! People are going to the cinema, reading books, doing ventures and eating at restaurants again. Things couldn’t be better. Now we just have to abolish certain stains on the reputation of our lovely city before we can begin calling ourselves humans again. But that's just me with my political rambles!",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.br2talk === 1) {
      text(' ');
      s.descroll3 = random(1, 3);
      html(
        " <b>You:</b> <em>I'm glad to hear it. I love your store and I can't get enough of books!</em><br>" +
          '<br><b>Diana:</b> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Thank you! Thank you so much for your kind words. Well, that's exactly what I want customers to think. And people in general, really. Reading books is the best way to get enlightened. People need to learn about humility and kindness again. And I think books is the best way to do that.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "I really appreciate your kind words! They make me warm inside. It… what do you call it… it affirms my place here in Ikaanos and it's so much easier to get up in the morning if I know there are people out there who need my services.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          html(
            "Oh you make me so happy! That's why I've been selling books for over 15 years – knowing that I'm needed. No one else sells books in quantities like me. Well, except miss D, down at <em>" +
              'Devious</em> Tools… Eww… Awful place though… I wouldn’t call those books.',
          );
        }
        html("<br><br> Sorry, I'm just rambling away here. Was there anything else? ");
      });
      text(' ');
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 2) {
      html(
        ' <b>You:</b> <em>' +
          'You must be fucking kidding? This place is a dump! Who wants books when you got pussy and booze to spend your evening with?</em>' +
          '<br><br>' +
          " Diana's smile melts away completely as your words scold her like a hot branding iron. She glares at you for almost ten seconds before uttering her response, which is drastically different from the kind, sympathetic voice she spoke with earlier: <br>" +
          '<br><em>' +
          "You're filth. You're the very nastiness that's infested our town and dragged so many young girls into slavery, pain, and debauchery. If you want to buy something, talk to my trainees. I'm done with you.</em>" +
          '<br><br><b><em>' +
          "You have permanently destroyed your disposition toward Secret Garden Bookstore. You're no longer able to converse with the owner or employ your slaves here, unless they're already working at this vendor.</em>" +
          '</b> ',
      );
      s.comesfromchange = true;
      text(' ');
      s.mq = 0;
      text(' ');
      s.disp_book -= 5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mq === 2) {
    text(' ');
    if (s.br1talk === 0) {
      text(' What do you want to ask about? ');
    }
    text(' ');
    if (s.br1talk === 1 && s.br2talk === 0 && s.dayblock !== 3 && s.avIn_dayblock !== 3) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text('You need any slaves for your establishment? Good workers? ');
        if (s.avatars <= 0) {
          text("I'm currently low on able-bodied meat, but that might change soon.");
        }
        text(' ');
      });
      html('<br><br><b>Diana:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "Please, I beg you, don’t call them slaves. I assume you're talking about a girl that you, or someone you know, bought at the slave market? Why else use that terrible slur about someone? Anyways, yes, I'm actually looking for another girl to hire. I have my niece, Everette, and Maria and Elsa, but we're running short on trainees currently, as there's a lot of work to do. More than you might think!",
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text(
            "Don’t use that epithet, please. Slavery is a horrible thing, and I don’t want to normalize its existence in any way, okay? You know, I've saved many poor girls from their chains. A few not more than 12 years old! Can you imagine what horrors some of them have gone through? Anyway, yes, I'm actually looking for another girl. If you have one, who's neat, kind, and passionate about books, I'd be willing to hire her. ",
          );
        }
        text(' ');
      });
      html('<br><div class="tex9px"><br></div>');
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
              '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
              '</div> <div class="tex6px"><br></div> <strong>Income: </strong> $25/day<br> <strong>Risks:</strong>' +
              ' <div class="green">None</div><br> <strong>Age:</strong> Any<br> <strong>MAX WILLPOWER:</strong>' +
              ' None<br> </div> </center> </div>',
          );
          el('div', { class: 'vendorright' }, () => {
            if (s.workbook === undefined) {
              text(' ');
              include('VendDisc');
              text(' ');
              s.workbook = 0;
              text(' ');
            }
          });
        });
      });
      s.disp_book2 = 1;
    }
    text(' ');
    if (s.br1talk === 2 && s.br2talk === 0) {
      html(
        ' <b>You:</b> <em>' +
          'You need any help? Muscles? Missions done? Problems that you need to get rid of?</em><br><br><b>' +
          'Diana:</b> <em>Not right now, no. I think we’re pretty comfortable and at peace around here.</em> ',
      );
    }
    text(' ');
    if (s.br1talk === 3 && s.br2talk === 0) {
      html(
        ' <b>You:</b> <em>' +
          "Mrs. Bouchard, I've understood that you don’t think highly of slavery girls being tied up by sadistic slave masters but how come you're shelving books about detailed bondage sex? I noticed your boutique has a title from \"The art of Paine-series\". You've read that? You know what it's about?</em>" +
          '<br><br>' +
          " Mrs. Bouchard looks straight at you, with a far more serious glance than what she's usually displaying toward customers: <br>" +
          '<br><em>' +
          "Yes, I know what it's about. You don’t have to lecture me on that. I… keep it as a reference, and I tell my girls that it's a sad tale about a very unfortunate woman who went too far. She allowed her own mind to become perverted by thoughts on carnal lust that's very unnatural. <br>" +
          '<br>' +
          "If someone is stupid enough to buy it for that price, I'll just get a hefty injection of cash into my business. And that money might be used to save another young girl from slavery.</em>" +
          ' ',
      );
      delete s.sawbook;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 1) {
      html(
        ' <b>You:</b> <em>What do you demand of them, other than being cute and service-minded?</em><br><br>' +
          '<b>Diana:</b> <em>' +
          'I guess that sums it up pretty good. They should work well with our little group of course. Kindness, humility, discipline. Nothing more. </em>' +
          ' ',
      );
      s.disp_book2 += 1;
      text(' ');
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 2) {
      html(
        " <b>You:</b> <em>Alright, I might check back later and see if something's come up!</em><br><br><b>" +
          'Diana:</b> <em>' +
          "Yeah, you do that. I can't promise you anything, though. Did you want help with something else?</em>" +
          ' ',
      );
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 3) {
      html(
        ' <b>You:</b> <em>' +
          "That makes sense. I guess you're right – a book like that can be used in many different ways.</em>" +
          '<br><br><b>Diana:</b> <em>' +
          "Exactly. That's my thought anyway. Well, was it anything else I could help you with, friend?</em> ",
      );
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 4) {
      html(
        ' <b>You:</b> <em>' +
          "Don’t you think it'll give the wrong impression? Someone might believe that you actually support the philosophy of Molly Paine by having that book in your collection.</em>" +
          '<br><br><b>Diana:</b> <em>' +
          "What? No, that's preposterous. People know me as a kind and generous person who'd never smear such filth on either my customers or my workers. Keep those accusations to yourself. Was there anything else? </em>" +
          '<br><br>' +
          " Diana's smile has vanished completely and you notice how she's eager to close your discussion as soon as possible. ",
      );
    }
    text(' ');
    if (s.br2talk === 5) {
      html(
        ' <b>You:</b> <em>Hmm…. No. I guess that’s all.</em><br><br>' +
          ' Diana walks away without saying a word and disappears into the labyrinth of bookshelves. You noticed how she became distressed and uneasy in a very odd way when you declared your thoughts on the matter, like there’s something she wants to hide.<br>' +
          '<br>' +
          ' Mrs. Bouchard remains uneasy toward you during your stay at the bookstore and you’re not able to converse with her anymore today. <br>' +
          '<br><br>',
      );
      t.questname = 'The Secret Garden';
      include('QuestStart');
      text(' ');
      s.quest_book = 1;
      text(' ');
      s.bookinvest = 0;
      text(' ');
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
      s.saidbondlady = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mq === 5) {
    text(' ');
    if (s.girlid !== 4) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(' is now employed at Secret Garden Bookstore!');
        });
      });
      html('<br><br><b>Diana:</b> ');
      el('em', {}, () => {
        text('Welcome to our family, my dear');
        if (s.body <= 2) {
          text(', little');
        }
        text(' friend!  ');
        if (s.descroll >= 2) {
          text(' ');
          if (s.happiness <= 9) {
            text(
              ' Why do you look so sad? I hope everything’s okay! If not, my girls will cheer you up right away. Come along now and I’ll give you some instructions. ',
            );
            if (s.body === 1) {
              html("<br><br> You're almost a child! You shouldn't be so distraught! ");
            }
            text(' ');
          }
          text(' ');
          if (s.happiness >= 10 && s.happiness <= 19) {
            text(
              " You look a little moody today? I hope nothing terrible has happened? Well, come along now, I’m sure my girls will cheer you up right away. We take care of each other at the Secret Garden, and I know you'll fit right in! ",
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.daysat_book = 0;
      text(' ');
      s.dayblock = 3;
      text(' ');
    }
    text(' ');
    if (s.girlid === 4) {
      text(' For an unknown reason, ');
      show(s.girlname, '$girlname');
      html(
        ' refuses to work at The Secret Garden Bookstore!<br><br><b><em>' +
          "It's not possible to employ her at this location!</em></b> ",
      );
    }
    text(' ');
    s.mq = 0;
    text(' ');
    s.comesfromchange = true;
    text(' ');
  }
  text(' ');
  if (s.mq === 6) {
    text(' ');
    el('b', {}, () => {
      el('em', {}, () => {
        show(s.girlname, '$girlname');
        text(' is no longer employed at this vendor!');
      });
    });
    html('<br><br><b>Diana:</b> ');
    el('em', {}, () => {
      text('I’m so sorry that she’s leaving us.  ');
      if (s.daysat_book >= 2) {
        text(' ');
        if (s.body === 1) {
          text('Young ');
        }
        show(s.girlname, '$girlname');
        text(' has been a fantastic addition to our family!  ');
        if (s.happiness <= 9 || s.masterlove <= 9) {
          text(
            'But I’m feeling that something’s not right with the poor girl, and you might know what I’m talking about? Are you sure you’re treating her right? I think you should think things through and improve on that field, okay? By the way, she’s welcome back anytime!',
          );
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    delete s.daysat_book;
    text(' ');
    s.dayblock = 0;
    text(' ');
    s.mq = 0;
    text(' ');
    s.comesfromchange = true;
    text(' ');
  }
  if (s.comesfromchange === true) {
    text(' ');
    s.br1talk = 0;
    text(' ');
    s.br2talk = 0;
    text(' ');
    s.comesfromchange = false;
    text(' ');
  }
}
