// Migrated from Twine passage "Talk_Walton".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'Talk_Walton', tags: [] };

export default function p_Talk_Walton() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 4);
  text(' ');
  if (s.intalk === true && s.disp_walton === 20 && s.talk1 === true) {
    html(
      " You find Mr. Walton right next to the store's entrance on the other side of a counter. He's going through some papers, looking overly-irritated and stressed. It's obvious that he's not in his best mood today. <br>" +
        '<br>',
    );
    if (s.background !== 105) {
      text(' ');
      if (s.background !== 104) {
        text(' It was over six months ago since your last run-in with the middle-aged man. ');
        if (s.cre !== 2) {
          text(
            "You remember how you helped him doing some repair work on the upper floor after a mysterious fire broke out in the melee weapon's department",
          );
        } else {
          text(
            'He hired you for some guard duty, right after the war, but the job didn’t last longer than a couple of months. The pay was shitty anyway so you didn’t miss it very much',
          );
        }
        html('.   <br><br><strong>Walton:</strong> ');
        el('em', {}, () => {
          if (s.cre !== 2) {
            text(
              'Yes? Ah, it’s you. What do you want? Any questions regarding my merchandise can be answered by the guards.',
            );
          } else {
            text('Yes? Ah, my friend. A veteran is always welcome at my shop. How may I help you?');
          }
        });
        text(' ');
      } else {
        html(
          '  However, seeing you, a long-time customer, entering his shop brings a service-minded smile to his face. <br>' +
            '<br><strong>Walton:</strong> ',
        );
        el('em', {}, () => {
          show(s.pcFirstName, '$pcFirstName');
          text(
            "! Welcome back. I… I heard we've become neighbors! Fantastic news. Redhaven needs more decent men. It's not what it was 20 years ago. So, how can I service you?",
          );
        });
        text('  ');
      }
      text(' ');
    } else {
      html(
        ' That doesn’t surprise you, however, as you know his problems with missing gunpowder shipments through Darkmere Marshes have increased lately. What the man needs is a smaller army – what he lacks is the necessary cash to hire one. <br>' +
          '<br><strong>Walton:</strong> ',
      );
      el('em', {}, () => {
        text('Oh… Sorry. Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          '. Please, sit. Make yourself at home. What brings you to down to Redhaven? I guess men like you get all their hunting equipment from Imperial Arms or The Chancellors Fury?',
        );
      });
      html('<br><br><strong>You have an active business opportunity at this location!</strong>  ');
    }
    text(' ');
    s.talk1 = false;
    text(' ');
  }
  text(' ');
  if (s.intalk === true && s.disp_walton >= 21 && s.talk2 === false && s.talk3 === false && s.talk1 === true) {
    text(' ');
    if (s.descroll === 1) {
      text(
        'Walton is currently talking to one of his guards. After finishing their conversation, the storeowner turns toward you.',
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'Mr. Walton is standing behind the counter, inspecting some used goods that he’s just acquired from a riff-raff freebooter.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('You catch Mr. Walton coming down from upstairs, where he keeps all his melee weapons on display.');
    }
    text(' ');
    if (s.descroll === 4) {
      text('You catch Mr. Walton coming out from a small passage behind the counter.');
    }
    text(' ');
    if (s.descroll === 5) {
      text('You catch Mr. Walton in one of the aisles, going through his merchandise.');
    }
    html('<br><br>');
    if (s.descroll2 === 1) {
      html('<strong>Walton:</strong> ');
      el('em', {}, () => {
        if (s.mcpower >= 100) {
          text('Oh, ');
          show(s.mctitle, '$mctitle');
          text('. Welcome. How may I be of service? ');
          if (s.quest_dengi === 4) {
            text("Awful what's happening, isn’t it? Dengis at the gates.");
          }
        } else {
          text('Yes?');
        }
      });
    }
    text(' ');
    if (s.descroll2 === 2) {
      html('<strong>Walton:</strong> ');
      el('em', {}, () => {
        if (s.mcpower >= 100) {
          text('(Stretches his back) ');
          show(s.mctitle, '$mctitle');
          text('! An honor to have you here. How may I help you?');
        } else {
          text('What do you want now?');
        }
      });
    }
    text(' ');
    if (s.descroll2 === 3) {
      html('<strong>Walton:</strong> ');
      el('em', {}, () => {
        if (s.mcpower >= 100) {
          text('Welcome, ');
          show(s.mctitle, '$mctitle');
          text('. ');
        }
        text('Anything you need? ');
        if (s.quest_dengi === 4) {
          text('Supplies aren’t what they used to be with the invasion going on and everything.');
        }
      });
    }
    text(' ');
    if (s.descroll2 === 4) {
      html('<strong>Walton:</strong> ');
      el('em', {}, () => {
        if (s.mcpower >= 100) {
          show(s.mctitle, '$mctitle');
          text('! Welcome to my humble shop. How can I help you?');
        } else {
          text('Yes, what?');
        }
      });
    }
    text(' ');
    if (s.waltbus >= 1 && (s.pirate4 >= 1 || s.pirate3 >= 1)) {
      html(
        '<br><br><em>' +
          " Oh, are you here about the payouts? I hope they'll be reinstated soon. The price of Hakusani gunpowder has surged over 50% thanks to those filthy pirates. I'm practically bleeding money at the moment.</em>" +
          ' ',
      );
    }
    s.talk1 = false;
    html('<br><br>');
  }
  text(' ');
  if (s.disp_walton === 40) {
    html(
      " <strong>You: </strong><em>Why don’t you take a look inside the handcart I've parked outside?</em>" +
        '<br><br>' +
        ' You tell Timothy Walton all about what happened at the laundry and that Old Cooney sold the gunstocks to the Pantoons. Your employer looks marveled as you unfold the story, smiling in a rare, genuine way. <br>' +
        '<br><strong>Walton: </strong><em>' +
        "I don’t know what to say. Excellent work. It's good knowin' this neighborhood still has some decent people around. Here's your pay.</em>" +
        '<br><br>',
    );
    t.reward = 1000;
    t.credgain = 50;
    include('MissionComp');
    text(' ');
    s.disp_walton = 41;
    text(' ');
  }
  text(' ');
  if (s.talk2 === true) {
    text(' ');
    if (s.disp_walton !== 22) {
      html(
        ' You try to have a normal conversation with Walton, asking him about his business and stuff in general – attempting to fish any useful information regarding the neighborhood, or if he needs any help.  <br>' +
          '<div class="tex8px"><br></div>',
      );
    }
    text(' ');
    if (s.disp_walton >= 40 && s.disp_walton !== 98) {
      html(
        " The conversation doesn’t reveal anything interesting. You know it's probably because of Walton’s famous unwillingness to talk to anyone outside his personal sphere of family and friends. <br>" +
          '<br>',
      );
      s.descroll = random(1, 5);
      html('<strong>Walton: </strong>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text(
            "Thanks for the help, but let's just keep that professional for now, okay? Check back later if you want more work.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Hey, and thanks for the help. Good knowin' there are people around that you can trust. Was there anything else?",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("I hope you're satisfied with your pay. Check back later. I might have something coming up soon.");
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'I don’t have anything for you right now. Regarding work. Thanks for helping me with those gunstocks by the way.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text("Again, I'm thankful for helpin' me with those guns. I need to head downstairs now. See you later.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 21) {
      text('  ');
      if (s.background !== 105 && s.background !== 104) {
        html(
          " The man is not talkative at all. He answers your questions with short mumblings and makes no attempt to steer the conversation into something interesting. But you manage to wake Timothy’s curiosity when you mention your current status as a freelancer. This makes him spill out information about a serious problem he's having. <br>" +
            '<div class="tex8px"><br></div><strong>Walton:</strong> <em>' +
            'There’s actually something I’d like someone to look into. A shipment of gunstocks that was supposed to arrive here last week went missing. I’ve had one of my guards searching for it but my men are not… what do you call it… fit for investigative work. And they’re associated with me, spoiling any stealthy attempts regarding this matter.   <br>' +
            '<div class="tex8px"><br></div>' +
            ' But you… You might be the perfect match for this little task. What do you say?</em> ',
        );
      } else {
        text(
          " Mr. Walton is a rigid man that doesn't enjoy conversing with people at all. But standing in front of one of Ikaanos' ",
        );
        if (s.background === 104) {
          text('heroic warriors');
        } else {
          text('most renowned investors');
        }
        html(
          ', he tries to make the best of his lacking social skills. <br><br>' +
            ' And talking about investments and common problems among ',
        );
        if (s.background === 104) {
          text('the elite');
        } else {
          text('businessmen');
        }
        html(" make him spill out some information about a problem he's having. <br><br><strong>Walton:</strong> ");
        el('em', {}, () => {
          if (s.background !== 104) {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
          } else {
            text('Oh, my dear friend');
          }
          html(
            ". That's not the end of it. You know, a shipment of gunstocks that was supposed to arrive here last week went missing! I’ve had one of my guards searching for it but my men are not… what do you call it… fit for investigative work. And they’re associated with me, spoiling any stealthy attempts regarding this matter.   <br>" +
              '<div class="tex8px"><br></div>' +
              " But you… You might know some people who could help me look into this? Tell them the pay's good! ",
          );
          if (s.background === 104) {
            text('Haha. Or maybe you want to feel the rush of adventure and danger yourself?');
          }
        });
        text(' ');
      }
      text(' ');
      s.disp_walton = 22;
      text(' ');
    }
    text(' ');
    if (s.disp_walton >= 23 && s.disp_walton <= 29) {
      html(
        '  You have a rather normal conversation with Mr. Walton, asking him about stuff in general and what kind of goods that are currently in demand.  <br>' +
          '<br>' +
          ' An occurring topic is his problem with the missing gunstocks, and he asks you again if you’re willing to help him search for the shipment. <br>' +
          '<br>',
      );
    }
    text(' ');
    if (s.disp_walton === 98) {
      html(
        '  You have a rather normal conversation with Mr. Walton, asking him about stuff in general and what kind of goods that are currently in demand.  <br>' +
          '<br>' +
          ' An occurring topic is his problem with the missing gunstocks, and he asks you again if you’re willing to help him search for the shipment. <br>' +
          '<br>',
      );
    }
    text(' ');
    if (s.disp_walton >= 25 && s.disp_walton <= 38) {
      html(
        ' <strong>Walton:</strong> <em>Any update on that missing shipment?</em><br><br>' +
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
  if (s.disp_walton === 25) {
    html(' <b>You:</b> ');
    el('em', {}, () => {
      text("Alright, I'm willing to help. ");
      if (s.background !== 105) {
        text("I assume the pay's good, though!");
      } else {
        text('I might have some men to spare for this delicate matter.');
      }
    });
    html('<br><br><b>Walton:</b> ');
    el('em', {}, () => {
      if (s.background !== 105) {
        text("Yeah, sure, you won't be disappointed.");
      } else {
        text("How kind of you, Sir. I'll remember this!");
      }
      html(
        " A good start would be to ask an earlier employee of mine. His name's Jack. There are some dodgy coincidences about him that make me suspect he's involved somehow. Jack's not really right in the head, so be prepared. <br>" +
          '<br>' +
          " He's currently working as a night cleaner at Amber mall up at Hamilton. I know he's wiping the goods tunnels after closing hours. You should be able to catch him there. <br>" +
          "<br> I'll ",
      );
      if (s.mcpower <= 49) {
        text(
          "give you 1,000 Raanic dollars if you bring the shipment back to me. And a fair salary if you find out who's behind, if it's already sold or dispersed. ",
        );
      } else {
        text(
          " provide your servants with one thousand Raanic dollars if they bring the shipment back to me. Tell them that. I assume a person of your status won't do this yourself. Maybe I assume wrong. Who am I to judge (smile). ",
        );
      }
      text(' ');
    });
    html('<br><br>');
    t.questname = 'A Hundred Guns';
    include('QuestStart');
    text(' ');
    s.disp_walton = 26;
    text(' ');
  }
  text(' ');
  if (s.disp_walton === 99) {
    html(' <b>You:</b> ');
    el('em', {}, () => {
      text("Nah, not right now. I'm busy…  ");
      if (s.avatars >= 2) {
        if (s.masterlove <= 14 || s.avIn_masterlove <= 14) {
          text(
            "I try to devote most of my time training my two fuck-meats, and that takes a lot of juice from a man, if you understand what I'm sayin'?",
          );
        }
      }
      text(' ');
    });
    html(
      '<br><br><strong>Walton:</strong> <em>' +
        'What a shame. I knew it, you’re afflicted by the standard laziness that’s caught so many good men here in Redhaven. This is the rusty cauldron of fucking Ikaanos! </em>' +
        ' ',
    );
    s.disp_walton = 98;
    text(' ');
  }
  text(' ');
  if (s.talk3 === true) {
    text(' ');
    if (s.walthire !== 1 && s.walthire !== 2) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(
          'Are you interested in workers? Helping hands around the store? Beautiful girls that might pull you some additional customers? ',
        );
        if (s.avatars === 0) {
          text("I'm not set with any slaves at the moment, but I'm thinking about investing.");
        } else {
          text("I have some able-bodied female slaves that I'm willing to outsource for the right price.");
        }
      });
      html(
        "<br><br> Mr. Walton looks at you dismissively. Like he's refusing an annoying salesman: <br><br><em>" +
          'Nope. I don’t mix business with pleasure. I find eye-candy up at Dockgrave. I only want hardy and well-armed men in my shop, and not something that might draw my attention away from keeping this store safe and free from thieves. </em>' +
          ' ',
      );
    } else {
      text(' ');
      if (s.walthire !== 2) {
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.background === 22 || s.background === 21) {
            text(
              " Come on. You knew my parents, right? We've been buying stuff from you and your family for generations. There's gotta be something here that could occupy one of my slaves? ",
            );
          } else {
            text(
              " Come on. Why don’t you help an old war veteran out? I really need to get my shit straight. It's not easy getting over the horrors we experienced in the trenches up there.  ",
            );
          }
          text(' ');
        });
        html(
          '<br><br>' +
            ' Mr. Walton sighs. After a moment of contemplation, he gestures toward a narrow door leading down to a storage cellar. <br>' +
            '<br><em>' +
            " I guess I could use someone sorting ammunition. It's something I usually do after closing hours but getting that outta my hands would be worth it. I can't pay much, though. But it's easy work. </em>" +
            ' ',
        );
        s.walthire = 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.walthire === 2) {
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
              '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
              '</div> <div class="tex6px"><br></div> <strong>Income: </strong> 20$/day<br> <strong>Risks:</strong>' +
              ' <div class="green">None</div><br> <strong>Age:</strong> Any<br> <strong>MAX WILLPOWER: </strong>' +
              ' Any<br> </div> </center> </div>',
          );
          el('div', { class: 'vendorright' }, () => {
            if (s.workwalton === undefined) {
              text(' ');
              include('VendDisc');
              text(' ');
              s.workwalton = 0;
              text(' ');
            }
          });
        });
      });
    }
    text(' ');
    s.talk3 = false;
    text(' ');
    s.talk3b = true;
    text(' ');
  }
  text(' ');
  if (s.talk4 === true) {
    html(' <strong>You: </strong>');
    el('em', {}, () => {
      text('I have just the thing.  ');
      if (s.girlid === 1) {
        text("This fair beauty used to work as a maid. She'll be perfect for the job.");
      }
      text(' ');
      if (s.girlid === 2) {
        text("This little wench took some time getting obedient enough, but she'll do just fine.");
      }
      text(' ');
      if (s.girlid === 3) {
        html('<br><br>This is ');
        show(s.girlname, '$girlname');
        text(', a sex-slave down to her bones. When it comes to obedience and efficiency, this girl is priceless.');
      }
      text(' ');
      if (s.girlid === 4) {
        text('This is ');
        show(s.girlname, '$girlname');
        text(". She's a tradeswoman and knows her way around merchandise. She's yours.");
      }
      text(' ');
      if (s.girlid === 5) {
        html('<br><br>Say hello to your second master, ');
        show(s.girlname, '$girlname');
        text('. I guess working here is better than Devious Tools, right?');
      }
      text(' ');
      if (s.girlid === 6) {
        html('<br><br>Meet ');
        show(s.girlname, '$girlname');
        text(
          ". This girl knows much harder conditions than this. I saved her from the Pantoon Laundry awhile back. She'll show gratitude and efficiency. I promise. ",
        );
      }
      text(' ');
      if (s.girlid >= 7) {
        text('This is ');
        show(s.girlname, '$girlname');
        text(". I'll leave her here for now. Take good care of her. ");
        if (s.body <= 1) {
          text("She's very young, and might be a bit shy. But she'll get the hang of it.");
        }
      }
      text(' ');
    });
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(" now works as an ammunition sorter at Walton's Smithery!");
    });
    text('  ');
    s.intalk = false;
    text(' ');
    s.talk4 = false;
    text(' ');
  }
  text(' ');
  if (s.talk5 === true) {
    html(' You tell Mr. Walton that you need your slave back. <br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(" has lost her employment at Walton's Smithery.");
    });
    text(' ');
    s.intalk = false;
    text(' ');
    s.talk5 = false;
    text(' ');
  }
  text(' ');
  if (s.ammotaketh === true) {
    html(
      ' <strong>You:</strong> <em>' +
        "Alright, friend, I've solved the highwayman problem for us. They should not bother Redhaven anymore.</em>" +
        '<br><br>' +
        ' Walton looks at you with a sigh of relief. He responds while shaking your hand, almost too eagerly: <br>' +
        '<br><strong>Walton:</strong> ',
    );
    el('em', {}, () => {
      text('Thank the Moons, ');
      show(s.pcFirstName, '$pcFirstName');
      html(
        ", you've saved us again! I cannot stress enough how important you are for Redhaven. <br><br>" +
          " Alright, here's what I promised you. Oh, and I hope to catch you around the dinner table again sometime.",
      );
    });
    html(
      '<br><br><em><strong> 5 units of ferro-magnetic coilgun bullets added to Inventory!<br>' +
        ' 1 energy cell added to Inventory!<br> 25 units of 7.62 ammo added to Inventory!<br>' +
        ' 25 shotgun shells added to Inventory!<br> </strong></em> ',
    );
    s.take = 1;
    text(' ');
    s.acoil += 5;
    text(' ');
    s.aenergy += 1;
    text(' ');
    s.a556 += 25;
    text(' ');
    s.a12g += 25;
    text(' ');
    delete s.ammotaketh;
    text(' ');
    s.pq[6] = 6;
    text(' ');
  }
}
