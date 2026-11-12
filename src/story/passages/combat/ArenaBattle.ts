// Migrated from Twine passage "ArenaBattle".
import { el, html, image, link, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ArenaBattle', tags: [] };

export default function p_ArenaBattle() {
  if (t.combatroom !== true) {
    text(' ');
    if (s.event >= 1) {
      html('<br>');
    }
    text(' ');
    if (s.event === 1) {
      text('  ');
      if (s.ar_tier2 === 8) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>MASTERS OF RAANA</strong> </div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' The only crew with a spotless winning streak. Five badasses with high-tech weaponry, led by the zealous Spheremaster Telsior II Dama, also known as "THE RED DRAGON". Winning this fight would make you the Champion of The Arena! <br>' +
            '<br> <em>This is the final fight in the HIGH TIER category!</em> </strong> </div>',
        );
        s.ar_reward = 15000;
        s.combat = 208;
      }
      text(' ');
      if (s.ar_tier2 === 7) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>THE PUDDING CLUB</strong> </div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' One of Ikaanos most famous fighting crews. Won 144 consecutive fights between 2482-2486 and are renowned for their countless (and mostly successful) monster hunts. Founded by Marius and Novak back in 2479. Carries the best weapons and armor available.   </strong>' +
            ' </div>',
        );
        s.ar_reward = 6000;
        s.combat = 201;
      }
      text(' ');
      if (s.ar_tier2 === 6) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>MR. GRIMM\'S CREW</strong></div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' A badass group of warriors that are renowned for their long victory streaks and many successful bounty hunting missions. Armed with state-of-the-art weaponry and heavy armor. Formed by the notorious Lars Grimm in 2480. </strong>' +
            ' </div>',
        );
        s.ar_reward = 3500;
        s.combat = 200;
      }
      text(' ');
      if (s.ar_tier2 === 5) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>HAALU\'S HEROES</strong></div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' Three ex-space marines that claim they survived the horrors of Haalu after the infamous Haalu incident. There is no proof that the group ever were involved with that tragic event, but they put on a good show and knows how to handle their weapons. </strong>' +
            ' </div>',
        );
        s.ar_reward = 3100;
        s.combat = 206;
      }
      text(' ');
      if (s.ar_tier2 === 4) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>THE VICIOUS FOUR</strong> </div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' An infamous group of raider-soldiers who got assigned to the arena in exchange for a pardon. Tremendously combat-agile, using high-end weapons and thick plate armor.  </strong>' +
            ' </div>',
        );
        s.ar_reward = 2800;
        s.combat = 202;
      }
      text(' ');
      if (s.ar_tier2 === 3) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>MIZUSHI</strong> </div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' Two tremendously dangerous Japanese fighters wielding power katanas and wearing a special heavy leather armor. Extremely quick and deadly. </strong>' +
            ' </div>',
        );
        s.amb = true;
        s.ar_reward = 2200;
        s.combat = 204;
      }
      text(' ');
      if (s.ar_tier2 === 2) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>GEZA TIHANY</strong> </div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' A young nobleman-turned-fighter that has won his last six fights. A very popular newcomer with a lot of teenage fans in Crystal Hills. Also known as "Tihy-quickdraw". <br>' +
            '<br> Carries a $50,000 duraplate armor and a tuned plasma rifle. </strong> </div>',
        );
        s.amb = true;
        s.ar_reward = 2000;
        s.combat = 205;
      }
      text(' ');
      if (s.ar_tier2 === 1) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>THE AVERY BROTHERS</strong> </div><br>');
          image(s.imgpath + 'ch/diff3.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' A very popular duo that got exonerated after serving ten years in a prison camp for instigating a rebellion against the Mastersphere. Carries old-school weapons and armor but fights with a ferociousness that few can match. </strong>' +
            ' </div>',
        );
        s.ar_reward = 1700;
        s.combat = 203;
      }
      text('  ');
    }
    text(' ');
    if (s.event === 2) {
      text('  ');
      if (s.ar_tier1 === 8) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>COCK GRINDERS</strong></div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' Three vicious female ex-slaves who fight in special $50,000 Heavy DuraPlate combat armors. Renown for their savagery. What they sometimes lack in skill is made up by their impenetrable protection and ruthless dedication.  </strong>' +
            ' </div>',
        );
        s.ar_reward = 2200;
        s.combat = 218;
      }
      text(' ');
      if (s.ar_tier1 === 7) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>CAPTAIN\'S GUARD</strong></div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' Four elite soldiers, led by Capt. Jerry Tyler, who left his duty as Fort General in 2487. Professional and well-armored fighters who are known for their unmerciful and sometimes sadistic approach when killing off enemies. </strong>' +
            ' </div>',
        );
        s.ar_reward = 1500;
        s.combat = 217;
      }
      text(' ');
      if (s.ar_tier1 === 6) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>ZOLTAN BATTALION</strong></div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            " Four professional soldiers from the Zoltan Battalion – stationed at Fort Krishna in the northern parts of Ikaanos Colony. They're participating for glory, money, women and a chance to climb the ranks of the arena. Rumors say they were dismissed after not following orders during a raid against cultists.  </strong>" +
            ' </div>',
        );
        s.ar_reward = 1500;
        s.combat = 215;
      }
      text(' ');
      if (s.ar_tier1 === 5) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>ALMER\'S CHAMPIONS</strong></div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(' Four master brawlers fighting ');
            if (s.karate >= 1) {
              text('at the arena to bring glory to their karate school in Marston Avenue.');
            } else {
              text(
                'to honor their dead master, Almer Fukka, who perished after a raid against his karate school in Marston Avenue.',
              );
            }
            text(' ');
          });
        });
        s.ar_reward = 1200;
        s.combat = 213;
      }
      text(' ');
      if (s.ar_tier1 === 4) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>LAMBAR\'S PRISONERS</strong></div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' Four heavily armed warriors who got caught after a failed assassination attempt against Spheremaster Took Lambar. Sentenced to "a thousand fights" last year. <br>' +
            '<br>' +
            'Have a 9-fight winning streak and are ready to advance to the top tier in a couple of months. </strong>' +
            ' </div>',
        );
        s.ar_reward = 1000;
        s.combat = 214;
      }
      text(' ');
      if (s.ar_tier1 === 3) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>THE FELTONS</strong> </div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            " Four heavily armed raider-criminals who are famous for the huge $2 million smuggler hit made by the Skyguard back in 2485. This ended the Felton's hegemony over Westside; only local bootleg outposts remain today. </strong>" +
            ' </div>',
        );
        s.ar_reward = 900;
        s.combat = 211;
      }
      text(' ');
      if (s.ar_tier1 === 2) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>THE WILTON GIRLS</strong></div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' Four ex-slavegirls who were sentenced to "a thousand fights" at the arena after killing their former lord, Spheremaster Godfrey Wilton. They pack a serious punch after living under sadistic conditions for many years. Their 12-streak win has also strengthened the quartette considerably and they are now a famous attraction in Crystal Hills.  </strong>' +
            ' </div>',
        );
        s.ar_reward = 800;
        s.combat = 212;
      }
      text(' ');
      if (s.ar_tier1 === 1) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>MAJOR DARWIN</strong></div><br>');
          image(s.imgpath + 'ch/diff2.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' A gang of semi-professional warriors, led by the ageing, but still steadyhanded, Major Darwin, who served with the Skyguard police during the 60s and 70s. </strong>' +
            ' </div>',
        );
        s.ar_reward = 700;
        s.combat = 216;
      }
      text('  ');
    }
    text(' ');
    if (s.event === 3) {
      text('  ');
      if (s.descroll3 === 1) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>VETERAN RAIDERS</strong></div><br>');
          image(s.imgpath + 'ch/diff4.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(' Two raider captains that  ');
            if (s.descroll === 1) {
              text('were captured outside Ikaanos after a failed raid against a Kymanto shipment.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('were the only survivors after a battle against Skyguard troops.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('were captured after attacking one of the forts guarding IC borders.');
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                "are here to earn glory and money. Their participation is frowned upon by some, as they're wanted criminals, but a sizeable freebooter's holding makes their stay here strictly professional.",
              );
            }
            text(' ');
            if (s.descroll === 5) {
              text(
                'were captured after a battle against House Bellemme. Sentenced to "a thousand fights" at the arena.',
              );
            }
            html('<br><br> They carry remingtons/automatic rifles and heavy armor. ');
          });
        });
        s.ar_reward = 750;
        s.combat = 230;
      }
      text(' ');
      if (s.descroll3 === 2) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>ROGUE SPACE MARINE</strong></div><br>');
          image(s.imgpath + 'ch/diff4.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            html(
              ' An imprisoned space marine who refused to follow orders after the Haalu incident. Sentenced to "a thousand fights" at the arena. <br>' +
                '<br>',
            );
            if (s.descroll <= 3) {
              text('This bastard carries a coilgun and heavy combat armor.');
            }
            text(' ');
            if (s.descroll >= 4) {
              text('He carries the standard issue automatic rifle carbine and heavy combat armor.');
            }
            text(' ');
          });
        });
        s.ar_reward = 550;
        s.combat = 232;
      }
      text(' ');
      if (s.descroll3 === 3) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>BROTHERS OF THE GOLDEN DAWN</strong></div><br>');
          image(s.imgpath + 'ch/diff4.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' A duo of cultist monks belonging to an ultra-orthodox offshoot to the Cult of The Elder. <br><br>' +
            ' They wear reinforced leather armor and wield powerful katanas. </strong> </div>',
        );
        s.ar_reward = 600;
        s.combat = 233;
      }
      text(' ');
      if (s.descroll3 === 4) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>WELL-ARMED PUNKS</strong></div><br>');
          image(s.imgpath + 'ch/diff4.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(' Four unusually well-armed thugs  ');
            if (s.descroll === 1) {
              text('that have applied to the arena for a chance to win money and fame.');
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'that have been sentenced to an arena fight for a minor felony. If they win this bout, the group of marauders are free to go.',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text('who were sentenced to "a thousand fights" at the arena after committing a severe felony.');
            }
            text(' ');
            if (s.descroll === 4) {
              text("who're here to redeem themselves by winning glory and wealth.");
            }
            text(' ');
            if (s.descroll === 5) {
              text('were captured after a botched attack against a Skyguard supply line outside Ikaanos.');
            }
            html('<br><br> They carry rifles and heavy armor. ');
          });
        });
        s.ar_reward = 700;
        s.combat = 234;
      }
      text(' ');
      if (s.descroll3 === 5) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>DESPERADO</strong></div><br>');
          image(s.imgpath + 'ch/diff4.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(' A lonely, coilgun-wielding and heavily armored desperado ');
            if (s.descroll === 1) {
              text('who was sentenced to "a thousand fights" after committing a serious crime.');
            }
            text(' ');
            if (s.descroll === 2) {
              text("that's fighting at the arena for glory and wealth.");
            }
            text(' ');
            if (s.descroll === 3) {
              text("who's one of many semi-famous gunslingers in western Ikaanos. You've probably heard of him.");
            }
            text(' ');
            if (s.descroll === 4) {
              text("who's saving up cash for buying land property outside Ikaanos.");
            }
            text(' ');
            if (s.descroll === 5) {
              text(
                "who thinks he's the best fighter that's ever walked the streets of Ikaanos. You have a chance to prove him wrong.",
              );
            }
            text(' ');
          });
        });
        s.ar_reward = 650;
        s.combat = 235;
      }
      text('  ');
    }
    text(' ');
    if (s.event === 4) {
      text('  ');
      if (s.descroll4 === 1) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>FREEBOOTER PRISONERS</strong></div><br>');
          image(s.imgpath + 'ch/diff0.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(" Two melee-fighting freebooters who've been sentenced to the arena ");
            if (s.descroll === 1) {
              text("after raping a young nobleman's daughter.");
            }
            text(' ');
            if (s.descroll === 2) {
              text('after getting caught smuggling denaar drugs.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('after attacking a Skyguard outpost.');
            }
            text(' ');
            if (s.descroll === 4) {
              text('after murdering a respected citizen of Ikaanos.');
            }
            text(' ');
            if (s.descroll === 5) {
              text('after stealing from a Skyguard outpost.');
            }
            text(' They carry standard gladiator swords and light armor. ');
          });
        });
        s.ar_reward = 200;
        s.combat = 240;
      }
      text(' ');
      if (s.descroll4 === 2) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>ESCAPED SLAVE</strong></div><br>');
          image(s.imgpath + 'ch/diff0.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(' A somewhat combat-able slavegirl who was sentenced to the arena after ');
            if (s.descroll === 1) {
              text('biting the dick off her former master.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('killing her former master.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('running away from her former master so many times that he got sick of her.');
            }
            text(' ');
            if (s.descroll === 4) {
              text("getting caught stealing from her old master's coffers.");
            }
            text(' ');
            if (s.descroll === 5) {
              text('killing another servant in her old household.');
            }
            text(' The girl, age 20, carries a worn 9mm pistol and a heavy leather armor. ');
          });
        });
        s.ar_reward = 200;
        s.combat = 241;
      }
      text(' ');
      if (s.descroll4 === 3) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>PUNKS</strong></div><br>');
          image(s.imgpath + 'ch/diff0.png');
          html('<br>');
        });
        html(
          '<div class="padd30side"> <strong>' +
            ' A group of three famished, denaar-addicted punks that are desperate for cash. Riff-raff gangs like these are often rounded up on the streets and thrown into the meatgrinder at Crystal Hills.  <br>' +
            '<br> They carry knives, swords and padded armor. </strong> </div>',
        );
        s.ar_reward = 220;
        s.combat = 242;
      }
      text(' ');
      if (s.descroll4 === 4) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>OLD MEATBAG</strong></div><br>');
          image(s.imgpath + 'ch/diff0.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(' A veteran who has survived many fights but never climbed to a higher gladiator tier. ');
            if (s.descroll === 1) {
              text("Rumors tell you that he's here for the sport of it.");
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'Rumors say that he\'s been sentenced to "a thousand fights" – which equals a death verdict – for a long-forgotten crime.',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text("Rumors tell you that he's been here to earn some money for his impoverished grandchildren.");
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                "You've heard that he's been searching for years for that golden opportunity to score a great victory.",
              );
            }
            text(' ');
            if (s.descroll === 5) {
              text(
                "You recognize this man from long ago. You believe he's an old Skyguard soldier who got sick of the low wages.",
              );
            }
            html('<br><br> He carries a pistol and a heavy leather armor. ');
          });
        });
        s.ar_reward = 230;
        s.combat = 243;
      }
      text(' ');
      if (s.descroll4 === 5) {
        el('center', {}, () => {
          html('<div class="tex18px"><strong>CONVICT</strong></div><br>');
          image(s.imgpath + 'ch/diff0.png');
          html('<br>');
        });
        el('div', { class: 'padd30side' }, () => {
          el('strong', {}, () => {
            text(
              ' One of many grunts that make up the mass of meat bags at the arena. A somewhat combat-able man who was recently sentenced to the arena after ',
            );
            if (s.descroll === 1) {
              text('going on an unallowed raping spree, targeting primarily distinguished middle-class girls.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('killing his former employer. ');
            }
            text(' ');
            if (s.descroll === 3) {
              text('insulting a Spheremaster.');
            }
            text(' ');
            if (s.descroll === 4) {
              text('getting caught voicing his dangerous political agenda.');
            }
            text(' ');
            if (s.descroll === 5) {
              text('killing a citizen of Ikaanos.');
            }
            html('<br><br> The man carries a rifle and a leather armor. ');
          });
        });
        s.ar_reward = 220;
        s.combat = 244;
      }
      text('  ');
    }
    el('center', {}, () => {
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'tex17px' }, () => {
          html('<strong>REWARD:</strong> $');
          show(s.ar_reward, '$ar_reward');
        });
        html('<br>');
        el('div', { class: 'ulsmall' }, () => {
          link('Inspect', 'CombatRoom', () => {
            s.inarena = true;
          });
        });
      });
    });
  }
  text(' ');
  if (t.combatroom === true) {
    text(' You take a closer look at your potential arena adversary. ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    t.pausemusic = true;
    text(' ');
    if (s.combat === 200) {
      text(' ');
      s.enemy1_type = 34;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'Mr. GRIMM';
      text(' ');
      s.enemy1_weapon = 'plasma';
      text(' ');
      s.enemy1_health = 200;
      text(' ');
      s.enemy1_htype = 200;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 35;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 16;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'SPACE GUNNER';
      text(' ');
      s.enemy2_weapon = 'coil';
      text(' ');
      s.enemy2_health = 150;
      text(' ');
      s.enemy2_htype = 150;
      text(' ');
      s.enemy2_wpskill = 85;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'duraplate';
      text(' ');
      s.enemy2_soak = 36;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 16;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'SPACE GUNNER';
      text(' ');
      s.enemy3_weapon = 'coil';
      text(' ');
      s.enemy3_health = 150;
      text(' ');
      s.enemy3_htype = 150;
      text(' ');
      s.enemy3_wpskill = 90;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'combat';
      text(' ');
      s.enemy3_soak = 28;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 21;
      text(' ');
      s.enemy4_pos = 3;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 3;
      text(' ');
      s.enemy4 = 'YENNIFER';
      text(' ');
      s.enemy4_weapon = 'powerkatana';
      text(' ');
      s.enemy4_health = 75;
      text(' ');
      s.enemy4_htype = 75;
      text(' ');
      s.enemy4_wpskill = 80;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'hleather';
      text(' ');
      s.enemy4_soak = 16;
      text(' ');
      s.enemy4_sex = 'her';
      text(' ');
      s.enemy4_strength = 90;
      text(' ');
    }
    text(' ');
    if (s.combat === 201) {
      text(' ');
      s.enemy1_type = 31;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'MARIUS';
      text(' ');
      s.enemy1_weapon = 'plasma';
      text(' ');
      s.enemy1_health = 150;
      text(' ');
      s.enemy1_htype = 150;
      text(' ');
      s.enemy1_wpskill = 110;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 38;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 14;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'NOVAK';
      text(' ');
      s.enemy2_weapon = 'plasma';
      text(' ');
      s.enemy2_health = 150;
      text(' ');
      s.enemy2_htype = 150;
      text(' ');
      s.enemy2_wpskill = 95;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'duraplate';
      text(' ');
      s.enemy2_soak = 39;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 32;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'VALIANT';
      text(' ');
      s.enemy3_weapon = 'coil';
      text(' ');
      s.enemy3_health = 150;
      text(' ');
      s.enemy3_htype = 150;
      text(' ');
      s.enemy3_wpskill = 90;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'duraplate';
      text(' ');
      s.enemy3_soak = 35;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 19;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'ROGUE MARINE';
      text(' ');
      s.enemy4_weapon = 'coil';
      text(' ');
      s.enemy4_health = 100;
      text(' ');
      s.enemy4_htype = 100;
      text(' ');
      s.enemy4_wpskill = 90;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'duraplate';
      text(' ');
      s.enemy4_soak = 35;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 202) {
      text(' ');
      s.enemy1_type = 31;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'RAIDER CAPTAIN';
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
      s.enemy1_health = 250;
      text(' ');
      s.enemy1_htype = 250;
      text(' ');
      s.enemy1_wpskill = 100;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 35;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 14;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'RAIDER CAPTAIN';
      text(' ');
      s.enemy2_weapon = 'coil';
      text(' ');
      s.enemy2_health = 150;
      text(' ');
      s.enemy2_htype = 150;
      text(' ');
      s.enemy2_wpskill = 95;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'combat';
      text(' ');
      s.enemy2_soak = 30;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 32;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'RAIDER';
      text(' ');
      s.enemy3_weapon = 'rifle';
      text(' ');
      s.enemy3_health = 150;
      text(' ');
      s.enemy3_htype = 150;
      text(' ');
      s.enemy3_wpskill = 90;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'combat';
      text(' ');
      s.enemy3_soak = 22;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 19;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'RAIDER';
      text(' ');
      s.enemy4_weapon = 'automaticrifle';
      text(' ');
      s.enemy4_health = 150;
      text(' ');
      s.enemy4_htype = 150;
      text(' ');
      s.enemy4_wpskill = 90;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'combat';
      text(' ');
      s.enemy4_soak = 27;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 203) {
      text(' ');
      s.enemy1_type = 34;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'BOB AVERY';
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
      s.enemy1_health = 150;
      text(' ');
      s.enemy1_htype = 150;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 39;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 14;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'BILL AVERY';
      text(' ');
      s.enemy2_weapon = 'automaticrifle';
      text(' ');
      s.enemy2_health = 150;
      text(' ');
      s.enemy2_htype = 150;
      text(' ');
      s.enemy2_wpskill = 95;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'duraplate';
      text(' ');
      s.enemy2_soak = 35;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 204) {
      text(' ');
      s.enemy1_type = 33;
      text(' ');
      s.enemy1_pos = 3;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 3;
      text(' ');
      s.enemy1 = 'ISAMU';
      text(' ');
      s.enemy1_weapon = 'powerkatana';
      text(' ');
      s.enemy1_health = 250;
      text(' ');
      s.enemy1_htype = 250;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 120;
      text(' ');
      s.enemy1_armor = 'combat';
      text(' ');
      s.enemy1_soak = 30;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy1_strength = 125;
      text(' ');
      s.enemy2_type = 3;
      text(' ');
      s.enemy2_pos = 3;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 3;
      text(' ');
      s.enemy2 = 'SABUROU';
      text(' ');
      s.enemy2_weapon = 'powerkatana';
      text(' ');
      s.enemy2_health = 250;
      text(' ');
      s.enemy2_htype = 250;
      text(' ');
      s.enemy2_wpskill = 115;
      text(' ');
      s.enemy2_dex = 120;
      text(' ');
      s.enemy2_armor = 'combat';
      text(' ');
      s.enemy2_soak = 30;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy2_strength = 125;
      text(' ');
    }
    text(' ');
    if (s.combat === 205) {
      text(' ');
      s.enemy1_type = 18;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'GEZA';
      text(' ');
      s.enemy1_weapon = 'plasma';
      text(' ');
      s.enemy1_health = 250;
      text(' ');
      s.enemy1_htype = 250;
      text(' ');
      s.enemy1_wpskill = 110;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 43;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy1_strength = 95;
      text(' ');
    }
    text(' ');
    if (s.combat === 206) {
      text(' ');
      s.enemy1_type = 16;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'COL. THAAD';
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
      s.enemy1_health = 150;
      text(' ');
      s.enemy1_htype = 150;
      text(' ');
      s.enemy1_wpskill = 100;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 35;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 16;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'COL. ARIEN';
      text(' ');
      s.enemy2_weapon = 'coil';
      text(' ');
      s.enemy2_health = 150;
      text(' ');
      s.enemy2_htype = 150;
      text(' ');
      s.enemy2_wpskill = 95;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'duraplate';
      text(' ');
      s.enemy2_soak = 35;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 16;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'SPACE MARINE';
      text(' ');
      s.enemy3_weapon = 'coil';
      text(' ');
      s.enemy3_health = 100;
      text(' ');
      s.enemy3_htype = 100;
      text(' ');
      s.enemy3_wpskill = 84;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'combat';
      text(' ');
      s.enemy3_soak = 28;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 208) {
      text(' ');
      s.enemy1_type = 36;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'RED DRAGON';
      text(' ');
      s.enemy1_weapon = 'cybercannon';
      text(' ');
      s.enemy1_health = 200;
      text(' ');
      s.enemy1_htype = 200;
      text(' ');
      s.enemy1_wpskill = 110;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'weave';
      text(' ');
      s.enemy1_soak = 25;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 37;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'RED GUARD';
      text(' ');
      s.enemy2_weapon = 'cybercannon';
      text(' ');
      s.enemy2_health = 150;
      text(' ');
      s.enemy2_htype = 150;
      text(' ');
      s.enemy2_wpskill = 95;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'duraplate';
      text(' ');
      s.enemy2_soak = 39;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 37;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'RED GUARD';
      text(' ');
      s.enemy3_weapon = 'plasma';
      text(' ');
      s.enemy3_health = 150;
      text(' ');
      s.enemy3_htype = 150;
      text(' ');
      s.enemy3_wpskill = 100;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'duraplate';
      text(' ');
      s.enemy3_soak = 40;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 23;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'BLACK GUNNER';
      text(' ');
      s.enemy4_weapon = 'coil';
      text(' ');
      s.enemy4_health = 150;
      text(' ');
      s.enemy4_htype = 150;
      text(' ');
      s.enemy4_wpskill = 95;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'hulc';
      text(' ');
      s.enemy4_soak = 50;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
      s.enemy5_type = 23;
      text(' ');
      s.enemy5_pos = 1;
      text(' ');
      s.enemy5_state = 2;
      text(' ');
      s.enemy5_poswant = 2;
      text(' ');
      s.enemy5 = 'BLACK GUARD';
      text(' ');
      s.enemy5_weapon = 'coil';
      text(' ');
      s.enemy5_health = 150;
      text(' ');
      s.enemy5_htype = 150;
      text(' ');
      s.enemy5_wpskill = 95;
      text(' ');
      s.enemy5_dex = 90;
      text(' ');
      s.enemy5_armor = 'hulc';
      text(' ');
      s.enemy5_soak = 50;
      text(' ');
      s.enemy5_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 211) {
      text(' ');
      s.enemy1_type = 12;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'RAD FELTON';
      text(' ');
      s.enemy1_weapon = 'rifle50';
      text(' ');
      s.enemy1_health = 120;
      text(' ');
      s.enemy1_htype = 120;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'hleather';
      text(' ');
      s.enemy1_soak = 15;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 12;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'MARK FELTON';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 125;
      text(' ');
      s.enemy2_htype = 125;
      text(' ');
      s.enemy2_wpskill = 65;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'hleather';
      text(' ');
      s.enemy2_soak = 9;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 11;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 3;
      text(' ');
      s.enemy3 = 'RAIDER';
      text(' ');
      s.enemy3_weapon = 'pistol';
      text(' ');
      s.enemy3_health = 150;
      text(' ');
      s.enemy3_htype = 150;
      text(' ');
      s.enemy3_wpskill = 90;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'hleather';
      text(' ');
      s.enemy3_soak = 14;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 34;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'FELTON JR.';
      text(' ');
      s.enemy4_weapon = 'automaticrifle';
      text(' ');
      s.enemy4_health = 100;
      text(' ');
      s.enemy4_htype = 100;
      text(' ');
      s.enemy4_wpskill = 50;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'hleather';
      text(' ');
      s.enemy4_soak = 14;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 212) {
      text(' ');
      s.enemy1_type = 38;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'LARA';
      text(' ');
      s.enemy1_weapon = 'rifle50';
      text(' ');
      s.enemy1_health = 105;
      text(' ');
      s.enemy1_htype = 105;
      text(' ');
      s.enemy1_wpskill = 80;
      text(' ');
      s.enemy1_dex = 70;
      text(' ');
      s.enemy1_armor = 'combat';
      text(' ');
      s.enemy1_soak = 25;
      text(' ');
      s.enemy1_sex = 'her';
      text(' ');
      s.enemy2_type = 38;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'OLIVIA';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 105;
      text(' ');
      s.enemy2_htype = 105;
      text(' ');
      s.enemy2_wpskill = 65;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'hleather';
      text(' ');
      s.enemy2_soak = 15;
      text(' ');
      s.enemy2_sex = 'her';
      text(' ');
      s.enemy3_type = 22;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 3;
      text(' ');
      s.enemy3 = 'FAY';
      text(' ');
      s.enemy3_weapon = 'pistol';
      text(' ');
      s.enemy3_health = 90;
      text(' ');
      s.enemy3_htype = 90;
      text(' ');
      s.enemy3_wpskill = 70;
      text(' ');
      s.enemy3_dex = 80;
      text(' ');
      s.enemy3_armor = 'hleather';
      text(' ');
      s.enemy3_soak = 14;
      text(' ');
      s.enemy3_sex = 'her';
      text(' ');
      s.enemy4_type = 22;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'JESSIE';
      text(' ');
      s.enemy4_weapon = 'r55';
      text(' ');
      s.enemy4_health = 80;
      text(' ');
      s.enemy4_htype = 80;
      text(' ');
      s.enemy4_wpskill = 70;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'hleather';
      text(' ');
      s.enemy4_soak = 14;
      text(' ');
      s.enemy4_sex = 'her';
      text(' ');
    }
    text(' ');
    if (s.combat === 213) {
      text(' ');
      s.enemy1_type = 25;
      text(' ');
      s.enemy1_pos = 3;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 3;
      text(' ');
      s.enemy1 = 'KARATE MASTER';
      text(' ');
      s.enemy1_weapon = 'fists';
      text(' ');
      s.enemy1_health = 100;
      text(' ');
      s.enemy1_htype = 100;
      text(' ');
      s.enemy1_wpskill = 95;
      text(' ');
      s.enemy1_dex = 100;
      text(' ');
      s.enemy1_armor = 'padded';
      text(' ');
      s.enemy1_soak = 3;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy1_strength = 120;
      text(' ');
      s.enemy2_type = 26;
      text(' ');
      s.enemy2_pos = 3;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 3;
      text(' ');
      s.enemy2 = 'KARATE MASTER';
      text(' ');
      s.enemy2_weapon = 'fists';
      text(' ');
      s.enemy2_health = 150;
      text(' ');
      s.enemy2_htype = 150;
      text(' ');
      s.enemy2_wpskill = 100;
      text(' ');
      s.enemy2_dex = 90;
      text(' ');
      s.enemy2_armor = 'padded';
      text(' ');
      s.enemy2_soak = 3;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy2_strength = 80;
      text(' ');
      s.enemy3_type = 27;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 3;
      text(' ');
      s.enemy3 = 'BRAWLER';
      text(' ');
      s.enemy3_weapon = 'fists';
      text(' ');
      s.enemy3_health = 100;
      text(' ');
      s.enemy3_htype = 100;
      text(' ');
      s.enemy3_wpskill = 90;
      text(' ');
      s.enemy3_dex = 80;
      text(' ');
      s.enemy3_armor = 'padded';
      text(' ');
      s.enemy3_soak = 3;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy3_strength = 80;
      text(' ');
      s.enemy4_type = 27;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 3;
      text(' ');
      s.enemy4 = 'BRAWLER';
      text(' ');
      s.enemy4_weapon = 'fists';
      text(' ');
      s.enemy4_health = 100;
      text(' ');
      s.enemy4_htype = 100;
      text(' ');
      s.enemy4_wpskill = 80;
      text(' ');
      s.enemy4_dex = 70;
      text(' ');
      s.enemy4_armor = 'padded';
      text(' ');
      s.enemy4_soak = 3;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 214) {
      text(' ');
      s.enemy1_type = 31;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'HANUMAN';
      text(' ');
      s.enemy1_weapon = 'automaticrifle';
      text(' ');
      s.enemy1_health = 150;
      text(' ');
      s.enemy1_htype = 150;
      text(' ');
      s.enemy1_wpskill = 80;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'combat';
      text(' ');
      s.enemy1_soak = 22;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 12;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'DANIEL';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 100;
      text(' ');
      s.enemy2_htype = 100;
      text(' ');
      s.enemy2_wpskill = 74;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'hleather';
      text(' ');
      s.enemy2_soak = 15;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 12;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'RIFLEMAN';
      text(' ');
      s.enemy3_weapon = 'rifle';
      text(' ');
      s.enemy3_health = 100;
      text(' ');
      s.enemy3_htype = 100;
      text(' ');
      s.enemy3_wpskill = 90;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'combat';
      text(' ');
      s.enemy3_soak = 18;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 11;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'GUNSLINGER';
      text(' ');
      s.enemy4_weapon = 'pistol';
      text(' ');
      s.enemy4_health = 100;
      text(' ');
      s.enemy4_htype = 100;
      text(' ');
      s.enemy4_wpskill = 90;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'leather';
      text(' ');
      s.enemy4_soak = 10;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
      s.enemy4_strength = 70;
      text(' ');
    }
    text(' ');
    if (s.combat === 215) {
      text(' ');
      s.enemy1_type = 12;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'SVEN GRYM';
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
      s.enemy1_health = 150;
      text(' ');
      s.enemy1_htype = 150;
      text(' ');
      s.enemy1_wpskill = 70;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'hleather';
      text(' ');
      s.enemy1_soak = 15;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 12;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'HELLRAISER';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 75;
      text(' ');
      s.enemy2_htype = 75;
      text(' ');
      s.enemy2_wpskill = 85;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'leather';
      text(' ');
      s.enemy2_soak = 9;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 12;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'RIFLEMAN';
      text(' ');
      s.enemy3_weapon = 'rifle';
      text(' ');
      s.enemy3_health = 100;
      text(' ');
      s.enemy3_htype = 100;
      text(' ');
      s.enemy3_wpskill = 70;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'hleather';
      text(' ');
      s.enemy3_soak = 14;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 34;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'ONE-EYE';
      text(' ');
      s.enemy4_weapon = 'automaticrifle';
      text(' ');
      s.enemy4_health = 75;
      text(' ');
      s.enemy4_htype = 75;
      text(' ');
      s.enemy4_wpskill = 30;
      text(' ');
      s.enemy4_dex = 50;
      text(' ');
      s.enemy4_armor = 'hleather';
      text(' ');
      s.enemy4_soak = 14;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 216) {
      text(' ');
      s.enemy1_type = 31;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'MAJOR DARWIN';
      text(' ');
      s.enemy1_weapon = 'rifle';
      text(' ');
      s.enemy1_health = 100;
      text(' ');
      s.enemy1_htype = 100;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'combat';
      text(' ');
      s.enemy1_soak = 23;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 12;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'RIFLEMAN';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 75;
      text(' ');
      s.enemy2_htype = 75;
      text(' ');
      s.enemy2_wpskill = 85;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'hleather';
      text(' ');
      s.enemy2_soak = 9;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 12;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'RIFLEMAN';
      text(' ');
      s.enemy3_weapon = 'rifle';
      text(' ');
      s.enemy3_health = 75;
      text(' ');
      s.enemy3_htype = 75;
      text(' ');
      s.enemy3_wpskill = 70;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'hleather';
      text(' ');
      s.enemy3_soak = 14;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 14;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'DICKIE';
      text(' ');
      s.enemy4_weapon = 'automaticrifle';
      text(' ');
      s.enemy4_health = 150;
      text(' ');
      s.enemy4_htype = 150;
      text(' ');
      s.enemy4_wpskill = 80;
      text(' ');
      s.enemy4_dex = 50;
      text(' ');
      s.enemy4_armor = 'hleather';
      text(' ');
      s.enemy4_soak = 14;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 217) {
      text(' ');
      s.enemy1_type = 31;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'THE CAPTAIN';
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
      s.enemy1_health = 100;
      text(' ');
      s.enemy1_htype = 100;
      text(' ');
      s.enemy1_wpskill = 84;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 35;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 15;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'ELITE SOLDIER';
      text(' ');
      s.enemy2_weapon = 'automaticrifle';
      text(' ');
      s.enemy2_health = 100;
      text(' ');
      s.enemy2_htype = 100;
      text(' ');
      s.enemy2_wpskill = 85;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'combat';
      text(' ');
      s.enemy2_soak = 22;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 15;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'ELITE SOLDIER';
      text(' ');
      s.enemy3_weapon = 'automaticrifle';
      text(' ');
      s.enemy3_health = 100;
      text(' ');
      s.enemy3_htype = 100;
      text(' ');
      s.enemy3_wpskill = 70;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'combat';
      text(' ');
      s.enemy3_soak = 22;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 15;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'ELITE SOLDIER';
      text(' ');
      s.enemy4_weapon = 'automaticrifle';
      text(' ');
      s.enemy4_health = 100;
      text(' ');
      s.enemy4_htype = 100;
      text(' ');
      s.enemy4_wpskill = 80;
      text(' ');
      s.enemy4_dex = 50;
      text(' ');
      s.enemy4_armor = 'combat';
      text(' ');
      s.enemy4_soak = 22;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 218) {
      text(' ');
      s.enemy1_type = 18;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'FRIDA BELL';
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
      s.enemy1_health = 100;
      text(' ');
      s.enemy1_htype = 100;
      text(' ');
      s.enemy1_wpskill = 84;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 42;
      text(' ');
      s.enemy1_sex = 'her';
      text(' ');
      s.enemy2_type = 18;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'LARA ELLIS';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 100;
      text(' ');
      s.enemy2_htype = 100;
      text(' ');
      s.enemy2_wpskill = 84;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'duraplate';
      text(' ');
      s.enemy2_soak = 42;
      text(' ');
      s.enemy2_sex = 'her';
      text(' ');
      s.enemy3_type = 18;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'SARAH LAO';
      text(' ');
      s.enemy3_weapon = 'automaticrifle';
      text(' ');
      s.enemy3_health = 75;
      text(' ');
      s.enemy3_htype = 75;
      text(' ');
      s.enemy3_wpskill = 70;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'duraplate';
      text(' ');
      s.enemy3_soak = 42;
      text(' ');
      s.enemy3_sex = 'her';
      text(' ');
    }
    text(' ');
    if (s.combat === 230) {
      text(' ');
      s.enemy1_type = 14;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'RAIDER CAPTAIN';
      text(' ');
      s.enemy1_weapon = 'automaticrifle';
      text(' ');
      s.enemy1_health = 100;
      text(' ');
      s.enemy1_htype = 100;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'duraplate';
      text(' ');
      s.enemy1_soak = 35;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 12;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'RAIDER CAPTAIN';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 100;
      text(' ');
      s.enemy2_htype = 100;
      text(' ');
      s.enemy2_wpskill = 75;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'duraplate';
      text(' ');
      s.enemy2_soak = 35;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 232) {
      text(' ');
      s.enemy1_type = 16;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'SPACE MARINE';
      text(' ');
      if (s.descroll >= 4) {
        s.enemy1_weapon = 'automaticrifle';
        text(' ');
      } else {
        s.enemy1_weapon = 'coil';
      }
      text(' ');
      s.enemy1_health = 150;
      text(' ');
      s.enemy1_htype = 150;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'combat';
      text(' ');
      s.enemy1_soak = 28;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 233) {
      text(' ');
      s.enemy1_type = 3;
      text(' ');
      s.enemy1_pos = 3;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 3;
      text(' ');
      s.enemy1 = 'CULTIST MONK';
      text(' ');
      s.enemy1_weapon = 'powerkatana';
      text(' ');
      s.enemy1_health = 100;
      text(' ');
      s.enemy1_htype = 100;
      text(' ');
      s.enemy1_wpskill = 90;
      text(' ');
      s.enemy1_dex = 90;
      text(' ');
      s.enemy1_armor = 'leather';
      text(' ');
      s.enemy1_soak = 11;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy1_strength = 90;
      text(' ');
      s.enemy2_type = 3;
      text(' ');
      s.enemy2_pos = 3;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 3;
      text(' ');
      s.enemy2 = 'CULTIST MONK';
      text(' ');
      s.enemy2_weapon = 'powerkatana';
      text(' ');
      s.enemy2_health = 100;
      text(' ');
      s.enemy2_htype = 100;
      text(' ');
      s.enemy2_wpskill = 85;
      text(' ');
      s.enemy2_dex = 90;
      text(' ');
      s.enemy2_armor = 'leather';
      text(' ');
      s.enemy2_soak = 11;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy2_strength = 90;
      text(' ');
    }
    text(' ');
    if (s.combat === 234) {
      text(' ');
      s.enemy1_type = 12;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'THUG';
      text(' ');
      s.enemy1_weapon = 'rifle';
      text(' ');
      s.enemy1_health = 75;
      text(' ');
      s.enemy1_htype = 75;
      text(' ');
      s.enemy1_wpskill = 80;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'hleather';
      text(' ');
      s.enemy1_soak = 15;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 15;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 2;
      text(' ');
      s.enemy2 = 'THUG';
      text(' ');
      s.enemy2_weapon = 'rifle';
      text(' ');
      s.enemy2_health = 75;
      text(' ');
      s.enemy2_htype = 75;
      text(' ');
      s.enemy2_wpskill = 85;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'combat';
      text(' ');
      s.enemy2_soak = 21;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 12;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3 = 'THUG';
      text(' ');
      s.enemy3_weapon = 'rifle';
      text(' ');
      s.enemy3_health = 100;
      text(' ');
      s.enemy3_htype = 100;
      text(' ');
      s.enemy3_wpskill = 70;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'leather';
      text(' ');
      s.enemy3_soak = 10;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
      s.enemy4_type = 11;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 3;
      text(' ');
      s.enemy4 = 'THUG';
      text(' ');
      s.enemy4_weapon = 'pistol';
      text(' ');
      s.enemy4_health = 75;
      text(' ');
      s.enemy4_htype = 75;
      text(' ');
      s.enemy4_wpskill = 90;
      text(' ');
      s.enemy4_dex = 90;
      text(' ');
      s.enemy4_armor = 'hleather';
      text(' ');
      s.enemy4_soak = 14;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
      s.enemy4_strength = 70;
      text(' ');
    }
    text(' ');
    if (s.combat === 235) {
      text(' ');
      s.enemy1_type = 14;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'ELITE SOLDIER';
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
      s.enemy1_health = 150;
      text(' ');
      s.enemy1_htype = 150;
      text(' ');
      s.enemy1_wpskill = 95;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'combat';
      text(' ');
      s.enemy1_soak = 29;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 240) {
      text(' ');
      s.enemy1_type = 1;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 3;
      text(' ');
      s.enemy1 = 'FREEBOOTER';
      text(' ');
      s.enemy1_weapon = 'sword';
      text(' ');
      s.enemy1_health = 75;
      text(' ');
      s.enemy1_htype = 75;
      text(' ');
      s.enemy1_wpskill = 60;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'leather';
      text(' ');
      s.enemy1_soak = 9;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 1;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 3;
      text(' ');
      s.enemy2 = 'PUNK';
      text(' ');
      s.enemy2_weapon = 'sword';
      text(' ');
      s.enemy2_health = 50;
      text(' ');
      s.enemy2_htype = 50;
      text(' ');
      s.enemy2_wpskill = 45;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'padded';
      text(' ');
      s.enemy2_soak = 3;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 241) {
      text(' ');
      s.enemy1_type = 22;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 3;
      text(' ');
      s.enemy1 = 'ESCAPED SLAVE';
      text(' ');
      s.enemy1_weapon = 'pistol';
      text(' ');
      s.enemy1_health = 75;
      text(' ');
      s.enemy1_htype = 75;
      text(' ');
      s.enemy1_wpskill = 50;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'hleather';
      text(' ');
      s.enemy1_soak = 13;
      text(' ');
      s.enemy1_sex = 'her';
      text(' ');
    }
    text(' ');
    if (s.combat === 242) {
      text(' ');
      s.enemy1_type = 2;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 3;
      text(' ');
      s.enemy1 = 'PUNK';
      text(' ');
      s.enemy1_weapon = 'knife';
      text(' ');
      s.enemy1_health = 75;
      text(' ');
      s.enemy1_htype = 75;
      text(' ');
      s.enemy1_wpskill = 60;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'padded';
      text(' ');
      s.enemy1_soak = 3;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
      s.enemy2_type = 4;
      text(' ');
      s.enemy2_pos = 1;
      text(' ');
      s.enemy2_state = 2;
      text(' ');
      s.enemy2_poswant = 3;
      text(' ');
      s.enemy2 = 'PUNK';
      text(' ');
      s.enemy2_weapon = 'sword';
      text(' ');
      s.enemy2_health = 50;
      text(' ');
      s.enemy2_htype = 50;
      text(' ');
      s.enemy2_wpskill = 45;
      text(' ');
      s.enemy2_dex = 60;
      text(' ');
      s.enemy2_armor = 'padded';
      text(' ');
      s.enemy2_soak = 3;
      text(' ');
      s.enemy2_sex = 'him';
      text(' ');
      s.enemy3_type = 2;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 3;
      text(' ');
      s.enemy3 = 'PUNK';
      text(' ');
      s.enemy3_weapon = 'knife';
      text(' ');
      s.enemy3_health = 50;
      text(' ');
      s.enemy3_htype = 50;
      text(' ');
      s.enemy3_wpskill = 45;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'padded';
      text(' ');
      s.enemy3_soak = 3;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 243) {
      text(' ');
      s.enemy1_type = 11;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'MEATBAG';
      text(' ');
      s.enemy1_weapon = 'pistol';
      text(' ');
      s.enemy1_health = 75;
      text(' ');
      s.enemy1_htype = 75;
      text(' ');
      s.enemy1_wpskill = 70;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'hleather';
      text(' ');
      s.enemy1_soak = 15;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
    }
    text(' ');
    if (s.combat === 244) {
      text(' ');
      s.enemy1_type = 12;
      text(' ');
      s.enemy1_pos = 1;
      text(' ');
      s.enemy1_state = 2;
      text(' ');
      s.enemy1_poswant = 2;
      text(' ');
      s.enemy1 = 'CONVICT';
      text(' ');
      s.enemy1_weapon = 'rifle';
      text(' ');
      s.enemy1_health = 100;
      text(' ');
      s.enemy1_htype = 100;
      text(' ');
      s.enemy1_wpskill = 70;
      text(' ');
      s.enemy1_dex = 60;
      text(' ');
      s.enemy1_armor = 'leather';
      text(' ');
      s.enemy1_soak = 10;
      text(' ');
      s.enemy1_sex = 'him';
      text(' ');
    }
    text(' ');
  }
}
