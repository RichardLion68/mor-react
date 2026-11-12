// Migrated from Twine passage "Aes" (tags: nobr no-transition gray).
import {
  action,
  either,
  el,
  goto,
  hovertip,
  html,
  image,
  include,
  link,
  print,
  random,
  replace,
  s,
  setup,
  show,
  t,
  text,
  textbox,
} from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Aes', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_Aes() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          t.nogo = true;
          t.standing = s.faction.viking.standing;
          t.mctitle = s.mctitle;
          if (s.quest_aeslevel === 1) {
            t.mctitle = 'Hall Warden';
          }
          if (s.quest_aeslevel === 2) {
            t.mctitle = 'Shield Marshal';
          }
          if (s.quest_aeslevel === 3) {
            t.mctitle = 'Hersir';
          }
          if (s.quest_aeslevel === 4) {
            t.mctitle = 'Jarl';
          }
          el('div', { class: 'headsign' }, () => {
            text('THE AESIR TRIBE');
            if (s.facmi === 1) {
              html('<br><div class="tex5px"><br></div><div class="tex15px"><strong>CURRENT LEADERS</strong></div>');
            } else {
              html('<br><div class="tex6px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>Standing:</strong> ');
                show(t.standing, '_standing');
              });
            }
          });
          if (s.mcrel.faith === 4) {
            t.faith = true;
          }
          if (s.facmi === 0 || s.facmi === undefined) {
            html('<br>');
            el('div', { class: 'row ulvendor padd20right' }, () => {
              el('div', { class: 'resholderbig' }, () => {
                if (s.quest_aes2 <= 0) {
                  text(' ');
                  link('The outpost', 'Aes', () => {
                    s.facmi = 2;
                  });
                  text(' ');
                } else if (s.quest_aes2 <= 2) {
                  html('<p class="ulvendorown">the outpost</p>');
                } else if (s.quest_aes2 === 3) {
                  text(' ');
                  link('The outpost', 'Aes', () => {
                    s.facmi = 2;
                    s.adpos = 1;
                  });
                  text(' ');
                } else if (s.quest_aes2 >= 4) {
                  html('<p class="ulvendoriown">the outpost</p>');
                }
              });
              el('div', { class: 'resholderbig' }, () => {
                if (s.quest_aes3 <= 0) {
                  text(' ');
                  if (t.standing >= 6) {
                    text(' ');
                    link('The valkyria', 'Aes', () => {
                      s.facmi = 3;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulvendorown">standing 6+</p>');
                  }
                  text(' ');
                } else if (s.quest_aes3 <= 2) {
                  html('<p class="ulvendorown">the valkyria</p>');
                } else if (s.quest_aes3 === 3) {
                  text(' ');
                  link('The valkyria', 'Aes', () => {
                    s.facmi = 2;
                    s.adpos = 1;
                  });
                  text(' ');
                } else if (s.quest_aes3 >= 4 && s.quest_aes3 !== 99) {
                  html('<p class="ulvendoriown">the valkyria</p>');
                } else if (s.quest_aes3 === 99) {
                  html('<p class="ulvendoriown">failed!</p>');
                }
              });
              el('div', { class: 'resholderbig' }, () => {
                if (
                  s.quest_aes4 <= 99 &&
                  s.quest_aes4task1 === undefined &&
                  t.standing >= 10 &&
                  s.quest_aes4timer === undefined &&
                  s.quest_aes4quest === undefined
                ) {
                  text(' ');
                  link('The wolf oath', 'Aes', () => {
                    s.facmi = 4;
                  });
                  text(' ');
                } else if (s.quest_aes4task1 >= 1 || s.quest_aes4timer >= 1) {
                  html('<p class="ulvendorown">the wolf oath</p>');
                } else if (t.standing <= 9) {
                  html('<p class="ulvendorown">standing 10+</p>');
                } else {
                  html('<p class="ulvendoriown">the wolf oath</p>');
                }
              });
            });
            html('<br><center><strong>- BUSINESS VENTURES -</strong></center><br>');
            el('div', { class: 'row ulvendor padd20right' }, () => {
              el('div', { class: 'resholderbig' }, () => {
                if (s.quest_aes7 <= 1) {
                  link('The slavemaster', 'Aes', () => {
                    s.facmi = 7;
                  });
                } else {
                  html('<p class="ulvendoriown">the slavemaster</p>');
                }
              });
              el('div', { class: 'resholderbig' }, () => {
                if (s.quest_aes8 <= 0 && s.quest_aes7 >= 2) {
                  link('The steelmaster', 'Aes', () => {
                    s.facmi = 8;
                  });
                } else if (s.quest_aes7 <= 1 || s.quest_aes8 <= 2) {
                  html('<p class="ulvendorown">the steelmaster</p>');
                } else {
                  html('<p class="ulvendoriown">the steelmaster</p>');
                }
              });
              el('div', { class: 'resholderbig' }, () => {
                if (s.quest_aes9 <= 0 && s.quest_aes7 >= 2) {
                  link('The boatmaster', 'Aes', () => {
                    s.facmi = 9;
                  });
                } else if (s.quest_aes7 <= 1 || s.quest_aes9 <= 2) {
                  html('<p class="ulvendorown">the boatmaster</p>');
                } else {
                  html('<p class="ulvendoriown">the boatmaster</p>');
                }
              });
            });
            html('<br>');
            el('div', { class: 'row ulvendor padd20right' }, () => {
              el('div', { class: 'resholderbig' }, () => {
                if (s.quest_aes10 <= 1 && s.quest_aes7 >= 2) {
                  link('The mercenary', 'Aes', () => {
                    s.facmi = 10;
                  });
                } else if (s.quest_aes7 <= 1) {
                  html('<p class="ulvendorown">the mercenary</p>');
                } else {
                  html('<p class="ulvendoriown">the mercenary</p>');
                }
              });
              el('div', { class: 'resholderbig' }, () => {
                if (s.quest_aes11 <= 1 && s.quest_aes7 >= 2) {
                  link('The armory', 'Aes', () => {
                    s.facmi = 11;
                  });
                } else if (s.quest_aes11 <= 1) {
                  html('<p class="ulvendorown">the armory</p>');
                } else {
                  html('<p class="ulvendoriown">the armory</p>');
                }
              });
              html('<div class="resholderbig"> </div>');
            });
          }
          text('  ');
          if (s.facmi === 1) {
            html('<br>');
            el('center', {}, () => {
              image(s.imgpath + 'Maps/facheademb.png');
              html(' <strong>EMBRYL CROWN OF THE AESIR</strong><br>');
              el('div', { class: 'tex17px' }, () => {
                if (s.quest_aeslevel >= 4) {
                  text(' ');
                  show(s.pcFirstName, '$pcFirstName');
                  text(' ');
                  show(s.pcLastName, '$pcLastName');
                  text(' ');
                } else {
                  text(' Jarl Hjalmarsson ');
                }
              });
              html('<div class="tex5px"><br></div>');
              if (s.quest_aeslevel >= 3) {
                image(s.imgpath + 'Butt/classarrowup.png');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/classarrowup.png');
                });
              }
              html('<div class="tex5px"><br></div><strong>HERSIR</strong><br>');
              if (s.quest_aeslevel === 3) {
                text(' ');
                show(s.pcFirstName, '$pcFirstName');
                text(' ');
                show(s.pcLastName, '$pcLastName');
                text(' ');
              } else {
                text(' Hakon Eklund ');
              }
              html('<br><div class="tex5px"><br></div>');
              if (s.quest_aeslevel >= 2) {
                image(s.imgpath + 'Butt/classarrowup.png');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/classarrowup.png');
                });
              }
              html('<div class="tex5px"><br></div><strong>SHIELD MARSHAL</strong><br>');
              if (s.quest_aeslevel === 2) {
                text(' ');
                show(s.pcFirstName, '$pcFirstName');
                text(' ');
                show(s.pcLastName, '$pcLastName');
                text(' ');
              } else {
                text(' Arvid Beckjord ');
              }
              html('<br><div class="tex5px"><br></div>');
              if (s.quest_aeslevel >= 1) {
                image(s.imgpath + 'Butt/classarrowup.png');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/classarrowup.png');
                });
              }
              html('<div class="tex5px"><br></div><strong>HALL WARDEN</strong><br>');
              if (s.quest_aeslevel === 1) {
                text(' ');
                show(s.pcFirstName, '$pcFirstName');
                text(' ');
                show(s.pcLastName, '$pcLastName');
                text(' ');
              } else {
                text(' ');
                if (s.quest_aeslevel === 0) {
                  text(' ');
                  if (
                    s.faction.viking.standing >= 12 &&
                    s.quest_aes2 >= 4 &&
                    s.aeschall === undefined &&
                    s.mcrel.faith === 4 &&
                    s.aesfeast >= 2 &&
                    s.mctraitpac === undefined
                  ) {
                    text(' ');
                    hovertip('challenge!', () => {
                      action('Rune Sigvardsson', () => {
                        goto('M4Scaving');
                        s.combat = 199;
                        s.neen = 27;
                        s.m4scaving = 7;
                        s.adpos = 0;
                        s.adpos2 = 0;
                      });
                    });
                    text(' ');
                  } else {
                    html(
                      ' Rune Sigvardsson<br><em>(<strong>Challenge Req:</strong>' +
                        ' Standing 12+, Complete "Outpost", 2+ feasts, Aesir Faith)</em> ',
                    );
                  }
                  text(' ');
                } else {
                  text(' Rune Sigvardsson ');
                }
                text(' ');
              }
            });
          }
          text('   ');
          if (s.facmi === 2) {
            text(' ');
            t.arvid = true;
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              if (s.adpos2 === undefined) {
                text(' ');
                t.choice = 1;
                text(' ');
                t.nogo = true;
                html(
                  " You find Arvid Beckjord seated at one of the long tables in Odensborg's main hall, engrossed in a game of dice with a group of other Aesirs. Tankards, bone dice and shimmering coins clutter the table - the game seems to have been going on for a  long time. <br>" +
                    '<br> When Arvid notices you, he lifts his gaze and gestures toward the other players: <br><br><em>' +
                    'Vi får spela mer senare. Lämna oss.</em><br><br>' +
                    ' His table combrades quickly leaves the table, leaving the two of you alone. <br><br><strong>' +
                    'Arvid:</strong> <em>Update?</em><br><br><strong>You:</strong> <em>' +
                    'Mission accomplished. The timberwrights have been safely escorted to the old hunting hall and have already begun rebuilding it.</em>' +
                    '<br><br><strong>Arvid:</strong> <em>Good. No obstacles or losses, I hope?</em><br><br><strong>' +
                    'You:</strong> <em>I had to put down a baneclaw, but the trek was otherwise uneventful.</em><br><br>' +
                    ' Arvid gasps and responds with an impressive smile on his face:  <br><br><em>' +
                    "A baneclaw? That's no small feat. It was wise to assign you as guards, then. Well done.</em><br><br>" +
                    ' He reaches into his belt pouch, counts out a small stack of raanic dollar coins and slides them across the table toward you. <br>' +
                    '<br><em>' +
                    "Here's some gold to cover your expenses. I’ll make sure the Jarl hears of your actions - and your skill.</em>" +
                    ' ',
                );
              } else if (s.adpos2 === 1) {
                html(
                  ' <strong>You:</strong> <em>Thank you, Shield Marshal. It was a pleasure serving Odensborg.</em><br>' +
                    '<br><strong>Arvid:</strong> <em>' +
                    'Come back any time, brother. Now, if you excuse me, I have some gold to win back.</em><br><br>' +
                    '<strong>$1,500 added to Inventory!</strong>',
                );
                s.cash += 1500;
                html('<br><br>');
                include('MissionComp');
                html(
                  '<br><br><strong>EFFECTS</strong><br><strong>Standing (Aesir Tribe):</strong><div class="green">' +
                    '+3.</div><br><strong>Power (Aesir Tribe):</strong><div class="green">+15.</div>',
                );
                s.quest_aes2 = 4;
                s.faction.viking.standing += 3;
                s.faction.viking.power += 15;
              } else if (s.adpos2 === 2) {
                html(
                  ' <strong>You:</strong> <em>' +
                    "Serving the great hall of Odensborg is enough payment. Keep the gold. You're better off spending it on dice and young women.</em>" +
                    '<br><br> Arvid laughs and responds with a satisfied smile on his face: <br><br>',
                );
                el('em', {}, () => {
                  text('I like you, ');
                  show(s.pcFirstName, '$pcFirstName');
                  text(
                    ". You're a good man. Come back whenever the wind calls. There's plenty of feasting to be had here, and more work for your hands if you've the mind for it.",
                  );
                });
                html('<br><br><strong>You:</strong> ');
                el('em', {}, () => {
                  text('I will, Shield Marshal. ');
                  if (s.mcrel.faith === 4) {
                    text("May Thor's hammer lend you its might.");
                  }
                });
                html('<br><br>');
                include('MissionComp');
                html(
                  '<br><br><strong>EFFECTS</strong><br><strong>Standing (Aesir Tribe):</strong><div class="green">' +
                    '+4.</div><br><strong>Power (Aesir Tribe):</strong><div class="green">+15.</div>',
                );
                s.quest_aes2 = 4;
                s.faction.viking.standing += 4;
                s.faction.viking.power += 15;
              }
              text(' ');
            } else {
              html(
                ' You catch Arvid Beckjord coming out from one of the private chambers inside Odensborg. <br><br>' +
                  '<strong>Arvid:</strong> ',
              );
              el('em', {}, () => {
                if (t.faith === true) {
                  text('Ah. Oath-brother ');
                  show(s.pcFirstName, '$pcFirstName');
                  text('.');
                } else {
                  text('Greetings, ');
                  show(s.mctitle, '$mctitle');
                  text('.');
                }
                text(' I may have a task for you - if you are man enough to see it through. Sit. ');
              });
              html(
                '<br><br>' +
                  " Arvid gestures to one of the maidservants who swiftly fills two nearby mugs with ale. The mugs are clearly well-used, passed through many hands of Odensborg without getting washed, but Arvid doesn't seem to mind. <br>" +
                  '<br><strong>Arvid:</strong> <em>' +
                  'A couple of months ago, we lost one of our hunter outposts in Kanji Gardens. Burned to ash. You may not know the jungles north of Hamah Bay, but they are savage lands, thick with monstrous beasts and desperate raiders. A perfect refuge for men with prices on their heads. <br>' +
                  '<br>' +
                  ' That wilderness also shelters great game, and great hunts bring honor to our kin. The sons of our Hersir and Jarl once used that outpost for their expeditions. It must be reclaimed.</em>' +
                  '<br><br> Arvid leans forward, lowering his voice: <br><br><em>' +
                  ' Consider this a test, brother. You will meet a crew of timberwrights at the tavern in Hamah Bay and escort them north to Bela’s Marsh. Clear the ground. Secure it, and make sure the craftsmen begin their task. <br>' +
                  '<br>' +
                  ' Succeed, and your deed will not pass unnoticed. The Jarl himself will acknowledge it... (laughs) likely with a raised glass of wine, if nothing else. <br>' +
                  '<br>' +
                  " I’ll notify our carpenter in Darkmere to arrange a shipment at once. Your crew can take the Darkmere ferry - our barge will probably not be able to carry another kilogram without sinking. Give them a day or two to reach Hamah Bay. And make sure to prepare yourself. As I said, you're travelling through wild territory.</em>" +
                  '<br><br><strong>You:</strong> <em>Alright. Sounds easy enough.</em><br><br><strong>EFFECTS</strong>' +
                  '<br><strong>Standing (Aesir Tribe):</strong><div class="green">+3.</div><br><strong>' +
                  'Power (Aesir Tribe):</strong><div class="green">+15.</div><br><br>',
              );
              include('Journal');
              text(' ');
              s.quest_aes2 = 1;
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.facmi === 3) {
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            text(' ');
            t.hakon = true;
            text(' ');
            if (s.quest_aes3 === 0) {
              text(' ');
              s.valkname = either(
                'Elin',
                'Linnéa',
                'Alicia',
                'Tova',
                'Elsa',
                'Ella',
                'Astrid',
                'Freja',
                'Freya',
                'Wilma',
                'Selma',
              );
              text(' ');
              s.valknames = s.valkname + "'s";
              html(
                " While making your way through the hall of Odensborg, you're approached by a guard dressed in combat armor: <br>" +
                  '<br>',
              );
              el('em', {}, () => {
                text(' Hersir Eklund wishes to speak with you, ');
                if (t.faith === true) {
                  text('brother');
                } else {
                  text('stranger');
                }
                text('. Follow me.');
              });
              html(
                '<br><br>' +
                  " You're guided to a nearby table and told to wait. It only takes a couple of minutes before a man in his early forties appears from a side corridor. He gives you a firm handshake before speaking out in a powerful voice, carrying a rigid English affected by his native Scandi tongue: <br>" +
                  '<br><strong>Hakon Eklund:</strong> ',
              );
              el('em', {}, () => {
                if (t.faith === true) {
                  text('Greetings, comrade.');
                } else {
                  text('Ah. I finally have the honor to meet the Redhavenite.');
                }
                text(' Arvid has mentioned your name');
                if (s.mcpower >= 100) {
                  text(" - although I've already heard of the warlord from the north, as well as some of your feats.");
                } else {
                  text(' - a name that has passed me by up until now.');
                }
                text(
                  ' I understand you are one that a person can ask favors from, a man that can get things done? I  have a task for you that requires a broad set of skills.',
                );
              });
              html(
                '<br><br><strong>You:</strong> <em>Of course, I am at your disposal, Hersir.</em><br><br><strong>' +
                  'Hakon Eklund:</strong> <em>Good. Good. Please, sit.</em><br><br>' +
                  ' Two maids immediately approach the table and serve you with cold ale and other refreshments as you continue your discussion. <br>' +
                  '<br><strong>Hakon Eklund:</strong> ',
              );
              el('em', {}, () => {
                text(
                  "I need you to track someone down for me. And it's not just anyone. The person in question is my niece, ",
                );
                show(s.valkname, '$valkname');
                html(
                  ", who's been... absent from the court of Odensborg for several years.  <br><br>" +
                    " I took her into my household when she was only fifteen, after her father - Eskil Eklund, my brother - was killed along with his wife during a hunt in the Corazon jungles. Things have not been easy since. She's a hot-headed girl, to say the least, causing me and my wife a lot of trouble. <br>" +
                    '<br>' +
                    " After leaving the court without my blessing, she chose the raider's path. I've understood that she's been luring merchants and other fortune-seekers into honey traps, using her charm and beauty to rob them blind. <br>" +
                    '<br> Truth be told, I might not have cared much. ',
                );
                show(s.valkname, '$valkname');
                html(
                  ' has long been a lost cause. But recently, she and her band have begun targeting people of our community, Scandis, traveling through Marston Avenue and the Stokke Hills area. They recognized her, of course, and what might have remained a nuisance has now become a scandal - one that directly affects my own house. <br>' +
                    '<br>' +
                    ' She must be brought to justice. I need you to deal with her raider gang and drag her back to Odensborg, where her fate will be decided. Do not treat her gently simply because she is my niece. To me, she is nothing more than a bandit, and you have my full blessing to use whatever force you deem necessary. <br>' +
                    '<br>' +
                    " Start by asking around Moe's Tavern - a local alehouse on Marston Avenue. Travelers there may know where she and her gang are holding out. ",
                );
              });
              html(
                '<br><br><strong>You:</strong> <em>Consider it done, Hersir. I will bring your niece back.</em><br>' +
                  '<br>',
              );
              include('Journal');
              text(' ');
              s.quest_aes3 = 1;
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.facmi === 4) {
            text(' ');
            t.arvid = true;
            text(' ');
            t.monsterhunter = true;
            text(' ');
            if (s.quest_aes4score === undefined) {
              s.quest_aes4score = 0;
            }
            text('  ');
            if (s.quest_aes4 <= 1) {
              text('  ');
              s.quest_aes4task1 = random(1, 15);
              text('  ');
              if (s.quest_aes4task1 === 12 && (s.weatherroll <= 5 || s.quest_aes4score <= 99)) {
                text(' ');
                s.quest_aes4task1 = 11;
                text(' ');
              }
              text('  ');
              if (s.quest_aes4task1 === 15 && (s.weatherroll >= 6 || s.quest_aes4score <= 129)) {
                text(' ');
                s.quest_aes4task1 = 9;
                text(' ');
              }
              text('  ');
              if (s.givens === true) {
                s.quest_aes4task1 = 12;
                delete s.givens;
              }
              text(' ');
              if (s.giveprime === true) {
                s.quest_aes4task1 = 15;
                delete s.giveprime;
              }
              text('  ');
              if (s.quest_aes4task1 === 15) {
                text(' ');
                s.quest_aes4chname = either(
                  'The Defiler',
                  'The Destroyer of Worlds',
                  'The Black Devourer',
                  'The Forest Tyrant',
                  'The Scale of Ruin',
                  'The Night Terror',
                  'The Bone-Crusher',
                  'The Fang of the Wilds',
                  'The Wyrm of Dread',
                  'The Talon King',
                  'The Devourer of Men',
                  'The Ravager of the Deep Woods',
                  'The Shadow Reaper',
                  'The Doom Serpent',
                  'The King of Fangs',
                  'The Bloodscale',
                  'The Dread Reptile',
                  'The Maw of Darkness',
                  'The Ancient Devourer',
                  'The Haunter of the Dark',
                  'The Scourge of the Wilds',
                  'The Fang Tyrant',
                  'The Dreadscale',
                  'The Beast of Black Pines',
                  'The Ravager Prime',
                  'The Spinebreaker',
                  'The Widowmaker',
                  'The Skullsplitter',
                  'The Talon Sovereign',
                  'The Prime Devourer',
                  'The Terror of the Wilds',
                  'The Dark Terror',
                  "Haalu's Servant",
                  "Adem's Watcher",
                  'Chonk',
                  'Horgasz Little',
                  'The Cat',
                );
                text(' ');
              }
              text('  ');
              s.quest_aes4task2 = random(1, 16);
              text('   ');
              s.quest_aes4timer = random(4, 7);
              text('  ');
              s.quest_aes4loc = either(29, 58, 100, 105, 110, 115, 120, 135, 140, 135, 140);
              text(' ');
              if (s.quest_aes4loc === 29) {
                s.quest_aes4locdisplay = 'Ishir Valley';
              }
              text(' ');
              if (s.quest_aes4loc === 58) {
                s.quest_aes4locdisplay = 'The Wetlands';
              }
              text(' ');
              if (s.quest_aes4loc === 100) {
                s.quest_aes4locdisplay = "Imogen's Barrow";
              }
              text(' ');
              if (s.quest_aes4loc === 105) {
                s.quest_aes4locdisplay = "Preacher's Pond";
              }
              text(' ');
              if (s.quest_aes4loc === 110) {
                s.quest_aes4locdisplay = 'Darkmere';
              }
              text(' ');
              if (s.quest_aes4loc === 115) {
                s.quest_aes4locdisplay = 'Blackfang Valley';
              }
              text(' ');
              if (s.quest_aes4loc === 120) {
                s.quest_aes4locdisplay = "Bela's Marsh";
              }
              text(' ');
              if (s.quest_aes4loc === 135) {
                s.quest_aes4locdisplay = 'Silfren Woods';
              }
              text(' ');
              if (s.quest_aes4loc === 140) {
                s.quest_aes4locdisplay = "Sewo's Bend";
              }
              text('  ');
              if (s.quest_aes4task1 >= 3 && s.quest_aes4task1 <= 6 && s.quest_aes4loc <= 99) {
                text(' ');
                if (s.quest_dengi >= 4 && s.quest_dengi <= 7) {
                  text(' ');
                } else {
                  text(' ');
                  s.quest_aes4task1 = either(1, 2, 7);
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.quest_aes4loc <= 99 && s.quest_aes4task1 >= 8) {
                text(' ');
                s.quest_aes4task1 = either(1, 2, 7);
                text(' ');
              }
              text('  ');
              if (s.quest_aes4task1 <= 3) {
                s.quest_aes4reward = either(2000, 1500, 1800, 1500);
              }
              text('  ');
              if (s.quest_aes4task1 === 8 || (s.quest_aes4task1 >= 4 && s.quest_aes4task1 <= 5)) {
                s.quest_aes4reward = either(3000, 4500, 4000, 3800);
              }
              text('  ');
              if (s.quest_aes4task1 === 6) {
                s.quest_aes4reward = either(5000, 4500, 5000, 6000);
              }
              text('  ');
              if (s.quest_aes4task1 === 7) {
                s.quest_aes4reward = either(5000, 4500, 6000, 3800);
              }
              text('  ');
              if (s.quest_aes4task1 >= 9 && s.quest_aes4task1 <= 11) {
                text(' ');
                s.quest_aes4reward = either(7000, 7500, 6000, 6800);
              }
              text('  ');
              if (s.quest_aes4task1 === 12) {
                s.quest_aes4reward = either(12000, 9500, 12000, 12500);
              }
              text('  ');
              if (s.quest_aes4task1 === 13 || s.quest_aes4task1 === 14) {
                s.quest_aes4reward = either(8000, 8500, 9000, 9500);
              }
              text('  ');
              if (s.quest_aes4task1 === 15) {
                s.quest_aes4reward = either(15000, 15500, 14000, 16500);
              }
              text('  ');
            }
            text('   ');
            if (s.quest_aes4 === 1) {
              html(' <strong>Arvid:</strong> ');
              el('em', {}, () => {
                text(' ');
                t.who = either(
                  'House Teresto',
                  'a catholic minister',
                  'a group of slavers',
                  'Whitehaven Academy',
                  'House Tycho',
                  'House Kymanto',
                  "a merchant's guild",
                  'a prominent merchant',
                  'a group of farmers',
                  'an outskirts patrol',
                  'a military outpost',
                  'a milita captain',
                );
                text(' ');
                t.ran = random(1, 20);
                text(' ');
                switch (t.ran) {
                  case 1: {
                    text('You’re ready for another hunt? Good. I may have something worthwhile for you. ');
                    break;
                  }
                  case 2: {
                    text('Back for more blood and glory? I just recieved a trail that might be up for your caliber. ');
                    break;
                  }
                  case 3: {
                    text(
                      "Blade's sharp? Purse full of bullets? Excellent. There’s fresh prey I need someone to take down. ",
                    );
                    break;
                  }
                  case 4: {
                    text('Care for another hunt? I got something for you, ');
                    show(t.mctitle, '_mctitle');
                    text('. ');
                    break;
                  }
                  case 5: {
                    text('Excellent. I need a good hunter for this task, ');
                    show(t.mctitle, '_mctitle');
                    text('. ');
                    break;
                  }
                  case 6: {
                    text(
                      'Another hunt? You survived the last chase. Think you’re ready for a new target? I got this for you. ',
                    );
                    break;
                  }
                  case 7: {
                    text('I just got a new task from ');
                    show(t.who, '_who');
                    text('. Interested? ');
                    break;
                  }
                  case 8: {
                    text('Still hungry for the chase? This task just came in from ');
                    show(t.who, '_who');
                    text('. ');
                    break;
                  }
                  case 9: {
                    text("I got work for you, if you're interested. We just got tasked by ");
                    show(t.who, '_who');
                    text(" to take down a target. You're man enough for it, ");
                    show(t.mctitle, '_mctitle');
                    text('? ');
                    break;
                  }
                  case 10: {
                    text('I have a suitable quarry. Take a look at this, hunter. ');
                    break;
                  }
                  case 11: {
                    text("You're ready for another task, ");
                    show(t.mctitle, '_mctitle');
                    text('? ');
                    break;
                  }
                  case 12: {
                    text(
                      "You look restless. (Laughs) A hunt would cure that. You can't say no this target. Just got it from ",
                    );
                    show(t.who, '_who');
                    text('. ');
                    break;
                  }
                  case 13: {
                    text('Ah, ');
                    show(t.mctitle, '_mctitle');
                    text('. Here, have a drink (motions toward a maid who fills an empty cup). ');
                    s.drunk += 2;
                    text(" I think you're gonna need it. I got this for you. ");
                    break;
                  }
                  case 14: {
                    text("Your timing’s good. I was just about to seek a capable hunter. You're interested? ");
                    break;
                  }
                  case 15: {
                    text('Ready to answer the call of The Wolf Oath? ');
                    break;
                  }
                  case 16: {
                    text('I’ve held this task for someone of your caliber. Take a look. ');
                    break;
                  }
                  case 17: {
                    text(
                      "Ah. Just the man I wanted to see. I got another task. I hope you're well-stocked. Ammunition-wise, that is. ",
                    );
                    break;
                  }
                  case 18: {
                    text('I just got this in from ');
                    show(t.who, '_who');
                    text('. A task that might suit a wolf brother.  ');
                    break;
                  }
                  case 19: {
                    text("There's work to be done. I got another hunt. Are you interested? ");
                    break;
                  }
                  case 20: {
                    text("Here you go. I think you'll like this task. ");
                    break;
                  }
                }
                text(' ');
                if (s.quest_aes4task1 === 12) {
                  html(
                    '<br><br>' +
                      " You have to use your tactics for this one, however. Fighting Night Stalkers when it's dark is a very bad idea.  ",
                  );
                }
                text(' ');
                if (s.quest_aes4task1 === 15) {
                  html(
                    '<br><br>' +
                      " You have to be really prepared for this one, however. It's a blood beast, one worthy of its own legend.  ",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.quest_aes4 <= 0) {
              html(' <strong>Arvid:</strong> ');
              el('em', {}, () => {
                text('Ah, ');
                show(t.mctitle, '_mctitle');
                html(
                  '. Please, sit. I heard you’re interested in undertaking one of our most sacred duties - hunting the wild beasts that roam the outskirts of Ikaanos.  <br>' +
                    '<br>' +
                    ' Among our community, there exists an old brotherhood known as the Wolf Brothers. They are not just hunters, but oath-bound wardens of the wild. When the forests stir with unnatural things that threaten not just our kin, but also the very existence of our race, it is the Wolf Brothers who answer the call. <br>' +
                    '<br>' +
                    ' Those who join their ranks swears the Wolf Oath - a binding promise to track the beasts that threaten our people, to face them without fear, and to see the hunt through to its end. It is not a path for the faint-hearted. Many have taken the oath. Fewer have survived long enough to be remembered for it. <br>' +
                    '<br>' +
                    ' Still, the work must be done. The wilds around Ikaanos are old and restless, and from time to time they spawn creatures that no common hunter could hope to face. <br>' +
                    '<br> If you truly wish to walk this path, ',
                );
                show(t.mctitle, '_mctitle');
                html(
                  ', then you would not hunt merely for coin or glory. You would hunt as one of the Wolf Brothers — as a keeper of the oath, and a slayer of the things that lurk beyond our houses. <br>' +
                    '<br>' +
                    ' Our hunters are renowned throughout the city for their ability to track and slay vicious animals and foul abominations that prey upon the weaker souls of humanity. Trade guilds and prominent houses regularly commission us to eliminate threats that disrupt their commerce or endanger their holdings in places that are hard to properly keep safe. Sometimes, we even receive envoys from the Skyguard, requesting our aid when a monster proves too formidable for their militia to handle. <br>' +
                    '<br>' +
                    ' Swearing The Wolf Oath involves no fancy ceremonies. You join them through action, through the skills passed down from your ancestors. <br>' +
                    '<br>' +
                    ' Right now, we have several active contracts - one of them may well suit a man of your caliber. If you hunt it with honor, you are already one of us. ',
                );
              });
              s.write = true;
              html(
                '<br><br><strong>NOTE!</strong>' +
                  " This is a repeatable mission. Once you've completed the hunt, head back to Odensborg to claim your reward. A new assignment becomes available if the <em>" +
                  'timer</em> expires. ',
              );
              s.quest_aes4task3 = 0;
              text('  ');
              s.quest_aes4 = 1;
              text(' ');
            }
            text(' ');
            if (s.quest_aes4 <= 1) {
              t.ran = random(1, 10);
              html('<br><br><strong>Type of monster:</strong> ');
              if (s.quest_aes4task1 === 1) {
                text('Pack of wrool cats.');
              }
              text(' ');
              if (s.quest_aes4task1 === 2) {
                text('Swarm of chanoga wasps.');
              }
              text(' ');
              if (s.quest_aes4task1 === 3) {
                text('Dengi marauder. ');
                t.hum = true;
              }
              text(' ');
              if (s.quest_aes4task1 === 4) {
                text('Group of Dengis.');
                t.hum = true;
              }
              text(' ');
              if (s.quest_aes4task1 === 5) {
                text('Large group of Dengis.');
                t.hum = true;
              }
              text(' ');
              if (s.quest_aes4task1 === 6) {
                text('Group of Dengi elites.');
                t.hum = true;
              }
              text(' ');
              if (s.quest_aes4task1 === 7) {
                text('Swarm of noxipedes.');
              }
              text(' ');
              if (s.quest_aes4task1 === 8) {
                text('Beryll ape. ');
                t.ape = true;
              }
              text(' ');
              if (s.quest_aes4task1 >= 9 && s.quest_aes4task1 <= 10) {
                text('Charuck.');
              }
              text(' ');
              if (s.quest_aes4task1 === 11) {
                text('Feral baneclaw.');
              }
              text(' ');
              if (s.quest_aes4task1 === 12) {
                text('Night Stalkers.');
              }
              text(' ');
              if (s.quest_aes4task1 === 13) {
                text('Large Charuck.');
              }
              text(' ');
              if (s.quest_aes4task1 === 14) {
                text('Alpha Baneclaw.');
              }
              text(' ');
              if (s.quest_aes4task1 === 15) {
                text('Charuck Prime.');
              }
              html('<br>');
              if (s.quest_aes4task1 === 15) {
                html('<strong>Known as:</strong> ');
                el('em', {}, () => {
                  show(s.quest_aes4chname, '$quest_aes4chname');
                  text('.');
                });
                html('<br>');
              }
              html(' <strong>Location:</strong> ');
              show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
              html('.<br>');
              t.what = either(
                'killed a group of roaming urchins',
                'killed a daughter belonging to a nobleman',
                'mauled a republic envoy',
                'killed a young child',
                'destroyed a shipment of lumber',
                'destroyed a shipment of food heading for Ikaanos',
                'maimed a botanist',
                'destroyed a scientific outpost',
                'attacked and destroyed a group of Whitehaven academists',
              );
              html('<strong>Incident:</strong> ');
              if (t.ape === true) {
                text(' ');
                if (s.quest_aes4task2 === 1) {
                  text('Has distrupted a local water source.');
                }
                text(' ');
                if (s.quest_aes4task2 === 2) {
                  text('Has crippled a patrol of guards.');
                }
                text(' ');
                if (s.quest_aes4task2 === 3) {
                  text('Has killed another Aesir hunter.');
                }
                text(' ');
                if (s.quest_aes4task2 === 4) {
                  text('Has captured and raped an Aesir huntress.');
                }
                text(' ');
                if (s.quest_aes4task2 >= 5 && s.quest_aes4task2 <= 7) {
                  text('Has occupied a grove used for pasture.');
                }
                text(' ');
                if (s.quest_aes4task2 === 8) {
                  text('Has been disturbing locals with chanting rituals.');
                }
                text(' ');
                if (s.quest_aes4task2 === 9) {
                  text('Has been killing livestock.');
                }
                text(' ');
                if (s.quest_aes4task2 === 10) {
                  text('Has kidnapped and defiled several female villagers.');
                }
                text(' ');
                if (s.quest_aes4task2 === 11) {
                  text('Has kidnapped a child.');
                }
                text(' ');
                if (s.quest_aes4task2 === 12) {
                  text('Has been stealing food from trade caravans.');
                }
                text(' ');
                if (s.quest_aes4task2 === 13) {
                  text('Has been harassing local villagers.');
                }
                text(' ');
                if (s.quest_aes4task2 >= 14) {
                  text('Has crippled a patrol of guards.');
                }
                text(' ');
              } else {
                text(' ');
                if (s.quest_aes4task2 === 1) {
                  text('Has distrupted travelling merchants.');
                }
                text(' ');
                if (s.quest_aes4task2 === 2) {
                  text('Has ');
                  if (t.hum === true) {
                    text('raided');
                  } else {
                    text('ravaged');
                  }
                  text(' a small village.');
                }
                text(' ');
                if (s.quest_aes4task2 === 3) {
                  text('Has ');
                  if (t.hum === true) {
                    text('abducted and raped a group of females');
                  } else {
                    show(t.what, '_what');
                  }
                  text('.');
                }
                text(' ');
                if (s.quest_aes4task2 === 4) {
                  text('Has killed an imperial envoy.');
                }
                text(' ');
                if (s.quest_aes4task2 === 5) {
                  text('Has slaughtered livestock.');
                }
                text(' ');
                if (s.quest_aes4task2 === 6) {
                  text('Has dragged travelers into the woods.');
                }
                text(' ');
                if (s.quest_aes4task2 === 7) {
                  text('Has destroyed a trade caravan.');
                }
                text(' ');
                if (s.quest_aes4task2 === 8) {
                  text('Has been sighted by Aesir hunters.');
                }
                text(' ');
                if (s.quest_aes4task2 === 9) {
                  text('Has ');
                  if (t.hum === true) {
                    text('raped a group of female noblewomen');
                  } else {
                    show(t.what, '_what');
                  }
                  text('.');
                }
                text(' ');
                if (s.quest_aes4task2 === 10) {
                  text('Has ');
                  if (t.hum === true) {
                    text('abducted');
                  } else {
                    text('killed');
                  }
                  text(' villagers.');
                }
                text(' ');
                if (s.quest_aes4task2 === 11) {
                  text('Has distrupted a local water source.');
                }
                text(' ');
                if (s.quest_aes4task2 === 12) {
                  text('Has ');
                  if (t.hum === true) {
                    text('claimed');
                  } else {
                    text('distrupted');
                  }
                  text(' territory near an important trade road.');
                }
                text(' ');
                if (s.quest_aes4task2 === 13) {
                  text('Has been breeding unchecked in the wilds.');
                }
                text(' ');
                if (s.quest_aes4task2 === 14) {
                  text('Has crippled a patrol of guards.');
                }
                text(' ');
                if (s.quest_aes4task2 === 15) {
                  text('Has left a trail of mutilated corpses.');
                }
                text(' ');
                if (s.quest_aes4task2 === 16) {
                  text('Has begun encroaching upon sacred land.');
                }
                text(' ');
              }
              html('<br><strong>Reward:</strong>');
              el('div', { class: 'green' }, () => {
                text('$');
                print(setup.formatNumber(s.quest_aes4reward));
                text('.');
              });
              if (s.quest_aes4task1 >= 15) {
                html('<br><strong>NOTE!</strong> This is a legendary-tier monster!<br>');
              }
              html('<br><br>');
              include('Journal');
              text(' ');
            }
            text('   ');
            if (s.quest_aes4 === 2) {
              html(' <strong>Arvid:</strong> ');
              el('em', {}, () => {
                text(' ');
                t.ran = random(1, 20);
                text(' ');
                switch (t.ran) {
                  case 1: {
                    text('A fine hunt, ');
                    show(t.mctitle, '_mctitle');
                    text(". You've done well. Here is your reward. ");
                    break;
                  }
                  case 2: {
                    text('Excellent work, ');
                    show(t.mctitle, '_mctitle');
                    text('. The wilds breathe a little easier today. Take your reward. ');
                    break;
                  }
                  case 3: {
                    text('Excellent, ');
                    show(t.mctitle, '_mctitle');
                    text(
                      ". You've honored The Wolf Oath. Take your reward - although the greatest reward lies in the accomplishment, and not the gold. ",
                    );
                    break;
                  }
                  case 4: {
                    text('You’ve honored the hunt, ');
                    show(t.mctitle, '_mctitle');
                    text('. Take this as payment for your efforts. ');
                    break;
                  }
                  case 5: {
                    text('Strong work, ');
                    show(t.mctitle, '_mctitle');
                    text('. The forests of Raana have lost one of its terrors today. Here is your reward. ');
                    break;
                  }
                  case 6: {
                    text('Great work, ');
                    show(t.mctitle, '_mctitle');
                    text(". You've earned this gold - and great honor for staying true to The Wolf Oath. ");
                    break;
                  }
                  case 7: {
                    text('Impressive work, ');
                    show(t.mctitle, '_mctitle');
                    text('. The prey was worthy, and gave you great honor. Take your reward. ');
                    break;
                  }
                  case 8: {
                    text(
                      'Ah. I was beginning to worry but you managed to come back alive (laughs). Here is your reward. ',
                    );
                    break;
                  }
                  case 9: {
                    text('You carried the Wolf Oath with honor, ');
                    show(t.mctitle, '_mctitle');
                    text('. Take your reward. ');
                    break;
                  }
                  case 10: {
                    text('The Wolf Oath was not broken today. Well done, ');
                    show(t.mctitle, '_mctitle');
                    text('. Here is what you’ve earned. ');
                    break;
                  }
                  case 11: {
                    text('You’ve proven yourself a true hunter. Accept your reward, ');
                    show(t.mctitle, '_mctitle');
                    text('. ');
                    break;
                  }
                  case 12: {
                    text('That was no easy quarry. Yet you returned victorious. Take what is yours. ');
                    break;
                  }
                  case 13: {
                    text('A clean hunt and a dead beast. That’s all a huntmaster can ask for. Your reward, ');
                    show(t.mctitle, '_mctitle');
                    text('. ');
                    break;
                  }
                  case 14: {
                    text('The wild tested you, and you answered well. Here is your payment. ');
                    break;
                  }
                  case 15: {
                    text(
                      'You’ve honored the Wolf Oath and the hunters who came before you. Take this reward with pride. ',
                    );
                    break;
                  }
                  case 16: {
                    text('The prey is slain and the oath stands fulfilled. Well done, ');
                    show(t.mctitle, '_mctitle');
                    text('. ');
                    break;
                  }
                  case 17: {
                    text('Not many could have brought down such a beast. You have my respect. And your reward. ');
                    break;
                  }
                  case 18: {
                    text('The forest will remember this hunt. Take your reward, ');
                    show(t.mctitle, '_mctitle');
                    text('. ');
                    break;
                  }
                  case 19: {
                    text('You followed the Wolf Oath to the end of the trail. A hunter’s way. Your reward. ');
                    break;
                  }
                  case 20: {
                    text('Another beast laid low, another oath fulfilled. Well done, ');
                    show(t.mctitle, '_mctitle');
                    text('. Here is your reward. ');
                    break;
                  }
                }
                html('<br><br> Come back in a couple of days. I might have something for you then. ');
              });
              html('<br><br>');
              el('strong', {}, () => {
                text('$');
                print(setup.formatNumber(s.quest_aes4reward));
                text(' added to Inventory!');
              });
              text('  ');
              if (s.quest_aes4standing === undefined) {
                text(' ');
                s.quest_aes4standing = 6;
                text('  ');
              }
              text(' ');
              if (s.quest_aes4reward >= 12000 && s.quest_aes4standing >= 1) {
                html('<br><br><strong>Standing (Aesir Tribe):</strong><div class="green">+1.</div>');
                s.faction.viking.standing += 1;
                s.quest_aes4standing -= 1;
              }
              s.quest_aes4 = 1;
              s.quest_aes4quest = 2;
              delete s.quest_aes4loc;
              delete s.quest_aes4locdisplay;
              s.cash += s.quest_aes4reward;
              html('<br><br><br>');
              include('MissionComp');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.facmi === 7) {
            text(' ');
            t.tradesman = true;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            html(' <strong>Harold:</strong> ');
            el('em', {}, () => {
              text('Ah. The slaver from Redhaven. ');
              show(s.mctitle, '$mctitle');
              text(
                '. Arvid has spoken of you. I am Harold Stenwall, Trademaster of Odensborg. If you wish to conduct business with Myrdalen, you will do so through me. I was once the Hersir of our beloved castle but I have taken a more civilian approach to things, for reasons will we not go into today. ',
              );
            });
            html(
              '<br><br><strong>You:</strong> <em>' +
                "I'd say Trademaster is a title that holds the same honor as Hersir, Lord Stenwall. So, anything in particular you're in need of? I am a man with many assets and connections.</em>" +
                '<br><br> Harold laughs and starts walking down the cobbled floor as he continues: <br><br>',
            );
            el('em', {}, () => {
              text('There is no need for flattery, ');
              show(s.mctitle, '$mctitle');
              html(
                ". Let us speak plainly. There are lots of goods in circulation and it's a constant battle to keep our communities well-supplied. The Scandinavian community is divided into three bodies: the Aesir Tribe of Myrdalen, the Vetlanda Tribe in the south and the Folkhord of Ikaanos.  <br>" +
                  '<br>' +
                  ' Most who belong to the Folkhord do not share our beliefs or customs, yet we still regard them as an essential part of our people - sleepers who must be defended and honored, for they carry the names and traditions of the old Scandinavian Kingdom. Some of them worship false gods, such as the Moons or the Eye of Raana, while others attend our Midsommar and Valborg feasts, where they quietly whisper the names of the true Gods. That is enough to count them as true members of our realm. <br>' +
                  '<br>' +
                  ' Odensborg stands as our spiritual capital, a status most Scandis still acknowledge. From here, we supply the Folkhord with food, weapons and protection, while Vetlanda receives slaves, merchandise and other trade goods in return. <br>' +
                  '<br>' +
                  ' Our most valuable commodity - and this is where I believe you may be of use to us - is slaves. We are always short on female courtisans, able-bodied men for the ranches of New Vetlanda and candidates for our hird. The courtisans must meet certain standards, but as for the rest, any man with two arms, two legs, and a sound head will suffice. ',
              );
              if (s.faction.ikaanos.lib >= 90) {
                html(
                  '<br><br>' +
                    ' I am very well aware that slavery is currently forbidden in the state of Ikaanos. But we are not Ikaanos. We are The Aesir.  ',
                );
              }
              text(' ');
            });
            html(
              '<br><br>' +
                " Trademaster Harold provide you with a list of details and explains how the transfer of slaves should proceed once you've found a suitable subject to donate to Odensborg.  <br>" +
                "<br><strong>You:</strong> <em>Alright, I'll see what I can do.</em><br><br><strong>EFFECTS</strong>" +
                '<br> High-value NPCs provide a <strong>+1 Standing</strong> bonus. You can accumulate up to <strong>' +
                '+10 Standing points</strong> by selling NPCs to the Aesir Tribe. <br><br><center> <strong>' +
                'NEW NPC ACTIONS UNLOCKED!</strong> </center><br>',
            );
            s.missiontake = true;
            s.quest_aes7 = 2;
          }
          text('  ');
          if (s.facmi === 8) {
            text(' ');
            t.tradesman = true;
            text(' ');
            if (s.quest_aes8 === 2) {
              html(
                ' <strong>Steel (x500) removed from Inventory!</strong><br><br><strong>' +
                  '$500 added to Inventory!</strong>',
              );
              s.take = true;
              html('<br><br>');
              t.ran = random(1, 5);
              html('<strong>Harold:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text("Thank you. I'll have this transported immediately.");
                }
                text(' ');
                if (t.ran === 2) {
                  text('These ingots are of good quality. Thank you.');
                }
                text(' ');
                if (t.ran === 3) {
                  text("Excellent. I'll get them transferred over to our blacksmiths right away.");
                }
                text(' ');
                if (t.ran === 4) {
                  text('Ah, great. Much better than our pig iron.');
                }
                text(' ');
                if (t.ran === 5) {
                  text('Fine steel indeed. Thank you.');
                }
                text(' ');
              });
              text(' ');
              if (t.ran >= 4) {
                text(' ');
                addmins(6);
                text(' ');
                s.daycount += 1;
                text(' ');
              }
              text(' ');
              s.cash += 500;
              text(' ');
              s.steel -= 500;
              text(' ');
              s.aessteel += 500;
              text(' ');
              if (s.aessteel <= 9999) {
                html(
                  '<br><br><strong>EFFECTS</strong><br><strong>Power (Aesir Tribe):</strong><div class="green">' +
                    '+5.</div>',
                );
                s.faction.viking.power += 5;
              }
              text(' ');
              if (s.aessteel >= 10000) {
                html('<br><br>');
                el('em', {}, () => {
                  text("Alright, that's all the steel we need for now. Thank you again for your help, ");
                  if (t.faith === true) {
                    text('oath-brother');
                  } else {
                    text('Lord of Redhaven');
                  }
                  text('.');
                });
                delete s.aessteel;
                s.missiontake = true;
                s.quest_aes8 = 3;
                html(
                  '<br><br><strong>EFFECTS</strong><br><strong>Standing (Aesir Tribe):</strong><div class="green">' +
                    '+4.</div><br><strong>Power (Aesir Tribe):</strong><div class="green">+5.</div>',
                );
                s.faction.viking.standing += 4;
                s.faction.viking.power += 5;
              }
              el('div', { class: 'storybottom' }, () => {
                el('center', {}, () => {
                  html('<strong>PROGRESS</strong><br>');
                  t.aessteel = s.aessteel;
                  if (t.aessteel === undefined) {
                    t.aessteel = 10000;
                  }
                  print(setup.formatNumber(t.aessteel));
                  text('/10,000 ');
                });
              });
            } else {
              text(' ');
              addmins(6);
              text(' ');
              s.daycount += 1;
              html(' <strong>Harold:</strong> ');
              el('em', {}, () => {
                text('Ah. ');
                if (t.faith === true) {
                  text('Oath-brother.');
                } else {
                  text('Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text('.');
                }
                html(
                  " There's another matter I would like to discuss.  <br><br>" +
                    ' Our blacksmiths are laboring tirelessly, producing new arms for our hird and for our trade partners up in Prometheus. But we face a pressing shortage... Our last iron mine in Kahill was exhausted a few years ago, and without fresh metal, our work grinds to a slow and costly halt. Purchasing steel from Westside and other merchants yields only the thinnest of profits. <br>' +
                    '<br>' +
                    " Perhaps an enterprising soul such as yourself could help us secure the raw material needed to fuel Myrdalen's great anvils? <br>" +
                    '<br>' +
                    ' If you deliver steel ingots in batches of 500, we could not only restore production but expand our craft to other settlements. I will provide a modest sum for your efforts, but the greatest honor is seeing your name spoken with respect among our kin. <br>' +
                    '<br>' +
                    ' Consider this opportunity, my friend. A partnership would benefit both our households - and strengthen the bonds of trade and trust between us. ',
                );
              });
              html('<br><br><strong>You:</strong> ');
              el('em', {}, () => {
                text("Alright, I'll go through my stockpiles and see what I can spare. ");
                if (t.faith === true) {
                  text('If Odin wants it, I shall procure it regardless.');
                }
              });
              html(
                '<br><br><strong>NEW TASK ADDED:</strong> Supply 10,000 units of steel. <br><br><strong>' +
                  'EFFECTS (10,000 units of steel):</strong><br><strong>Standing (Aesir Tribe):</strong>' +
                  '<div class="green">+4.</div><br><strong>Power (Aesir Tribe):</strong><div class="green">+100.</div>' +
                  '<br>',
              );
              s.aessteel = 0;
              s.missiontake = true;
              s.quest_aes8 = 2;
            }
            text(' ');
          }
          text('   ');
          if (s.facmi === 9) {
            text(' ');
            t.tradesman = true;
            text(' ');
            if (s.adpos4 === 1) {
              text(' ');
              if (s.action11b !== true) {
                t.nogo = true;
                t.choice = 2;
                el('center', {}, () => {
                  html('<strong>NEW NAME (AESIR CARRACK)</strong><br>');
                  textbox('$aesship', '');
                  html('<br><br>');
                  el('div', { class: 'ulvendor' }, () => {
                    action('Continue', () => {
                      text(' \t');
                      s.aesship = s.aesship.trim();
                      text('     ');
                      s.action11b = true;
                      text(' \t');
                      if (s.aesship === '') {
                        text(' \t\t');
                        replace('#input-error', () => {
                          html('<center>Please enter at least one character.</center>');
                        });
                        text(' \t');
                      } else {
                        text(' \t\t');
                        goto('Aes');
                        text(' \t');
                      }
                      text(' ');
                    });
                  });
                  html('<span id="input-error"></span>');
                });
              } else {
                html(' <strong>You:</strong> ');
                el('em', {}, () => {
                  text("Let's call it ");
                  show(s.aesship, '$aesship');
                  text('.');
                });
                html('<br><br><strong>Arvid:</strong> ');
                el('em', {}, () => {
                  text(
                    'An interesting name. Consider it done. I will announce it once the ship has been finished. Thanks again for your contributions, ',
                  );
                  show(s.mctitle, '$mctitle');
                  text('.');
                });
                text(' ');
              }
              text(' ');
              if (s.action11b === true) {
                text(' ');
                delete t.nogo;
                text(' ');
                delete t.choice;
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.quest_aes9 === 2) {
                html(
                  ' <strong>Wood (x500) removed from Inventory!</strong><br><br><strong>' +
                    '$25 added to Inventory!</strong>',
                );
                s.take = true;
                html('<br><br>');
                t.ran = random(1, 5);
                html('<strong>Harold:</strong> ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text("Thank you. I'll get these planks shipped away to the wharf right away.");
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Haalwood. Makes a fine boat.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('Excellent. Thank you, ');
                    if (t.faith === true) {
                      text('oath-brother');
                    } else {
                      show(s.pcFirstName, '$pcFirstName');
                      text('.');
                    }
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Ah, wonderful.');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('Fine wood indeed. Thank you.');
                  }
                  text(' ');
                });
                text(' ');
                if (t.ran >= 4) {
                  text(' ');
                  addmins(6);
                  text(' ');
                  s.daycount += 1;
                  text(' ');
                }
                text(' ');
                s.cash += 25;
                text(' ');
                s.wood -= 500;
                text(' ');
                s.aeswood += 500;
                text(' ');
                if (s.aeswood >= 10000) {
                  html(
                    '<br><br><em>' +
                      "Fantastic. That's all the planks we need for now. ... I think it's finally time to start building our new merchant vessel. Tell me, what should the ship be called?</em>",
                  );
                  delete s.aeswood;
                  s.missiontake = true;
                  s.quest_aes9 = 3;
                  t.nogo = true;
                  t.choice = 2;
                  html(
                    '<br><br><strong>EFFECTS</strong><br><strong>Standing (Aesir Tribe):</strong><div class="green">' +
                      '+3.</div><br><strong>Power (Aesir Tribe):</strong><div class="green">+70.</div>',
                  );
                  s.faction.viking.standing += 3;
                  s.faction.viking.power += 70;
                }
                el('div', { class: 'storybottom' }, () => {
                  el('center', {}, () => {
                    html('<strong>PROGRESS</strong><br>');
                    t.aeswood = s.aeswood;
                    if (t.aeswood === undefined) {
                      t.aeswood = 10000;
                    }
                    print(setup.formatNumber(t.aeswood));
                    text('/10,000 ');
                  });
                });
              } else {
                text(' ');
                addmins(6);
                text(' ');
                s.daycount += 1;
                html(' <strong>Harold:</strong> ');
                el('em', {}, () => {
                  show(s.mctitle, '$mctitle');
                  html(
                    '. Come, join me at my table. There’s a problem I believe you could help us with. <br><br>' +
                      " In the past six months, we've lost two merchant vessels to well-armed pirate fleets - likely hired by the Muslims. As Arvid may have mentioned, we’ve been engaged in a costly trade war against the Prophet’s forces for some time. <br>" +
                      '<br>' +
                      " Unfortunately, our timber reserves ran dry years ago, and without fresh wood, the project cannot move forward. The project in question involves strengthening our suffering merchant fleet with a new armored and powerful carrack ship that'll be mounted with heavy machine guns.  <br>" +
                      '<br> What we need most are haalwood planks, though oak and birch will also suffice.<br><br>' +
                      ' If you could supply us with quality timber in batches of 500 logs, we can start building our ship, expand our trade and strengthen Myrdalen’s commersial influence.  <br>' +
                      '<br>' +
                      ' You will be rewarded not only with gold but also with the honor of naming the ship once it is completed. ',
                  );
                });
                html('<br><br><strong>You:</strong> ');
                el('em', {}, () => {
                  text("Alright, I'll go through my stockpiles and see what I can spare. ");
                  if (t.faith === true) {
                    text('If Odin wants it, a new ship will arise.');
                  }
                });
                html(
                  '<br><br><strong>NEW TASK ADDED:</strong> Supply wood. <br><br><strong>' +
                    'EFFECTS (10,000 units of wood):</strong><br><strong>Standing (Aesir Tribe):</strong>' +
                    '<div class="green">+3.</div><br><strong>Power (Aesir Tribe):</strong><div class="green">+70.</div>' +
                    '<br>',
                );
                s.aeswood = 0;
                s.missiontake = true;
                s.quest_aes9 = 2;
              }
              text(' ');
            }
            text('  ');
          }
          text('   ');
          if (s.facmi === 10) {
            text(' ');
            t.tradesman = true;
            text(' ');
            if (s.quest_aes10 <= 1) {
              text(' ');
              s.quest_aes10 = 1;
              text(' ');
              t.valgardinc = 120;
              text(' ');
              if (s.faction.ikaanos.control <= 0) {
                t.valgardinc += 40;
              }
              text(' ');
              if (s.faction.ikaanos.control <= 4) {
                t.valgardinc += 30;
              }
              text(' ');
              if (s.faction.ikaanos.control <= 9) {
                t.valgardinc += 20;
              }
              text(' ');
              if (s.faction.ikaanos.control <= 14) {
                t.valgardinc += 15;
              }
              text(' ');
              if (s.faction.ikaanos.control <= 29) {
                t.valgardinc += 10;
              }
              text(' ');
              if (s.faction.ikaanos.control >= 60) {
                t.valgardinc -= 10;
              }
              text(' ');
              if (s.faction.ikaanos.control >= 90) {
                t.valgardinc -= 15;
              }
              text(' ');
              if (s.faction.ikaanos.control >= 100) {
                t.valgardinc -= 20;
              }
              text(' ');
              if (s.faction.viking.power >= 600) {
                t.valgardinc += 10;
              }
              text(' ');
              if (s.faction.viking.power >= 800) {
                t.valgardinc += 10;
              }
              text(' ');
              if (s.faction.viking.power >= 1000) {
                t.valgardinc += 10;
              }
              text(' ');
              if (s.faction.viking.power >= 1500) {
                t.valgardinc += 10;
              }
              text(' ');
              if (s.faction.viking.power <= 400) {
                t.valgardinc -= 10;
              }
              text(' ');
              if (s.faction.viking.power <= 200) {
                t.valgardinc -= 10;
              }
              html(' <strong>Harold:</strong> ');
              el('em', {}, () => {
                text(' I may have a rather adventurous business proposition for you, if you’re interested, ');
                show(s.mctitle, '$mctitle');
                html(
                  '. <br><br>' +
                    " We’re in the process of establishing a new mercenary contractor in Watery Eyes - an outfit, or företag, to be led by two exceptionally well-known warriors of the Vetlanda Tribe. Gunnar Hassel and Tomas Fremlund. Their names carry weight aroun' here, and their reputation is well earned; when they take a contract, the job gets done. Their goal is to establish themselves at the very heart of old Ikaanos, where the demand for disciplined steel is strong. <br>" +
                    '<br>' +
                    " Our guys are lookin' for start-up capital - roughly 500,000 raanic dollars. Most of that sum has already been pledged by Odensborg and a handful of wealthy captains and warlords such as yourself. <br>" +
                    '<br>' +
                    ' If you want in on this, they’re looking for a minimum contribution of $80,000 from you. In return, you’d be buying yourself a stake in the company from its very first days - providing you with a steady trickle of gold based on the need for hired guns. <br>' +
                    "<br> Let me know if you're interested! <br><br>",
                );
              });
              html(
                ' The income from <strong>VALGARD OPERATIONS</strong> varies based on <strong>City Control</strong>' +
                  " and <strong>Power Value (Aesir Tribe)</strong>.  There's also a <strong>0.1% risk</strong>" +
                  ' the operation will be taken out if <strong>Power Value (Aesir Tribe)</strong> is below 1,500. <br>' +
                  '<br>',
              );
              t.valgardinc2 = t.valgardinc;
              t.valgardinc2 *= 1.2;
              html('<strong>Current daily income ($80k):</strong> $');
              show(t.valgardinc, '_valgardinc');
              html(' per day.<br><strong>Current daily income ($150k):</strong> $');
              show(t.valgardinc2, '_valgardinc2');
              html(' per day.<br>');
            } else {
              html(' <strong>You:</strong> ');
              el('em', {}, () => {
                text("I'm in. ");
                if (s.quest_aes10 >= 3) {
                  text("And I like risks, here's $150,000, I hope I won't get disappointed.");
                } else {
                  text("Here's the cash.");
                }
              });
              html(
                '<br><br><strong>Harold:</strong> <em>' +
                  'Excellent. They already have some contracts ready so you should see the first batch of revenue arriving tomorrow.</em>' +
                  '<br><br><center> <div class="blink_me"> <strong>BUSINESS DEAL SIGNED!</strong> </div> </center>',
              );
              s.missiontake = true;
            }
            text(' ');
          }
          text('   ');
          if (s.facmi === 11) {
            text(' ');
            t.tradesman = true;
            text(' ');
            if (
              s.quest_aes11 === 1 &&
              s.action1 !== true &&
              s.action2 !== true &&
              s.action3 !== true &&
              s.action4 !== true
            ) {
              html(
                ' I have been tasked with delivering supplies to the Aesir Armory in Odensborg. <br><br><strong>' +
                  'Task:</strong> Deliver 50 Coilguns. ',
              );
              if (s.aes11_task1 === 1) {
                html('<div class="green">(COMPLETED!)</div>');
              }
              html('<br><strong>Task:</strong> Deliver 10 Plasma rifles. ');
              if (s.aes11_task2 === 1) {
                html('<div class="green">(COMPLETED!)</div>');
              }
              html('<br><strong>Task:</strong> Deliver 500 MAG Ammunition. ');
              if (s.aes11_task3 === 1) {
                html('<div class="green">(COMPLETED!)</div>');
              }
              html('<br><strong>Task:</strong> Deliver 100 Energy cells. ');
              if (s.aes11_task4 === 1) {
                html('<div class="green">(COMPLETED!)</div>');
              }
              html('<br>');
            }
            text(' ');
            if (s.quest_aes11 === 0) {
              html(
                ' <strong>Harold:</strong> <em>' +
                  ' We are looking to modernize our elite forces - discreetly, and in several key areas. Perhaps an entrepreneur of your caliber could assist us. <br>' +
                  "<br> Let's have another drink. Please, sit. Josefin! Bring us some ale. </em><br><br>" +
                  " A lightly dressed young woman, who has been standing motionless in one of the alcoves, responds at once to the Trademaster's summons. She steps forward without a word and refills your cup from a pitcher of fresh ale. <br>" +
                  '<br><strong>Harold:</strong> <em>' +
                  "Now, don't mistake us for incompetent. We are skilled in crafting arms. Our forges can produce fine weapons - blades, rifles, munitions. But anything more advanced than standard automatic rifles are beyond our current capacity. <br>" +
                  '<br>' +
                  " Our smithies are… traditional. Expanding them would require considerable investment - specialized skills, precision machinery, high-tech workbenches. You probably know what I'm talking about. The Armory Guild strongly opposes such ventures. They cling to the old ways, being traditionalists. Admirable, in principle, but it leaves our forces lagging behind. <br>" +
                  '<br>' +
                  ' What we need is a relatively large batch of pristine high-tech weapons, as well as ammunition to go with it. Deliver that, and you will be rewarded not only with gold… but with honor. </em>' +
                  '<br><br><strong>NEW TASK ADDED:</strong> Deliver 50 Coilguns (Odensborg).<br><strong>' +
                  'NEW TASK ADDED:</strong> Deliver 10 Plasma Rifles (Odensborg).<br><strong>NEW TASK ADDED:</strong>' +
                  ' Deliver 500 MAG ammo (Odensborg).<br><strong>NEW TASK ADDED:</strong>' +
                  ' Deliver 100 Energy cells (Odensborg).<br><br><strong>EFFECTS:</strong><br><strong>' +
                  'Power (Aesir Tribe):</strong><div class="green">+350.</div><br><strong>' +
                  'Standing (Aesir Tribe):</strong><div class="green">+6.</div><br><strong>Money (You):</strong>' +
                  '<div class="green">+$200,000.</div><br>',
              );
              s.missiontake = true;
              s.quest_aes11 = 1;
              s.aes11_task1 = 0;
              s.aes11_task2 = 0;
              s.aes11_task3 = 0;
              s.aes11_task4 = 0;
            }
            text(' ');
            if (s.quest_aes11 === 1) {
              text(' ');
              if (s.action1 === true) {
                html(
                  ' <strong>50 Coilguns removed from Inventory!</strong><br><br><strong>Harold:</strong> <em>' +
                    "Excellent. I'll have our guards bring the crates to our armory right away.</em> ",
                );
                s.aes11_task1 = 1;
                text(' ');
                s.owncoil -= 50;
                text(' ');
                s.missiontake = true;
                text(' ');
                s.action1 = false;
                text(' ');
              }
              text(' ');
              if (s.action2 === true) {
                html(
                  ' <strong>10 Plasma Rifles removed from Inventory!</strong><br><br><strong>Harold:</strong> <em>' +
                    'Thank you. These will be distributed to our most trustworthy guards.</em> ',
                );
                s.aes11_task2 = 1;
                text(' ');
                s.ownplasma -= 10;
                text(' ');
                s.missiontake = true;
                text(' ');
                s.action2 = false;
                text(' ');
              }
              text(' ');
              if (s.action3 === true) {
                html(
                  ' <strong>500 MAG ammo removed from Inventory!</strong><br><br><strong>Harold:</strong> <em>' +
                    'Great. Coilguns have always been my preferred choice of weapon.</em> ',
                );
                s.acoil -= 500;
                text(' ');
                s.aes11_task3 = 1;
                text(' ');
                s.missiontake = true;
                text(' ');
                s.action3 = false;
                text(' ');
              }
              text(' ');
              if (s.action4 === true) {
                html(
                  ' <strong>100 Energy cells removed from Inventory!</strong><br><br><strong>Harold:</strong> <em>' +
                    'Jonas! Take this crate to the armory. Handle it with care.</em> ',
                );
                s.aenergy -= 100;
                text(' ');
                s.aes11_task4 = 1;
                text(' ');
                s.missiontake = true;
                text(' ');
                s.action4 = false;
                text(' ');
              }
              text(' ');
              if (s.aes11_task1 === 1 && s.aes11_task2 === 1 && s.aes11_task3 === 1 && s.aes11_task4 === 1) {
                html('<br><br><strong>TASKS COMPLETED!</strong><br><br><strong>Harold:</strong> ');
                el('em', {}, () => {
                  text('Our community owes you for this. Thank you again, ');
                  show(s.mctitle, '$mctitle');
                  text('. I will have the gold delivered to your household right away.');
                });
                html(
                  '<br><br><strong>Power (Aesir Tribe):</strong><div class="green">+350.</div><br><strong>' +
                    'Standing (Aesir Tribe):</strong><div class="green">+6.</div><br><strong>Money (You):</strong>' +
                    '<div class="green">+$200,000.</div><br>',
                );
                s.cash += 200000;
                s.faction.viking.money -= 200000;
                s.faction.viking.standing += 6;
                s.faction.viking.power += 350;
                s.quest_aes11 = 2;
              }
              text(' ');
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (t.tradesman === true) {
            text(' ');
            image(s.imgpath + 'qpics/aes2.jpg');
            text(' ');
          } else if (t.arvid === true) {
            text(' ');
            image(s.imgpath + 'qpics/aes1c.jpg');
            text(' ');
          } else if (t.hakon === true) {
            text(' ');
            image(s.imgpath + 'qpics/aes14.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/facmain1.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.facmi >= 1) {
              text(' ');
              if (t.choice === 1) {
                text(' ');
                link('take gold', 'Aes', () => {
                  s.adpos2 = 1;
                });
                text(' ');
                link('refuse gold', 'Aes', () => {
                  s.adpos2 = 2;
                });
                text(' ');
              }
              text(' ');
              if (t.choice === 2 && s.adpos4 !== 1 && s.aesship === undefined) {
                html('<p class="usedpass">drop wood (x500)</p>');
                link('name ship', 'Aes', () => {
                  s.adpos4 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.facmi === 10 && s.quest_aes10 <= 1) {
                text(' ');
                if (s.cash >= 80000) {
                  text(' ');
                  link('sign deal (80k)', 'Aes', () => {
                    s.quest_aes10 = 2;
                    s.cash -= 80000;
                  });
                  text(' ');
                  if (s.cash >= 150000) {
                    text(' ');
                    link('sign deal (150k)', 'Aes', () => {
                      s.quest_aes10 = 3;
                      s.cash -= 150000;
                    });
                  } else {
                    html('<p class="usedpass">sign deal (150k)</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="usedpass">Insufficient funds!</p>');
                }
                text(' ');
              }
              text(' ');
            } else {
              text('  ');
              link('view leaders', 'Aes', () => {
                s.facmi = 1;
              });
              text(' ');
            }
            text('  ');
            if (
              s.aessteel <= 9999 &&
              s.quest_aes8 === 2 &&
              t.choice === undefined &&
              (s.facmi === 0 || s.facmi === 8)
            ) {
              text(' ');
              if (s.steel >= 500) {
                text(' ');
                link('drop steel (x500)', 'Aes', () => {
                  s.facmi = 8;
                });
                text(' ');
              } else {
                text('  ');
              }
              text(' ');
            }
            text('  ');
            if (s.aeswood <= 9999 && s.quest_aes9 === 2 && t.choice === undefined && (s.facmi === 0 || s.facmi === 9)) {
              text(' ');
              if (s.wood >= 500) {
                text(' ');
                link('drop wood (x500)', 'Aes', () => {
                  s.facmi = 9;
                });
                text(' ');
              } else {
                text('  ');
              }
              text(' ');
            }
            text('  ');
            if (s.facmi === 0 && s.owncoil >= 50 && s.aes11_task1 === 0 && t.choice === undefined) {
              text(' ');
              link('drop coilguns (x50)', 'Aes', () => {
                s.facmi = 11;
                s.action1 = true;
              });
              text(' ');
            }
            text('  ');
            if (s.facmi === 0 && s.ownplasma >= 10 && s.aes11_task2 === 0 && t.choice === undefined) {
              text(' ');
              link('drop pl. rifles (x10)', 'Aes', () => {
                s.facmi = 11;
                s.action2 = true;
              });
              text(' ');
            }
            text('  ');
            if (s.facmi === 0 && s.acoil >= 500 && s.aes11_task3 === 0 && t.choice === undefined) {
              text(' ');
              link('drop MAG (x500)', 'Aes', () => {
                s.facmi = 11;
                s.action3 = true;
              });
              text(' ');
            }
            text('  ');
            if (s.facmi === 0 && s.aenergy >= 100 && s.aes11_task4 === 0 && t.choice === undefined) {
              text(' ');
              link('drop e. cells (x100)', 'Aes', () => {
                s.facmi = 11;
                s.action4 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.facmi === 4 && s.prea === 1) {
              text(' ');
              link('night stalkers', 'Aes', () => {
                s.givens = true;
              });
              text(' ');
              link('charuck prime', 'Aes', () => {
                s.giveprime = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.choice === undefined) {
              text(' ');
              if (s.facmi >= 1) {
                text(' ');
                link('back', 'Aes', () => {
                  s.facmi = 0;
                });
                text(' ');
              } else {
                text(' ');
                link('Return', 'Oden');
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (t.monsterhunter === true) {
              el('div', { class: 'interactbox' }, () => {
                html('<br>');
                el('center', {}, () => {
                  html('<strong>- HUNTS COMPLETED -</strong><br>');
                  show(s.quest_aes4task3, '$quest_aes4task3');
                  html('<br><br><strong>- STATUS -</strong><br>');
                  hovertip(
                    () => {
                      text('wolf oath standing: ');
                      print(setup.formatNumber(s.quest_aes4score));
                      text('.');
                    },
                    () => {
                      text(' ');
                      if (s.quest_aes4score <= 40) {
                        text(' Novice Hunter ');
                      } else if (s.quest_aes4score <= 99) {
                        text(' Hunter ');
                      } else if (s.quest_aes4score <= 199) {
                        text(' Seasoned Hunter ');
                      } else if (s.quest_aes4score <= 299) {
                        text(' Veteran Hunter ');
                      } else if (s.quest_aes4score <= 599) {
                        text(' Master Hunter ');
                      } else if (s.quest_aes4score <= 899) {
                        text(' Beast Slayer ');
                      } else if (s.quest_aes4score <= 1299) {
                        text(' High Slayer of Odensborg ');
                      } else if (s.quest_aes4score <= 1999) {
                        text(' Warden of the Wilds ');
                      } else {
                        text(' Legendary Beastbane ');
                      }
                      text(' ');
                    },
                  );
                });
              });
            } else {
              text(' ');
              include('InteractStart');
              text(' ');
            }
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
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
