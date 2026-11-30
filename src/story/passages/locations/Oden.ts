// Migrated from Twine passage "Oden" (tags: gray nobr no-transition).
import {
  either,
  el,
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
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Oden', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_Oden() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 78;
          s.inside = true;
          include('GirlCheck');
          if (s.mcrel.faith === 4) {
            t.goodfaith = true;
          }
          if (s.aesfeaststanding === undefined) {
            s.aesfeaststanding = 6;
          }
          if (s.aesfeastdone === undefined) {
            s.aesfeastdone = 0;
          }
          html(
            '<div class="headsign">ODENSBORG <div class="tex16px center padd10top"><strong>' +
              'FACTION HQ (AESIR TRIBE)</strong></div> </div>',
          );
          if (s.action === 0) {
            html(
              ' You enter Odensborg, an impressive fortress erected during the dark ages by the Hjalmarsson-Eklund families, who withdrew from the raider-infested lands of Stokke Hills and Watery Eyes around the year 2300 to form their own stronghold inside Ikaanos. <br>' +
                "<br> Odensborg holds Midgard's Hall, ",
            );
            linkReplace(
              ' The Scandinavian Armory',
              () => {
                html(
                  '<strong>' +
                    'The Scandinavian Armory (a vital trade asset that safeguards most of the Aesir community’s wealth, constantly replenished by nearby weapon- and armorsmiths.)</strong>' +
                    ' ',
                );
              },
              true,
            );
            text(' and ');
            linkReplace(
              ' The Allting',
              () => {
                html(
                  '<strong>' +
                    'The Allting (the local court where every matter of law and governance in Myrdalen is decided.)</strong>' +
                    ' ',
                );
              },
              true,
            );
            text(' as well as a number of other important buildings that solidify the power of ');
            linkReplace(
              ' The Embryl Crown of the Aesir',
              () => {
                html(
                  '<strong>' +
                    'The Embryl Crown of the Aesir (the current leader of The Ikaanian Aesir tribe holds The Embryl Crown - a powerful relic forged several centuries ago.)</strong>' +
                    ' ',
                );
              },
              true,
            );
            html(' within Myrdalen.  <br><br>');
            if (s.aesfeastdone >= 2) {
              text(' The next feast is held in ');
              el('strong', {}, () => {
                show(s.aesfeastdone, '$aesfeastdone');
                text(' days');
              });
              text('! ');
            } else if (s.aesfeastdone >= 1) {
              html(' The next feast is scheduled for <strong>tomorrow</strong>! ');
            } else {
              text(' The next feast is happening today at ');
              el('strong', {}, () => {
                if (s.clock === 1) {
                  text('18:00');
                } else {
                  text('6 PM');
                }
              });
              text('! ');
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            if (s.aesfeast === undefined) {
              text(' ');
              s.aesfeast = 0;
              text(' ');
              s.aestrouble = 0;
              text(' ');
            }
            text(' ');
            t.name = either(
              'Hakon Eklund',
              'Arvid Beckjord',
              'Hans Svensson',
              'Mikael Jord',
              'Tomas Becker',
              'Valten Ek',
              'Jonas Saga',
              'Arvid Natt och Dag',
              'Björn Holmgren',
              'Daniel Lundbom',
              'Hakon Forsberg',
              'Jorgund Ekblad',
              'Tomas Svärd',
              'Ture Svärd',
              'Svante Jakobsson',
              'Tage Ehrenblad',
              'Magnus Stark',
              'Robin Palmblad',
              'Elsa Ekholm',
              'Harald Jonsson',
              'Harald Åker',
            );
            text(' ');
            t.title = s.mctitle;
            text(' ');
            if (s.quest_aes4score >= 900 && s.quest_aes4score <= 1299) {
              text(' ');
              t.title = 'High Slayer';
              text(' ');
            }
            text(' ');
            if (s.quest_aeslevel === 1) {
              t.title = 'Hall Warden';
            }
            text(' ');
            if (s.quest_aes4score >= 1300 && s.quest_aes4score <= 1999) {
              text(' ');
              t.title = 'Wild-Warden';
              text(' ');
            }
            text(' ');
            if (s.quest_aes4score >= 2000) {
              text(' ');
              t.title = 'Beastbane';
              text(' ');
            }
            text(' ');
            if (s.quest_aeslevel === 2) {
              t.title = 'Shield Marshal';
            }
            text(' ');
            if (s.quest_aeslevel === 3) {
              t.title = 'Hersir';
            }
            text(' ');
            if (s.quest_aeslevel === 4) {
              t.title = 'Jarl';
            }
            text(' ');
            include('DiceRolls');
            text(' ');
            if (s.event === 0) {
              text(' ');
              s.action2 = random(25, 75);
              text('  ');
              t.feast1 = either(
                'The Feast',
                'The Guild',
                'The battle',
                'The Feast',
                'The Banquet',
                'The Feast',
                'The Feast',
              );
              text(' ');
              t.feast2 = either(
                'of The Gods',
                'of Odin',
                'of Thor',
                'of Frey',
                'of The Embryl Crown',
                'of the Warriors',
                'of Crowns',
                'of the harvest',
                'of Blades',
                'of the oathsworn',
                'of embers',
                'of The Sacred Fire',
                'of Celebration',
                'of The Allting',
                'of Vetlanda',
                'of Myrdalen',
                'of Odensborg',
                'of the harvest revelry',
                'of The Meadbound Summit',
                'of the mountains',
                'of The Longwinter',
                'of the Shieldbearers',
                'of The Stormhall Assembly',
                'of The Highseat',
                'of The Blood-Oath',
                'of the Aesir horn',
                'of The Great Mead Rite',
                'of The Frosthall Festival',
                'of crows',
              );
              text(' ');
              s.action1 = t.feast1 + ' ' + t.feast2;
              html(
                ' Grand feasts are held every three days at Odensborg, attended by up to 75 people of rank, along with a dozen servants that provide ale, food and sexual services. <br>' +
                  '<br> Tonight’s feast is proclaimed as ',
              );
              el('strong', {}, () => {
                show(s.action1, '$action1');
                text('.');
              });
              html('<br><br> A total of ');
              el('strong', {}, () => {
                show(s.action2, '$action2');
                text(' attendants');
              });
              html(' are present. <br><br> In what manner will you partake in the feast? ');
            }
            text('  ');
            if (s.event === 1) {
              text(' ');
              t.charm = true;
              text(' ');
              s.chance = s.mastercharm;
              text(' ');
              s.chance += s.faction.viking.standing * 0.5;
              text(' ');
              s.chance = Math.round(s.chance);
              text(' ');
              s.chance -= 40;
              text(' ');
              s.chance -= s.skillroll;
              text(' ');
              if (s.quest_aeslevel >= 1) {
                s.chance += 10;
              }
              text(' ');
              if (s.quest_aeslevel >= 2) {
                s.chance += 10;
              }
              text(' ');
              if (s.quest_aeslevel >= 3) {
                s.chance += 10;
              }
              text(' ');
              if (s.quest_aeslevel >= 4) {
                s.chance += 15;
              }
              text(' ');
              if (s.masterint >= 75) {
                s.chance += 10;
              }
              text(' ');
              if (s.masterint >= 100) {
                s.chance += 10;
              }
              text(' ');
              if (s.mctraitparty >= 100) {
                s.chance += 15;
              }
              text(' ');
              if (s.mcrel.faith !== 4) {
                s.chance -= 15;
              }
              text(' ');
              if (t.valkhere === true) {
                s.chance += 10;
              }
              text(' ');
              t.ran = random(1, 5);
              text(' ');
              if (t.ran === 1) {
                text(' You choose to behave in a composed and respectful manner while attending ');
                show(s.action1, '$action1');
                text('. ');
              }
              text(' ');
              if (t.ran === 2) {
                text(
                  ' You carry yourself with calm dignity and act in a normal and relatively respectful manner while attending ',
                );
                show(s.action1, '$action1');
                text('. ');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  ' You decide to show a relatively normal approach, neither drawing excess attention nor giving offense at ',
                );
                show(s.action1, '$action1');
                text('. ');
              }
              text(' ');
              if (t.ran === 4) {
                text(' You conduct yourself with restraint, focused on honoring the respectful traditions during ');
                show(s.action1, '$action1');
                text('. ');
              }
              text(' ');
              if (t.ran === 5) {
                text(' You decide to adopt a steady and respectful manner as you partake in ');
                show(s.action1, '$action1');
                if (s.quest_aeslevel >= 4) {
                  text(' - just like a true leader should');
                }
                text('. ');
              }
              text(' ');
              if (t.valkhere === true) {
                html('<br><br><strong>Valkyria bonus (+10)</strong> received! ');
              }
              text(' ');
              if (s.mctraitparty >= 100) {
                html('<br><br><strong>Party Animal Trait bonus (+15)</strong> received! ');
              }
              text(' ');
              if (s.mcrel.faith !== 4) {
                html('<br><br><strong>Different religion modifier penalty (-15)</strong> received! ');
              }
              html('<br><br>');
              if (s.chance >= 1) {
                text(' ');
                include('Success');
                html('<br><br>');
                s.action9 = true;
                t.ran = random(1, 10);
                if (t.ran === 1) {
                  text(' ');
                  if (s.quest_aeslevel >= 3) {
                    text(' You further cement your position as ');
                    show(t.title, '_title');
                    text(
                      ' before the gathered people of Odensborg, taking part in the feast with calm authority and measured, dignified respect.',
                    );
                  } else {
                    text(
                      ' You leave a strong impression upon the gathered people of Odensborg, earning nods of approval and forging several promising new connections. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 2) {
                  text(' ');
                  if (s.quest_aeslevel >= 4) {
                    text(' At ');
                    show(s.action1, '$action1');
                    text(
                      ', you successfully move among your people not as a guest, but as their ruler - showing firm authority but also a great amount of respectfullness. ',
                    );
                  } else {
                    text(
                      ' Your conduct resonates well within the halls of Odensborg, and before the night ends, you have secured several valuable acquaintances that might be useful one day. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 3) {
                  text(' ');
                  if (s.quest_aeslevel >= 4) {
                    text(
                      ' While other participants feast wildly, you balance indulgence with vigilance, guiding the revelry as a true leader of Odensborg should. ',
                    );
                  } else {
                    text(
                      ' You succesfully carry your name with respect among the people of Odensborg, and new alliances quietly begin to take shape. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    ' While drinking an impressive yet modest amount of ale, you navigate the gathering with skill and courtship, winning favor from several influential people in Odensborg. ',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    ' Your presence does not go unnoticed; several men of standing in Odensborg seek your company, eager to listen (and speak) to the man from Redhaven. ',
                  );
                  if (s.quest_aeslevel >= 4) {
                    text('Who has now also become their undisputed leader.');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 6) {
                  text(
                    ' Through good words and confidence, you strengthen your standing in Odensborg and manage to open doors that were previously closed. ',
                  );
                  if (s.quest_aeslevel >= 4) {
                    text("Although most doors are already open now that you've become the castle's ruler.");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 7) {
                  text(
                    ' The community treats you with the respect you deserve. By night’s end, you have woven yourself tighter into the social fabric of Odensborg. ',
                  );
                }
                text(' ');
                if (t.ran === 8) {
                  text(' ');
                  if (s.quest_aeslevel >= 4) {
                    text(
                      " You conduct yourself with the quiet authority of a true ruler, celebrating Odensborg's new era with dignity and respect toward your subjects. ",
                    );
                  } else {
                    text(
                      ' You play the game of influence well, leaving Odensborg’s elite both impressed and inclined to future cooperation. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 9) {
                  text(' ');
                  if (s.quest_aeslevel >= 4) {
                    text(
                      ' Your judgments and manors during the feast are delivered with calm authority, reinforcing your position as the steady hand at Odensborg’s high seat. ',
                    );
                  } else {
                    text(
                      ' With subtle charm and steady authority, you secure newfound respect and several advantageous ties within Odensborg. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 10) {
                  text(' ');
                  if (s.quest_aeslevel >= 4) {
                    text(
                      ' You hold the mantle of Odensborg’s leadership with steady confidence, and your respectful presence alone sets the tone for the hall. ',
                    );
                  } else {
                    text(
                      ' Your performance proves a success; reputations shift in your favor and you make several meaningful connections among the high-ranking people of Myrdalen. ',
                    );
                  }
                  text(' ');
                }
                html('<br><br>');
                t.ran = random(1, 20);
                el('strong', {}, () => {
                  show(t.name, '_name');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text(' Cheers, ');
                    show(t.title, '_title');
                    text('! May the gods watch your steps and grant you victories. ');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(" A fine feast tonight, don't you agree, ");
                    show(t.title, '_title');
                    text('? Odensborg thrives when men and women of strength walk its halls. ');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(
                      ' Ah... You carry yourself well, for a redhavenite. I would gladly share a glass of ale with you again. ',
                    );
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text(' Odensborg has need of men like you, ');
                    show(t.title, '_title');
                    text('. I am happy to have shared your table tonight. ');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text(
                      " Skål, min vän! Let's hope we meet on the battlefield one day - not as opponents, but as comrades in arms. ",
                    );
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text(' To fortune and bold hearts! Skål! ');
                  }
                  text(' ');
                  if (t.ran === 7) {
                    text(' I misjudged you at first, Redhavenite. I will not make that mistake again. Cheers! ');
                  }
                  text(' ');
                  if (t.ran === 8) {
                    text(' ');
                    if (s.quest_aeslevel <= 0) {
                      text(
                        ' Skål! (Long pause) Should you ever require allies, brother, remember that you have friends in this hall. I am one of them. ',
                      );
                    } else {
                      text(' Everyone! Cheers to our ');
                      show(t.title, '_title');
                      text('. May be forever walk in glory! ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 9) {
                    text(' ');
                    if (s.quest_aeslevel <= 0) {
                      text(
                        " The Allfather favors the bold and the ones carrying a good tongue. You've proven yourself among them. ",
                      );
                    } else {
                      text(" It was an honor feasting with Odensborg's ");
                      show(t.title, '_title');
                      text('. May our glasses meet again, my friend! ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 10) {
                    text(' ');
                    if (s.quest_aeslevel <= 0) {
                      text(
                        ' Odensborg will definetly remember you, outsider! Skål! May our rifles join in battle one day. ',
                      );
                    } else {
                      text(' Drinking with our ');
                      show(t.title, '_title');
                      text(' has been an honor. See you at the next feast? ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 11) {
                    text(' ');
                    if (s.quest_aeslevel <= 0) {
                      text(' You are a worthy presence at the table, outsider. You honor this feast. Skål! ');
                    } else {
                      text(' Your presence as our tables are always welcome, ');
                      show(t.title, '_title');
                      text('. May honor follow you! ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 12) {
                    text(' Skål! May our houses prosper and our enemies burn in the fires of our wrath. ');
                  }
                  text(' ');
                  if (t.ran === 13) {
                    text(
                      " You don't boast like an empty man. I like that. (Motions toward a lightly dressed maid) Mer öl! Av den starka sorten.  ",
                    );
                  }
                  text(' ');
                  if (t.ran === 14) {
                    text(' ');
                    if (s.quest_aeslevel >= 3) {
                      text(" Here's to an enternity of honor and success! Skål!  ");
                    } else {
                      text(" Here's to new bonds, forged in ale and fire. Skål! ");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 15) {
                    text(' I enjoyed talking to you, ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(". I see ambition in your eyes. Temper it well and you'll go far in Odensborg. ");
                    if (s.quest_aeslevel >= 2) {
                      text("Although you've already come a long way, ");
                      show(t.title, '_title');
                      text('.');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 16) {
                    text(
                      " HA! You're a good talker, and a good friend. Not many leave this hall with greater standing than when they entered. I'm impressed, ",
                    );
                    show(t.title, '_title');
                    text('. ');
                  }
                  text(' ');
                  if (t.ran === 17) {
                    text(
                      ' (Slurred voice) If ever you seek counsel, my door will be open to you. Remember that, brother (kisses your forehead). ',
                    );
                    if (s.quest_aeslevel >= 3) {
                      text('You carry the crown of our ');
                      show(t.title, '_title');
                      text(' well, my friend.');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 18) {
                    text(' ');
                    if (s.quest_aeslevel >= 3) {
                      text(' Everyone, raise your glasses and honor our ');
                      show(t.title, '_title');
                      text('. His presence brings greatness to this table! ');
                    } else {
                      text(
                        " Your voice carries weight tonight. Talking to you has been most inspiring. It's good. I like outsiders. We will make sure your honor grows, friend. ",
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 19) {
                    text(' ');
                    if (s.quest_aeslevel >= 3) {
                      text(' It is an honor sitting at your table, ');
                      show(t.title, '_title');
                      text(
                        '. Odensborg thrives under your command. (Motions toward a lightly-dressed maid) More ale! ',
                      );
                    } else {
                      text(
                        ' (Slurred voice) Strength, honor and a steady hand. Odensborg could use more men like you. Skål! Vi skålar för ',
                      );
                      show(s.pcFirstName, '$pcFirstName');
                      text('! Everyone! Raise your glasses. ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 20) {
                    text(" You dring deep, but with dignity. I like men of your caliber. Here's to you. Cheers! ");
                    if (s.quest_aeslevel >= 3) {
                      text('(Raises his glass) to our honorable ');
                      show(t.title, '_title');
                      text('. ');
                    }
                    text(' ');
                  }
                  text(' ');
                });
                text('  ');
                if (s.aestrouble >= 1) {
                  html('<br><br> Your <strong>Troublemaker score (-1)</strong> has decreased! ');
                  s.aestrouble -= 1;
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                include('Fail');
                html('<br><br> Unfortunately, you make little impact during ');
                show(s.action1, '$action1');
                text(' and fail to leave a lasting impression. ');
                t.ran = random(1, 15);
                html('<br><br>');
                if (t.ran <= 10) {
                  text(' ');
                  el('strong', {}, () => {
                    show(t.name, '_name');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (t.ran === 1) {
                      text(" You've been pretty quiet tonight, outsider. Had a poor night's sleep? ");
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text(' You speak boldly, but bold words alone carry little weight here. ');
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text(" I'm sorry, I didn't catch your name? ");
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text(' Next time, I think you have to drink more, my friend. ');
                    }
                    text(' ');
                    if (t.ran === 5) {
                      text(' This place is not like the taverns in north Ikaanos. You speak like a simple man.  ');
                    }
                    text(' ');
                    if (t.ran === 6) {
                      text(
                        " Odensborg respects strength and substance. Don't treat this place like it's Furry's Tavern. ",
                      );
                    }
                    text(' ');
                    if (t.ran === 7) {
                      text(
                        ' It seems the hall’s attention slipped past you like smoke. You have to indulge in real conversation, this place is not really made for outsiders. ',
                      );
                    }
                    text(' ');
                    if (t.ran === 8) {
                      text(
                        " You should sharpen your approach before the next gathering. I've heard very little from you tonight. ",
                      );
                    }
                    text(' ');
                    if (t.ran === 9) {
                      text(' HA. Not every seat at the table commands respect. You’ve learned that now. ');
                    }
                    text(' ');
                    if (t.ran === 10) {
                      text(' A quiet evening for you, my friend. Is something wrong? ');
                    }
                    text(' ');
                  });
                }
                html(' <em> </em>');
              }
              text(' ');
              t.ran = random(1, 5);
              text(' ');
              if (t.ran === 1 && s.mastercharm <= 99) {
                html('<br><br> Your <strong>CHARISMA (+1)</strong> has increased');
                if (s.chance <= 0) {
                  text(', however');
                }
                text('! ');
                s.mastercharm += 1;
                text(' ');
              }
              text(' ');
              if (t.ran === 2 && s.masterwill <= 99 && s.chance >= 1) {
                html('<br><br> Your <strong>WILLPOWER (+1)</strong> has increased! ');
                s.masterwill += 1;
                text(' ');
              }
              text(' ');
              s.drunk += random(5, 10);
              text(' ');
            }
            text('   ');
            if (s.event === 2) {
              text(' ');
              s.action4b = true;
              text('  ');
              t.event = true;
              text(' ');
              s.chance = s.masterstrength;
              text(' ');
              s.chance = s.manipulate;
              text(' ');
              s.chance = s.melee;
              text(' ');
              s.chance /= 3;
              text(' ');
              s.chance += s.faction.viking.standing * 0.5;
              text(' ');
              s.chance = Math.round(s.chance);
              text(' ');
              s.chance -= 55;
              text(' ');
              s.chance -= s.skillroll;
              text(' ');
              if (s.mctraitmountain >= 100) {
                s.chance += 10;
              }
              text(' ');
              if (s.mybattles >= 100) {
                s.chance += 10;
              }
              text(' ');
              if (s.mybattles >= 500) {
                s.chance += 15;
              }
              text(' ');
              if (s.mybattles >= 1000) {
                s.chance += 15;
              }
              text(' ');
              if (s.quest_aeslevel >= 1) {
                s.chance += 5;
              }
              text(' ');
              if (s.quest_aeslevel >= 2) {
                s.chance += 10;
              }
              text(' ');
              if (s.quest_aeslevel >= 3) {
                s.chance += 10;
              }
              text(' ');
              if (s.quest_aeslevel >= 4) {
                s.chance += 12;
              }
              text(' ');
              if (s.mctraitparty >= 100) {
                s.chance += 15;
              }
              text(' ');
              if (s.mcrel.faith !== 4) {
                s.chance -= 25;
              }
              text(' ');
              t.ran = random(1, 10);
              text(' ');
              if (t.ran === 1) {
                text(
                  ' You drink more than usual and speak freely, caring little for who listens, set on making an impression few will forget. ',
                );
              }
              text(' ');
              if (t.ran === 2) {
                text(' Your laughter is louder than most other Scandis attending ');
                show(s.action1, '$action1');
                text(', and you clap a few shoulders harder than necessary, hoping to leave a lasting impression. ');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  " You boast openly of your deeds, hoping to invite both admiration and awe, while making an impression that won't be forgotten. ",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  ' You make several sharp remarks, causing both admiration and irritation, one hundred percent set on making a lasting impression. ',
                );
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  " You push the limits of courtesy in an attempt to test the hall’s patience. You're set on leaving a strong impression, no matter what the cost. ",
                );
              }
              text(' ');
              if (t.ran === 6) {
                text(' You speak bluntly while attending ');
                show(s.action1, '$action1');
                text(', drawing a flurry of mixed reactions from the other attendants. ');
              }
              text(' ');
              if (t.ran === 7) {
                text(
                  ' You speak like a bold Aesir, highlighting your many deeds and your strength. Everything about your bearing - your posture, your voice the steady look in your eyes - reinforces the image you wish to project, leaving little doubt that you see yourself as a force to be reckoned with. ',
                );
              }
              text(' ');
              if (t.ran === 8) {
                text(
                  " You try your best to dominate the conversation at your table, steering it wherever you please, set on leaving a lasting impression that won't be forgotten. ",
                );
              }
              text(' ');
              if (t.ran === 9) {
                text(
                  ' Your confidence borders on arrogance as you try your best to leave a lasting impression. The ale is flowing, and your fist is ready to defend your honor should the need arise. ',
                );
              }
              text(' ');
              if (t.ran === 10) {
                text(
                  ' You leave a louder impression than intended, for better or worse. Only the gods know whether the hall will remember it as strength or stupidity.',
                );
              }
              html('<br><br>');
              t.ran = random(1, 10);
              html('<strong>You:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(' I have carved my name into harsher places than this hall. Odensborg will not be the last. ');
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    ' (Slurred voice) If strength offends you, then grow stronger and stand beside me. I am not an ordinary man, comrades! ',
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(' I never whisper my deeds. I let them be heard. Remember me, friends! Cheers! ');
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    ' HA. Test me if you must, but do not doubt me. (Gestures toward a maid servant) More ale, woman! Let it flow tonight! ',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    ' I have bled for this hall, and I know it will remember my name, regardless of my past. Raise your glasses! For Odensborg! For Ikaanos great warriors! ',
                  );
                }
                text(' ');
                if (t.ran === 6) {
                  text(' Cheers! For death and glory! ');
                }
                text(' ');
                if (t.ran === 7) {
                  text(
                    ' Glory follows those who dare. I am one of them. Are you, comrades? Raise your glasses and prove yourselves! ',
                  );
                }
                text(' ');
                if (t.ran === 8) {
                  text(' If any here believe I boast too loudly, step forward and prove me wrong. I dare you! ');
                }
                text(' ');
                if (t.ran === 9) {
                  text(
                    " I believe I have earned my place at this table. No one gifted it to me. I am here for a reason. All bold men, raise your glasses, if you've earned honor! ",
                  );
                }
                text(' ');
                if (t.ran === 10) {
                  text(
                    ' Raise your glasses high, kinsmen. You drink with someone who intends to shape the fate of Odensborg. I am here! I am ready! Cheers! ',
                  );
                }
                text(' ');
              });
              text(' ');
              if (s.mctraitparty >= 100) {
                html('<br><br><strong>Party Animal Trait bonus (+15)</strong> received! ');
              }
              text(' ');
              if (s.mcrel.faith !== 4) {
                html('<br><br><strong>Different religion modifier penalty (-25)</strong> received! ');
              }
              text(' ');
              t.ran2 = random(1, 5);
              text(' ');
              if (t.ran2 <= 2) {
                t.rumbleroll = random(25, 250);
                t.rumble = s.masterstrength;
                t.rumble += s.melee;
                if (s.mctraitmountain >= 100) {
                  t.rumble += 20;
                }
                t.rumble -= t.rumbleroll;
                html('<br><br> Suddenly, an unarmed fight breaks out between you and ');
                show(t.name, '_name');
                html('! <br><br>');
                if (t.rumble >= 1) {
                  text(' ');
                  s.aestrouble += 1;
                  html(
                    ' After a quick, intense scuffle, you emerge as <div class="green">' +
                      'the victor (+25 chance bonus)!</div>',
                  );
                  s.chance += 25;
                  text(' You stand with your chest heaving as the onlookers nod in respect. ');
                  s.action5b = true;
                  text('  ');
                  if (s.melee <= 119 && t.ran2 <= 1) {
                    html('<br><br> Your <strong>Melee skill (+1)</strong> has increased! ');
                    s.melee += 1;
                    text(' ');
                  }
                  text(' ');
                } else {
                  html('<div class="red">Unfortunately,</div>');
                  show(t.name, '_name');
                  html(
                    ' emerges as the victor, leaving you with a slightly tattered ego and bruised body <strong>' +
                      '(-25 chance penalty)</strong>. <br><br> Odensborg never forgets a defeat. ',
                  );
                }
                text(' ');
              }
              html('<br><br>');
              if (s.chance >= 1) {
                text(' ');
                include('Success');
                html('<br><br>');
                s.action9b = true;
                s.aestrouble += 1;
                if (t.ran === 1) {
                  text(
                    ' The night rages on and your boldness draws the intended attention. Many will whisper your name with newfound respect. ',
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    ' By the end of the feast, even the loudest voices in Odensborg acknowledge your presence and your daring words. ',
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    ' Your words and bold approach are remembered in a positive manner and several influential figures raise their glasses to you. ',
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    ' Stories of your wild behavior spread quickly, just as you intended; people nod when they see you, aware you do not shy from challenge. ',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    ' You dominate the evening with laughter, bold words and daring feats, leaving the hall buzzing with admiration. ',
                  );
                }
                text(' ');
                if (t.ran === 6) {
                  text(
                    " Even those who might not appreciate recklessness cannot deny the strength and charisma you've displayed tonight. Your name will indeed be remembered after tonight. ",
                  );
                }
                text(' ');
                if (t.ran === 7) {
                  text(
                    ' By the feast’s end, your wild behaviour has left a lasting impression, just as you intended. ',
                  );
                }
                text(' ');
                if (t.ran === 8) {
                  text(
                    " Your wild feasting earns cheers and respectful nods. There's no question your name will be remembered after tonight. ",
                  );
                }
                text(' ');
                if (t.ran === 9) {
                  text(
                    " With each bold action, you win more eyes and ears from the attendants. The night has indeed increased your reputation in Odensborg, not as a courtier - but more like a man who's honor is not easily questioned. ",
                  );
                }
                text(' ');
                if (t.ran === 10) {
                  text(
                    ' Your wild behavior succeeds in leaving a lasting impression - your behaviour will be spoken about for weeks to come. ',
                  );
                }
                text(' ');
              } else {
                text(' ');
                include('Fail');
                html('<br><br>');
                t.ran = random(1, 10);
                if (t.ran === 1) {
                  text(
                    ' Your wild behavior fall flat tonight, leaving little more than confused glances from the attendants. ',
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    ' Despite your boldness, few remember your words or actions once the ale settles. Those who remember do so with no remarks to your honor. ',
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    ' You certainly made noise, but it earns little respect; most see it as careless rather than honorful. ',
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    " Your gestures and boasts fail to make the mark you intended, leaving the hall largely indifferent toward you. Those who'll remember your behavior do so with a smirk or a shake of the head, seeing it more as stupidity than honor. ",
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    " Even your loudest laughter and remarks are quickly drowned out by the crowd, who'll not remember you in a positive way after tonight. ",
                  );
                }
                text(' ');
                if (t.ran === 6) {
                  text(
                    ' Your attempt to dominate the evening fails; eyes drift elsewhere and your presence fades into the background. ',
                  );
                }
                text(' ');
                if (t.ran === 7) {
                  text(' The hall barely notices your words tonight and your name passes without comment. ');
                }
                text(' ');
                if (t.ran === 8) {
                  text(
                    ' Your recklessness draws a few amused glances but no one takes your overly bold display seriously. ',
                  );
                }
                text(' ');
                if (t.ran === 9) {
                  text(
                    ' Your attempts to impress are misread as arrogance or carelessness, leaving a negative mark in the crowd. ',
                  );
                }
                text(' ');
                if (t.ran === 10) {
                  text(
                    ' By the end of the night, your bold actions have made little impact; the feast carries on as if you were never there. ',
                  );
                }
                t.ran = random(1, 20);
                html('<br><br>');
                el('strong', {}, () => {
                  show(t.name, '_name');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text(' You walk loudly, but carry yourself poorly, ');
                    show(t.title, '_title');
                    text('. ');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(" That's three ales too many for you, my friend. Let's get you outside. ");
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(" HA! If that was your idea of displayin' strength, you should rethink it, my friend. ");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text(' (Laughs) Know that Odensborg respects warriors, not drunken peacocks. ');
                    if (s.quest_aeslevel >= 1) {
                      text("You're a man of status, act like you earned it.");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text(' I think that was a little too much, ');
                    show(t.title, '_title');
                    text(', even for a place like Odensborg. ');
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text(' You walk and talk like a berserker! It was fun to watch. ');
                  }
                  text(' ');
                  if (t.ran === 7) {
                    text(' I will give you a word of advice... There is power in restraint. ');
                  }
                  text(' ');
                  if (t.ran === 8) {
                    text(' As the Myrdalian saying goes; a sharp blade is useless in unsteady hands. Remember that. ');
                  }
                  text(' ');
                  if (t.ran === 9) {
                    text(' You made some noice tonight, ');
                    show(t.title, '_title');
                    text('. It was a... special thing to watch. ');
                  }
                  text(' ');
                  if (t.ran === 10) {
                    text(' You need to learn how to master your tongue, ');
                    show(t.title, '_title');
                    text('. HA! One final drink for my friend here! ');
                  }
                  text(' ');
                  if (t.ran === 11) {
                    text(' The hall watched you! You were the jester tonight, for better or for worse. HA! ');
                  }
                  text(' ');
                  if (t.ran === 12) {
                    text(' HA. ');
                    show(t.title, '_title');
                    text(". You're a very special man. I like that, other might not. ");
                  }
                  text(' ');
                  if (t.ran === 13) {
                    text(' I enjoyed your company, ');
                    show(t.title, '_title');
                    text(', even if it was reckless.  ');
                  }
                  text(' ');
                  if (t.ran === 14) {
                    text(' (Laughs) Next time, let your deeds speak instead of your ale-soaked mouth. ');
                  }
                  text(' ');
                  if (t.ran === 15) {
                    text(' I think you pushed too far tonight. Even the warriors of Odensborg have limits. ');
                  }
                  text(' ');
                  if (t.ran === 16) {
                    text(' You speak as if you were one of the gods. The question is, can you prove it? I think not. ');
                  }
                  text(' ');
                  if (t.ran === 17) {
                    text(
                      ' As the saying goes... Our gods favor bold men, not foolish ones. A very entertaining night, ',
                    );
                    show(t.title, '_title');
                    text('. ');
                  }
                  text(' ');
                  if (t.ran === 18) {
                    text(' You had the hall’s attention, that\'s for sure. One final toast in your "honor". Cheers! ');
                  }
                  text(' ');
                  if (t.ran === 19) {
                    text(' (Laughs) Ahh... ');
                    show(t.title, '_title');
                    text('. You should learn restraint, or Odensborg will teach it to you. ');
                  }
                  text(' ');
                  if (t.ran === 20) {
                    text(' (Shakes his head) If you seek respect, earn it properly next time. ');
                  }
                  text(' ');
                });
                text(' ');
                if (t.rumble <= 0 && s.quest_aeslevel <= 3 && s.aesfeaststanding >= 1) {
                  html(
                    '<br><br> Your behavior has also left a negative impression on the ruling elite of Odensborg. <br>' +
                      '<br><strong>Standing (Aesir Tribe):</strong><div class="red">-1.</div>',
                  );
                  s.faction.viking.standing -= 1;
                  s.aesfeaststanding -= 1;
                }
                text(' ');
                if (s.chance >= -15) {
                  s.aestrouble += 1;
                }
                text(' ');
              }
              text(' ');
              s.drunk += random(5, 14);
              text(' ');
            }
            text('  ');
            if (s.event === 3) {
              text(' ');
              addmins(30);
              text(' ');
              s.daycount += 5;
              text(' ');
              s.hascummed = true;
              text(' ');
              s.cumbuild = 0;
              text(' ');
              s.stampoints -= 4;
              text(' ');
              t.court = random(1, 4);
              text('  ');
              if (s.weatherroll <= 3 && s.quest_aes2 >= 20) {
                text(' ');
                t.court = 5;
                text(' ');
              }
              text(' ');
              if (t.court === 1) {
                text(' ');
                t.name = 'Rebecca Forntunga';
                text(' ');
                if (s.aes_ff1 === undefined) {
                  s.aes_ff1 = 0;
                }
                text(' ');
                s.aes_ff1 += 1;
                text(' ');
                t.num = s.aes_ff1;
                text(' ');
              }
              text(' ');
              if (t.court === 2) {
                text(' ');
                t.name = 'Elsa Bindberg';
                text(' ');
                if (s.aes_ff2 === undefined) {
                  s.aes_ff2 = 0;
                }
                text(' ');
                s.aes_ff2 += 1;
                text(' ');
                t.num = s.aes_ff2;
                text(' ');
              }
              text(' ');
              if (t.court === 3) {
                text(' ');
                t.name = 'Lovisa Stamming';
                text(' ');
                if (s.aes_ff3 === undefined) {
                  s.aes_ff3 = 0;
                }
                text(' ');
                s.aes_ff3 += 1;
                text(' ');
                t.num = s.aes_ff3;
                text(' ');
              }
              text(' ');
              if (t.court === 4) {
                text(' ');
                t.name = 'Ulrika Bauer';
                text(' ');
                if (s.aes_ff4 === undefined) {
                  s.aes_ff4 = 0;
                }
                text(' ');
                s.aes_ff4 += 1;
                text(' ');
                t.num = s.aes_ff4;
                text(' ');
              }
              text(' ');
              if (t.court === 5) {
                text(' ');
                t.name = 'Crystal';
                text(' ');
                if (s.aes_ff5 === undefined) {
                  s.aes_ff5 = 0;
                }
                text(' ');
                s.aes_ff5 += 1;
                text(' ');
                t.court = 5;
                text(' ');
                if (s.crystalspec >= 1) {
                  t.cry = true;
                }
                text(' ');
              }
              html(
                " You decide to use one of Odensborg's courtesans, who escorts you to a less crowded part of the great hall. <br>" +
                  "<br> Tonight, you're serviced by ",
              );
              show(t.name, '_name');
              text(' - ');
              if (t.court === 1) {
                text(
                  " a petite teenager who's been a servant at Odensborg since she was taken as prisoner from a hostile village close to New Vetlanda. ",
                );
              } else if (t.court === 2) {
                text(
                  " a red-haired beauty hailing from the vast wilderness of New Klamath. She's served as a slave at Odensborg for several years. ",
                );
              } else if (t.court === 3) {
                text(
                  ' a beautiful girl from Prometheus. She carries red-blond hair, which has obviously been dyed, and eyes that tell of many years of complete servitude.  ',
                );
              } else if (t.court === 4) {
                text(
                  " a tall brunette that've been serving as a slave at Odensborg since she was purchased at the auction in Watery Eyes.  ",
                );
              } else if (t.court === 5) {
                text(
                  " a familiar face who's now serving the hall of Odensborg when her Master doesn't need her attention elsewhere.  ",
                );
              }
              html('<br><br>');
              t.ran = random(1, 6);
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (t.cry === true) {
                  text(' ');
                  if (t.ran === 1) {
                    text('We meet again, ');
                    show(t.title, '_title');
                    text('. I... prefer you over anyone else in this hall. Please, give me the honor. Follow me.');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(
                      "I can spend some time with you if you like? I know you're a better man than all the rest in here.",
                    );
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(
                      '(Smiles) Hello, Sir. A pleasure to meet you again. Let me... serve you, if you want my body. I am all yours.',
                    );
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Happy to see you again, ');
                    show(s.mctitle, '$mctitle');
                    text('. Follow me. It would be an honor spending some time with you.');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('Hello. (Smiles) I am all yours, ');
                    show(t.title, '_title');
                    text('. Follow me.');
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text('It would be an honor serving you, my Lord. Please, follow me.');
                  }
                  text(' ');
                } else if (t.numb >= 4) {
                  text(' ');
                  if (t.ran === 1) {
                    text("Ah. It's you again. Come, let my body serve you, ");
                    show(t.title, '_title');
                    text('.');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Oh. ');
                    show(t.title, '_title');
                    text(". I am all yours, again. Let's pick the usual place, shall we?");
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("Oh, it's the ox from Redhaven. Please, follow me.");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Allow me, ');
                    show(t.title, '_title');
                    text(". I'd happly service you again.");
                  }
                  text(' ');
                  if (t.ran === 5) {
                    show(t.title, '_title');
                    text('. I am yours. You know me already, and where to put it (winks). Follow me.');
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text('So... We meet again, ');
                    show(t.title, '_title');
                    text('. Please, follow me, I know just the place where you can... have me.');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran === 1) {
                    text("You want my body? It's all yours. Allow me. This way.");
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('(Nods) You... want me to serve you? It would be... an honor, ');
                    show(t.title, '_title');
                    text('. This way, please.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("(Smiles) Hello. Allow me. You won't be dissapointed, ");
                    show(t.title, '_title');
                    text('. This way.');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Greetings, ');
                    show(t.title, '_title');
                    text('. Allow me. This way.');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('Oh. You want me? Of... course, ');
                    show(t.title, '_title');
                    text(". Let's move behind the stairwell, shall we? I know a good spot.");
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text('(Nods) I am all yours, if you want me, ');
                    show(t.title, '_title');
                    text('. This way.');
                  }
                  text(' ');
                }
                text(' ');
              });
              html('<br><br> You spend roughly half an hour indulging in ');
              show(t.name, '_name');
              text(
                "'s flesh, who services you vaginally and orally, allowing you to guide her into any position you desire.  ",
              );
              if (s.action4b === true) {
                html(
                  '<br><br><strong>(Wild Feasting Effect!)</strong>' +
                    " The act becomes pretty rough, but even that doesn't stop the girl from sticking her ass out to take your thrusts, or allowing your cock to plow deep down her throat. ",
                );
                if (s.action5b === true) {
                  html('<br><br> Your <strong>Troublemaker Score (+1)</strong> has increased! ');
                  s.aestrouble += 1;
                  text(' ');
                }
                text(' ');
              }
              html('<br><br>');
              if (t.ran <= 3) {
                text(
                  " You end the session by cumming in the girl's mouth, who quickly swallows your load before looking up at you with a smile on her face. ",
                );
              } else if (t.ran <= 5) {
                text(
                  " You end the session by cumming in the girl's pussy. After giving you a hurried smile, she grabs a cloth and begins wiping away the spunk that have started to trickle down her thighs. ",
                );
              } else {
                text(
                  " Right before the end, you grab the girl's butt-cheeks and plow yourself deep inside her ass one more time, leaving a load of bubbling cum in her intestines. ",
                );
              }
              html('<br><br>');
              t.ran = random(1, 9);
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text("I hope you've enjoyed me, Sir. I certainly enjoyed you (smiles). I must go, if you excuse me.");
                }
                text(' ');
                if (t.ran === 2) {
                  text('I... I have to go, and service the other men. I hope you have a great night, Sir.');
                }
                text(' ');
                if (t.ran === 3) {
                  text("You're such a powerful man, Sir. I enjoyed that. A lot. I hope you've had a great night.");
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    'Your cock is as powerful as the rod of Odin. Thank you, Sir, for blessing me with your load. I must go, if you excuse me.',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text('(Smile) I will not forget this... meeting, my Lord. Have a great night.');
                }
                text(' ');
                if (t.ran === 6) {
                  text('You fuck like a God. Thank you for blessing me with your cock, Sir.');
                  if (s.quest_aeslevel >= 4) {
                    text('It was an honor having the ');
                    show(t.title, '_title');
                    text(' inside me.');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 7) {
                  text('(Nods and smiles) Until we meet again, Sir. ');
                }
                text(' ');
                if (t.ran === 8) {
                  text(
                    'I will feel you inside me for days. I hope the rest of the evening will be as pleasant as I was, Sir.',
                  );
                }
                text(' ');
                if (t.ran === 9) {
                  text("I hope you've enjoyed me. Until we meet again (nods and hurries away).");
                }
                text(' ');
              });
              text(' ');
              t.ran2 = random(1, 5);
              text(' ');
              if (t.ran2 <= 1 && s.fuckskill <= 99) {
                html('<br><br> Your <strong>Copulation skill (+1)</strong> has increased! ');
                s.fuckskill += 1;
                text(' ');
              }
              html('<br><br><strong>COURTESANS USED</strong><br><strong>Rebecca Forntunga:</strong> ');
              if (s.aes_ff1 >= 0) {
                show(s.aes_ff1, '$aes_ff1');
              } else {
                text('0');
              }
              html('.<br><strong>Elsa Bindberg:</strong> ');
              if (s.aes_ff2 >= 0) {
                show(s.aes_ff2, '$aes_ff2');
              } else {
                text('0');
              }
              html('.<br><strong>Lovisa Stamming:</strong> ');
              if (s.aes_ff3 >= 0) {
                show(s.aes_ff3, '$aes_ff3');
              } else {
                text('0');
              }
              html('.<br><strong>Ulrika Bauer:</strong> ');
              if (s.aes_ff4 >= 0) {
                show(s.aes_ff4, '$aes_ff4');
              } else {
                text('0');
              }
              html('.<br>');
              if (s.crystalspec >= 1) {
                html('<strong>Crystal Habsburg:</strong> ');
                if (s.aes_ff5 >= 0) {
                  show(s.aes_ff5, '$aes_ff5');
                } else {
                  text('0');
                }
                html('.<br>');
              }
              text(' ');
            }
            text('  ');
          }
          text('  ');
          if (s.action === 3) {
            text(' ');
            addhours(1);
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 15;
            text(' ');
            t.ran2 = random(1, 5);
            text(' ');
            show(s.action1, '$action1');
            text(
              ' eventually concludes. After the drunken crowd leaves the hall, only flickering torchlight remains, casting their long shadows across the worn tables. ',
            );
            if (s.aesfeaststanding <= 5 && (s.action9b === true || s.action9 === true)) {
              html(
                '<br><br> You have left a positive impression on the ruling elite of Odensborg. <br><br><strong>' +
                  'Standing (Aesir Tribe):</strong><div class="green">+1.</div>',
              );
              s.faction.viking.standing += 1;
              s.aesfeaststanding += 1;
            }
            text(' ');
            if (s.action9 === true && s.manipulate <= 99 && t.ran2 <= 2) {
              html('<br><br> Your <strong>Manipulate skill (+1)</strong> has increased! ');
              s.manipulate += 1;
              text(' ');
            }
            text('  ');
            if (s.action2 >= 40) {
              html('<br><br><strong>Power (Aesir Tribe):</strong>');
              el('div', { class: 'green' }, () => {
                if (s.action2 >= 55) {
                  text('+3');
                  t.ho = 3;
                } else {
                  text('+1');
                  t.ho = 1;
                }
                text('.');
              });
              s.faction.viking.power += t.ho;
            }
            text('  ');
            if (s.action2 >= 30 && s.faction.viking.money >= 10000) {
              t.mon = either(5500, 4500, 4300, 5200, 7890, 3410, 2800);
              html('<br><strong>Money (Aesir Tribe):</strong>');
              el('div', { class: 'red' }, () => {
                text('-$');
                print(setup.formatNumber(t.mon));
                text('.');
              });
              s.faction.viking.money -= t.mon;
            }
            html('<br><br>');
            for (t.fo of values(s.npc)) {
              text(' ');
              if (t.fo.dayblock === 999 && t.fo.traitiron === undefined) {
                text(' ');
                if (t.fo.happiness <= 99) {
                  text(' ');
                  show(t.fo.girlnames, '_fo.girlnames');
                  html(' <strong>Happiness (+1)</strong> has increased!<br>');
                  t.fo.happiness += 1;
                }
                text(' ');
                if (t.fo.respect <= 29 && s.quest_aeslevel >= 2 && (s.action9 === true || s.action9b === true)) {
                  text(' ');
                  show(t.fo.girlnames, '_fo.girlnames');
                  html(' <strong>Respect (+1)</strong> toward you has increased!<br>');
                  t.fo.respect += 1;
                }
                text(' ');
                if (t.fo.traitatt >= 96) {
                  text(' ');
                  show(t.fo.girlnames, '_fo.girlnames');
                  html(' <strong>Attention Whore Trait (-1)</strong> has decreased!<br>');
                  t.fo.traitatt -= 1;
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            s.action = 0;
            text(' ');
            s.aesfeastdone = 3;
            text(' ');
            s.aesfeast += 1;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 2 && s.event <= 2) {
            text('  ');
            if (s.faction.viking.standing <= 14) {
              text(' ');
              if (s.crystalspec >= 1 && s.quest_aes2 >= 20) {
                text(' ');
                image(s.imgpath + 'Interiors/aesfeast1b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/aesfeast1.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.faction.viking.standing <= 29) {
              text(' ');
              if (s.crystalspec >= 1 && s.quest_aes2 >= 20) {
                text(' ');
                image(s.imgpath + 'Interiors/aesfeast2b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/aesfeast2.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.faction.viking.standing >= 30) {
              text('  ');
              if (s.quest_aeslevel >= 4) {
                text(' ');
                image(s.imgpath + 'Interiors/aesfeast3b.jpg');
                text('  ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/aesfeast3.jpg');
                text('  ');
              }
              text(' ');
            }
            text(' ');
          } else if (s.event === 3) {
            text('  ');
            if (t.court <= 4) {
              text(' ');
              image(s.imgpath + 'Interiors/aescourt3.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/aescourt5.jpg');
              text(' ');
            }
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
            if (
              s.state === 0 ||
              (s.mcrel.faith !== 2 &&
                s.action !== 2 &&
                s.quest_aes1 >= 1 &&
                s.aesfeastdone === 0 &&
                s.daycount >= 178 &&
                s.daycount <= 240)
            ) {
              text(' ');
              if (s.faction.viking.standing >= 5) {
                text(' ');
                link('feast!', 'Oden', () => {
                  s.action = 2;
                });
                text(' ');
              } else {
                html('<p class="usedpass">feast! (standing 5+)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 2 && s.event <= 0) {
              text(' ');
              t.nogo = true;
              text(' ');
              link('normal', 'Oden', () => {
                s.event = 1;
              });
              text(' ');
              link('wild!', 'Oden', () => {
                s.event = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 2 && s.event >= 1 && s.event <= 2) {
              text(' ');
              link('use courtesans', 'Oden', () => {
                s.event = 3;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.quest_aes1 === 1 && s.action !== 2) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 1;
              });
              text(' ');
              link('Faction (tasks)', 'Aes');
              text(' ');
            }
            text(' ');
            if (s.quest_aes1 === 0 && s.action !== 2) {
              link('Faction (interact)', 'M4Scaving', () => {
                s.m4scaving = 2;
                s.adpos = 0;
              });
            }
            text(' ');
            if (s.action === 2 && s.event >= 1) {
              text(' ');
              t.nogo = true;
              text(' ');
              link('end feast', 'Oden', () => {
                s.event = 0;
                s.action = 3;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.action === 2) {
              el('div', { class: 'interactbox' }, () => {
                html('<strong>FEASTS ATTENDED</strong><br>');
                show(s.aesfeast, '$aesfeast');
                html('<br><strong>TROUBLEMAKER SCORE</strong><br>');
                show(s.aestrouble, '$aestrouble');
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
