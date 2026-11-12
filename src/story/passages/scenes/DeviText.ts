// Migrated from Twine passage "DeviText".
import { el, html, include, link, random, s, show, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'DeviText', tags: [] };

export default function p_DeviText() {
  s.descroll = random(1, 4);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  s.descroll3 = random(1, 3);
  text(' ');
  if (s.br1talk === 0 && s.br2talk === 0) {
    text(' ');
    if (s.mq === 0 && s.action5 !== true) {
      text(' ');
      if (s.comesfromchange === false) {
        html(
          ' You decide to approach miss Devious – <em>Devious Tools</em>' +
            " exotic owner, and a well-established name with Ikaanos' shadowy clientele. <br><br>",
        );
        if (s.descroll3 === 1) {
          text(
            "She's currently going through some supplies behind the counter and looks up at you with a service-minded smile as you walk toward her.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'She has just finished talking to another customer and turns around with a service-minded smile as you walk up toward her.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          html(
            "You interrupt her as she's talking to one of her many female servants, who help her run the store in various ways.<br>" +
              '<br><b>Miss Devious: </b>',
          );
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              html(
                'When a customer wants to try a dildo on someone, you offer him your ass with a smile, is that understood! Go! <br>' +
                  '<br>Ah, yes, how can I help you?',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              html(
                "If I catch you doing that again, I'll use you to demonstrate the whip-rack. For an entire week. Alone. Is that understood? Now, leave me alone. <br>" +
                  '<br>Ah, yes, sorry, how may I help you?',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              html(
                'And three more dildos for the upper floor… Get right on to it… Chop chop! <br><br>' +
                  'Yes, how may I help you?',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              html(
                'So, now, run away and do as I told you, I need to serve this customer. <br><br>' +
                  'Yes, how may I help you?',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              html(
                "You'll wear that butt plug for another three days, is that understood? Now, go, I have a customer to serve. <br>" +
                  '<br>Yes, friend, how may I help you?',
              );
            }
            text(' ');
          });
          text(' ');
          s.talkedslave = true;
          text(' ');
        }
        text(' ');
        if (s.descroll3 <= 2) {
          html('<br><br><b>Miss Devious:</b> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text('How can I help you?');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Do you need anything, friend?');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Welcome. How can I assist you?');
            }
            text(' ');
            if (s.descroll === 4) {
              text('Welcome! You need any help?');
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
    if (s.mq === 1) {
      text(' What do you want to discuss with miss Devious? ');
    }
    text(' ');
    if (s.mq === 2) {
      text(' What do you want to ask about? ');
    }
    text(' ');
  }
  text('  ');
  if (s.mq === 1) {
    text(' ');
    if (s.br2talk === 0) {
      text(' ');
      if (s.br1talk === 1) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          if (s.talkedslave === true) {
            text('Hehe, poor little girl. I see that you appreciate discipline. ');
          }
          text(" How's business? Got a lot of customers?");
        });
        html('<br><br><b>Miss Devious:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text(
              "That's a rather invasive question, sir. Well, I guess you'd know things are a bit tight. Since it's all in the open after that stupid article.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "I assume you've read The White Herald? Well, then you'd probably know this shit's going down the drain. I'm sad to admit it.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "Hmm… Since it's all official after that stupid article in The White Herald, I assume you know that someone double-crossed me. We'll rise again, like a phoenix, eventually. But we're going through a tough streak right now.",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "You're not the first one asking me that question today. I assume you've read that stupid article in the herald? It's really fucked-up. But still, we try to run business as usual. I have a good group of loyal customers. ",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.br1talk === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            'I would really like to hear more about this establishment. If you want to share that information, of course.</em>' +
            '<br><br> Miss Devious smiles and responds with a warm voice: <br><br><em>' +
            "I have nothing to hide. I run a respected parlor specializing in satisfying the natural human desire to dominate. There's really nothing wrong with that, despite what certain… newspaper articles might suggest. <br>" +
            '<br>' +
            " And I've been in business for over a decade. Took over after Mr. Goodenough Johnson who hired me as his scribe and economist. Haha, yes, strange, right? Miss Devious is actually an old Academy nerd – with eight solid years of lectures behind her. And it was actually the Academy who got me interested in the darker sides of human nature.  </em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.br2talk === 1) {
      html(
        ' <b>You:</b> <em>And you fucking deserve it, running a perverted place like this!</em><br><br>' +
          " The middle-aged woman glares at you. If eyes could kill, you'd be lying in a pool of your own blood right now. <br>" +
          '<br><b>Miss Devious:</b> <em>' +
          "Why are you here? You want to buy something? Help yourself, asshole. I'm busy.</em><br><br>" +
          ' She turns her back toward you and disappears into the isles of bondage gear that make up most of the store. <br>' +
          '<br><b><em>' +
          "Your disposition with Devious Tools has fallen dramatically. You're no longer able to speak to the owner or apply slaves for work here.</em>" +
          '</b><br><br>' +
          ' Someone has noticed your act of condemnation, however, which might lead to unexpected events in the near future. ',
      );
      s.mq = 0;
      text(' ');
      s.disp_devi = -5;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 2) {
      html(
        ' <b>You:</b> <em>' +
          "I'm sorry to hear that. Hopefully, your situation will get back to normal as soon as possible.</em>" +
          '<br><br> Miss Devious shakes her head and looks at you with saddened eyes: <br><br><em>' +
          "Thank you. I have prayed to the two moons, hoping they'll grant us some lenience from this unfortunate debacle. In the meanwhile, we're getting by with our patrons. But that's just for a limited time.</em>" +
          ' ',
      );
      s.disp_devi = 1;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 3) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        if (s.event7b === true) {
          text('Patrons you say? Are you looking for an investor?');
        } else {
          text('You looking for investors? I could help you. If I get something in return, of course.');
        }
      });
      html(
        '<br><br> You’ve managed to catch the attention of Miss Devious. She looks at you and says:  <br><br>' +
          '<em>' +
          "Well… You seem like a serious guy, so I might as well be honest. I have an offer, if you're interested? <br>" +
          '<br>' +
          " If you'd deposit $6,000 for the survival of my store, I'll give you one of my best slaves. A big bosomed, 25-year-old woman. She's worth a fortune, but you need to give her some academic skills or make her an expert dancer. Whatever you choose really. Just give her that last straw of perfection. You'll be able to sell her for three times that amount, if not more. <br>" +
          '<br> </em><center> <div class="blink_me"><strong>Task started:</strong>' +
          ' Acquisition of Piper Holdman. </div> <br>' +
          '(Bring miss Devious $6,000 to complete the task and gain ownership of her slave). </center>',
      );
      s.disp_devi = 2;
      s.mq = 0;
      s.comesfromchange = true;
    }
    text(' ');
    if (s.br2talk === 4) {
      text(' ');
      t.ran = random(1, 5);
      html(
        ' <strong>You:</strong> <em>How many girls work here?</em><br><br>' +
          ' Miss Devious makes a sweeping gesture and responds: <br><br>',
      );
      el('em', {}, () => {
        text('Oh, I have ');
        if (s.workdevi >= 1) {
          text('nine');
        } else {
          text('eight');
        }
        text(' diligent girls here right now. ');
        if (s.workdevi >= 1) {
          text('Including your… contribution (smile).');
        }
        text(
          " They work tough shifts, but the pay is better than what they'd get from an Assembly plant or working the streets as gold walkers. That goes for the ones who are not purchased slaves.",
        );
      });
      html('<br><br>');
      if (t.ran === 1) {
        text(
          "You can hear the moans and cries from one of Miss Devious' girls in an adjacent room, as two noblemen tries out a new dildo.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You observe how two young girls, dressed in revealing training harnesses, walk alongside an old man who's having trouble focusing on his choice of slave clothes, due to their inviting gestures while trying to help him.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "You're able to hear the muffled moans from a slave girl down in the basement, where customers can try out a wide sortie of whips, rackets and anal plugs.",
        );
      }
      text(' ');
      if (t.ran >= 4) {
        text(
          "Miss Devious' work force looks obedient enough - a girl dressed in a revealing training harness stands just a yard away, ready to assist you with her body if there's something you'd like to try out.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.br2talk === 5) {
      html(
        ' <b>You:</b> <em>' +
          "The thing that makes you so… sparkling… is that fantastic hair. It's unique. Ehm, in a good way, of course.</em>" +
          '<br><br><div class="red">Failed Charm roll!</div><br><br>' +
          ' Your words almost offend the woman. She responds with obvious irritation in her voice:  <br><br>' +
          "<em>Please, you're embarrassing yourself. Could I help you with something else?</em> ",
      );
    }
    text(' ');
    if (s.br2talk === 6) {
      html(
        ' <b>You:</b> <em>' +
          'I would love to take you on a carnal ride. You, all undressed, and me, banging you really hard? What do you say about that?</em>' +
          '<br><br><div class="red">Failed Charm roll!</div><br><br>' +
          ' Your words came out wrong and you feel more like ',
      );
      if (s.masterage >= 46) {
        text('an old pervert');
      } else {
        text('a pervert');
      }
      html(
        ' than the charming guy you know you can be. Miss Devious responds with obvious distaste:  <br><br>' +
          "<em>Sorry, you're not my type. <br><br>" +
          "I think we're done here. If you need any help, just call on one of my maids, okay?<br><br>" +
          'Was it anything else you wanted to discuss?</em> ',
      );
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.mq === 2) {
    text(' ');
    if (s.br1talk === 1 && s.br2talk === 0) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text('You don’t happen to need any ');
        if (s.talkedslave === true) {
          text('more');
        }
        text(' slaves for your establishment? ');
        if (s.talkedslave === true) {
          text(
            "I see that you're already set with a few of them, but one can never get enough of the good stuff, right?",
          );
        }
        text(' ');
        if (s.avatars <= 0) {
          text("Right now, I'm a bit low on supplies, but things might change soon.");
        }
        text(' ');
      });
      html(
        '<br><br><b>Miss Devious:</b> <em>' +
          "Well, yes, I'm always looking for more slaves. Despite our current… strained situation, I have one spot open for a new girl. She needs to be obedient, though, and I'll demand a lot from her. </em>",
      );
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
              '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
              '</div> <div class="tex6px"><br></div> <strong>Income: </strong> $50/day<br> <strong>Risks:</strong>' +
              ' <div class="red">High</div><br> <strong>Age:</strong> 25 or younger<br> <strong>' +
              'MAX WILLPOWER:</strong> 19/100<br> </div> </center> </div>',
          );
          el('div', { class: 'vendorright' }, () => {
            if (s.workdevi === undefined) {
              text(' ');
              include('VendDisc');
              text(' ');
              s.workdevi = 0;
              text(' ');
            }
          });
        });
      });
    }
    text(' ');
    if (s.br1talk === 2) {
      html(
        ' <b>You:</b> <em>You need any help? Muscle? Tech? Problems?</em><br><br>' +
          ' Miss Devious smiles at you, happy that you at least tried to offer her your services. <br><br><em>' +
          'Not right now but return later and check if somethings come up.</em> ',
      );
    }
    text(' ');
    if (s.br1talk === 3) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(
            " is now employed at Devious Tools. She'll be unavailable for interaction between 8 am and 4.30 pm, each day.",
          );
        });
      });
      text(' ');
      s.dayblock = 2;
      text(' ');
      s.comesfromchange = true;
      text(' ');
      s.mq = 0;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 1) {
      html(
        ' <b>You:</b> <em>What will my girl need to do exactly?</em><br><br>' +
          ' Miss Devious looks like an assembly plant foreman when she sums up the naughtiness your ',
      );
      if (s.avatars === 0) {
        text('future');
      } else {
        text('poor');
      }
      html(
        ' servant would have to endure.  <br><br><em>' +
          "Everything I tell her to do. If a customer wants to test a large dildo before buying it, she must offer all her holes and let him pry, squeeze, and feel her entirely. If I need to demonstrate a new whip for a visiting Spheremaster, she must stick her little butt out and receive enough lashes to make my customer satisfied. You understand what I'm saying?</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.br2talk === 2) {
      html(' <b>You:</b> <em>I think I might have just the right thing for you, miss Devious.</em> ');
      s.comesfromchange = true;
      text(' ');
      s.mq = 0;
      text(' ');
      s.disp_devi2 = 1;
      text(' ');
    }
    text(' ');
    if (s.br2talk === 3) {
      html(
        ' <b>You:</b> <em>I wish I had something suitable.</em><br><br><b>Miss Devious:</b> <em>' +
          "Well, return when you do and I'll see if she's the right material for me. Was there anything else you wanted to ask?</em>" +
          ' ',
      );
      s.mq = 0;
      text(' ');
      s.comesfromchange = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.mq === 3) {
    text(' ');
    if (s.br1talk === 0) {
      html(
        " You're about to hand over 6,000 dollars to <em>Miss Devious</em>" +
          '. This will transfer the ownership of Piper Holdman to you. <br><br><strong><em>' +
          'Do you wish to continue?</em></strong> ',
      );
    }
    text(' ');
    if (s.br1talk === 1) {
      html(' <strong>$6,000 has been removed from inventory!</strong>');
      s.removebutt = true;
      html(
        '<br><br>' +
          " Your pouch of gold dollars quickly disappears below the desk. Miss Devious looks at you like a beggar mother who's just received enough cash to save her children from starvation: <br>" +
          '<br><em>' +
          "You're a real savior. Thank you! You have Devious Tool's eternal gratitude. Take Piper anytime you wish. She's yours. </em>",
      );
      s.cash -= 6000;
      s.disp_devi = 5;
      s.mq = 0;
      s.comesfromchange = true;
      html('<br>');
      include('GirlCheck');
      text(' ');
      if (t.okadd !== true) {
        html('<center><strong>You already own the maximum number of household slaves (8)!</strong></center>');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mq === 6) {
    html(
      " You're led into a nearby room where an elderly man is carefully examining a large dildo before a docile-looking young woman dressed in a leather slave harness. She doesn't so much as blink when the man abruptly asks: <br>" +
        '<br><em>' +
        "Yes. That one's better. Let me try it. Spread those cute buttocks for me again, will you?</em><br>" +
        "<br> The woman responds, undismayed by the dildo's massive girth: <br><br><em>" +
        " Of course… Sir. (Glances toward Miss Devious) Oh, and be sure to press it slowly past my sphincter - I believe you'll find that far more pleasant… and satisfying.</em>" +
        '<br><br><strong>Miss Devious:</strong> <em>Piper! Melissa will take over from here.  <br><br>' +
        " (Smiles)Your time has come. Remember what we talked about the other week? We have our savior. That means you'll end your employment here immediately and follow him to your new household.</em>" +
        ' ',
    );
  }
  text(' ');
  if (s.mq === 7) {
    html(
      ' Piper gazes up at you with submissive eyes. You catch a fleeting hint of relief in her expression as she steps closer and says: <br>' +
        "<br><em>Hello, sir. My name is Piper. I'll serve you happily. Thank you for saving my… family.</em>" +
        '<br><br><b>Miss Devious:</b> <em>' +
        'Now be a really good girl, Piper. And if your master would allow it, you might come back and work for us in the future. (Grins) We would be glad to have you among us again.</em>' +
        '<br><br> Miss Devious then turns toward you: <br><br><em>' +
        " We're a humble family when it comes to worldly possessions. Piper owns little beyond what she's wearing now. This harness is part of her everyday clothes, and she has no money or valuables of her own - just a few garments included in your purchase. Now, take the girl and make good use of her.</em>" +
        '<br><br>',
    );
    t.call = 5;
    include('IncludeSlave');
    text(' ');
  }
  text(' ');
  if (s.mq === 8) {
    text(' ');
    show(s.crewword, '$crewword');
    html(
      ' carry the crates inside Miss Devious boutique and place them in a storage room. <br><br><strong>' +
        'Miss Devious: </strong><em>' +
        "Excellent. 55 broad-molded, inverted dildo belts. These are off to the Mastersphere any day now. There's gonna be a big banquet and all servant girls are supposed to walk around with these while serving the Spheremasters. <br>" +
        "<br> Oh, and here's the delivery confirmation. </em> ",
    );
    s.take = 1;
    text(' ');
    s.mq = 0;
    text(' ');
  }
  text(' ');
  if (s.comesfromchange === true) {
    text(' ');
    s.br1talk = 0;
    text(' ');
    s.br2talk = 0;
    text(' ');
    delete s.talkedslave;
    text(' ');
    s.comesfromchange = false;
    text(' ');
  }
  text(' ');
  if (s.action5 === true) {
    text(' ');
    if (s.aca_devi === 1) {
      html(
        '<center><strong>THEORETICAL AND PRACTICAL BONDAGE</strong></center><br><em>' +
          'A seven-day program that explores the inner darkness of humanity and the satisfaction of submissiveness. All slaves participating in this course are TotaLubed.</em>' +
          '<br><br><div class="row"> <div class="vendorright"> <center><strong>MINIMUM GAIN</strong></center>' +
          ' <div class="padd70left"> <ul> <li>+2 WILLPOWER</li> <li>+6 Bondage</li> <li>+2 Academics</li> </ul>' +
          ' <br> </div> </div> <div class="vendorright"> <center><strong>MAXIMUM GAIN</strong></center>' +
          ' <div class="padd70left"> <ul> <li>+3 WILLPOWER</li> <li>+12 Bondage</li> <li>+2 Academics</li> <li>' +
          '+12 Flagellation</li> </ul> <br> </div> </div> </div>',
      );
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'vendorleft' }, () => {
            el('div', { class: 'ulvendor' }, () => {
              link('Back', 'Devious', () => {
                s.action5 = false;
              });
            });
          });
          el('div', { class: 'vendorleft' }, () => {
            el('div', { class: 'ulvendor' }, () => {
              if (s.cash >= 1800) {
                link('Begin ($1800)', 'Devious', () => {
                  s.aca_devi = 2;
                  s.cash -= 1800;
                  s.begin = 1;
                });
              } else {
                html('<p class="ulvendorown">Begin ($1800)</p>');
              }
            });
          });
        });
      });
      s.aca_devi -= 1;
    }
    text(' ');
    if (s.aca_devi === 2) {
      text(' ');
      t.ran = 1;
      text(' ');
      s.pic = 1;
      text(' ');
      if (s.begin === 1) {
        html(
          ' Over ten students have gathered down in Miss Devious basement, eagerly waiting for the lean store owner to start her course.  <br>' +
            '<br>' +
            " Two empty-eyed slaves, completely naked, walk around the group of only-men, handing out refreshments, a large notebook and an ink pencil as complimentary study material for the following seven days. The slaves' bodies are tremendously chiseled, probably from years of excruciating work for one of Ikaanos' toughest employers, and offer some nice distraction until Miss Devious finally arrives. <br>" +
            '<br>' +
            " Despite the gathering of muscular alpha males, Miss Devious' mere presence is enough to tell everyone that she's calling the shots around here: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text('Alright. Seven, ');
          if (s.ownpiper === 0) {
            text('Piper');
          } else {
            text('Latoya');
          }
          html(
            ', step out. You girls will enter the scene after tomorrow.  <br><br>' +
              " Welcome! Wow. We have ourselves a rather large group here today. I guess I'll have to be extra thorough when preparing the girls for the practical part of this course (laughter).  <br>" +
              '<br>' +
              " However. that's something we'll save for another day. Today, I'm going to give you a rundown of the great minds that've formed the holy Ikaanian art of slave training.   <br>" +
              '<br>' +
              " We all know about Winsor Parté, and Samatha Kiduro of the Kymanto Syndicate. But we'll start with the greatest of them all. The esteemed, and still living, Molly Paine.  ",
          );
        });
        t.nogo = true;
        html('<br><br>');
        el('center', {}, () => {
          link('CONTINUE', 'Devious', () => {
            s.begin = 2;
            s.action5 = true;
          });
        });
      } else {
        html(
          " The following eight hours provide an interesting journey into the early days of Molly Paine's life – especially the infamous Bellemme courtship in 2455 that eventually exposed a grizzly harem controlled by Lady Paine and her fiancé Richard Bellemme. 50 girls were found trapped in a fusion silo close to Prometheus Lake, causing an embarrassing situation for both Lord Paine and the dukes of Bellemme. The planned marriage was cancelled but the noblemen did little else to punish the youngsters for creating such a depraved playground. <br>" +
            '<div class="tex10px"><br></div>' +
            ' Shortly thereafter, however, in 2459, Molly Paine seized control of her father\'s estate when he died from a hunting accident. Fueled by the desire to dominate other women, she at once set into motion her plans for a new harem that would create an army of obedient girls. Ikaanos was completely oblivious of the perversion that was growing underneath the castle of the seemingly shy and petite noblewoman. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE ONE COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="15" max="100"> 15% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        t.ran = 1;
        text(' ');
        s.daycount += 80;
        text(' ');
        delete s.begin;
        text(' ');
        s.intalk = false;
        text(' ');
        s.stampoints -= 12;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.aca_devi === 3) {
      text(' ');
      t.ran = 1;
      text(' ');
      s.pic = 1;
      html(
        " After Seven, one of Miss Devious' newest slaves, has served you all with a surprisingly tasty coffee, the strong-eyed storeowner enters the room and starts her second lecture – which is another day of academic anecdotes. <br>" +
          '<div class="tex10px"><br></div>' +
          " While touching on the forceful and efficient methods Molly Paine used to build her empire after assuming the role as the new leader over her ancestral lands, today's lesson dives mostly into the sadistic mind of Miss Paine, and how she laid the foundations of her infamous harem. The young dominatrix's viewpoint was that the greatest state of the female body is <strong>" +
          'The Sacral Flow</strong>' +
          ' – a wave of constant orgasms, and any action done under such a state, sinister or gentle, would eventually be associated with the same pleasure as the orgasm itself. The need for more gratification helps fuel a submissiveness – which in turn makes the female associate the submissiveness with a state of satisfaction.   <div class="storybottom">' +
          ' <center> <div class="green"><strong>LECTURE TWO COMPLETED!</strong></div> <br>' +
          ' Course progress: <br> <progress id="file" value="30" max="100"> 30% </progress> </center> </div>',
      );
      addhours(8);
      text(' ');
      s.daycount += 80;
      text(' ');
      s.stampoints -= 16;
      text(' ');
      s.action3 = false;
      text(' ');
      s.action4 = false;
      text(' ');
      s.action5 = false;
      text(' ');
      t.unsetnogo = true;
      text(' ');
    }
    text(' ');
    if (s.aca_devi === 4) {
      text(' ');
      t.ran = 1;
      text(' ');
      if (s.misstre !== true) {
        text(' ');
        s.pic = 2;
        html(
          ' Miss Devious greets you all down in the basement for the third lecture – but this time, she shares the podium with one of her obedient slaves. <br>' +
            '<br><strong>Miss Devious:</strong> <em>' +
            "Welcome back, gentlemen. Alright. Let me introduce Seven. A young and agile girl that's served with me for three years now. She was a tough lady to crack, and a text-book-example of how a Master, or Mistress, should handle disobedience. Girl, could you please inform the gentlemen here why you're called Seven?  </em>" +
            '<br><br><strong>Seven:</strong> <em>' +
            'My… My name tells how many customers I must serve per day in order to… avoid punishment.</em><br>' +
            '<br><strong>Miss Devious:</strong> <em>' +
            "That's right. And you're very happy that you're not called Nine? Or Eleven? Or Twenty? Right? Am I not a kind Mistress, ONLY forcing you to take seven loads per day, or endure seven whipping sessions before you get off your shift?</em>",
        );
        t.nogo = true;
        html('<br><br>');
        el('center', {}, () => {
          link('CONTINUE', 'Devious', () => {
            s.misstre = true;
            s.action5 = true;
          });
        });
      } else {
        text(' ');
        s.pic = 3;
        html(
          ' <strong>Seven:</strong> <em>' +
            "I… I am eternally grateful… That you've not changed my name, Mistress.</em><br><br><strong>" +
            'Miss Devious:</strong> <em>' +
            " HEY! Eyes down all the time. That's five more lashes for tonight's roundup. Anyway - even if I've just studied Molly Paine's books as an amateur, I would say I've succeeded with Seven. She's still a bit rough around the edges, but trust me, she appreciates every load that she swallows, and her body trembles from lust when my customers try her cavities in one of the private rooms. I am very proud over this young girl and what she has become.</em>" +
            '<br><br>' +
            ' Seven is excused and Miss Devious reveals a large map of numbers, words and circles that represents the mindset of disobedience. She spends the next hours going through various methods to <strong>' +
            'break into</strong>' +
            ' that mindset and affect it in ways that arouse pleasure and disintegrate unnecessary personality quirks.  <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE THREE COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="45" max="100"> 45% </progress> </center> </div>',
        );
        addhours(6);
        text(' ');
        s.daycount += 60;
        text(' ');
        s.stampoints -= 14;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        delete s.misstre;
        text(' ');
        t.ran = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.aca_devi === 5) {
      text(' ');
      t.ran = 1;
      text(' ');
      if (s.misstre !== true) {
        text(' ');
        s.pic = 4;
        html(
          " Today's class looks like just another session down in Miss Devious damp basement. However, there are some things that stand out – to her right is a large table with at least ten different dildos and other paraphernalia, and flanking Miss Devious' left is yet again the docile-looking slave called Seven, who surprises the audience by speaking out before her Mistress: <br>" +
            '<br><em>' +
            "H… Hello, gentlemen. How nice to see that it's a full crew here today (nervous smile). You all know me as Seven already. I'm here to… offer myself as today's study material.</em>" +
            '<br><br><strong>Miss Devious:</strong> <em>' +
            "That is correct, class. Seven here wants you all to gather around and violate her body. … It's okay. She's used to it. She actually enjoys getting rummaged by physically superior primates (smile). I want you all to… feel and \"smell\" the special atmosphere that forms when a woman decides to completely forgo her ego and integrity. It's an important thing to know about. <br>" +
            "<br> Go on, she won't bite! </em>",
        );
        t.nogo = true;
        el('center', {}, () => {
          link('CONTINUE', 'Devious', () => {
            s.misstre = true;
            s.action5 = true;
          });
        });
      } else {
        text(' ');
        s.pic = 5;
        html(
          " As your troop of eight brawny men gather around the nervous-looking girl, a subtle swirling motion grips her body, like she's a pillar of smoke gently flowing between outstretched limbs. It's almost magical, instantly turning you hard, and your entire body aches from the nigh uncontrollable lust to violate the young woman's openings. <br>" +
            '<br>' +
            " She allows the men to prod, penetrate and clinch her delicate areas for almost an hour before the real lesson starts. But it's hard to focus on what Miss Devious is saying – you've just been touched by the raw energy of Corruption – the one thing that's more valuable than gold in Ikaanos. <div class=\"storybottom\">" +
            ' <center> <div class="green"><strong>LECTURE FOUR COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="60" max="100"> 60% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 6;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        delete s.misstre;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.aca_devi === 6) {
      text(' ');
      t.ran = 1;
      text(' ');
      s.pic = 1;
      html(
        " Today's lesson is a simple history class – quite mundane compared to yesterday's magical moment. <br>" +
          '<br>' +
          ' Miss Devious goes into details about Earth\'s "Corruption Wave" in the 2120s – when sex had become trivialized and eventually lost its millennia-old taboo. This was during an unprecedented age of peace and prosperity with World War III only remembered in history books. Humans were hardened by the decadence; everyone had sex with everyone – teachers with their students, bosses with their employees and even incestuous relationships were not frowned upon. <br>' +
          '<br>' +
          ' It all changed with the Great Turmoil in 2150 and the subsequent growth of the new wave religions.  <div class="storybottom">' +
          ' <center> <div class="green"><strong>LECTURE FIVE COMPLETED!</strong></div> <br>' +
          ' Course progress: <br> <progress id="file" value="70" max="100"> 70% </progress> </center> </div>',
      );
      addhours(8);
      text(' ');
      s.daycount += 80;
      text(' ');
      s.stampoints -= 13;
      text(' ');
      s.action3 = false;
      text(' ');
      s.action4 = false;
      text(' ');
      s.action5 = false;
      text(' ');
    }
    text(' ');
    if (s.aca_devi === 7) {
      text(' ');
      t.ran = 1;
      text(' ');
      s.pic = 1;
      html(
        " Today's class is more technical in nature – as Miss Devious gives you a thorough tour through the usage of whips, canes, belts and butt plugs. Unfortunately, there's only a quick \"don't touch\" visit from one of her other slaves – who's forced to take twelve different items up her anal cavity and over 20 lashes from Miss Devious' whips during a demonstration session. <br>" +
          '<br>' +
          ' After the limping girl exits her Mistress\' cellar room, your lecturer goes into detail about how to use the whip to arouse your victim, whilst also maximizing pain. It\'s a very interesting two hours that teach you a thing or two about the art of Flagellation, which Miss Devious calls "A powerful gateway into deprivation and corruption". <div class="storybottom">' +
          ' <center> <div class="green"><strong>LECTURE SIX COMPLETED!</strong></div> <br>' +
          ' Course progress: <br> <progress id="file" value="85" max="100"> 85% </progress> </center> </div>',
      );
      addhours(8);
      text(' ');
      s.daycount += 80;
      text(' ');
      s.stampoints -= 12;
      text(' ');
      s.action3 = false;
      text(' ');
      s.action4 = false;
      text(' ');
      s.action5 = false;
      text(' ');
    }
    text(' ');
    if (s.aca_devi === 8) {
      text(' ');
      t.ran = 1;
      text(' ');
      if (s.devilast !== true) {
        text(' ');
        t.nogo = true;
        text(' ');
        s.pic = 6;
        html(
          ' Miss Devious greets you all with a satisfying smile. However, the group of men stare not at their lecturer today, but at the three naked girls kneeling next to their Mistress. <br>' +
            '<br><strong>Miss Devious: </strong><em>' +
            "So! Gentlemen. It's our last day together. Now, we'll use all our accumulated knowledge and put it into practice. We got three young girls with us today. Novices, who wouldn't like anything else than to learn the mysteries of corruption and the appreciation of sexual pain. Right girls?</em>" +
            '<br><br><strong>Three girls:</strong> <em>Yes, Miss Devious.</em><br><br>' +
            " Miss Devious splits up the three girls, who get three men each that'll use a set of nearby bondage paraphernalia to test their new skills. However, unlike Seven, these girls seem far away from being completely corrupted. They shiver, and look at the whips and girthy plugs with fear and confusion, while still being compliant enough to stick their asses out, ready to absorb their customers' lustful actions. <br>",
        );
        el('center', {}, () => {
          link('CONTINUE', 'Devious', () => {
            s.devilast = true;
          });
        });
      } else {
        text(' ');
        s.pic = 7;
        html(
          ' Three interesting hours pass, giving you a fascinating look into the world of female anatomy and psychology. Despite your rather extensive knowledge in this area, there are still gaps to fill, and you absorb as much new "information" as you possibly can. <br>' +
            "<br><strong>Your gain from Miss Devious' course: </strong><br>",
        );
        s.missiontake = true;
        if (s.masterint <= 39) {
          text(' ');
          s.masterwill += 2;
          text(' ');
          s.bondskill += 8;
          text(' ');
          s.aca += 2;
          text(' ');
          s.whipskill += 2;
          text(' ');
          t.first = 2;
          text(' ');
          t.sec = 8;
          text(' ');
          t.third = 2;
          text(' ');
          t.fourth = 2;
          text(' ');
        }
        if (s.masterint >= 40 && s.masterint <= 59) {
          text(' ');
          s.masterwill += 2;
          text(' ');
          s.bondskill += 10;
          text(' ');
          s.aca += 2;
          text(' ');
          s.whipskill += 5;
          text(' ');
          t.first = 2;
          text(' ');
          t.sec = 10;
          text(' ');
          t.third = 2;
          text(' ');
          t.fourth = 5;
          text(' ');
        }
        if (s.masterint >= 60) {
          text(' ');
          s.masterwill += 3;
          text(' ');
          s.bondskill += 12;
          text(' ');
          s.aca += 2;
          text(' ');
          s.whipskill += 12;
          text(' ');
          t.first = 3;
          text(' ');
          t.sec = 12;
          text(' ');
          t.third = 2;
          text(' ');
          t.fourth = 12;
          text(' ');
        }
        el('ul', {}, () => {
          el('li', {}, () => {
            text('+');
            show(t.first, '_first');
            text(' WILLPOWER');
          });
          el('li', {}, () => {
            text('+');
            show(t.sec, '_sec');
            text(' Bondage');
          });
          el('li', {}, () => {
            text('+');
            show(t.third, '_third');
            text(' Academics');
          });
          el('li', {}, () => {
            text('+');
            show(t.fourth, '_fourth');
            text(' Flagellation');
          });
        });
        html(
          '<div class="storybottom"> <center> <div class="green"><strong>COURSE COMPLETED</strong></div> <br>' +
            ' <strong>Congratulations!</strong> <br> <progress id="file" value="100" max="100"> 100% </progress>' +
            ' </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 20;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        delete s.devilast;
        text('  ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
}
