// Migrated from Twine passage "PlantText" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'PlantText', tags: ['nobr'] };

export default function p_PlantText() {
  text(' ');
  if (s.action2 === false) {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll4 = random(1, 4);
    text(' ');
    if (s.action === 1) {
      text(' ');
      if (s.credit <= 40) {
        s.workroll -= 1;
      }
      text(' ');
      if (s.mastercharm <= 20) {
        s.workroll -= 1;
      }
      text(' ');
      if (s.manipulate >= 80) {
        s.workroll += 1;
      }
      text(' ');
      if (s.workroll <= 0) {
        text(' ');
        if (s.credit <= 30) {
          s.descroll -= 2;
        }
        text(' ');
        if (s.credit >= 70) {
          s.descroll += 1;
        }
        text(' ');
        if (s.credit >= 150) {
          s.descroll += 1;
        }
        text(' ');
        if (s.credit >= 1000) {
          s.descroll += 5;
        }
        html(' The foreman, <em>James FitzRichard</em>, shakes his head when you ask him for work.<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll <= 1) {
            text('Sorry, we’re filled up. We don’t have anything, not even for grimy trash bins like you.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('We’re low on orders so the plant’s runnin’ on just a few lines today. No spots open. ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Sorry, you’re out of luck. We don’t need any more hands today. ');
          }
          text(' ');
          if (s.descroll >= 4) {
            text("We don’t need any more hands right now. You could try again tomorrow if yor' interested.");
          }
          text(' ');
          if (s.descroll >= 10) {
            text("And there's just monkeys workin' here anyway. To be honest, this is not a place for a guy like you!");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.workroll >= 1) {
        text(' ');
        s.write = true;
        html(' The foreman, <em>James FitzRichard</em>, offers you a shift at  ');
        if (s.workroll === 1) {
          text('the chemical processing plant. ');
          t.where = 'CPP';
          text(' ');
          t.theft = 'None';
          t.risk = 'Very high!';
          text('  ');
        }
        text(' ');
        if (s.workroll === 2) {
          text('the munitions band. ');
          t.where = 'Munitions';
          text(' ');
          t.theft = 'Good';
          text(' ');
          t.risk = 'Medium';
          text('   ');
        }
        text(' ');
        if (s.workroll === 3) {
          text('the concrete plant. ');
          t.where = 'The Sludge';
          text(' ');
          t.theft = 'None';
          text(' ');
          t.risk = 'High';
          text('   ');
        }
        text(' ');
        if (s.workroll >= 4) {
          text('the great assembly lines in the main hall. ');
          t.where = 'Assembly Line';
          text(' ');
          t.theft = 'Good';
          text(' ');
          t.risk = 'Low';
          text('   ');
        }
        html('<br><br><strong>James: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text("You’re the last man in. Better hurry. It's startin' in a few minutes!");
          }
          text(' ');
          if (s.descroll === 2) {
            text("You're lucky you made it. I only have a few slots left before the shift's full.");
          }
          text(' ');
          if (s.descroll === 3) {
            text("Get your ass inside. Now. We're startin' in a few minutes!");
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "Hurry the fuck up! In here, I'm your master, and you do as I say. Okay? We've been havin' some trouble lately and I won't tolerate any sloppiness. Understood?",
            );
          }
          text(' ');
          if (s.descroll === 5) {
            text("Alright, you're almost the last one in. Hurry up, and get in line. Now!");
          }
          text(' ');
        });
        el('div', { class: 'storybottom' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft' }, () => {
              el('div', { class: 'introchofilled lefttex' }, () => {
                html(
                  '<div class="tex6px"><br></div><center><strong>SHIFT DETAILS</strong> </center>' +
                    '<div class="vsmalltex"><hr color="black"></div><div class="tex6px"><br></div><strong>' +
                    'Assignment: </strong> ',
                );
                show(t.where, '_where');
                html('<br><strong>Expected pay:</strong> ');
                if (s.workroll === 1) {
                  text('$130');
                } else {
                  text('$45');
                }
                html('<br><strong>Theft chance:</strong> ');
                show(t.theft, '_theft');
                html('<br><strong>Risk:</strong> ');
                if (s.workroll !== 1 && s.workroll !== 3) {
                  show(t.risk, '_risk');
                } else {
                  el('div', { class: 'red' }, () => {
                    show(t.risk, '_risk');
                  });
                }
              });
            });
            el('div', { class: 'vendorright' }, () => {
              el('strong', {}, () => {
                el('em', {}, () => {
                  text(' ');
                  if (s.workroll === 1) {
                    html(
                      '<br>' +
                        'NOTE! Taking a shift at the chemical processing plant is a high-risk assignment that might cause permanent injures. ',
                    );
                  }
                  text(' ');
                });
              });
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' You’re ready to begin your shift. ');
    }
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    if (s.action3 === true) {
      text(' ');
      s.descroll2 = random(1, 5);
      text(' ');
      if (s.workroll === 1) {
        text(' ');
        if (s.action === 3) {
          text(' ');
          if (s.descroll2 === 1) {
            html(
              " The foreman summons you to a hazardous part in the chemical plant where he asks you to assist in manufacturing strong detergents. You have no other option than to place yourself at the caustic baths and begin today's shift. <br>" +
                '<br>' +
                'After a few hours, you feel dangerously dizzy and notice black spots in your field of vision. <br>' +
                '<br><b><em>Your Health has decreased! (-5)</em></b> ',
            );
            s.masterhealth -= 5;
            text(' ');
            if (s.masterhealth <= 0) {
              s.masterhealth = 1;
            }
            text('  ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              ' You start today’s shift inside the bleach plant, where you have to wear an old gas mask to avoid getting your face corroded by the toxic fumes. It’s hard and dangerous work, causing a sore throat and a flower of red rashes on your back, despite the heavy rubber coat and supposedly new filter in your mask.<br>' +
                "<br> You'll survive the allergic reactions, but the two-hour session greatly depletes your <b>" +
                'STAMINA</b>. ',
            );
            s.stampoints -= 2;
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              " You're fortunate, as today’s shift starts inside a less dangerous part of the chemical plant – a spacious room where three engineers use hooks to galvanize large metal objects. <br>" +
                '<br>' +
                'You’re careful not to trip into the unprotected acid baths, but the two-hour session takes a heavy toll on your <b>' +
                'Stamina Points</b>.  ',
            );
            s.stampoints -= 1;
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              ' Today, you’re really unlucky, as you have to start the shift by toiling away inside ammonium-filled chambers where the plant produces fertilizers. Despite a rubber mask and protective equipment, the acrid smell of ammonia fills your nostrils and takes a heavy toll on your body during the hours spent at the workstation. <br>' +
                '<br><b><em>Your HEALTH (-3), and your maximum STAMINA (-1) has decreased!</em></b> ',
            );
            s.masterhealth -= 3;
            if (s.masterhealth <= 0) {
              s.masterhealth = 1;
            }
            text(' ');
            s.stampoints -= 1;
            s.masterstamina -= 1;
            text(' ');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              'After chugging a cup of factory coffee, you start the morning by lifting heavy bags of chemical binders and processing materials on a cart that ships the goods to various workstations in the building. <br>' +
                '<br>',
            );
            if (s.descroll4 <= 3) {
              html(" It's tedious and exhausting, causing an early drop in <strong>Stamina points</strong> (-1). ");
              if (s.descroll4 === 1 && s.masterstrength <= 64) {
                html("However, it's also a good workout, increasing your <strong>STRENGTH (+1)</strong>!");
                s.masterstrength += 1;
              }
              text(' ');
              s.stampoints -= 1;
              text(' ');
            } else {
              html(
                " Unfortunately, you're involved in a minor accident when a tear in one of the bags showers your lower body with caustic salts. You lose 5 <strong>" +
                  'Health</strong> points!  ',
              );
              s.masterhealth -= 5;
              if (s.masterhealth <= 0) {
                s.masterhealth = 2;
              }
              text(' ');
            }
            text('  ');
          }
          html(
            '<br><br><b><em>' +
              "It's not possible to execute theft or socializing attempts while working with chemical processing.</em>" +
              '</b> ',
          );
        }
        text(' ');
        if (s.action === 4) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "After a short break, you continue your labor inside the fertilizer chambers by lifting heavy bags of ammonium nitrate and pile them on a horse-drawn cart that's going off-city. ",
            );
            s.stampoints -= 1;
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              " Your tedious work continues inside the bleach plant, where the foreman orders you to fill twelve 2000-gallon baths with strong peroxide and chlorine. It's as close to hell as you'll get – and you become noticeably dizzy after a few hours. <br>" +
                '<br> The labor takes a heavy toll on your body. <br><br><b><em>Your Health has decreased! (-7)</em>' +
                '</b> ',
            );
            s.masterhealth -= 7;
            if (s.masterhealth <= 0) {
              s.masterhealth = 1;
            }
            text(' ');
            s.stampoints -= 2;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' Mid-way through your workday, you’re tasked with an appreciative session of outside labor when the foreman orders you and half a dozen others to manually carry 300 bags of ammonium nitrate into the fertilizer chambers. ',
            );
            if (s.masterstamina <= 99) {
              html(
                '<br><br> The task is perfect for your <b>STAMINA</b>, which permanently increases with one point! ',
              );
              s.masterstamina += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              ' Your lungs fill up with noxious vapors after the foreman tasks you and six other workers with an assignment inside the combustion chambers. Using limited protective equipment, the small team of unfortunate men need to mix 200 pounds of nitrocellulose before carting it up to the operators at the munitions band.<br>' +
                '<br> The toxicity takes a heavy toll on your lungs, which permanently lowers your <b>STAMINA</b>' +
                ' (-2).  ',
            );
            s.masterstamina -= 2;
            if (s.masterstamina <= 0) {
              s.masterstamina = 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              'Right before lunch, the foreman tasks you with helping out a small team of grunts that occupy themselves with clearing out leftover chemicals and oozing piles of unknown substances. <br>' +
                '<br>' +
                "It's boring, but your protective gear is adequate enough so that you don’t risk getting your eyes dissolved or your lungs filled with blood.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action === 5) {
          text(' ');
          s.descroll3 = random(1, 4);
          text(' ');
          s.descroll4 = random(1, 3);
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'Your last task for today involves helping master chemists inside the petrochemical plant, where you’re ordered to ',
            );
            if (s.descroll3 === 1) {
              text('carefully fill a couple of hundred vials with xylene.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('help in the manufacture of raw plastics.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('assist with the process of oil refinery.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                'assist with general chores – including serving coffee, running for lab equipment, pressing buttons, and swiping floors.',
              );
            }
            html(
              '<br><br>' +
                ' The work is rather boring, but not exhausting. Since you’re working together with skilled and valuable personnel, safety measures are also pristine. ',
            );
            if (s.descroll4 === 2 && s.medicine <= 39) {
              html(
                '<br><br>' +
                  'You absorb some valuable knowledge about chemistry during the shift, which has increased your <b>' +
                  'Medicine skill (+1)!</b>',
              );
              s.medicine += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              " Today's last task includes lifting bags of raw plastics into the petrochemical plant, where a churning oven turns the mass into other synthetic materials. It's heavy and tedious work, but you're (thankfully) far away from caustic baths and dangerous fumes. ",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' As dusk settles, the yawning foreman tasks you with mixing large water baths of sodium hydroxide before adding wood chips in the process of producing paper. It’s both tedious and dangerous work. ',
            );
            if (s.descroll4 === 3) {
              html(
                '<br><br>' +
                  ' Unfortunately, you’re involved in an accident, when someone unintentionally releases a bag of wood chips down into one of the baths, splattering your inadequate protective gear with caustic water. Your <b>' +
                  'Health</b>' +
                  ' is decreased by 4, and the corrosive water leaves a series of red rashes on your body <strong>' +
                  '(BEAUTY: -2)</strong>.',
              );
              s.masterhealth -= 4;
              if (s.masterhealth <= 0) {
                s.masterhealth = 1;
              }
              s.masterbeauty -= 2;
            }
            text('  ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              ' As your last assignment for today, the foreman orders you to assist with ethene production – one of the chemicals used as a coolant for the many fusion reactors that supply Ikaanos with electrical power. <br>' +
                '<br>' +
                " It's an easy job. But also dull. You just sit on a hard wooden chair inside a rundown control chamber for two hours, pressing buttons on a set interval of minutes. ",
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              'The dreariness is killing you, and the fact that you need to endure the last three hours inside "Hell\'s anus" doesn’t make the situation better. The stench of hydrogen sulfide seeps into your inadequate protective gear as you mix it together with various metals – a step in the production of paper. <br>' +
                '<br> The shift causes your <strong>Health</strong> to drop by five points! ',
            );
            s.masterhealth -= 5;
            if (s.masterhealth <= 0) {
              s.masterhealth = 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.stampoints -= 2;
        text(' ');
      }
      text(' ');
      if (s.workroll === 2) {
        text(' ');
        if (s.action === 3) {
          text(' ');
          if (s.descroll2 === 1) {
            html(
              'You’re assigned to a workstation with five other men, in one of the corners inside the munition’s hall.<br>' +
                '<br>' +
                'The station is perfect for theft attempts due to its secluded position and will give you a slight bonus if you choose to have a go at stealing materials during your shift. ',
            );
            s.action10 = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'Unfortunately, you’re assigned to a workstation close to the foreman’s seat, making all theft attempts considerably harder.',
            );
            s.action12 = true;
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              'You’re assigned to a workstation close to the powder drop, which constantly spits out clouds of irritant dust. This takes a temporary toll on your <strong>' +
                'Stamina point</strong> pool during the work shift.',
            );
            s.stampoints -= 1;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'Today’s shift has the potential to become a cheerful experience, since you’re assigned to work with a couple of old acquaintances. This will give you a bonus to all socializing attempts for the rest of the day. ',
            );
            s.action9 = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              "You're able to empty a cup of factory coffee before the foreman assigns you to <em>central line</em>" +
                ', in the middle of the great munition’s hall.  <br><br>' +
                " Central line offers high paced work that can either train or break a worker's body. <br><br>",
            );
            if (s.descroll4 <= 2 && s.masterdex <= 89 && s.mctraitmountain !== 100) {
              html(
                "You feel like it's your day today, causing a small increase to your <strong>DEXTERITY (+1)</strong>" +
                  ' attribute! ',
              );
              s.masterdex += 1;
              text(' ');
            } else if (s.mctraitmountain >= 100) {
              html(
                " The assembly factory's toughest job is no match for your enormous stature, however. The show of strongmanship even earns you a small boost in <strong>" +
                  'Influence (+10)</strong>! ',
              );
              s.credit += 10;
              text('  ');
            } else {
              html(
                " It's not your day today – the tediousness causes a significant drop in <strong>" +
                  'Stamina points (-2)</strong>!',
              );
              s.stampoints -= 2;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 4) {
          text(' ');
          if (s.descroll2 === 1) {
            html(
              ' Following a short lunch break, you continue your monotonous work, sighing over the feeling of growing numbness in your fingers after having hammered hundreds of bullets into their cases. <br>' +
                '<br>' +
                " The adventurous world outside calls on you, but you're stuck here, like a prisoner, doing work for wealthy plant owners that care nothing for guys on the floor. This negative mindset takes a permanent toll on your <b>" +
                'WILLPOWER! (-1)!</b> ',
            );
            s.masterwill -= 1;
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              ' The tediousness continues, and the factory clock seems to move suspiciously slow as you glance at it every other minute. Runners are always dropping off new boxes of brass cases, ready to be filled with gunpowder, making you unable to appreciate just one minute’s break from the grinding work. ',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              ' The numbness from hammering bullets into their cases is growing steadily, and not even a short lunch break can ease the pain you know you’ll feel for days after finishing your shift. <br>' +
                '<br><b><em>Your <b>DEXTERITY</b> has permanently decreased by a small degree! (-1)</em></b>',
            );
            s.masterdex -= 1;
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'While tediously filling cases with gunpowder, you’re awoken from your mesmerizing boredom when an accident occurs at another workstation. The attention caused by the scene makes all theft attempts easier, but just for now!',
            );
            s.action8 = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              "There's a lot of talk about ranged weapons, firing mechanisms, and gun use among your coworkers. As you continue hammering bullets into their cases, a few words here and there might benefit your <strong>" +
                'Ranged weapon skill</strong>. <br><br>',
            );
            if (s.descroll4 <= 2 || s.ranged >= 50) {
              text('Unfortunately, you don’t procure enough information to raise your skill right now. ');
            } else {
              html(
                ' You overhear some information that you process and transform into real knowledge!  <br><br>' +
                  ' Your <strong>Ranged weapon skill (+1)</strong> has increased! ',
              );
              s.ranged += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 5) {
          text(' ');
          s.action8 = false;
          text(' ');
          if (s.descroll2 === 1) {
            html(
              'You can’t feel your fingers anymore due to an agonizing numbness, but the hours are finally coming to an end as you nudge the last bullets into their magazines. <br>' +
                '<br>' +
                " The late hours add at least some cheerfulness to your coworkers, creating a perfect atmosphere to socialize and talk about what'll happen after work. Furry's tavern? Melrose bar? Hitting the bed? ",
            );
            s.action9 = true;
            html('<br><br><strong><em>All socializing attempts receive a bonus!</em></strong>  ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              'Fortunately, the foreman assigns your workstation to magazine manufacture during the final hours of the shift, giving at least some variety to today’s earlier tediousness. <br>' +
                '<br>',
            );
            if (s.avatars >= 1) {
              html(
                " While finishing the last round of boxes, your coworkers talk about what'll happen tonight after the shift is over. You're able to mention that you're a slaveowner, causing a flood of questions and appreciative comments. This increases your <strong>" +
                  'Influence</strong> by a small degree! ',
              );
              s.credit += 5;
              text(' ');
            } else {
              html(
                " It's common to detect defective cases during this stage of production, and it's perfectly okay to take what's left as a <em>" +
                  "worker's bonus</em>" +
                  ". You'll be able to sell the scrap metal on the market, or use it while crafting other materials. ",
              );
              show(s.descroll4, '$descroll4');
              html(' units of <strong>Merchandise</strong> added to inventory!');
              s.swag += s.descroll4;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'During the last hours of today’s shift, the foreman spends a considerable amount of time at the bathroom, probably due to an over-consumption of acrid factory coffee. He summons one of his apprentices, but the young man is nowhere near as attentive as his master, giving you a slight bonus to any theft attempts you might have a go at. ',
            );
            s.action10 = true;
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              'You’re beset by cramps as your fingers finally surrender to the inhumane work you’re forced to suffer through. Fortunately, there’s less than half an hour remaining before your station is free to go home.<br>' +
                '<br>However, the cramps take a heavy toll on your <b>Stamina points</b>. ',
            );
            s.stampoints -= 2;
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              "Your fingers must have gone through at least 250 rounds of bullets by now, and the last hour reminds you about the dangers of repetitive work. You're struck by <em>" +
                "bullet man's hand</em>" +
                " - a condition that's a common affliction among workers, caused by over-straining the muscles in your elbows and wrists. <br>" +
                '<br>',
            );
            if (s.descroll4 <= 1) {
              html(
                ' Unfortunately, the injury causes a permanent drop in your <strong>STRENGTH</strong>' +
                  ' attribute (-1)! ',
              );
              s.masterstrength -= 1;
              text(' ');
            } else {
              text(' Fortunately, you avoid permanent injuries to your tendons');
              if (s.masterage <= 29) {
                text(', probably thanks to your young age,');
              }
              html(' and only experience a temporary drop in <strong>Stamina points</strong> (-1).');
              s.stampoints -= 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.stampoints -= 2;
        text(' ');
      }
      text(' ');
      if (s.workroll === 3) {
        text(' ');
        s.descroll3 = random(1, 4);
        text(' ');
        if (s.action === 3) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              ' The foreman tasks you with mixing gravel and chemical binders – a tedious and dusty ordeal that leaves you coughing and spitting small grains of sand after a few hours. ',
            );
            if (s.descroll3 === 4) {
              html('<b><em>The semi-toxic dust takes a heavy toll on your <b>Stamina points!</b></em></b>');
              s.stampoints -= 2;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              ' The first hours of today’s shift consist of moving large buckets into their position underneath the cement mixture wheel. It’s exhausting work that takes a toll on your <b>' +
                'Stamina points</b>. ',
            );
            s.stampoints -= 1;
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' This morning, the foreman places you and three other men outside the cement factory for a couple of hours – where he orders the group to pick up dried concrete from molds that produce irrigation pipes. ',
            );
            if (s.descroll3 >= 3 && s.masterstrength <= 119) {
              html(
                '<br><br>It’s heavy work, but the exhausting toil contributes to a permanent increase to your <b>' +
                  'STRENGTH(+1)!</b> ',
              );
              s.masterstrength += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              ' The first couple of hours of today’s shift consists of wiping the factory floor from yesterday’s spillage; mostly sand, gravel, and uncured cement. It’s a boring but relatively easy task, and it doesn’t take any particular toll on your attributes.',
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              " You're still yawning as the foreman shoves you and three other workers to a smaller room where he assigns you to run a modern type of trip hammer. The concrete plant uses the machine to crush rocks into gravel, and it's operated by pulling massive wooden levers - something the crew of unfortunate four starts doing for the next two and a half hours. <br>" +
                '<br>',
            );
            if (s.descroll4 <= 2 && s.masterstrength <= 119) {
              html(
                ' The labor molds your body into a muscular, but less dexterous, man. Your <strong>STRENGTH</strong>' +
                  ' increases by one and your <strong>DEXTERITY</strong> decreases by one! ',
              );
              s.masterstrength += 1;
              s.masterdex -= 1;
              text(' ');
            } else {
              text(" Fortunately, you avoid permanent injuries – it's just like a good and exhausting workout. ");
            }
            text(' ');
          }
          html(
            '<br><br><b><em>' +
              'Theft attempts and socializing possibilities are disabled due to the type of work involved with cement manufacturing.</em>' +
              '</b> ',
          );
          s.stampoints -= 1;
          text(' ');
        }
        text(' ');
        if (s.action === 4) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              ' As the day progresses, you find yourself stationed next to the cement mixing wheel, where the foreman orders you to hammer the outside of two large pipes with a sledgehammer. The mixture inside the pipes continually gets stuck and needs to be loosened manually during the manufacturing process. ',
            );
            if (s.descroll3 >= 3 && s.melee <= 79) {
              html(
                '<br><br>The labor is boring and tiresome, but exceptionally good for your <b>Melee skill (+1)</b>. ',
              );
              s.melee += 1;
            }
            text('   ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              ' As the hours pass by, you become more and more exhausted by the tediousness and repetitiveness that everyone inside the concrete manufacturing plant has to endure. <br>' +
                '<br>' +
                'The foreman tasks you with carrying bags of sand for the next couple of hours, including pushing barrels with cement binders, and shuffling gravel into an old stone crusher. <br>' +
                '<br> The labor takes a heavy toll on your <b>Stamina points</b>! ',
            );
            s.stampoints -= 1;
            text('  ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("You're midway through your shift and the exhaustiveness ");
            if (s.cre === 4) {
              text(
                'is almost the same as when that large monster in the jungles chased you after slicing up your crew. ',
              );
            } else {
              text(' has long since passed the line of what a free man should be allowed to endure.');
            }
            html(
              '<br><br>' +
                'You’re sweating heavily after carrying large sacks of sand and your muscles are cramping from over-exertion. When will the agony end? <br>' +
                '<br>',
            );
            if (s.masterstrength <= 119) {
              html('The labor increases your <b>STRENGTH (+1)</b> but also lowers your <b>Stamina points (-6)</b>.');
              s.stampoints -= 6;
              s.masterstrength += 1;
            }
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text(
              ' Around mid-day, the foreman transfers you to an assignment involving mixing sand, binders, and water together in a large barrel. It’s dull but not too strenuous, and you avoid situations where you risk getting injured or poisoned. ',
            );
          }
          text(' ');
          s.stampoints -= 1;
          text(' ');
        }
        text(' ');
        if (s.action === 5) {
          text(' ');
          s.descroll3 = random(1, 3);
          text(' ');
          if (s.descroll2 === 1) {
            text(
              ' The last two hours include filling molds with concrete, scraping off spilled-over cement, and fixing pieces of broken equipment that need to be ready for tomorrow’s work shift. ',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              'The last hours consist of lifting and loading ten particularly heavy bags of mixed cement up on a hand-drawn cart that’s shipping off its goods outside the city tonight. <br>' +
                '<br>',
            );
            if (s.descroll3 === 1 && s.masterstrength <= 119) {
              html(
                'The task is extremely heavy and takes its toll on your stamina. As a side effect, your <b>' +
                  'STRENGTH (+1)</b> increases by a small degree.',
              );
              s.masterstrength += 1;
              s.stampoints -= 1;
              text(' ');
            } else {
              html(" You're terribly exhausted by the work, causing a drop in <strong>Stamina points</strong> (-3).");
              s.stampoints -= 3;
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              "Your last task for today consists of loading a dozen concrete pipes onto the huge fusion powered transporter that ships super-heavy goods all over the city. It's done manually, and your muscles are aching from fatigue and over-exertion when the sound of freedom finally echoes from a tower-clock above your heads. <br>" +
                '<br> The shift is over. ',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              'As dusk settles outside, the foreman tasks you and five other workers with serving the cement mixing wheel.  <br>' +
                '<br>',
            );
            if (s.descroll3 === 1) {
              html(
                'Unfortunately, the foreman chooses you as tonight\'s "gravel monkey", which means you\'re forced down into the machinery chamber, right above the circular shovel. Down here, in <em>' +
                  'cement hell</em>' +
                  ', the unfortunate worker uses a set of heavy tools to free the wheel from stuck gravel.<br><br>' +
                  'The assignment has a negative effect on your lungs, causing a permanent -1 drop in <b>STAMINA</b>' +
                  ' because of the toxicity!',
              );
              s.masterstamina -= 1;
            } else {
              text(
                'Fortunately, you’re not one of the unlucky bastards who have to climb into the machinery chamber. Instead, you’re assigned to act as a rope guard, making sure your coworkers are raised immediately if they lose consciousness down in the gravel wheel.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              "During the last dusky hours of today's shift, the foreman tasks you with helping a group of men outside in the assembly yard. The men work with molding together shattered drainage pipes, concrete slabs, and other pieces that somehow broke during production or transport. <br>" +
                '<br>' +
                " It's not something you speak loudly about, and the foreman gives you a handful of dollars to keep quiet about the assembly plant's less prestigious affairs of covering up damaged building materials. <br>" +
                '<br> 25 dollars added to inventory! ',
            );
            s.cash += 25;
            text(' ');
          }
          text(' ');
          s.stampoints -= 1;
          text(' ');
        }
        text(' ');
        s.stampoints -= 2;
        text(' ');
      }
      text(' ');
      if (s.workroll >= 4) {
        text(' ');
        s.descroll3 = random(1, 4);
        text(' ');
        if (s.action === 3) {
          text(' ');
          if (s.descroll2 === 1) {
            text(' ');
            if (s.weatherroll >= 7) {
              text(
                "The foreman assigns you to a special room where workers are busy assembling expensive bicycles that'll be sent off to the more fashionable parts of Ikaanos once they're done. ",
              );
              t.ran = random(1, 15);
              html('<br><br><strong>Co-worker:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text("My daughter want's one of these. Family can't come up with one K though. Expensive stuff.");
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "(Faint laugh) I wonder how many em-girls are gonna rub their young pussies against these metal bars. Makes me hard thinkin' about it.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text("Alright. Boss wants at least three of em' done for today.");
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    ' I rode one of those machines through Westside once. Fell off so many times I swear I broke more bones than there are houses in these here district! ',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    "I still don't understand why anyone would ride a machine that falls over the moment you stop moving. That's just bad engineering, if you ask me!",
                  );
                }
                text(' ');
                if (t.ran === 6) {
                  text(
                    "My brother bought one of these contraptions last year. Saved up eight hundred raanic dollars for it. Rode it straight into a ditch and hasn't touched the damn thing since. Now his wife uses it to hang laundry.",
                  );
                }
                text(' ');
                if (t.ran === 7) {
                  text(
                    "You know what these things need? Another wheel! Three wheels and you wouldn't have to worry about falling over all the bloody time.",
                  );
                }
                text(' ');
                if (t.ran === 8) {
                  text(
                    "Some rich fella from Crystal Heights ordered one with a golden frame a couple of years ago. GOLD! Would you believe it? But it's the Moon-honest truth.",
                  );
                }
                text(' ');
                if (t.ran === 9) {
                  text("Alright, got a huge order today folks. Five of them before the end of the shift. Let's go!");
                }
                text(' ');
                if (t.ran === 10) {
                  text(
                    'My grandfather used to ride one of these every day until he turned ninety. Then he died falling down the stairs. Never had a single bicycle accident though.',
                  );
                }
                text(' ');
                if (t.ran === 11) {
                  text("I heard repairing these wheels'll cost you more than the actual bike, each freaking year.");
                }
                text(' ');
                if (t.ran === 12) {
                  text(
                    "I once tried riding one after drinking half a bottle of Crow's End moonshine. Woke up in a pigsty with a broken nose and no trousers. Bicycle was fine, though.",
                  );
                }
                text(' ');
                if (t.ran === 13) {
                  text(
                    'These machines were invented 600 years ago, you know. (Laughs) And here we are, still trying to figure out how to stop the damn chains from falling off.',
                  );
                }
                text(' ');
                if (t.ran === 14) {
                  text("The boss wants us to make them faster. Three a'day ain't enough.");
                }
                text(' ');
                if (t.ran === 15) {
                  text(
                    "A nobleman once asked the foreman if we could install a drinks holder on his bicycle. Fore's told him we could, but drinking champagne while pedaling through Ikaanos might not end well. He ordered two holders the damn bastard. It's a true story, I swear.",
                  );
                }
                text(' ');
              });
              text(' ');
            } else {
              text(
                "The foreman directs you to the long assembly line in the middle of the factory hall. Right now, he's assigned a team of workers that are busy packaging candy that's off to the market in a couple of hours. It's strictly forbidden to taste the sweets!",
              );
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              ' The foreman assigns you to a smaller assembly line during the first hours of your shift, where he tasks you with painting children’s doll heads. The work is boring, but not too exhausting or dangerous. ',
            );
            if (s.descroll3 === 1 && s.masterdex <= 99 && s.mctraitmountain !== 100) {
              html(
                '<br><br>As a bonus, your fingers get a good amount of flexibility practice, which increases your <b>' +
                  'DEXTERITY</b> by one!',
              );
              s.masterdex += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' They’re one man short at the electronics line. This is a sought-after task usually reserved for more skilled and trusted workers, and the foreman temporarily tasks you with doing some basic wiring and soldering. ',
            );
            if (s.descroll3 === 1 && s.tech <= 99) {
              html(
                '<br><br>The work is great for your <b>Science skill (+1)</b>' +
                  ', as you memorize some important knowledge.',
              );
              s.tech += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              ' With the acrid taste of factory coffee in your mouth, the foreman shoves you and five other workers to one of the less exciting tables, where he tasks the group with putting together cheap trinkets of various sorts.<br>' +
                '<br>' +
                " A group of middle-aged women usually manage this table, but they're currently out on the market, trying to sell the batch of nick-nacks they crafted yesterday. ",
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text(
              "The foreman assigns you to one of the less tedious workplaces. You and five other men spend the first hours assembling large steel plates and fixing them together with screws and hinges. It's a good workout, but it's not enough to increase an ATTRIBUTE or skill.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action === 4) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              ' As the morning turns into day, you continue your monotonous assignment without noticing the clock moving forward at an unexpected pace. You’re positively affected, causing an energizing vibe of happiness that’ll increase your chances of succeeding in socializing attempts.  ',
            );
            s.action9 = true;
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              ' Right after a short lunch break, foreman FitzRichard transfers you and three other guys to a new assignment, where he tasks the group with molding dildos and anal plugs out of ceramics, composite wood, and rubber. <br>' +
                '<br>' +
                "You’re astonished over the size of the largest pieces – long shafts of ample girth that'll eventually end up inside an unlucky slave's bodily cavities.  ",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              " After lunch break, you’re transferred to the piercings table that's a man short.<br><br>" +
                " Today's task consists of pressing  ",
            );
            if (s.descroll3 === 1) {
              text('small rings that’ll probably decorate a slave’s nipples after they’re sold on the market.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                'small clit rods through a rusty old machine. The rods are rather crude and will probably end up crowning a slave’s pussy.',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('bent rods that’ll end up as tongue and clit piercings. ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('small decorative rods and bracelets that’ll be used for navel piercings and earrings. ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              ' Mid-day, you’re instead tasked with folding and packaging newly crafted clothes and armor parts. <br>' +
                '<br>' +
                'The foreman orders you to examine clothes for imperfections and give armor parts a thorough test, making sure they’ll not fall apart during combat. ',
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              "Half-way through your work shift, you're reassigned to another table that manufactures the factory's famous wall-hangings. <br>" +
                '<br>The work involves using components that are valuable, giving you an extra bonus to the <strong>' +
                'Merchandise</strong> yield from a successful theft attempt.',
            );
            s.action13 = true;
          }
          text(' ');
        }
        text(' ');
        if (s.action === 5) {
          text(' ');
          s.action9 = false;
          text(' ');
          s.action13 = false;
          text(' ');
          s.stampoints -= 1;
          text(' ');
          if (s.descroll2 === 1) {
            html(
              " You spend the last couple of hours at the end of the great assembly line, where one of the foreman's assistant tasks you with inspecting and packaging completed products. This is a rather sought-after position, especially for those who like to acquire valuable goods. <br>" +
                '<br> Theft attempts during this session will yield a larger amount of <b>Merchandise</b>' +
                ', but you’re also easier to detect. ',
            );
            s.action9b = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              ' You spend the last hour cleaning smaller assembly lines in the upper part of the factory hall. There’s no production going on here right now, but your workgroup needs to clear out the lines before tomorrow\'s shift starts. An old "finders-keepers" tradition says that any left-overs from the last shift are free to take for the ones who do the cleaning afterward. <br>' +
                '<br>There’s also a small <b>Stealth</b> bonus to any real theft attempts during this session. <br>' +
                '<br>',
            );
            if (s.descroll3 === 1) {
              text('You’re able to find a dollar just lying around on the floor. (Cash +1$) ');
              s.cash += 1;
            }
            text(' ');
            if (s.descroll3 === 2) {
              html(
                'You’re able to stow away a couple of items that you think you could sell on the market, if you find the right buyer. (1 unit of <b>' +
                  'Merchandise</b> added to inventory).',
              );
              s.swag += 1;
            }
            text(' ');
            if (s.descroll3 === 3) {
              html(
                'You find a necklace lying around on the floor. A perfect present for someone who’s born into the lower classes. (<b>' +
                  'Cheap necklace</b> added to inventory).',
              );
              s.ownnecklace1 += 1;
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                " Unfortunately, you’re outmatched by more experienced cleaners, who scrub the floors clean from anything valuable before you've even started your first swipe. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              ' You spend the last hour packaging newly baked energy bars that need to be shipped directly to the Skyguard headquarters. The foreman doesn’t complain if the workers happen to eat a bar or two during the process - on the contrary, they tend to do a much faster and thorough job if they do.<br>' +
                '<br> You’ve gained 3 <b>Stamina points</b>' +
                ', and will return home feeling high on sugar and caffeine. ',
            );
            s.stampoints += 3;
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              " During today's last two hours, the foreman tasks you and five other workers to thoroughly wipe the floors in the great assembly hall. When everything is clean, FitzRichards orders you to carry a batch of heavy sacks with materials and push all the carts with spare parts back into their stables. <br>" +
                '<br> The work is tedious and exhausting, causing a drop in <b>Stamina points (-2)</b>.',
            );
            s.stampoints -= 2;
            text(' ');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html(
              'A last minute order of refreshments and party equipment that need to be shipped to the Mastersphere tonight puts the entire assembly hall in top gear. <br>' +
                '<br>The chaos makes theft attempts easier, and they also produce a higher yield of <strong>' +
                'Merchandise</strong>.',
            );
            s.action8 = true;
            s.action13 = true;
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      s.stampoints -= 1;
      text(' ');
      if (s.stampoints <= 0) {
        s.stampoints = 1;
      }
      text(' ');
      s.action3 = false;
      text('  ');
    }
    text(' ');
    if (s.event1 === true && s.action4 === false) {
      text(' ');
      s.descroll3 = random(1, 4);
      text(' ');
      if (s.chance >= 1 && s.workroll >= 4) {
        text(' ');
        t.stealth = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.action === 3) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              ' When a factory grunt parks a cart filled with incomplete (but expensive) children’s toys right next to your station, you’re able to steal a couple of valuable circuit boards and hide them away in your pockets before a worker shoves the cart off to its intended destination. ',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              ' When the foreman turns his back to the assembly line, you manage to snatch some valuable charging cables from underneath the table and hide them away in the pockets of your shirt. ',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'During a short power outage, you’re able to hide away some valuable raw materials and put them in your pockets.',
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              'As another hourly-paid worker is occupied with talking to one of the foremen, you successfully stow away some valuable, gold-plated cable heads from underneath the assembly table.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action === 4) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              'You avoid getting caught when you sneak away some valuable perfumes that sit on a bench right next to your workstation.',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              'Using well-planned subterfuge, you hide away some valuable materials that you know you’ll be able to sell on the market after you’re done with your shift.',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'While the foreman is busy scolding another worker, you succeed in hiding away some left-over cables from underneath the worktable. ',
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              ' With a couple of stealthy moves, seamlessly weaved into your current assignment, you manage to hide away some valuable goods in your ',
            );
            if (s.ownbag >= 1) {
              text('well-placed backpack');
            } else {
              text('small work bag');
            }
            text('. ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 5) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              ' While the foreman is yawning and nodding off for a couple of seconds at his desk, you take the opportunity to stow away some valuable materials in your work bag, carefully hidden underneath the lunch box.',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              'The foreman seems really tired. You use that to your advantage and manage to hide away some saleable goods inside your shirt. ',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              ' You avoid getting caught when snatching a couple of valuable electronic parts from a cart that’s parked right behind your workstation. What a catch!',
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              'No one notices as you snatch some valuable raw materials on your way to a toilet break. You use your time at the bathroom to hide them away more securely underneath your shirt. ',
            );
          }
          text(' ');
        }
        s.descroll = random(5, 25);
        if (s.action9b === true || s.action13 === true) {
          text('     ');
          s.descroll += 15;
          text(' ');
        }
        s.swag += s.descroll;
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            show(s.descroll, '$descroll');
            html(' units of <b>Merchandise</b> added to inventory!');
          });
        });
        text(' ');
        if (s.skillroll <= 4 && s.masterstealth <= 89) {
          html('<br><br> Your <strong>Stealth skill (+1)</strong> has increased!');
          s.masterstealth += 1;
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.workroll === 2) {
        text(' ');
        t.stealth = true;
        text(' ');
        include('Success');
        html('<br><br>');
        s.descroll4 = random(1, 10);
        if (s.descroll3 === 1) {
          text('You’re able to sneak away some valuable 7.62 ammunition.');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'You’re very careful as you pilfer a few cartridges here and there during the tedious hours at the ammo line.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('During an unsupervised moment, you’re able to pilfer a couple of cartridges from the munitions line.');
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text(
            'While assembling some shotgun shells, you’re able to "discard" a few cartridges right down into your pockets.',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(' ');
              show(s.descroll4, '$descroll4');
              text(' units of 7.62 added to inventory. ');
              s.a556 += s.descroll4;
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(' ');
              show(s.descroll4, '$descroll4');
              text(' units of .30.06 added to inventory. ');
              s.a306 += s.descroll4;
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(' ');
              show(s.descroll4, '$descroll4');
              text(' units of 9mm added to inventory. ');
              s.a9mm += s.descroll4;
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(' ');
              show(s.descroll4, '$descroll4');
              text(' shotgun shells added to inventory. ');
              s.a12g += s.descroll4;
              text(' ');
            }
            text(' ');
          });
        });
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.skillroll <= 94) {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'The foreman’s eyes are everywhere and you cannot sneeze or cough without getting a suspicious glare from the old coot. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            ' Jealous colleagues, a suspicious foreman, and lights that remove every small piece of remaining shadow make it impossible to even scratch your groin without getting attention from someone else.  ',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'There’s too much attention from all sides – the foreman, your coworkers, and an occasional guard strolling by your current workstation. ',
          );
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text(
            'You try to deflect attention from the foreman but fail to get enough unsupervised seconds to make a serious attempt at stealing something that’s worth selling.',
          );
        }
        html(
          '<br><br><b><em>' +
            'You’re unsuccessful in pilfering valuable materials – but avoid raising suspicion.</em></b> ',
        );
        if (s.skillroll === 55 || s.skillroll === 66 || s.skillroll === 77) {
          html('<br><br>');
          if (s.masterstealth <= 79) {
            html(
              ' You make some good observations by just contemplating theft, however, causing your <strong>' +
                'Stealth skill</strong> to increase by one point!',
            );
            s.masterstealth += 1;
            text('  ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.skillroll >= 95) {
        html('<div class="center"> <div class="red">BUSTED!</div> </div><br><br>');
        if (s.descroll3 === 1) {
          text('You’re caught trying to steal some valuable materials! Fuck.');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'You’re caught right in the act of pilfering, after an amateurish attempt at stuffing a large object under your shirt. Fuck. ',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'The foreman turns his attention at you, just as you’re hiding some valuable materials in your pockets. His scolding words and zinging cane are at you in a matter of seconds.',
          );
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text(
            ' You’re both unlucky and amateurish when the materials you’re attempting to steal unexpectedly fall out from your pockets and hit the floor with a loud noise. The scene makes your larceny obvious, and there’s very little you can say in your defense. ',
          );
        }
        html(
          '<br><br><em> <strong>' +
            ' You’re immediately expelled from the Assembly Plant without pay, and cannot return for the next 20 days! <br>' +
            '<br> </strong> Your <b>Influence</b> has significantly decreased! </em> ',
        );
        s.credit -= 50;
        text(' ');
        if (s.credit >= 200) {
          s.credit -= 100;
        }
        text(' ');
      }
      text(' ');
      s.action4 = true;
      text(' ');
    }
    text(' ');
    if (s.event3 === true && s.action5 === false) {
      text(' ');
      s.action5 = true;
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      s.descroll3 = random(1, 4);
      text(' ');
      s.descroll2 = random(1, 4);
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance += s.mastercharm;
      text(' ');
      s.chance /= 2;
      text(' ');
      s.chance = Math.round(s.chance);
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.credit >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterfilth <= 19) {
        s.chance -= 10;
      }
      text(' ');
      if (s.tired === true) {
        s.chance -= 15;
      }
      text(' ');
      if (s.action9 === true) {
        s.chance += 15;
      }
      text(' ');
      if (s.credit >= 500) {
        s.chance += 15;
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.action === 3) {
          text(' ');
          if (s.descroll3 === 1) {
            html(
              " While you and your coworkers are starting up today’s shift, you try to ease the mood by telling a few jokes about something that's a popular subject in Ikaanos right now. The joke turns out just perfect, which raises your <b>" +
                'Influence</b> by a small degree. ',
            );
            s.credit += 1;
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              'Right after you’ve placed yourself at today’s workstation together with six other coworkers, you tell a few mean jokes about the foreman, particularly ',
            );
            if (s.descroll2 === 1) {
              text('about his obsession over young girls.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('about his drinking problems.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'about his obese wife and that she’s the one running things at home, causing him to be the unpleasant man he is toward the people below him on the factory floor.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('about his terrible smell and bad hygiene.');
            }
            html(
              '<br><br>' +
                ' Your joke is successful and causes a few honest laughs around the table. It doesn’t raise your <b>' +
                "Influence</b>, but gives a small bonus to any theft attempts you might try during today's shift. ",
            );
            s.action11 = true;
            text('  ');
          }
          text(' ');
          if (s.descroll3 === 3) {
            html(
              'The best way to make friends is early in the day, and you get right on to it. While sipping the acrid assembly plant coffee that’s free for all day-laborers, you talk cheerfully with your closest coworkers and succeed in gaining their appreciativeness, which raises your <b>' +
                'Influence</b> by a small degree.',
            );
            s.credit += 1;
          }
          text(' ');
          if (s.descroll3 === 4) {
            html(
              ' The early hours are always in need of some optimism, and you manage to lift the dullness from your coworkers and cause them to laugh at a series of jokes. This raises your <b>' +
                'Influence</b> by a small degree. ',
            );
            s.credit += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.action === 4) {
          text(' ');
          if (s.descroll3 === 1) {
            html(
              ' You narrow your focus on the two men closest to where you’re seated and successfully create an atmosphere of jaunty friendship that manages to heave several warm laughs. The cheerfulness doesn’t raise your <b>' +
                'Influence</b>, but makes you more skilled in socializing with others. ',
            );
            if (s.mastercharm <= 69) {
              html('<br><br>Your <b>CHARISMA (+1)</b> has increased!');
              s.mastercharm += 1;
            } else {
              text("It's not enough to raise your Charm, however, as it's already tremendously high.");
            }
          }
          text(' ');
          if (s.descroll3 === 2) {
            html(
              ' You succeed in sounding interested in your coworkers and ask them several private questions that are not too invasive but still intimate enough to make them start trusting you with personal information. <br>' +
                '<br>The bonding atmosphere raises your <b>Influence</b> by a small degree!',
            );
            s.credit += 2;
          }
          text(' ');
          if (s.descroll3 === 3) {
            html(
              'You succeed in enticing the entire table with a round of heart-warming jokes, making you a memorable person for the rest of the day. Your <b>' +
                'Influence</b> has increased by small amount thanks to this event! ',
            );
            s.credit += 3;
          }
          text(' ');
          if (s.descroll3 === 4) {
            html(
              ' You manage to lift your closest coworkers with a dirty joke and continue your humorous flow with a set of new stories that create many smiles around the table. <br>' +
                '<br>Your socializing has raised your <b>Influence</b> by a small degree.',
            );
            s.credit += 2;
          }
          text(' ');
        }
        text(' ');
        if (s.action === 5) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              'As dusk settles outside, everyone just wants to get the work done so they can return home, making your crowd hard to entertain. Despite this, you create a cheery mood that produces a few more laughs and smiles among your co-workers. ',
            );
            if (s.mastercharm <= 69) {
              html('<br><br>The act doesn’t raise your influence but increases your <b>CHARISMA (+1)</b>!');
              s.mastercharm += 1;
            }
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('You get into a serious discussion with one of your coworkers, talking about  ');
            if (s.descroll2 === 1) {
              text(
                'Earth; a dreamy and distant planet from where humanity originates. Has your ancestral home vanished? Or are your brothers and sisters still out there, looking for their lost colony on Raana?',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "the dangers of the Raanic jungles and why the humans have only managed to tame a small part of Raana during the centuries they've lived here. ",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'history in general, both the old history of Earth – World War 3, the invention of fusion power, and similar subjects – but also what’s brooding in the politics of today and what lead to the current balance of power on Raana.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'the division of power in Ikaanos. Why do the great houses have so much influence? Why doesn’t the Spheremaster’s seem to bother as long as they get their supplies shipped as scheduled? Is the threat of orbital bombardment real? Does the sphere’s 300-year-old ion-cannons still work?',
              );
            }
            text(' ');
            if (s.aca <= 59) {
              html(
                '<br><br>' +
                  'The discussion infuses you with an urge for scholarly knowledge and some new insights. Your <strong>' +
                  'Academic skill</strong> has increased by one!',
              );
              s.aca += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 3) {
            html(
              ' As dusk settles outside, you try your best at socializing with your closest coworkers. The attempt is successful, creating a pleasant atmosphere where you gain a few new acquaintances and raise your <b>' +
                'Influence</b> by a small amount. ',
            );
            s.credit += 2;
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 4) {
            html(
              " You throw a few jokes and try to gain your coworkers' attention, making sure they conceive you as a pleasant and respectable man. You’re pretty good at what you’re doing – after less than 30 minutes, several of your station friends are talking about personal issues and laugh cheerfully at your stories, almost like a gang of brothers would do over the dinner table. <br>" +
                '<br>Your <b>Influence (+5)</b> is raised as a result!',
            );
            s.credit += 5;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll3 === 1) {
          if (s.cre !== 1) {
            html(
              'You try to pass a few jokes around but fail to get the reaction you want. There’s a moment of awkward silence, but your socializing attempt doesn’t affect your <b>' +
                'Influence</b> negatively.',
            );
          } else {
            html(
              "Even if it was years ago, you're occasionally reminded about your time at the labor camp. Especially as many factory foremen have a history of guard duty. Your attempts at socializing are either ignored or met by a polite, but distancing, answer. <br>" +
                '<br>The gossip has negatively affected your <strong>Influence</strong> by a small degree. ',
            );
            s.credit -= 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          html(
            ' After telling a couple of funny stories, your last joke manages to upset one of the other workers. The light-hearted moment quickly transforms into a bout of angry scolding, and his closest friends bash you for your lack of respect. <br>' +
              '<br>Your <b>Influence</b> has suffered from your show of social awkwardness. ',
          );
          s.credit -= 4;
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (s.cre !== 5) {
            text(
              'Your attempt at socializing quickly turns awkward when you sound a lot dorkier than you thought you would. You silently curse the narrowminded half-wits that share your table and return to the grinding work instead. ',
            );
          } else {
            html(
              "You're a rather famous face around here, and the fact that a bunch of low-life workers get to share the grinding factory work together with a fallen merchant doesn’t work to your advantage. Your coworkers are either targeting you with scolding jokes, or surround you with a tense atmosphere of mistrust. <br>" +
                '<br>' +
                'A greedy dime-squeezer can never become friends with people who have to turn every dollar to make ends meet. ',
            );
          }
          html('<br><br>The unpleasant atmosphere makes your <b>Influence</b> suffer by a small degree. ');
          s.credit -= 1;
          text('  ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          html(
            ' You’re interrupted by a self-proclaimed “alpha-male” who targets you with a slur of witty and mocking jokes. His tirade catches you off-guard and the entire table laughs at your expense.<br>' +
              '<br> The ordeal causes your <b>Influence</b>' +
              " to drop by a small degree, as you're not socially skilled enough to counter the menacing fuck who's trying to bully you. ",
          );
          s.credit -= 2;
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
}
