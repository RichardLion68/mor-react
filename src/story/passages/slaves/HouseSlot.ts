// Migrated from Twine passage "HouseSlot" (tags: nobr).
import { action, el, goto, html, include, popup, random, replace, s, show, t, text, textbox, values } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'HouseSlot', tags: ['nobr'] };

export default function p_HouseSlot() {
  if (s.inputname !== true) {
    text(' ');
    el('em', {}, () => {
      text('  ');
      if (t.active.type === 0) {
        text(' This room is currently empty. Please select an interior framework from the list below to proceed. ');
      }
      text('  ');
      if (t.active.type === 30) {
        text(' ');
        if (t.active.level <= 0) {
          text(
            ' This dilapidated living room is in need of a serious makeover. The half-a-century old tapestry hangs loose in several places and the worn parquetry looks like the floor of an Assembly plant with countless scores and burn marks.   ',
          );
        }
        text(' ');
        if (t.active.level === 1) {
          text(
            ' This is a modest living room with recently installed tapestry, painted cornices and fancy wall-hangings that keep the nightly cold away. ',
          );
        }
        text(' ');
        if (t.active.level === 2) {
          text(
            ' You own a luxurious living room with affluent tapestry, decorated cornices and a sturdy parquet made from solid haal wood. ',
          );
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 31) {
        text(' ');
        if (t.active.level <= 0) {
          text(' ');
          if (t.active.furn6 >= 1) {
            text(' This dilapidated room consists of a single bed standing in a badly-lit corner.  ');
          } else if (t.active.furn7 >= 1) {
            text(' This dilapidated room consists of a double bed that occupies the northern wall. ');
          } else {
            text(
              " This dilapidated room doesn’t even have bed – the household's master sleeps on a bed of old blankets in one of the corners. The ceiling has a dangerous, saggy curve that looks like it's about to cave in at any time.  ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.active.level === 1) {
          text(' ');
          if (t.active.furn6 >= 1) {
            text(
              " The master's bedchamber is an austere but relatively clean room with a single bed, newly-installed curtains and a rug that keeps the floor tidy. ",
            );
          } else if (t.active.furn7 >= 1) {
            text(
              ' An austere but relatively clean room with simple decorations, a double bed and newly-installed curtains. ',
            );
          } else if (t.active.furn13 >= 1) {
            text(
              ' An austere but relatively clean room with simple decorations, a massive bed and newly-installed curtains. ',
            );
          } else {
            text(
              " This austere but relatively clean bedchamber has everything a humble master needs – except a bed. There's a double rug in one of the corners, used for sleeping, decorated with pillows and a couple of old blankets.  ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.active.level >= 2) {
          text(' ');
          if (t.active.furn6 >= 1) {
            text(
              ' While this room sports a luxurious carpet, silk curtains and expensive, French wallpapers, the sleeping arrangement is rather simple with a single 80 centimeter wide bed standing in one of the decorated corners. ',
            );
          } else if (t.active.furn7 >= 1) {
            text(
              ' This room has everything an upper-class master needs – luxurious rugs, expensive decorations, French wallpapers and spacious storage compartments.  ',
            );
          } else if (t.active.furn13 >= 1) {
            text(
              " This room has everything an upper-class master needs – luxurious rugs, expensive decorations, French wallpapers and spacious storage compartments. The room's centerpiece is a jaw-droppingly huge bed that looks like it can house almost a dozen people.  ",
            );
          } else {
            text(
              ' This room has everything an upper-class master needs – luxurious rugs, expensive decorations, French wallpapers and spacious storage compartments. Everything except a bed. ',
            );
          }
          text(' ');
        }
        html('<br><br><strong>Appliances:</strong> ');
        if (t.active.level2 <= 0) {
          html('<li>Extra blankets.</li>');
        }
        text(' ');
        if (t.active.level2 >= 1) {
          html('<li>Hakusan lights.</li>');
        }
        text(' ');
        if (t.active.level2 >= 2) {
          el('li', {}, () => {
            text('Fragrance emitter ');
            if (t.active.level2 >= 3) {
              text('with sound system');
            }
            text('.');
          });
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 32) {
        text(' ');
        if (s.addingbook === undefined && s.helpstacey !== 1 && s.viewraxior === undefined) {
          text(' ');
          if (t.active.level <= 0) {
            text(' A worn but rather cozy office, decked with floorboards dating back to The Dark Ages.  ');
          }
          text(' ');
          if (t.active.level >= 1) {
            text(
              ' A decorated office worthy of a true gentleman. The blend between modern and pre-severance/Dark Age retro materials creates a fresh mix of sumptuousness and history. ',
            );
          }
          text(' ');
          if (s.pastres !== undefined) {
            html('<br><br> Copies of your completed medical research projects can be found ');
            action('HERE.', () => {
              s.tutorial = 403;
              popup('QuestTexts');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.helpstacey === 1) {
          text(' ');
          t.ran = random(1, 3);
          text(' ');
          t.prog = 1;
          text(' ');
          if (s.aca >= 60) {
            t.prog += 1;
          }
          text(' ');
          if (s.aca >= 80) {
            t.prog += 1;
          }
          text(' ');
          if (s.aca >= 120) {
            t.prog += 1;
          }
          text(' ');
          if (s.occult >= 20) {
            t.prog += 1;
          }
          text(' ');
          if (s.occult >= 60) {
            t.prog += 1;
          }
          text(' ');
          if (s.masterint >= 60) {
            t.prog += 1;
          }
          text(' ');
          if (s.masterint >= 80) {
            t.prog += 1;
          }
          text(' ');
          if (s.quest_stacey >= 98) {
            t.prog = 0;
          }
          text(' You spend two hours aiding Stacey in her investigations regarding "');
          show(s.quest_staceyname, '$quest_staceyname');
          html('". <br><br><strong>Progress:</strong> +');
          show(t.prog, '_prog');
          text('. ');
          if (s.quest_stacey >= 98) {
            html('<div class="red">Cap reached!</div>');
          }
          text(' ');
          if (t.ran === 1 && s.aca <= 79) {
            html('<br><br> Your <strong>Academics skill (+1)</strong> has increased! ');
            s.aca += 1;
            text(' ');
          }
          text(' ');
          if (t.prog >= 1) {
            s.quest_stacey += t.prog;
          }
          text(' ');
          s.helpstacey = 2;
          text(' ');
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
        }
        text(' ');
        if (s.addingbook === 1) {
          text(' ');
          if (s.quest_oldone === 2) {
            s.closebook = true;
            el('center', {}, () => {
              el('strong', {}, () => {
                html(' Book (THE PROWLER) added to Library! <br><br><div class="blink_me">Journal updated!</div>');
                s.quest_oldone = 3;
                include('NewSounds');
                text(' ');
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (s.addingbook === 1) {
          text(' ');
          if (s.quest_oldone === 2) {
            s.closebook = true;
            el('center', {}, () => {
              el('strong', {}, () => {
                html(' Book (THE PROWLER) added to Library! <br><br><div class="blink_me">Journal updated!</div>');
                s.quest_oldone = 3;
                include('NewSounds');
                text(' ');
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (s.addingbook === 2) {
          s.closebook = true;
          el('center', {}, () => {
            el('strong', {}, () => {
              html(' Book (BROTHER\'S NOTES) added to Library! <br><br><div class="blink_me">Journal updated!</div>');
              s.quest_bro = 2;
              s.lidhealth = 100;
              delete s.tookbro;
              include('NewSounds');
              text(' ');
            });
          });
        }
        text(' ');
        if (s.viewraxior === true) {
          el('div', { class: 'tex14px' }, () => {
            text(
              " The Raxior Stone is a disturbing geological relic. It looks like a large piece of amber encapsulating an entity with forms and colors that are utterly alien. It's hard to tell if the small creature is a biological being or a machine, or an unholy symbiosis. ",
            );
            if (s.studyraxior === undefined) {
              text(
                'Studying the thing leaves you noticeably shaken but also full of new knowledge and understanding of the unknown universe.',
              );
            }
          });
          if (s.studyraxior === undefined) {
            html(
              '<div class="tex10px"><br></div> Your <strong>WILLPOWER (-2)</strong> and <strong>' +
                'Occult skill (+2)</strong> have been modified!<br><div class="blink_me">' +
                'New entry added (Town Hall).</div>',
            );
            s.studyraxior = true;
            s.masterwill -= 2;
            s.occult += 2;
            s.missiontake = true;
          }
          text(' ');
        }
        text(' ');
        delete s.addingbook;
        text(' ');
      }
      text('   ');
      if (t.active.type === 33) {
        text(' ');
        if (t.active.level <= 0) {
          text(' Squalor and decay. Your bathroom is a stinking piss-pit that will turn off anyone who enters it.  ');
        }
        text(' ');
        if (t.active.level === 1) {
          text(' A sturdy bathroom equipped with running water, a working shower and simple necessities.  ');
        }
        text(' ');
        if (t.active.level >= 2) {
          text(' A luxurious bathroom suite with a steel tub, heated floors and spacious storage cabinets. ');
        }
        html('<br><br><strong>Appliances:</strong> ');
        if (t.active.level2 === 0) {
          text('Nothing worth mentioning.');
        }
        text(' ');
        if (t.active.level2 >= 1) {
          html('<li>Newly installed plumbing.</li>');
        }
        text(' ');
        if (t.active.level2 >= 2) {
          html('<li>Luxurious decorations.</li>');
        }
        text(' ');
        if (t.active.level2 >= 3) {
          html('<li>Gold-plated faucets.</li>');
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 34) {
        text(' ');
        if (t.active.level <= 0) {
          text(
            " A grimy and mildew-infested room that's at least 30 years past its expiration date. Broken dressers, cracked floorboards and a brownish hue coating all surfaces create a dilapidated atmosphere that can turn off even the hardiest maid. ",
          );
        }
        text(' ');
        if (t.active.level === 1) {
          text(
            ' A basic, well-functioning kitchen. Contains no special luxury but is at least well-maintained and good enough for the Ikaanian middle class.  ',
          );
        }
        text(' ');
        if (t.active.level >= 2) {
          text(
            " A gleaming, elegant kitchen suited for the upper classes. Newly-laid floorboards, painted tiles and a myriad of luxurious decorations create an atmosphere of wealth and general well-being that'll impress most visitors.  ",
          );
        }
        html('<br><br><strong>Appliances:</strong> ');
        if (t.active.level2 <= 1) {
          html('<li>Wood-burning kitchen stove.</li>');
        }
        text(' ');
        if (t.active.level2 >= 1) {
          html('<li>Café-latte maker.</li>');
        }
        text(' ');
        if (t.active.level2 >= 2) {
          html('<li>Electric stove.</li>');
        }
        text(' ');
        if (t.active.level2 >= 3) {
          html('<li>Refrigerator (x2).</li>');
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 35) {
        text(' ');
        if (t.active.level <= 0) {
          text(
            ' An old food-storage room that your brother transformed into a bondage chamber. You know that he trained some of his female slaves here. ',
          );
        }
        text(' ');
        if (t.active.level === 1) {
          text(' An upgraded bondage room with new floorboards, mechanical ventilation and a reinforced door. ');
        }
        text(' ');
        if (t.active.level2 >= 1) {
          text(' This ');
          if (t.active.level >= 1) {
            text('chamber');
          } else {
            text('room');
          }
          text(
            ' is also decorated with a set of obscene paintings depicting "the submissive six" – a group of slaves that endured four years of constant bondage under the rule of countess Molly Paine. ',
          );
        }
        html('<br><br>');
        if (t.active.level2 >= 2) {
          html(' <strong>Installations:</strong> ');
          if (t.active.level2 >= 2) {
            html('<li>Sound system.</li>');
          }
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 36) {
        text(' ');
        if (t.active.level <= 0) {
          text(' ');
          if (s.nicpower === undefined) {
            s.nicpower = 0;
          }
          text(' A simple but well-functioning news office. ');
        }
        text(' ');
        if (t.active.level === 1) {
          text(' A well-functioning news office with active ventilation and modest decorations. ');
        }
        text(' ');
        if (t.active.level === 2) {
          text(
            ' A well-functioning news office with active ventilation, heated floors and an expensive café latte machine. ',
          );
        }
        html(
          "<br><br> There's also a TYO-355 home printing press installed in this room. <br><br><strong>" +
            'Primary workstation:</strong> ',
        );
        if (t.active.level2 === 0) {
          html('<li>Typewriter.</li>');
        }
        text(' ');
        if (t.active.level2 === 1) {
          html('<li>ACORNE 360 Dual Core.</li>');
        }
        text(' ');
        if (t.active.level2 === 2) {
          html('<li> AMGL Deca Core.</li>');
        }
        text(' ');
        if (t.active.level2 === 3) {
          html('<li> FLM Hydra Core.</li>');
        }
        text(' ');
        if (t.active.level2 === 4) {
          html('<li> FLM Hydra Core (+ active GRID server).</li>');
        }
        text(' ');
        s.nicup = t.active.level2;
        text(' ');
      }
      text('   ');
      if (t.active.type === 40) {
        text(' ');
        if (t.active.level <= 0) {
          text(' A simple but cozy private room with newly painted walls and a warm carpet. ');
        }
        text(' ');
        if (t.active.level === 1) {
          text(
            ' A cozy room with new floorboards, expensive tapestry and enough storage area to satisfy even your most materialistic friend. ',
          );
        }
        text(' ');
        if (t.active.level === 2) {
          text(
            ' A decorated room that breathes luxury. Any occupant assigned to this chamber will live a life of affluence that few Ikaanians can match. ',
          );
        }
        text(' ');
        if (t.active.level >= 1) {
          html(
            '<br><br>' +
              'Placing convicts, slaves or servant NPCs in this room provides a +1 Affection boost (up to Friendly) if their <strong>' +
              'Anger</strong> is below 2 and the number of occupants are less than five people.',
          );
        }
        text('  ');
      }
      text('   ');
      if (t.active.type === 42) {
        text(' ');
        if (s.spendlibtime === 1) {
          s.booktrain = true;
          if (s.libtime === undefined) {
            text(' ');
            s.libtime = 0;
            text(' ');
            s.libtot = 0;
            text(' ');
          }
          s.libtime += 1;
          t.ran = random(1, 10);
          if (t.active.level >= 1) {
            s.libtime += 2;
          }
          if (t.active.level2 >= 1) {
            s.libtime += 1;
          }
          if (t.active.level2 >= 2) {
            s.libtime += 2;
          }
          if (t.active.level2 >= 3) {
            s.libtime += 3;
          }
          if (t.active.level2 >= 4) {
            s.libtime += 3;
          }
          el('div', { class: 'tex14px' }, () => {
            if (t.ran === 1) {
              text(
                ' You spend roughly three hours reading about the colonial history of Ikaanos – those marvelous first five years that defined everything you take for granted today; names, locations, borders and political structures.   ',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                " You place yourself in your comfortable armchair and spend roughly three hours reading about the mysteries of Raana's unexplored continents, especially the fabled Gandaria landmass that lies across the vast Irendorian sea. ",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                " After placing yourself next to one of the windows, you spend almost three hours indulged with a book that details the Hirnosso sightings and the mysterious explorer's disappearance in 2410. What were those mysterious lights that ascended to the skies over the Irendorian sea almost one hundred years ago? ",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                ' You spend over three hours completely mesmerized by an old, pre-severance book that details the odd political customs and traditions common among dignitaries that lived back in the 23rd century. The Bunsen dance. Binding trade agreements with blood. Space venting capital punishments. And so on. ',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                ' You spend almost three hours reading about the mysterious Illarians, talked about by old Gandarian colonists who were certain they shared the continent with a sentient and intelligent humanoid race that had built large cities in deep caverns underneath the ground. Fascinating.  ',
              );
            }
            text(' ');
            if (t.ran === 6) {
              text(
                ' After placing yourself next to one of the big windows, you spend almost three hours reading about the Haalu plateau – a densely forested highland to the west, supposedly filled with oil and other valuable minerals. Gaining control over this dangerous area would grant much wealth to the humans on Raana. ',
              );
            }
            text(' ');
            if (t.ran === 7) {
              text(
                ' You spend almost three hours reading about the vast North that lies beyond The Kingdom of David. Rugged plains, dense haal wood pine forests and treacherous mountain passes have so far only been visited by a few brave pelt hunters. ',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text(
                ' You spend roughly three hours diving into several interesting books that detail the theoretical reverse-engineering of circuit boards. So far, no scientist or factory on post-Severance Raana has been able to produce something that can match the nano-tech devices of old Earth. They are instead doomed to use century-old devices that are prone to failure.  ',
              );
            }
            text(' ');
            if (t.ran === 9) {
              text(
                ' You spend almost three hours diving into several different mathematical "problems" that not only widen your scientific knowledge, but also sharpen your intellect. One unsolved mystery, The Gaius theory, is of particular interest today. ',
              );
            }
            text(' ');
            if (t.ran === 10) {
              text(
                ' You spend over three hours reading about Raanic history – from the century old turmoil that followed The Severance to the somewhat less unstable days after the rise of The Second Republic under Chancellor Mordecai Adler. ',
              );
            }
          });
          if (s.libtot === 0 && s.libtime >= 100) {
            html(
              '<div class="tex8px"><br></div><strong>INTELLIGENCE:</strong> +1.<br><strong>Academics:</strong>' +
                ' +2.<br>',
            );
            s.aca += 2;
            s.masterint += 1;
            t.comp = true;
          }
          text(' ');
          if (s.libtot === 1 && s.libtime >= 100) {
            html('<div class="tex8px"><br></div><strong>INTELLIGENCE:</strong> +2.<br>');
            s.masterint += 2;
            t.comp = true;
          }
          text(' ');
          if (s.libtot === 2 && s.libtime >= 100) {
            html('<div class="tex8px"><br></div><strong>Science:</strong> +2.<br><strong>Academics:</strong> +1.<br>');
            s.tech += 2;
            s.aca += 1;
            t.comp = true;
          }
          text(' ');
          if (s.libtot === 3 && s.libtime >= 100) {
            html('<div class="tex8px"><br></div><strong>Occult:</strong> +1.<br><strong>Academics:</strong> +1.<br>');
            s.occult += 1;
            s.aca += 1;
            t.comp = true;
          }
          text(' ');
          if (s.libtot === 4 && s.libtime >= 100) {
            html('<div class="tex8px"><br></div><strong>Gambling:</strong> +2.<br><strong>Academics:</strong> +1.<br>');
            s.gambling += 2;
            s.aca += 1;
            t.comp = true;
          }
          text(' ');
          if (s.libtot === 5 && s.libtime >= 100) {
            html('<div class="tex8px"><br></div><strong>Academics:</strong> +3.<br><strong>Occult:</strong> +1<br>');
            s.occult += 1;
            s.aca += 3;
            t.comp = true;
          }
          text(' ');
          if (s.libtot === 6 && s.libtime >= 100) {
            html('<div class="tex8px"><br></div><strong>Science:</strong> +1.<br><strong>Academics:</strong> +2.<br>');
            s.tech += 1;
            s.aca += 2;
            t.comp = true;
          }
          text(' ');
          if (s.libtot === 7 && s.libtime >= 100) {
            html(
              '<div class="tex8px"><br></div><strong>INTELLIGENCE:</strong> +2.<br><strong>Academics:</strong>' +
                ' +1.<br>',
            );
            s.masterint += 2;
            s.aca += 1;
            t.comp = true;
          }
          el('div', { class: 'sessionlow' }, () => {
            el('center', {}, () => {
              if (t.comp === true) {
                html('<div class="blink_me green"><strong>SESSION COMPLETED!</strong></div>');
              } else {
                el('progress', { value: String(s.libtime), max: '100' });
                html('<br><strong>COMPLETED SESSIONS:</strong> ');
                show(s.libtot, '$libtot');
                text('/7. ');
              }
            });
          });
          addhours(3);
          text(' ');
          s.daycount += 30;
          text(' ');
          if (s.libtime >= 100) {
            s.libtot += 1;
            s.libtime = 0;
          }
          text(' ');
          s.spendlibtime = 2;
          text(' ');
          if (s.state === 0) {
            delete s.spendlibtime;
          }
          text(' ');
        } else {
          text(' ');
          if (t.active.level <= 0) {
            text(
              ' A newly installed library. The chamber itself is pretty austere but not lacking in functionality.  ',
            );
          }
          text(' ');
          if (t.active.level === 1 && t.active.level2 <= 2) {
            text(' A cozy library with new wallpaper, an antique Earth globe and many eye-pleasing decorations. ');
          }
          text(' ');
          if (t.active.level === 1 && t.active.level2 >= 3) {
            text(
              ' A luxurious Alexandrian library with new wallpaper, an antique Earth globe and many rare books that hold the local scholarly world in awe. ',
            );
          }
          html('<br><br><strong>Noteworthy collections:</strong> ');
          if (t.active.level2 <= 0) {
            html('<li>None.</li>');
          }
          text(' ');
          if (t.active.level2 >= 1) {
            html('<li>Encyclopædia Brittanica.</li>');
          }
          text(' ');
          if (t.active.level2 >= 2) {
            html('<li>Encyclopædia Raanica.</li>');
          }
          text(' ');
          if (t.active.level2 >= 3) {
            html('<li>Lost manuscripts of Hirnosso.</li>');
            if (s.occu3 === undefined) {
              s.occu3 = true;
              s.occult += 2;
            }
          }
          text(' ');
          if (t.active.level2 >= 4) {
            html('<li>Forbidden books of Awalei.</li>');
            if (s.occu4 === undefined) {
              s.occu4 = true;
              s.occult += 5;
            }
          }
          text('  ');
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 44) {
        text(' "The Dorms" is a ');
        if (s.measure === 2) {
          text('2,200 square feet');
        } else {
          text('200 square meter');
        }
        text(' room used as a sweatshop by whomever lived here before your family moved in. ');
        if (t.active.level <= 0) {
          text(
            ' Your brother turned this into a sleeping room for his planned slave empire. It is currently a dilapidated mess that smells of mold and rotten furniture.  ',
          );
        }
        text(' ');
        if (t.active.level >= 1) {
          text(' After an extensive renovation, this room now offers ');
          if (t.active.level >= 2) {
            text('over 70');
          } else {
            text('three dozen');
          }
          text(' comfortable beds and private storage facilities.  ');
        }
        html('<br><br><strong>Installed appliances:</strong><br>');
        if (t.active.level2 === 0) {
          html('<li>None.</li>');
        }
        text(' ');
        if (t.active.level2 >= 1) {
          html('<li>Cooking facilities.</li>');
        }
        text(' ');
        if (t.active.level2 >= 2) {
          el('li', {}, () => {
            text('Sound system');
            if (t.active.level2 >= 3) {
              text(' with a dedicated ENSYS unit');
            }
            text('.');
          });
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 46) {
        text(' ');
        if (t.active.level === 0) {
          html(
            ' This forgotten basement room has been left unused for years. Dust, old storage crates and broken furniture make it unsuitable for lessons in its current state. <br>' +
              '<br> It could be converted into a proper household classroom. ',
          );
        }
        text(' ');
        if (t.active.level === 1) {
          html(
            ' The old basement room has been renovated into a functional classroom with desks, shelves and a dedicated teaching area. <br>' +
              '<br>' +
              ' The basic Classroom can accommodate up to four students. It provides no bonus to learning rolls. ',
          );
        }
        text(' ');
        if (t.active.level >= 2) {
          html(
            ' The Classroom has been expanded and improved into a well-equipped private learning hall. <br><br>' +
              ' The improved Classroom can accommodate up to eight students and grants +5 to learning rolls. This bonus does not increase teaching caps. ',
          );
        }
        text(' ');
      }
      text('   ');
      if (t.active.type === 45) {
        text(' ');
        if (s.prisact === undefined) {
          text(' ');
          if (t.active.level <= 0) {
            text(' A very simple prison cell with a bucket, a ');
            if (t.active.furn6 >= 1) {
              text('single bed');
            } else {
              text('wall bunk');
            }
            text(' and a wooden bowl. ');
          }
          text(' ');
          if (t.active.level === 1) {
            text(' A decorated prison cell with a ');
            if (t.active.furn6 >= 1) {
              text('single bed');
            } else {
              text('wall bunk');
            }
            text(', a chair and a simple table for eating and doing recreational activities. ');
          }
          text(' ');
          t.activeroome = s.activeroom;
          text(' ');
          t.activeroome -= 10;
          text(' ');
          for (t.priso of values(s.npc)) {
            text(' ');
            if (t.priso.bondage === t.activeroome) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.priso.girlname, '_priso.girlname');
                text(' is currently held in this cell.');
              });
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' PRISON ACT. ');
          delete s.prisact;
          text(' ');
        }
        html('<br><br>');
      }
      text('  ');
    });
    text('  ');
  }
  text('  ');
  if (s.inputname === true) {
    el('center', {}, () => {
      html('<strong>NEW NAME</strong><br>');
      textbox('_active.name', '');
      html('<br><br>');
      el('div', { class: 'ulvendor' }, () => {
        action('Continue', () => {
          text('     ');
          t.active.name = t.active.name.trim();
          text(' ');
          delete s.inputname;
          text('     ');
          if (t.active.name === '') {
            text('         ');
            replace('#input-error', () => {
              html('<center>Please enter at least one character.</center>');
            });
            text('     ');
          } else {
            text('         ');
            goto('House2');
            text('     ');
          }
          text(' ');
        });
      });
      html('<span id="input-error"></span>');
    });
  }
}
