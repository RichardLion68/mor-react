// Migrated from Twine passage "Sera" (tags: gray no-transition nobr).
import {
  action,
  either,
  el,
  goto,
  html,
  image,
  include,
  link,
  random,
  replace,
  s,
  setup,
  show,
  t,
  text,
  textbox,
  values,
} from '../../api';

export const meta = { name: 'Sera', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Sera() {
  if (!setup.raanaExpandedEnabledV1677('mines') && s.raanaSeraMineMenu === true) {
    s.raanaSeraMineMenu = false;
  }
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 57;
          el('div', { class: 'headsign' }, () => {
            show(s.serafort, '$serafort');
          });
          if (s.quest_sera === 3 && s.faction.warlord1.men >= 25) {
            goto('QuestRoom');
            s.questgo = 25;
            s.adpos = 0;
            s.quest_sera = 4;
            s.adpos2 = 0;
            s.serasword = 0;
            s.seraauto = 0;
          }
          if (s.quest_sera === 4 && s.serasword >= 40 && s.seraauto >= 25) {
            goto('QuestRoom');
            s.questgo = 26;
            s.adpos = 0;
            s.quest_sera = 5;
            s.adpos2 = 0;
            delete s.serasword;
            delete s.seraauto;
          }
          if (s.quest_sera === 5 && s.faction.warlord1.money >= 150000) {
            goto('QuestRoom');
            s.questgo = 27;
            s.adpos = 0;
            s.quest_sera = 6;
            s.adpos2 = 0;
            s.serafight1 = 1;
            s.serafight2 = 1;
            s.serafight3 = 1;
            s.serawait = 7;
            s.faction.warlord1.men -= 3;
            s.faction.warlord1.power -= 2;
          }
          if (s.quest_sera === 6 && s.serawait <= 0) {
            goto('QuestRoom');
            s.questgo = 28;
            s.adpos = 0;
            s.adpos2 = 0;
            delete s.serawait;
          }
          if (s.action === 0) {
            text(' You decide to enter ');
            if (s.quest_sera <= 6) {
              text('the military base');
            } else {
              text('your military outpost');
            }
            text(' in Marston Swamps. ');
            if (s.quest_sera >= 7) {
              html("<br><br>You're immediately greeted by Sergeant Williams, who's assigned as captain of the gates.");
            }
            html('<br><br>');
            s.action = 1;
          }
          text(' ');
          if (s.quest_sera === 2) {
            text(
              ' However, you probably shouldn’t show up here again unless you’re ready to accept the major’s offer. Are you? ',
            );
          }
          text(' ');
          if (s.quest_sera === 3 && s.event === 0) {
            html(
              ' While Major Valkess probably wouldn’t mind chatting, you should wait until you’ve delivered the manpower she’s requested.  <br>' +
                '<br><strong>Current manpower:</strong>',
            );
            el('div', { class: 'red' }, () => {
              show(s.faction.warlord1.men, '$faction.warlord1.men');
            });
            html('<br><strong>Required manpower:</strong> 25<br>');
          }
          text(' ');
          if (s.quest_sera === 4 && s.event === 0) {
            html(
              ' While Major Valkess probably wouldn’t mind chatting, I should wait until I’ve delivered the weapons she’s requested.  <br>' +
                '<br><strong>Swords:</strong> ',
            );
            if (s.serasword >= 40) {
              html('<div class="green">Done!</div>');
            } else {
              el('div', { class: 'red' }, () => {
                show(s.serasword, '$serasword');
                text('/40');
              });
            }
            html('<br><strong>Automatic rifles:</strong> ');
            if (s.seraauto >= 25) {
              html('<div class="green">Done!</div>');
            } else {
              el('div', { class: 'red' }, () => {
                show(s.seraauto, '$seraauto');
                text('/25');
              });
            }
            html('<br>');
          }
          text(' ');
          if (s.quest_sera === 5 && s.event === 0) {
            html(
              " While Major Valkess probably wouldn’t mind chatting, I should wait until I’ve delivered the money she's requested.  <br>" +
                '<br>',
            );
          }
          text(' ');
          if (s.quest_sera === 6 && s.event === 0) {
            html(
              ' Major Valkess and her crew of soldiers are very grateful for your military support during the raider attack. They are currently busy repairing their base, however.  <br>' +
                '<br> Return to this location in ',
            );
            show(s.serawait, '$serawait');
            html(' days to be sworn in as the new commander. <br><br>');
          }
          text(' ');
          if (s.event === 1) {
            text(' ');
            s.seraslaves = random(0, 3);
            text(' You tell the barracks Captain that ');
            if (s.crew >= 1) {
              text('you and your crew');
            } else {
              text('you');
            }
            text(' want to use ');
            show(s.serafort, '$serafort');
            html("'s sex slaves for your own amusement. <br><br>");
            if (s.seraslaves === 0) {
              text(
                'Right now, three tribal girls of Scandi descent are available, probably belonging to the newly scattered Magnus Wredén tribe. ',
              );
            }
            text(' ');
            if (s.seraslaves === 1) {
              text(
                "There are three tribal girls of Scandi descent available right now. The captain informs you that these girls were captured in the remote Hedema valley a couple of years ago, which means they're fully trained in the arts of satisfying both male and female officers.",
              );
            }
            text(' ');
            if (s.seraslaves === 2) {
              text(
                "After less than five minutes, you're assigned a crew of petite tribal girls that were enslaved by the end of The Border Wars.",
              );
            }
            text(' ');
            if (s.seraslaves === 3) {
              text(
                'Right now, a crew of three tribal girls stand ready to satisfy whatever cocks (and pussies) that come their way.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.event === 2) {
            text('  ');
            for (t.raanaSeraFollowerV1629 of values(s.npc)) {
              text('     ');
              if (
                t.raanaSeraFollowerV1629.raanaVeraKestrel === true &&
                t.raanaSeraFollowerV1629.raanaEvilBitch === true &&
                t.raanaSeraFollowerV1629.age >= 18 &&
                t.raanaSeraFollowerV1629.dayblock === 999
              ) {
                text('         ');
                t.raanaSeraFollowerV1629.masterlove += 1;
                text('                  ');
                t.raanaSeraFollowerV1629.happiness += 1;
                text('     ');
              }
              text(' ');
            }
            text('  ');
            t.other = 0;
            text(' ');
            t.name = either('Lotta', 'Lovi', 'Elin', 'Tova', 'Tuwa', 'Ester', 'Malin', 'Rinda', 'Lula', 'Astrid');
            text(' ');
            if (s.seraslaves === 0) {
              text(
                'The Wredénians are not a disappointment. Even if they see their work as a rather ghastly task, they perform any action you demand of them, "taking it" vaginally, anally and orally without questioning even the most depraved commands you throw at them.',
              );
            }
            text(' ');
            if (s.seraslaves === 1) {
              text(
                'The Scandinavian girls live up to your expectations and participate in whatever depraved acts you ask from them. You spend most of your time together with a girl calling herself  ',
              );
              show(t.name, '_name');
              text(
                ", who makes sure you'll have nothing bad to say to the barracks captain after you order them back to their shack.",
              );
            }
            text(' ');
            if (s.seraslaves === 2) {
              html(
                "And you're not disappointed. Considering they've been gritters for at least three years, their sexual repertoire is nothing but stunning, with tight holes that can stretch and take almost <em>" +
                  'anything</em>.',
              );
            }
            text(' ');
            if (s.seraslaves === 3) {
              text(
                'While at least one girl seems distant and not very experienced, the others are well-trained, ready to accept almost any kind of depravity from those who want to use them.',
              );
            }
            text(' ');
            if (s.npc.av2.dayblock === 999 && s.npc.av2.likesadist >= 50) {
              html(
                '<br><br>' +
                  " Rebecca's Corruption is high enough for her to take advantage of the slaves as well. She forces them to lick her cunt until it's throbbing red after countless orgasms. <br>" +
                  '<br> Her <strong>Happiness (+3)</strong> has increased! ',
              );
              s.npc.av2.happiness += 3;
              text(' ');
              t.other += 1;
              text(' ');
            }
            text(' ');
            if (s.npc.av1.dayblock === 999 && s.npc.av1.likesadist >= 70) {
              html('<br><br> Lovisa is ');
              if (t.other >= 1) {
                text('also');
              }
              text(
                " more than corrupted enough to take advantage of this delightful orgy. She grabs one of the slaves and force the poor girl to stroke her tongue deep inside her tight pussy, until she's had at least half a dozen orgasms",
              );
              if (t.other >= 1) {
                text(' as well');
              }
              html(". <br><br> Lovisa's <strong>Happiness (+3)</strong> has increased! ");
              s.npc.av1.happiness += 3;
              text(' ');
              t.other += 1;
              text(' ');
            }
            text(' ');
            if (s.npc.av9.dayblock === 999 && s.npc.av9.likesadist >= 50) {
              html(
                '<br><br>' +
                  " Soifa happily takes one of the slaves for herself - pushing the startled girl into a nearby dumpster where she's forced to do all sorts of depraved girl-on-girl actions with the enticed Latina. Apart from a series of yelps and moans, you're unable to witness whatever takes place inside that metal container. As the tribal girl finally emerges, her reddish lips and juice-covered face at least tell you that Sofia's kept her busy. <br>" +
                  '<br> Her <strong>Happiness (+3)</strong> has increased! ',
              );
              s.npc.av9.happiness += 3;
              text(' ');
              t.other += 1;
              text(' ');
            }
            text(' ');
            if (s.npc.av20.dayblock === 999 && s.npc.av20.likesadist >= 50) {
              html(
                '<br><br>' +
                  ' Loren also takes the opportunity to get her pussy juices flowing with the help of one of the unfortunate gritter slaves. ',
              );
              s.npc.av20.happiness += 3;
              t.other += 1;
              html('<br><br> Her <strong>Happiness (+3)</strong> has increased! ');
            }
            text(' ');
            if (s.npc.av21.dayblock === 999 && s.npc.av21.likesadist >= 30) {
              html(
                '<br><br>' +
                  ' Armand enjoys one of the slaves as well, as it blows his cock during a sloppy, 45-minute ordeal that leaves her completely wasted afterwards.  ',
              );
              s.npc.av21.happiness += 3;
              t.other += 1;
              html('<br><br> His <strong>Happiness (+3)</strong> has increased! ');
            }
            text(' ');
            if (s.npc.av22.dayblock === 999 && s.npc.av22.likesadist >= 40) {
              html(
                '<br><br>' +
                  " Enya's tight cunt also get some attention from one of the slaves, who has to endure a 30 minute ordeal of getting almost suffocated from having her mouth pushed between your follower's pussy-lips. ",
              );
              s.npc.av22.happiness += 3;
              t.other += 1;
              html('<br><br> Her <strong>Happiness (+3)</strong> has increased! ');
            }
            text(' ');
            if (s.npc.av24.dayblock === 999 && s.npc.av24.likesadist >= 40) {
              html(
                '<br><br>' +
                  " With his missus at least a two-week ride from here, Peasant doesn't spare anything when he gets to abuse one of the unfortunate girls inside a derelict wooden shack. ",
              );
              s.npc.av24.happiness += 3;
              t.other += 1;
              html('<br><br> His <strong>Happiness (+3)</strong> has increased! ');
            }
            text(' ');
            if (s.npc.av25.dayblock === 999 && s.npc.av25.likesadist >= 10) {
              html(
                '<br><br>' +
                  ' Being a veteran soldier himself, Space Marine uses one of the girls as well, like she\'s a beer can or any other disposable "camp" asset. ',
              );
              s.npc.av25.happiness += 3;
              t.other += 1;
              html('<br><br> His <strong>Happiness (+3)</strong> has increased! ');
            }
            text(' ');
            if (s.npc.av26.dayblock === 999 && s.npc.av26.likesadist >= 10) {
              html(
                '<br><br>' +
                  ' Before you even get a chance to make your pick, Ansel forces himself over the youngest-looking girl, who has to endure an hour-long ordeal of vaginal, anal and oral sex inside the basement of one of the watch towers.  ',
              );
              s.npc.av26.happiness += 5;
              t.other += 1;
              t.ansie = true;
              html("<br><br> Ansel's <strong>Happiness (+5)</strong> has increased! ");
            }
            text(' ');
            if (s.npc.av30.dayblock === 999 && s.npc.av30.likesadist >= 10) {
              html('<br><br>');
              if (t.ansie === true) {
                text(
                  " After enjoying one of the other girls for a couple of minutes, Bud joins with Ansel in a threesome, making sure that the poor girl inside the watch tower gets more manhood than what she probably expected tonight - which probably is alot, considering she's an experienced gritter slave.  ",
                );
              } else {
                text(
                  ' After trying to court one of the girls with a series of bad jokes, Bud loses patience and pulls her into the designatied slave shack, where he abuses the gritter slave orally and vaginally for well over 45 minutes. ',
                );
              }
              s.npc.av30.happiness += 3;
              t.other += 1;
              html("<br><br> Bud's <strong>Happiness (+4)</strong> has increased! ");
            }
            text(' ');
            s.cumbuild = 0;
            text(' ');
            s.hascummed = true;
            text(' ');
          }
          text(' ');
          if (s.action10 === true) {
            el('center', {}, () => {
              html('<strong>NEW NAME</strong><br>');
              textbox('$serafort', '');
              html('<br><br>');
              el('div', { class: 'ulvendor' }, () => {
                action('Continue', () => {
                  text(' \t');
                  s.serafort = s.serafort.trim();
                  text(' ');
                  s.action10 = false;
                  text(' \t');
                  if (s.serafort === '') {
                    text(' \t\t');
                    replace('#input-error', () => {
                      html('<center>Please enter at least one character.</center>');
                    });
                    text(' \t');
                  } else {
                    text(' \t\t');
                    goto('Sera');
                    text(' \t');
                  }
                  text(' ');
                });
              });
              html('<span id="input-error"></span>');
            });
          }
          text('  ');
          if (s.raanaSeraMineMenu === true && setup.raanaExpandedEnabledV1677('mines')) {
            el('center', {}, () => {
              html('<strong>MINE SECURITY</strong><br><strong>Fort Sera troops:</strong> ');
              show(s.faction.warlord1.men, '$faction.warlord1.men');
              html(
                '<br><em>' +
                  'A minimum garrison of 75 troops must remain at Fort Sera. Requires Fort Sera Standing 100.</em><br>' +
                  '<br>',
              );
              if (s.mch.yardslot10.type === 16) {
                html(' <strong>Kahill Mine guards:</strong> ');
                show(s.mch.yardslot10.other8, '$mch.yardslot10.other8');
                html('<br>');
                if (s.faction.warlord1.standing >= 100 && s.faction.warlord1.men >= 76) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Send +1 guard to Kahill', 'Sera', () => {
                      s.faction.warlord1.men -= 1;
                      s.mch.yardslot10.other8 += 1;
                    });
                  });
                }
                text(' ');
                if (s.faction.warlord1.standing >= 100 && s.faction.warlord1.men >= 85) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Send +10 guards to Kahill', 'Sera', () => {
                      s.faction.warlord1.men -= 10;
                      s.mch.yardslot10.other8 += 10;
                    });
                  });
                }
                html('<br>');
              }
              text(' ');
              if (s.mch.yardslot11.type === 16 && s.silfen5 === undefined) {
                html(' <strong>Silfren Mine guards:</strong> ');
                show(s.mch.yardslot11.other8, '$mch.yardslot11.other8');
                html('<br>');
                if (s.faction.warlord1.standing >= 100 && s.faction.warlord1.men >= 76) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Send +1 guard to Silfren', 'Sera', () => {
                      s.faction.warlord1.men -= 1;
                      s.mch.yardslot11.other8 += 1;
                    });
                  });
                }
                text(' ');
                if (s.faction.warlord1.standing >= 100 && s.faction.warlord1.men >= 85) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Send +10 guards to Silfren', 'Sera', () => {
                      s.faction.warlord1.men -= 10;
                      s.mch.yardslot11.other8 += 10;
                    });
                  });
                }
                html('<br>');
              }
              el('div', { class: 'ulvendor' }, () => {
                link('Close mine security', 'Sera', () => {
                  s.raanaSeraMineMenu = false;
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.event === 0) {
            text(' ');
            if (s.faction.warlord1.power <= 49) {
              text(' ');
              image(s.imgpath + 'Exterior/cera1.jpg');
              text(' ');
            }
            text(' ');
            if (s.faction.warlord1.power >= 50 && s.faction.warlord1.power <= 99) {
              text(' ');
              image(s.imgpath + 'Exterior/cera1b.jpg');
              text(' ');
            }
            text(' ');
            if (s.faction.warlord1.power >= 100) {
              text(' ');
              image(s.imgpath + 'Exterior/cera1c.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event === 1) {
            text(' ');
            if (s.seraslaves === 0) {
              image(s.imgpath + 'Exterior/serasex0.jpg');
            }
            text(' ');
            if (s.seraslaves === 1) {
              image(s.imgpath + 'Exterior/serasex1.jpg');
            }
            text(' ');
            if (s.seraslaves === 2) {
              image(s.imgpath + 'Exterior/serasex2.jpg');
            }
            text(' ');
            if (s.seraslaves === 3) {
              image(s.imgpath + 'Exterior/serasex3.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.event === 2) {
            text(' ');
            if (s.seraslaves === 0) {
              image(s.imgpath + 'Exterior/serasex0b.jpg');
            }
            text(' ');
            if (s.seraslaves === 1) {
              image(s.imgpath + 'Exterior/serasex1b.jpg');
            }
            text(' ');
            if (s.seraslaves === 2) {
              image(s.imgpath + 'Exterior/serasex2b.jpg');
            }
            text(' ');
            if (s.seraslaves === 3) {
              image(s.imgpath + 'Exterior/serasex3b.jpg');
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
            if (s.quest_sera === 2) {
              text(' ');
              link('Yes!', 'QuestRoom', () => {
                s.adpos = 78;
                s.questgo = 24;
                s.adpos2 = 0;
              });
              text(' ');
              link('No', 'Swamps', () => {
                s.wopos = 55;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_sera >= 3) {
              text(' ');
              if (s.event !== 1 && s.hascummed !== true && s.action10 !== true) {
                link('Use sex slaves', 'Sera', () => {
                  s.event = 1;
                });
              }
              text(' ');
              if (s.event === 1) {
                link('Continue!', 'Sera', () => {
                  s.event = 2;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.quest_sera >= 3 && s.event === 0) {
              text(' ');
              if (s.action10 !== true) {
                link('Faction overview', 'Factions', () => {
                  s.activefac = 15;
                });
              } else {
                html('<p class="usedpass">Faction overview</p>');
              }
              text(' ');
              if (s.action10 !== true) {
                link('Rename faction', 'Sera', () => {
                  s.action10 = true;
                });
              }
              text('   ');
              if (
                setup.raanaExpandedEnabledV1677('mines') &&
                s.quest_sera >= 7 &&
                s.action10 !== true &&
                s.raanaSeraMineMenu !== true
              ) {
                text(' ');
                link('Mine security', 'Sera', () => {
                  s.raanaSeraMineMenu = true;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_catho11 === 10 && s.catho_sera === undefined) {
                link('Reinforce Arvannis', 'M3Scaving', () => {
                  s.m3scaving = 79;
                  s.adpos = 0;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.event === 1) {
              link('Cancel', 'Sera', () => {
                s.event = 0;
              });
            }
            text(' ');
            if (s.event === 2) {
              text(' ');
              link('Return', 'Sera', () => {
                s.event = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
          if (s.action10 !== true) {
            text(' ');
            include('HomeGo');
            text(' ');
          } else {
            text(' ');
            include('LockedPark');
            text(' ');
          }
        });
      });
    });
  });
}
