// Migrated from Twine passage "Dockgrave" (tags: gray no-transition).
import {
  audio,
  either,
  el,
  goto,
  html,
  image,
  include,
  link,
  linkReplace,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  timed,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Dockgrave', tags: ['gray', 'no-transition'] };

export default function p_Dockgrave() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.interacting = false;
          if (s.gonnadock === true) {
            text(' ');
            s.intalk = true;
            text(' ');
            s.adpos = 2;
            text(' ');
            s.action10 = true;
            text(' ');
            include('NewLoad');
            text(' ');
            t.selling = true;
            text(' ');
          }
          text(' ');
          delete s.mouthpl;
          text(' ');
          if (s.dockstuff === undefined) {
            s.dockstuff = [0, 0, 0, 0, 0, 0, 0, 0];
          }
          text(' ');
          if (s.plimp[2] >= 1 && s.cumbuild <= 0 && s.stampoints >= 5 && s.masterhealth >= 10) {
            s.cumbuild += 2;
            s.hascummed = false;
          }
          text(' ');
          t.drink = s.dockstuff[0];
          text(' ');
          t.drinkrounds = s.dockstuff[1];
          text(' ');
          t.pokerfame = s.dockstuff[5];
          text(' ');
          t.pokerrounds = s.dockstuff[7];
          text(' ');
          s.wopos = 51;
          text(' ');
          t.ran = random(1, 4);
          text(' ');
          t.ran1 = random(1, 4);
          text(' ');
          t.ran2 = random(1, 6);
          text(' ');
          s.noshow = true;
          text(' ');
          include('WeatherTimeEffect');
          html('<div class="headsign">DOCKGRAVE TAVERN</div>');
          if (s.action === -1) {
            text(' You leave the dreamlike atmosphere in The Velvet Room and return upstairs to Dockgrave Tavern.   ');
            s.action = 0;
            text(' ');
          }
          text(' ');
          if (s.action10 !== true) {
            html(' You enter Dockgrave tavern through a large, reinforced door guarded by two brutes. <br><br>');
            if (t.ran === 1) {
              text(
                'The mixed smell of sweat, beer, tobacco and incense create an atmosphere that no other place in Ikaanos can match.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "The seediness hangs like a wet blanket over everything in here; but you can't put your finger on what it is - probably a combination of the thick clouds of tobacco, the sounds and laughs from drunken men and the glistering, sweat-covered bodies of young slaves running between tables to serve drinks, blowjobs and other services to customers.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'This establishment is the very definition of the decrepitude currently festering in The Docks district. All this is proudly displayed through high-stake poker games, tankards of moonshine standing like buckets of water around the main hall and emancipated, denaar-addicted slaves doing all sorts of despicable acts for a quarter of denaar.',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'This establishment has been run for at least three generations by a local Irish clan known as the "The Finnegans". Today, Craig "The Irish Tiger" Finnegan, holds the crown.',
              );
            }
            text(' ');
            if (s.mctraitpin >= 100) {
              html('<br><br>');
              if (t.ran === 1) {
                text(
                  'One of your old accomplices is currently here as well – Gregory Bearde, who greets you with a wry smile.',
                );
              }
              text(' ');
              if (t.ran === 2) {
                text(
                  'Your dealings with the underworld of Ikaanos has earned you a reputation at this location, which is noticed by the number of nods and greetings you receive as you enter the tavern. ',
                );
              }
              text(' ');
              if (t.ran >= 3) {
                text(
                  'You have a unique reputation at this location – the bouncers greet you with toothless smiles and you spot the attention of several crooks whom you’ve used as runners or accomplishes for various dodgy undertakings in the past. ',
                );
                t.rans2 = random(1, 10);
                html('<br><br>');
                if (t.rans2 === 1) {
                  html('<strong>Punk:</strong> ');
                  el('em', {}, () => {
                    text('Hey, ');
                    show(s.pcFirstName, '$pcFirstName');
                    text('. You still owe be ten bucks!');
                  });
                }
                text(' ');
                if (t.rans2 === 2) {
                  html('<strong>Punk:</strong> ');
                  el('em', {}, () => {
                    text('Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text('! Come, join me for a smoke.');
                  });
                }
                text(' ');
                if (t.rans2 === 3) {
                  html('<strong>Raider:</strong> <em>Hey, bro. What’s hangin’?</em>');
                }
                text(' ');
                if (t.rans2 === 4) {
                  html('<strong>Elite Punk:</strong> <em>Brother! Happy to see you, man.</em>');
                }
                text(' ');
                if (t.rans2 === 5) {
                  html('<strong>Brawler:</strong> <em>For real, brother. Glad to see you.</em>');
                }
                text(' ');
                if (t.rans2 === 6) {
                  html('<strong>Bandit chief:</strong> <em>Well, look who’s movin’ in my turf.</em>');
                }
                text(' ');
                if (t.rans2 === 7) {
                  html('<strong>Old Punk:</strong> ');
                  el('em', {}, () => {
                    text('Hey, ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(
                      ". Everyone! Don’t play cards with this guy. He’ll cheat you outta' your daughters (friendly laughter)!",
                    );
                  });
                }
                text(' ');
                if (t.rans2 === 8) {
                  html('<strong>Punk:</strong> ');
                  el('em', {}, () => {
                    text('My man, ');
                    show(s.pcFirstName, '$pcFirstName');
                    text('. How’s things?!');
                  });
                }
                text(' ');
                if (t.rans2 === 9) {
                  html('<strong>Elite Bandit:</strong> <em>Happy to see you, my friend!</em>');
                }
                text(' ');
                if (t.rans2 === 10) {
                  html('<strong>Bandit:</strong> <em>Haha! Who let you out of Hamilton jail, brother?!</em>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            s.action10 = true;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text('  ');
            if (s.adpos === 0) {
              text(' ');
              if (s.credit <= 1999) {
                html(
                  " You move toward a reinforced door guarded by two hoodlums. They're heavily armed - carrying 9mm pistols and protective vests. <br>" +
                    '<br><strong>Guard:</strong> ',
                );
                el('em', {}, () => {
                  text("Stop! This is Mr. Finnegan's wine cellar. It's off limits. ");
                  if (s.mctraitpin >= 100) {
                    text('Sorry, Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text('.');
                  }
                });
                html(
                  '<br><br><div class="storybottom"> <center> <strong>INSUFFICIENT INFLUENCE!<br>' +
                    ' You need at least 2,000+ Influence points to enter this location. </strong> </center> <br><br><br>' +
                    ' </div>',
                );
              } else {
                html(
                  ' Two hoodlums, armed with 9mm pistols, open the heavily reinforced door as you approach.<br><br>' +
                    '<strong>Guard:</strong> ',
                );
                el('em', {}, () => {
                  text('Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text(". Welcome to The Velvet Room. We hope you'll enjoy your stay.");
                });
                text(' ');
                t.entervelvet = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (s.credit <= 499 && s.mctraitpin !== 100) {
                html(
                  '<br><center> <div class="tex15px"> <strong>Insufficent Influence!</strong> </div> <br>' +
                    ' You need at least 500 Influence points before the owner of Dockgrave Tavern, Craig Finnegan, even will consider speaking with you. </center>',
                );
              } else {
                text(' You find the owner of Dockgrave Tavern, Craig Finnegan,  ');
                if (t.ran1 === 1) {
                  html(
                    "scolding a young, female slave that obviously isn't performing adequately. <br><br><strong>" +
                      'Mr. Finnegan:</strong> ',
                  );
                  el('em', {}, () => {
                    text(' ');
                    if (t.ran2 === 1) {
                      text('Is that understood? Good. Now, leave.');
                    }
                    text(' ');
                    if (t.ran2 === 2) {
                      text(
                        "Ten rounds. Every slave has to make ten, fucking rounds, okay? It'll feed you good. Take it for what it is. Now, leave.",
                      );
                    }
                    text(' ');
                    if (t.ran2 === 3) {
                      text(
                        'If a customer says "stick your ass out", you bend that cute little hiney like you\'ve never done before, is that understood? Okay. Leave.',
                      );
                    }
                    text(' ');
                    if (t.ran2 === 4) {
                      text('Two ounces. Not more. Okay? Your performance was lackluster today.');
                    }
                    text(' ');
                    if (t.ran2 === 5) {
                      text(
                        "You have not performed well. If you want a shot, go blow another ten customers. Okay? ... Now, start workin'!",
                      );
                    }
                    text(' ');
                    if (t.ran2 === 6) {
                      text(
                        "Alright, I get it. But that doesn't change my mind. You're still worthless. Now, get back to work.",
                      );
                    }
                    html('<br><br>');
                    if (s.arenascore >= 70 || s.credit >= 10000) {
                      text('Oh, Mr. ');
                      show(s.pcLastName, '$pcLastName');
                      text('. A pleasure to have you here. How can I help you?');
                    } else {
                      text('Yes? How may I help you, Sir?');
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (t.ran1 === 2) {
                  html(
                    "in a secluded booth where he's smoking a cigar together with a group of friends. <br><br><strong>" +
                      'Mr. Finnegan:</strong> ',
                  );
                  el('em', {}, () => {
                    text(' ');
                    if (s.arenascore >= 70 || s.credit >= 10000 || s.mctraitpin >= 100) {
                      text('Oh, Mr. ');
                      show(s.pcLastName, '$pcLastName');
                      text("! Come, sit down. Here's a cigar. Prometheus finest. So... How can I help you?");
                    } else {
                      text('Yes? What is it?');
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (t.ran1 === 3) {
                  html(
                    'talking to one of the barkeepers. When he becomes aware of your presence, the owner quickly finishes his conversation and turns toward you. <br>' +
                      '<br><strong>Mr. Finnegan:</strong> ',
                  );
                  el('em', {}, () => {
                    text(' ');
                    if (s.arenascore >= 70 || s.credit >= 10000 || s.mctraitpin >= 100) {
                      text('Ah! Mr. ');
                      show(s.pcLastName, '$pcLastName');
                      text(". It's a pleasure to serve you here tonight. So... how can I further improve your stay? ");
                    } else {
                      text('Yes? What?');
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (t.ran1 === 4) {
                  html(' talking to one of his guards. <br><br><strong>Mr. Finnegan:</strong> ');
                  el('em', {}, () => {
                    text(' ');
                    if (t.ran2 === 1) {
                      text("Yeah. Better keep an eye on her. She's a biter.");
                    }
                    text(' ');
                    if (t.ran2 === 2) {
                      text(
                        "That man gets one final warning, okay, then he's out. Doesn't matter if he's from Em City. I can't take that attitude.",
                      );
                    }
                    text(' ');
                    if (t.ran2 === 3) {
                      text('Alright. I see. Well, deal with it, okay?');
                    }
                    text(' ');
                    if (t.ran2 === 4) {
                      text(
                        "Yeah. That's right. You can enjoy her after the show's over. She deserves it after that lousy performance downstairs.",
                      );
                    }
                    text(' ');
                    if (t.ran2 === 5) {
                      text('What? Alright. Keep an eye out, will you?');
                    }
                    text(' ');
                    if (t.ran2 === 6) {
                      text("Yeah. He's back. Better keep an eye on him so it won't happen again. Okay?");
                    }
                    html('<br><br>');
                    if (s.arenascore >= 70 || s.credit >= 10000 || s.mctraitpin >= 100) {
                      text('Ah! Mr. ');
                      show(s.pcLastName, '$pcLastName');
                      text('. Nice to have you here tonight. How can I be of service?');
                    } else {
                      text('Yes? What do you want?');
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
            if (s.action999 === true) {
              html('<br>');
              el('div', { class: 'tex17px' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(' has been removed from your household!');
                  });
                });
              });
              s.removebutt = true;
              s.cash += s.slavecash;
              if (s.ver >= 10830) {
                text(' ');
                t.npc.state = 0;
                text(' ');
                delete s.activeslot;
                text(' ');
                s.justsold = true;
                text(' ');
                if (t.npc.masterlove >= 75) {
                  t.npc.happiness += 5;
                }
                text(' ');
                t.clearslot = t.npc.actnpc;
                text(' ');
                t.clearslot += 1;
                text(' ');
                include('ClearSlot');
                text(' ');
              } else {
                text(' ');
                include('SlaveDel');
                text(' ');
              }
              text(' ');
              s.dockslave += 1;
              text(' ');
              include('CAuto');
              text(' ');
              delete s.slavecash;
              text(' ');
              s.adpos = 0;
              text(' ');
              timed('2s', () => {
                text(' ');
                goto('Dockgrave');
                text(' ');
                s.adpos = 2;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              if (s.dockslave === undefined) {
                text(' ');
                s.dockslave = 1;
                html(
                  ' <strong>You:</strong> <em>' +
                    "Mr. Finnegan. I don't know how familiar you are with my family business but the art of training slaves runs in our blood. Are you in need of any girls for this establishment? I could provide you with pristine specimens.</em>" +
                    '<br><br><strong>Mr. Finnegan:</strong> <em>' +
                    "Girls? Yeah. I need new slaves just like you need new barrels of ale. But I do require them to be service-minded right from the start. We don't offer any training days at this place - here, you start workin' with a cock in your mouth from day one.<br>" +
                    "<br>I'll give you a list of what I need, in order of importance.</em><br><br><br><br>",
                );
                el('center', {}, () => {
                  if (s.dockslave === 1) {
                    html('<div class="blink_me"><strong>TASK ADDED: "FULL HOUSE".</strong></div>');
                  }
                });
              }
              text(' ');
              if (s.dockslave >= 12) {
                html(
                  ' <strong>Mr. Finnegan:</strong> <em>' +
                    "I am very pleased with the objects you've supplied so far. At the moment, I am in no urgent need of more slaves. Thank you.</em>" +
                    ' ',
                );
              }
              text(' ');
              if (s.dockslave >= 2 && s.dockslave <= 11) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorleft' }, () => {
                    if (s.dockslave === 2) {
                      t.head = 'TASK I';
                      t.sname = 'A Beautiful Face';
                      t.sage = 22;
                      t.swill = 0;
                      t.schar = 35;
                      t.soral = 70;
                      t.sbea = 60;
                      t.scor = 40;
                      t.sfuck = 50;
                      t.price = 30000;
                      t.num = 1;
                    }
                    if (s.dockslave === 3) {
                      t.head = 'TASK II';
                      t.sname = 'Naughty Floorcrawler';
                      t.sage = 29;
                      t.swill = 0;
                      t.schar = 40;
                      t.scor = 30;
                      t.sbea = 50;
                      t.sfuck = 50;
                      t.soral = 80;
                      t.price = 38000;
                      t.num = 2;
                    }
                    if (s.dockslave === 4) {
                      t.head = 'TASK III';
                      t.sname = 'Downstairs Escort';
                      t.sage = 30;
                      t.swill = 5;
                      t.schar = 70;
                      t.scor = 40;
                      t.sbea = 60;
                      t.sfuck = 80;
                      t.soral = 80;
                      t.price = 42000;
                      t.num = 3;
                    }
                    if (s.dockslave === 5) {
                      t.head = 'TASK IV';
                      t.sname = 'Young Cowgirl';
                      t.sage = 20;
                      t.swill = 5;
                      t.schar = 50;
                      t.scor = 20;
                      t.sbea = 60;
                      t.sfuck = 90;
                      t.soral = 50;
                      t.price = 48000;
                      t.num = 4;
                    }
                    if (s.dockslave === 6) {
                      t.head = 'TASK V';
                      t.sname = "Nakamura's Escort";
                      t.sage = 23;
                      t.swill = 25;
                      t.schar = 70;
                      t.scor = 60;
                      t.sbea = 65;
                      t.sfuck = 85;
                      t.soral = 90;
                      t.sdance = 60;
                      t.price = 55000;
                      t.num = 5;
                    }
                    if (s.dockslave === 7) {
                      t.head = 'TASK VI';
                      t.sname = 'Teenage Sweetheart';
                      t.sage = 18;
                      t.swill = 0;
                      t.schar = 50;
                      t.scor = 20;
                      t.sbea = 70;
                      t.sfuck = 70;
                      t.soral = 70;
                      t.sdance = 30;
                      t.price = 58000;
                      t.num = 6;
                    }
                    if (s.dockslave === 8) {
                      t.head = 'TASK VII';
                      t.sname = "Downstair's Entertainer";
                      t.sage = 20;
                      t.swill = 0;
                      t.schar = 60;
                      t.scor = 60;
                      t.sbea = 60;
                      t.sfuck = 65;
                      t.soral = 90;
                      t.sdance = 30;
                      t.price = 45000;
                      t.num = 7;
                    }
                    if (s.dockslave === 9) {
                      t.head = 'TASK VIII';
                      t.sname = "Finnegan's Own";
                      t.sage = 40;
                      t.swill = -5;
                      t.schar = 50;
                      t.scor = 60;
                      t.sbea = 60;
                      t.sfuck = 85;
                      t.soral = 70;
                      t.sdance = 30;
                      t.price = 55000;
                      t.num = 8;
                    }
                    if (s.dockslave === 10) {
                      t.head = 'TASK IX';
                      t.sname = "Finnegan's Princess";
                      t.sage = 30;
                      t.swill = -10;
                      t.schar = 70;
                      t.scor = 60;
                      t.sbea = 75;
                      t.sfuck = 90;
                      t.soral = 95;
                      t.sdance = 70;
                      t.sper = 60;
                      t.price = 95000;
                      t.num = 9;
                    }
                    if (s.dockslave === 11) {
                      t.head = 'TASK X';
                      t.sname = 'Virgin dreams';
                      t.sage = 19;
                      t.swill = 0;
                      t.schar = 50;
                      t.scor = 10;
                      t.sbea = 70;
                      t.sdance = 70;
                      t.virgina = true;
                      t.price = 125000;
                      t.num = 10;
                    }
                    el('center', {}, () => {
                      el('div', { class: 'tex15px' }, () => {
                        el('strong', {}, () => {
                          show(t.head, '_head');
                        });
                        html('<br>');
                        el('strong', {}, () => {
                          text('"');
                          show(t.sname, '_sname');
                          text('"');
                        });
                      });
                      html('<br>');
                    });
                    el('div', { class: 'left padd80left' }, () => {
                      html('<strong>Maximum Age:</strong> ');
                      show(t.sage, '_sage');
                      html('<br><strong>Maximum WILLPOWER:</strong> ');
                      show(t.swill, '_swill');
                      html('<br><strong>Required Charisma:</strong> ');
                      show(t.schar, '_schar');
                      html('+<br><strong>Required Beauty:</strong> ');
                      show(t.sbea, '_sbea');
                      html('+<br>');
                      if (t.sfuck >= 1) {
                        html('<strong>Required Vaginal skill:</strong> ');
                        show(t.sfuck, '_sfuck');
                        html('+<br>');
                      }
                      text(' ');
                      if (t.soral >= 1) {
                        html('<strong>Required Oral skill:</strong> ');
                        show(t.soral, '_soral');
                        html('+<br>');
                      }
                      text(' ');
                      if (t.virgina === true) {
                        html('<strong>Must be a virgin!</strong><br>');
                      }
                      text(' ');
                      if (t.scor >= 1) {
                        html('<strong>Required Corruption:</strong> ');
                        show(t.scor, '_scor');
                        html('+<br>');
                      }
                      text(' ');
                      if (t.sdance >= 1) {
                        html('<strong>Required Dancing skill:</strong> ');
                        show(t.sdance, '_sdance');
                        html('+<br>');
                      }
                      text(' ');
                      if (t.sper >= 1) {
                        html('<strong>Required Performance skill:</strong> ');
                        show(t.sper, '_sper');
                        html('+<br>');
                      }
                    });
                  });
                  el('div', { class: 'vendorleft' }, () => {
                    if (s.justsold !== true && s.showslaves !== true) {
                      el('center', {}, () => {
                        el('strong', {}, () => {
                          html('CURRENT ACTIVE SLAVE <br>');
                          show(s.girlname, '$girlname');
                          text(' ');
                          show(s.last, '$last');
                        });
                      });
                      html('<br>');
                      el('div', { class: 'left padd80left' }, () => {
                        html('<strong>Age:</strong> ');
                        if (s.age <= t.sage) {
                          el('div', { class: 'green' }, () => {
                            show(s.age, '$age');
                          });
                        } else {
                          el('div', { class: 'red' }, () => {
                            show(s.age, '$age');
                          });
                          t.stop = true;
                        }
                        html('<br><strong>WILLPOWER:</strong>  ');
                        if (s.willpower <= t.swill) {
                          el('div', { class: 'green' }, () => {
                            show(s.willpower, '$willpower');
                          });
                        } else {
                          el('div', { class: 'red' }, () => {
                            show(s.willpower, '$willpower');
                          });
                          t.stop = true;
                        }
                        html('<br><strong>Charisma:</strong>  ');
                        if (s.charisma >= t.schar) {
                          el('div', { class: 'green' }, () => {
                            show(s.charisma, '$charisma');
                          });
                        } else {
                          el('div', { class: 'red' }, () => {
                            show(s.charisma, '$charisma');
                          });
                          t.stop = true;
                        }
                        html('<br><strong>Beauty:</strong> ');
                        if (s.beauty >= t.sbea) {
                          el('div', { class: 'green' }, () => {
                            show(s.beauty, '$beauty');
                          });
                        } else {
                          el('div', { class: 'red' }, () => {
                            show(s.beauty, '$beauty');
                          });
                          t.stop = true;
                        }
                        html('<br>');
                        if (t.sfuck >= 1) {
                          html('<strong>Vaginal skill:</strong> ');
                          if (s.pussyxp >= t.sfuck) {
                            el('div', { class: 'green' }, () => {
                              show(s.pussyxp, '$pussyxp');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              show(s.pussyxp, '$pussyxp');
                            });
                            t.stop = true;
                          }
                          html('<br>');
                        }
                        text(' ');
                        if (t.soral >= 1) {
                          html('<strong>Oral skill:</strong> ');
                          if (s.oralxp >= t.soral) {
                            el('div', { class: 'green' }, () => {
                              show(s.oralxp, '$oralxp');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              show(s.oralxp, '$oralxp');
                            });
                            t.stop = true;
                          }
                          html('<br>');
                        }
                        text(' ');
                        if (t.virgina === true) {
                          html('<strong>Virgin:</strong> ');
                          if (s.virgin === true) {
                            html('<div class="green">Yes</div>');
                          } else {
                            html('<div class="red">NO!</div>');
                            t.stop = true;
                          }
                          html('<br>');
                        }
                        text(' ');
                        if (t.scor >= 1) {
                          html('<strong>Corruption:</strong> ');
                          if (s.likesadist >= t.scor) {
                            el('div', { class: 'green' }, () => {
                              show(s.likesadist, '$likesadist');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              show(s.likesadist, '$likesadist');
                            });
                            t.stop = true;
                          }
                          html('<br>');
                        }
                        text(' ');
                        if (t.sdance >= 1) {
                          html('<strong>Dancing skill:</strong> ');
                          if (s.av_dancing >= t.sdance) {
                            el('div', { class: 'green' }, () => {
                              show(s.av_dancing, '$av_dancing');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              show(s.av_dancing, '$av_dancing');
                            });
                            t.stop = true;
                          }
                          html('<br>');
                        }
                        text(' ');
                        if (t.sper >= 1) {
                          html('<strong>Performance skill:</strong> ');
                          if (s.av_per >= t.sper) {
                            el('div', { class: 'green' }, () => {
                              show(s.av_per, '$av_per');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              show(s.av_per, '$av_per');
                            });
                            t.stop = true;
                          }
                          html('<br>');
                        }
                      });
                      html('<br><br>');
                    }
                  });
                });
                el('div', { class: 'storybottom' }, () => {
                  el('center', {}, () => {
                    html('<strong>OFFERED PRICE:</strong> $');
                    print(setup.formatNumber(t.price));
                  });
                  if (t.stop !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      if (s.action99 === true) {
                        link('Confirm!', 'Dockgrave', () => {
                          s.action999 = true;
                          s.slavecash = t.price;
                        });
                      }
                      text(' ');
                      if (s.action99 !== true && s.justsold !== true && s.showslaves !== true) {
                        html('<br>');
                        link('Sell!', 'Dockgrave', () => {
                          s.action99 = true;
                        });
                      } else {
                        html('<p class="ulsmallused">Sell!</p>');
                      }
                    });
                  } else {
                    html('<p class="ulsmallused">Sell!</p>');
                  }
                });
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.action === 3) {
            text(' ');
            addhours(3);
            text(' ');
            s.daycount += 30;
            text(' ');
            s.dockstuff[1] -= 1;
            text(' ');
            s.dockstuff[0] += 1;
            text(' ');
            t.drink = s.dockstuff[0];
            text(' ');
            t.drinkrounds = s.dockstuff[1];
            text(' ');
            t.dockdrink = true;
            text(' ');
            include('RanTexts');
            text('  ');
          }
          text(' ');
          if (s.action === 4) {
            text(' ');
            t.dockprost = true;
            text(' ');
            include('VelvetTexts');
            text(' ');
            s.hascummed = true;
            text(' ');
            s.cumbuild = 0;
            text(' ');
          }
          text(' ');
          if (s.action === 1) {
            t.nogo = true;
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft ulvendor' }, () => {
                if (s.giveth === true) {
                  text(' ');
                  if (s.poday === undefined) {
                    s.poday = 9;
                  }
                  text(' ');
                  addhours(1);
                  text(' ');
                  s.daycount += 10;
                  text(' ');
                  s.dockstuff[7] += 1;
                  text(' ');
                  s.myhand = random(50, 650);
                  text(' ');
                  s.pl1hand = random(50, 750);
                  text(' ');
                  s.pl2hand = random(50, 750);
                  text(' ');
                  s.pl3hand = random(50, 750);
                  text(' ');
                  s.pl4hand = random(40, 750);
                  text(' ');
                  t.nogo = true;
                  text(' ');
                  s.pl1name = either(
                    'ST. JAMES',
                    'TWELVE',
                    'ELEVEN',
                    'FORNIGHAST',
                    'JOHANSEN',
                    'PUTIR',
                    'ROLL0',
                    'DISA',
                    'CHIMERA',
                    'LARS',
                    'JOHN',
                    'FALTOR',
                  );
                  text(' ');
                  s.pl2name = either(
                    'NAKAMURA JR.',
                    'TRAMADOLE',
                    'LANCASTER',
                    'MR. FELLON',
                    'WRIXIE',
                    'TABERNAC',
                    'TOBACCO-JOE',
                    'ONE-EYED PETE',
                    'BOBBY ONE-HAND',
                    'LOFFE',
                    'ADRIAN',
                    'MILDEW JAMES',
                    'TANCARD',
                    'HARIWAR',
                    'FAMOCURA',
                    'LEBBIE',
                  );
                  text(' ');
                  s.pl3name = either(
                    'WANTEM',
                    'Cpt. JACK',
                    'DOMAR',
                    'LARGAN',
                    'HOWIE',
                    'TABASCUS',
                    'LITH FITTA',
                    'LAMAR',
                    'FRENDO',
                    'STUCKEY',
                    'HALIMAR',
                    'FOLCRIST',
                  );
                  text(' ');
                  s.pott = 200;
                  text(' ');
                  t.nogo = true;
                  text(' ');
                  s.round = 98;
                  text(' ');
                  timed('2s', () => {
                    text(' ');
                    goto('Dockgrave');
                    text(' ');
                    delete s.giveth;
                    text(' ');
                    s.round = 0;
                    text(' ');
                  });
                  text(' ');
                }
                if (s.round === 0 && s.adpos === 1) {
                  text(' ');
                  if (s.pl1name === 'ST. JAMES') {
                    s.pl1hand += 75;
                  }
                  text(' ');
                  if (s.pl1name === 'ELEVEN') {
                    s.pl1hand += 175;
                  }
                  text(' ');
                  if (s.pl2name === 'NAKAMURA JR.') {
                    s.pl2hand += 175;
                  }
                  text(' ');
                  if (s.pl2name === 'TOBACCO-JOE') {
                    s.pl2hand += 105;
                  }
                  text(' ');
                  if (s.pl2name === 'LANCASTER') {
                    s.pl2hand += 175;
                  }
                  text(' ');
                  if (s.pl2name === 'LOFFE') {
                    s.pl2hand += 105;
                  }
                  text(' ');
                  if (s.pl2name === 'TANCARD') {
                    s.pl2hand += 175;
                  }
                  text(' ');
                  if (s.pl2name === 'WRIXIE') {
                    s.pl2hand += 105;
                  }
                  text(' ');
                  if (s.pl3name === 'STUCKEY') {
                    s.pl3hand += 170;
                  }
                  text(' ');
                  if (s.pl3name === 'LARGAN' && s.pl3hand >= 250) {
                    s.pl3hand -= 100;
                  }
                  text(' ');
                  if (s.pl1hand >= 200) {
                    s.pott += 100;
                    t.raise1 = true;
                  } else {
                    s.pl1over = true;
                  }
                  text(' ');
                  if (s.pl2hand >= 200) {
                    s.pott += 100;
                    t.raise2 = true;
                  } else {
                    s.pl2over = true;
                  }
                  text(' ');
                  if (s.pl3hand >= 200) {
                    s.pott += 100;
                    t.raise3 = true;
                  } else {
                    s.pl3over = true;
                  }
                  text(' ');
                  s.pott += 100;
                  text(' ');
                  t.raise4 = true;
                  text(' ');
                }
                if (s.round === 1 && s.adpos === 1) {
                  text(' ');
                  s.pl1hand += either(0, 0, -45, -5, -8, 5, 10, 15, 25, 55, 150, 100);
                  text(' ');
                  s.pl2hand += either(0, 0, -45, -5, -8, 5, 10, 15, 25, 55, 150, 100);
                  text(' ');
                  s.pl3hand += either(0, 0, -45, -5, -8, 5, 10, 15, 25, 55, 180, 100, 120);
                  text(' ');
                  s.pl4hand += either(0, 0, -45, -5, -8, 5, 10, 15, 25, 55, 180, 100);
                  text(' ');
                  if (s.pl1name === 'ST. JAMES') {
                    s.pl1hand += 7;
                  }
                  text(' ');
                  if (s.pl1name === 'ELEVEN') {
                    s.pl1hand += 17;
                  }
                  text(' ');
                  if (s.pl2name === 'NAKAMURA JR.') {
                    s.pl2hand += 87;
                  }
                  text(' ');
                  if (s.pl2name === 'TOBACCO-JOE') {
                    s.pl2hand += 10;
                  }
                  text(' ');
                  if (s.pl2name === 'LANCASTER') {
                    s.pl2hand += 170;
                  }
                  text(' ');
                  if (s.pl2name === 'LOFFE') {
                    s.pl2hand += 25;
                  }
                  text(' ');
                  if (s.pl2name === 'TANCARD') {
                    s.pl2hand += 75;
                  }
                  text(' ');
                  if (s.pl2name === 'WRIXIE') {
                    s.pl2hand += 55;
                  }
                  text(' ');
                  if (s.pl3name === 'STUCKEY') {
                    s.pl3hand += 37;
                  }
                  text(' ');
                  if (s.pl3name === 'LARGAN' && s.pl3hand >= 250) {
                    s.pl3hand -= 10;
                  }
                  text(' ');
                  if (t.pokerfame >= 15) {
                    text(' ');
                    s.pl1hand -= 10;
                    text(' ');
                    s.pl2hand -= 10;
                    text(' ');
                    s.pl3hand -= 10;
                    text(' ');
                    s.pl4hand -= 10;
                    text(' ');
                  }
                  text(' ');
                  if (s.pl1hand >= 200 && s.pl1over !== true) {
                    s.pott += 100;
                    t.raise1 = true;
                  } else {
                    s.pl1over = true;
                  }
                  text(' ');
                  if (s.pl2hand >= 200 && s.pl2over !== true) {
                    s.pott += 100;
                    t.raise2 = true;
                  } else {
                    s.pl2over = true;
                  }
                  text(' ');
                  if (s.pl3hand >= 300 && s.pl3over !== true) {
                    s.pott += 100;
                    t.raise3 = true;
                  } else {
                    s.pl3over = true;
                  }
                  text(' ');
                  s.pott += 100;
                  text(' ');
                  t.raise4 = true;
                  text(' ');
                }
                if (s.round === 2 && s.adpos === 1) {
                  text(' ');
                  s.pl1hand += either(0, 0, 0, -45, -5, -8, 5, 10, 15, 25, 55, 150, 100, 150);
                  text(' ');
                  s.pl2hand += either(0, 0, 0, -45, -45, -5, -8, 5, 10, 15, 25, 55, 150, 100, 120, 200);
                  text(' ');
                  s.pl3hand += either(0, 0, 0, -45, -45, -5, -8, 5, 10, 15, 25, 55, 180, 100, 200);
                  text(' ');
                  s.pl4hand += either(0, 0, 0, -45, -45, -5, -8, 5, 10, 15, 25, 55, 180, 100, 120, 200);
                  text(' ');
                  if (s.pl2name === 'NAKAMURA JR.') {
                    s.pl2hand += 40;
                  }
                  text(' ');
                  if (s.pl2name === 'TOBACCO-JOE') {
                    s.pl2hand += 30;
                  }
                  text(' ');
                  if (s.pl2name === 'LANCASTER') {
                    s.pl2hand += 25;
                  }
                  text(' ');
                  if (s.pl2name === 'LOFFE') {
                    s.pl2hand += 15;
                  }
                  text(' ');
                  if (s.pl2name === 'TANCARD') {
                    s.pl2hand += 15;
                  }
                  text(' ');
                  if (s.pl2name === 'WRIXIE') {
                    s.pl2hand += 25;
                  }
                  text(' ');
                  if (t.pokerfame >= 25) {
                    text(' ');
                    s.pl1hand -= 15;
                    text(' ');
                    s.pl2hand -= 15;
                    text(' ');
                    s.pl3hand -= 15;
                    text(' ');
                    s.pl4hand -= 15;
                    text(' ');
                  }
                  text(' ');
                  if (s.pl1hand >= 300 && s.pl1over !== true) {
                    s.pott += 100;
                    t.raise1 = true;
                  } else {
                    s.pl1over = true;
                  }
                  text(' ');
                  if (s.pl2hand >= 400 && s.pl2over !== true) {
                    s.pott += 100;
                    t.raise2 = true;
                  } else {
                    s.pl2over = true;
                  }
                  text(' ');
                  if (s.pl3hand >= 400 && s.pl3over !== true) {
                    s.pott += 100;
                    t.raise3 = true;
                  } else {
                    s.pl3over = true;
                  }
                  text(' ');
                  if (s.pl1hand >= 999) {
                    s.pl1hand = 999;
                  }
                  text(' ');
                  if (s.pl2hand >= 999) {
                    s.pl2hand = 999;
                  }
                  text(' ');
                  if (s.pl3hand >= 999) {
                    s.pl3hand = 999;
                  }
                  text(' ');
                  if (s.pl4hand >= 999) {
                    s.pl4hand = 999;
                  }
                  text(' ');
                  s.pott += 100;
                  text(' ');
                  t.raise4 = true;
                  text(' ');
                }
                if (s.adpos === 3) {
                  text(' ');
                  s.myhand += either(-60, -40, -20, -10, -10, -5, 10, 5, 10, 45, 75, 45, 20, 15, 25, 40);
                  text(' ');
                  if (s.gambling <= 29) {
                    s.myhand -= 15;
                  }
                  text(' ');
                  if (s.gambling <= 39 && s.myhand >= 400) {
                    s.myhand -= 25;
                  }
                  text(' ');
                  if (s.gambling >= 40) {
                    s.myhand += 15;
                  }
                  text(' ');
                  if (s.gambling >= 60) {
                    s.myhand += 10;
                  }
                  text(' ');
                  if (s.gambling >= 80) {
                    s.myhand += either(15, 15, 25, 25, 45);
                  }
                  text(' ');
                  if (s.gambling >= 100) {
                    s.myhand += either(10, 15, 15, 25, 25, 55);
                  }
                  text(' ');
                  if (s.gambling >= 130) {
                    s.myhand += 20;
                  }
                  text(' ');
                  if (s.masterint >= 80) {
                    s.myhand += 10;
                  }
                  text(' ');
                }
                if (s.adpos === 4) {
                  text(' ');
                  s.myhand += either(
                    -400,
                    -350,
                    -250,
                    -150,
                    -100,
                    -100,
                    -25,
                    -10,
                    25,
                    45,
                    55,
                    75,
                    100,
                    115,
                    150,
                    250,
                    150,
                    400,
                    500,
                  );
                  text(' ');
                  if (s.gambling >= 40) {
                    s.myhand += 15;
                  }
                  text(' ');
                  if (s.gambling >= 60) {
                    s.myhand += 20;
                  }
                  text(' ');
                  if (s.gambling >= 80) {
                    s.myhand += 40;
                  }
                  text(' ');
                  if (s.gambling >= 100) {
                    s.myhand += 25;
                  }
                  text(' ');
                  if (s.gambling >= 130) {
                    s.myhand += 15;
                  }
                  text(' ');
                  if (s.masterint >= 80) {
                    s.myhand += 10;
                  }
                  text(' ');
                }
                if (s.myhand <= 49) {
                  s.myhand = 50;
                }
                if (s.myhand >= 1000) {
                  s.myhand = 999;
                }
                html('<div class="signvendor">Rounds</div><br>');
                if (s.round !== 97) {
                  text(' ');
                  if (s.round === 0 && s.adpos >= 2) {
                    link('End round I', 'Dockgrave', () => {
                      s.round += 1;
                      s.adpos = 0;
                    });
                  }
                  text(' ');
                  if (s.round === 0 && s.adpos <= 1) {
                    html('<p class="ulvendorown">End round I</p>');
                  }
                  text(' ');
                  if (s.round >= 1) {
                    html('<p class="ulvendoriown">End round I</p>');
                  }
                  html('<br>');
                  if (s.round === 1 && s.adpos >= 2) {
                    link('End round II', 'Dockgrave', () => {
                      s.round += 1;
                      s.adpos = 0;
                    });
                  }
                  text(' ');
                  if (s.round === 0) {
                    html('<p class="ulvendorown">End round II</p>');
                  }
                  text(' ');
                  if (s.round === 1 && s.adpos <= 1) {
                    html('<p class="ulvendorown">End round II</p>');
                  }
                  text(' ');
                  if (s.round >= 2) {
                    html('<p class="ulvendoriown">End round II</p>');
                  }
                  html('<br>');
                  if (s.round <= 1 && s.adpos >= 2) {
                    html('<p class="ulvendorown">End round III</p>');
                  }
                  text(' ');
                  if (s.round <= 2 && s.adpos <= 1) {
                    html('<p class="ulvendorown">End round III</p>');
                  }
                  text(' ');
                  if (s.round === 2 && s.adpos >= 2) {
                    link('End round III', 'Dockgrave', () => {
                      s.round += 1;
                      s.adpos = 0;
                    });
                  }
                  text(' ');
                  if (s.round >= 3 && s.round !== 97) {
                    html('<p class="ulvendoriown">End round III</p><br><br>');
                    if (s.giveth !== true) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Conclude', 'Dockgrave', () => {
                          s.round = 97;
                        });
                      });
                    }
                    text(' ');
                  }
                  text('  ');
                }
              });
              if (s.round === 97) {
                text(' ');
                if (s.pl1hand === s.myhand) {
                  s.pl1hand -= 1;
                }
                text(' ');
                if (s.pl2hand === s.myhand) {
                  s.pl2hand -= 1;
                }
                text(' ');
                if (s.pl3hand === s.myhand) {
                  s.pl3hand -= 1;
                }
                text(' ');
                if (s.pl4hand === s.myhand) {
                  s.pl4hand -= 1;
                }
                text(' ');
                t.pl1hand = s.pl1hand;
                text(' ');
                if (s.pl1over === true) {
                  t.pl1hand = -999;
                }
                text(' ');
                t.pl2hand = s.pl2hand;
                text(' ');
                if (s.pl2over === true) {
                  t.pl2hand = -999;
                }
                text(' ');
                t.pl3hand = s.pl3hand;
                text(' ');
                if (s.pl3over === true) {
                  t.pl3hand = -999;
                }
                text(' ');
                t.pl4hand = s.pl4hand;
                text(' ');
                if (s.myhand > t.pl1hand && s.myhand >= t.pl2hand && s.myhand >= t.pl3hand && s.myhand >= t.pl4hand) {
                  s.iwon = true;
                } else {
                  s.ilost = true;
                }
                text(' ');
              }
              el('div', { class: 'vendorleft ulsmall' }, () => {
                html('<div class="signvendor">Options</div>');
                if (s.giveth === true) {
                  s.noclick = true;
                  html('<br><br>');
                  el('div', { class: 'blink_me' }, () => {
                    html('<strong>HAND VALUE</strong><br>');
                    show(s.myhand, '$myhand');
                  });
                }
                text(' ');
                if (s.adpos === 0 && s.giveth !== true && s.round <= 2) {
                  t.nobackey = true;
                  t.nogo = true;
                  html('<br><br>');
                  link('Raise (-$100)', 'Dockgrave', () => {
                    s.adpos = 1;
                    s.cash -= 100;
                    s.pott += 100;
                  });
                  html('<br><br>');
                  link('Fold!', 'Dockgrave', () => {
                    s.adpos = 99;
                    s.round = 99;
                    s.myhand = 0;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1 && s.round <= 2) {
                  t.nogo = true;
                  html('<br><br>');
                  link('Keep cards', 'Dockgrave', () => {
                    s.adpos = 2;
                  });
                  html('<br>');
                  link('Change', 'Dockgrave', () => {
                    s.adpos = 3;
                  });
                  html('<br>');
                  link('Change (wild)', 'Dockgrave', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 2 && s.round !== 99 && s.round !== 97) {
                  t.nogo = true;
                  html('<br><br>');
                  el('div', { class: 'blink_me' }, () => {
                    html('<strong>NEW HAND</strong><br>');
                    show(s.myhand, '$myhand');
                  });
                }
                text(' ');
                if (s.round === 99) {
                  html('<br><br><div class="red"> GAME OVER!</div>');
                  s.round = 0;
                }
                html('<br>');
              });
            });
          }
          text(' ');
          if (s.round === 97) {
            t.rannd = random(1, 100);
            if (s.gambling <= 15) {
              t.rannd -= 10;
            }
            if (s.gambling <= 25) {
              t.rannd -= 10;
            }
            if (s.gambling >= 45) {
              t.rannd += 8;
            }
            if (s.gambling >= 85) {
              t.rannd += 3;
            }
            if (s.gambling >= 120) {
              t.rannd += 3;
            }
            el('div', { class: 'storybottom' }, () => {
              el('center', {}, () => {
                if (t.rannd === 55 && s.masterwill <= 89) {
                  html(' Your <strong>WILLPOWER (+1)</strong> has increased! ');
                  s.masterwill += 1;
                  text(' ');
                }
                text(' ');
                if (t.rannd === 69 && s.masterint <= 89) {
                  html(' Your <strong>INTELLIGENCE (+1)</strong> has increased! ');
                  s.masterint += 1;
                  text(' ');
                }
                text(' ');
                if (t.rannd <= 15 && s.gambling <= 129) {
                  html(' Your <strong>Gambling (+1)</strong> skill has increased! ');
                  s.gambling += 1;
                  text(' ');
                  if (s.myhand >= 850 && s.credit <= 2500) {
                    html('<br><br>Your <strong>Influence (+15)</strong> has increased!');
                    s.credit += 15;
                  }
                  text(' ');
                }
                html('<br><br><br>');
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 1) {
            html('<div class="headsign">POKER TABLE</div><br><br>');
            el('div', { class: 'padd40left' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  el('div', { class: 'paddslnik' }, () => {
                    el('div', { class: 'slnick' }, () => {
                      el('div', { class: 'padd10top tex13px' }, () => {
                        show(s.pl1name, '$pl1name');
                      });
                    });
                  });
                  html('<strong>HAND:</strong> ');
                  if (s.round !== 97) {
                    if (s.pl1over !== true) {
                      text('Unknown');
                    } else {
                      text('FOLDED!');
                    }
                  } else {
                    show(s.pl1hand, '$pl1hand');
                    text('/1,000');
                  }
                  text(' ');
                  if (t.raise1 === true) {
                    html('<div class="green blink_me">Raise!</div>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  el('div', { class: 'paddslnik' }, () => {
                    el('div', { class: 'slnick' }, () => {
                      el('div', { class: 'padd10top tex13px' }, () => {
                        show(s.pl2name, '$pl2name');
                      });
                    });
                  });
                  html('<strong>HAND:</strong> ');
                  if (s.round !== 97) {
                    if (s.pl2over !== true) {
                      text('Unknown');
                    } else {
                      text('FOLDED!');
                    }
                  } else {
                    show(s.pl2hand, '$pl2hand');
                    text('/1,000');
                  }
                  text(' ');
                  if (t.raise2 === true) {
                    html('<div class="green blink_me">Raise!</div>');
                  }
                });
                html('<div class="resholderbig"></div>');
              });
            });
            html('<br><br><br>');
            el('div', { class: 'dockhouse resholderbig' }, () => {
              html(
                '<div class="paddslnik"><div class="slnick"><div class="padd10top tex13px">THE HOUSE</div></div>' +
                  '</div><strong>HAND:</strong> ',
              );
              if (s.round !== 97) {
                text('Unknown');
              } else {
                show(s.pl4hand, '$pl4hand');
                text('/1,000');
              }
              text(' ');
              if (t.raise4 === true) {
                html('<div class="green blink_me">Raise!</div>');
              }
            });
            html('<br><br>');
            el('div', { class: 'pokerholder' }, () => {
              html('<br><div class="tex5px"><br></div>');
              if (s.iwon === true) {
                el('div', { class: 'green blink_me' }, () => {
                  text(' +$');
                  show(s.pott, '$pott');
                  text('! ');
                });
                s.removebutt = true;
                s.cash += s.pott;
              } else {
                text(' $');
                show(s.pott, '$pott');
                text(' ');
              }
            });
            el('div', { class: 'padd40left' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  el('div', { class: 'paddslnik' }, () => {
                    el('div', { class: 'slnick' }, () => {
                      el('div', { class: 'padd10top tex13px' }, () => {
                        show(s.pl3name, '$pl3name');
                      });
                    });
                  });
                  html('<strong>HAND:</strong> ');
                  if (s.round !== 97) {
                    if (s.pl3over !== true) {
                      text('Unknown');
                    } else {
                      text('FOLDED!');
                    }
                  } else {
                    show(s.pl3hand, '$pl3hand');
                    text('/1,000');
                  }
                  text(' ');
                  if (t.raise3 === true) {
                    html('<div class="green blink_me">Raise!</div>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  html(
                    '<div class="paddslnik"><div class="slnick"><div class="padd10top tex13px">THE PLAYER</div></div>' +
                      '</div>',
                  );
                  if (s.iwon === true || s.ilost === true) {
                    text(' ');
                    if (s.iwon === true) {
                      html(' <strong>HAND:</strong> ');
                      show(s.myhand, '$myhand');
                      text('/1,000 ');
                      el('div', { class: 'green blink_me' }, () => {
                        html(' VICTORY!<br> +$');
                        show(s.pott, '$pott');
                        text('! ');
                        if (s.effect === true) {
                          text(' ');
                          audio('complete', 'volume', 0.8, 'play');
                          text(' ');
                        }
                        if (s.dockstuff[5] <= 99) {
                          text(' ');
                          s.dockstuff[5] += 1;
                          text(' ');
                        }
                        s.dockstuff[6] += s.pott;
                      });
                    }
                    text(' ');
                    if (s.ilost === true) {
                      html(' <strong>HAND:</strong> ');
                      show(s.myhand, '$myhand');
                      text('/1,000 ');
                      el('div', { class: 'red blink_me' }, () => {
                        text(' DEFEAT! ');
                        if (s.dockstuff[5] >= 1) {
                          text(' ');
                          s.dockstuff[5] -= 1;
                          text(' ');
                        }
                      });
                    }
                    text(' ');
                    delete s.ilost;
                    text(' ');
                    delete s.iwon;
                    text(' ');
                  } else {
                    html(' <strong>HAND:</strong> ');
                    show(s.myhand, '$myhand');
                    text('/1,000 ');
                  }
                });
                html('<div class="resholderbig"></div>');
              });
            });
            if (s.round === 97) {
              s.round = 0;
              s.adpos = 0;
              delete s.pl1hand;
              delete s.pl2hand;
              delete s.pl3hand;
              delete s.pl4hand;
              delete s.pl1over;
              delete s.pl2over;
              delete s.pl3over;
              delete s.pl4over;
            }
          } else {
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.adpos !== 2) {
                text(' ');
                image(s.imgpath + 'Interiors/dock2.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.dockslave === 4) {
                  text(' ');
                  image(s.imgpath + 'Interiors/dock2c.jpg');
                  text(' ');
                }
                text(' ');
                if (s.dockslave === 11) {
                  text(' ');
                  image(s.imgpath + 'Interiors/dock2d.jpg');
                  text(' ');
                }
                text(' ');
                if (s.dockslave !== 4 && s.dockslave !== 11) {
                  text(' ');
                  image(s.imgpath + 'Interiors/dock2b.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.action === 3) {
                text(' ');
                image(s.imgpath + 'Interiors/dock3.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.action !== 4) {
                  text(' ');
                  image(s.imgpath + 'Interiors/dock1.jpg');
                  text(' ');
                } else {
                  text('  ');
                  if (s.nsfw === undefined) {
                    text(' ');
                    if (t.enya === true) {
                      text(' ');
                      image(s.imgpath + 'Interiors/dock5.jpg');
                      text(' ');
                    }
                    text(' ');
                    if (t.laika === true) {
                      text(' ');
                      image(s.imgpath + 'Interiors/dock6.jpg');
                      text(' ');
                    }
                    text(' ');
                    if (t.ordi === true) {
                      text(' ');
                      image(s.imgpath + 'Interiors/dock7.jpg');
                      text(' ');
                    }
                    text(' ');
                    if (t.daddy === true && t.ran1 === 1) {
                      text(' ');
                      image(s.imgpath + 'Interiors/dock8.jpg');
                      text(' ');
                    }
                    text(' ');
                    if (t.loren === true) {
                      text(' ');
                      image(s.imgpath + 'Interiors/dock8.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.dockslave !== 1) {
                text('  ');
                if (s.ver >= 10830) {
                  text(' ');
                  if (s.credit >= 500 || s.mctraitpin >= 100) {
                    t.slavz = true;
                  }
                  text(' ');
                  if (s.adpos !== 2 && t.slavz === true && s.dockslave === undefined) {
                    link('Need slaves?', 'Dockgrave', () => {
                      s.adpos = 2;
                      s.showslaves = true;
                    });
                  } else {
                    html('<p class="usedpass">Need slaves?</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.adpos !== 2 && s.credit >= 500) {
                    link('Need slaves?', 'Dockgrave', () => {
                      s.adpos = 2;
                    });
                  } else {
                    html('<p class="usedpass">Need slaves?</p>');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                link('Got it!', 'Dockgrave', () => {
                  s.dockslave = 2;
                });
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.action === 0) {
                text(' ');
                if (s.cash >= 2 && t.drinkrounds >= 1) {
                  link('carouse ($20)', 'Dockgrave', () => {
                    s.action = 3;
                    s.adpos = 0;
                    s.cash -= 20;
                    s.dockstuff[1] -= 1;
                  });
                } else {
                  html('<p class="usedpass">carouse ($20)</p>');
                }
                text(' ');
                if (s.cash >= 600 && t.pokerrounds <= 2) {
                  link('poker game ($600)', 'Dockgrave', () => {
                    s.action = 1;
                    s.adpos = 0;
                    s.giveth = true;
                    s.cash -= 50;
                  });
                } else {
                  html('<p class="usedpass">Poker game ($600)</p>');
                }
                text(' ');
                if (s.cash >= 15 && s.hascummed !== true) {
                  link('Hire prostitute ($15)', 'Dockgrave', () => {
                    s.action = 4;
                    s.adpos = 0;
                    s.cash -= 15;
                  });
                } else {
                  html('<p class="usedpass">Hire prostitute ($15)</p>');
                }
                text(' ');
                link('The velvet Room', 'Dockgrave', () => {
                  s.action = 2;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (t.entervelvet === true) {
              text(' ');
              link('Continue', 'Velvet', () => {
                s.break = true;
                s.music = 14;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.gonnadock !== true) {
              text(' ');
              if (s.action === 2 && s.credit <= 1999) {
                t.nodoor = true;
              }
              text(' ');
              if (s.action === 1 || t.nodoor === true || s.action === 3 || s.action === 4) {
                text(' ');
                if (s.round === 0 && s.adpos === 0 && t.nobackey !== true) {
                  text(' ');
                  link('Back', 'Dockgrave', () => {
                    s.action = 0;
                    s.round = 0;
                    s.adpos = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.entervelvet !== true && s.action <= 0) {
                text(' ');
                if (s.intalk !== true) {
                  text(' ');
                  link('Talk to owner', 'Dockgrave', () => {
                    s.adpos = 0;
                    s.intalk = true;
                  });
                  text(' ');
                  if (s.quest_armand === 11) {
                    text(' ');
                    link('about bank robbery', 'M2Scaving', () => {
                      s.m2scaving = 49;
                      s.adpos = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.dockslave !== 1) {
                    text(' ');
                    link('End conversation', 'Dockgrave', () => {
                      s.adpos = 0;
                      s.intalk = false;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              link('return', 'SMenu2', () => {
                s.wopos = 1;
                s.intalk = false;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            el('div', { class: 'interactbox' }, () => {
              el('center', {}, () => {
                html('<strong>CAROUSING</strong><br>');
                el('progress', { value: String(t.drink), max: '5' });
                html('<br><br><br>');
                linkReplace(
                  'POKER FAME',
                  () => {
                    el('b', {}, () => {
                      el('em', {}, () => {
                        html('<strong>Prize money (all-time):</strong> $');
                        show(s.dockstuff[6], '$dockstuff[6]');
                      });
                      text(' ');
                    });
                  },
                  true,
                );
                html('<br>');
                el('progress', { value: String(s.dockstuff[5]), max: '100' });
              });
            });
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        if (s.round !== 0) {
          t.nogo = true;
        }
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
        delete s.action99;
        delete s.action999;
      });
    });
  });
}
