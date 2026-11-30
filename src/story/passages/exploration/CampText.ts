// Migrated from Twine passage "CampText" (tags: nobr).
import { el, html, random, s, show, t, text, values } from '../../api';

export const meta = { name: 'CampText', tags: ['nobr'] };

export default function p_CampText() {
  t.ran = random(1, 5);
  t.ran2 = random(1, 5);
  if (s.action1 === true) {
    text('  ');
    if (s.weatherroll <= 2) {
      text(
        " You're woken up by the rain bouncing off the canvas above your head. It's a stormy day with winds bashing your tent from all directions. ",
      );
    }
    text(' ');
    if (s.weatherroll >= 3 && s.weatherroll <= 5) {
      text(
        " You wake up hearing occasional rain drops and winds hitting the canvass above your head. It's not stormy outside – but it's far from a perfect day that awaits you. ",
      );
    }
    text(' ');
    if (s.weatherroll >= 6) {
      html(
        ' You wake up to see sun shining in from the entrance of your tent. It looks like a nice day outside! <br>' +
          '<br> What a perfect morning! You have regained <strong>1 Stamina point!</strong> ',
      );
      s.stampoints += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text('  ');
    if (s.wopos === 75) {
      text(
        " You decide to establish a camp in the overgrown areas of Kasey's Park. It feels almost like a hippie festival around here – with cries and laughs coming from nearby tents in adjacent clearings. There's also a thick smell of denaar smoke and vegetable stew that never seems to go away. ",
      );
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'Did you see those Freebooters we passed earlier? We better keep a watch tonight. Those guys looked… Very hungry.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('I can take first watch tonight. I have a bad feeling about this place.');
          }
          text(' ');
          if (t.ran === 3) {
            text("Let's hope we can get at least some sleep tonight.");
          }
          text(' ');
          if (t.ran === 4) {
            text("What's tonight's supper? Hey, is that tabasco beans?");
          }
          text(' ');
          if (t.ran === 5) {
            if (t.gengirlid === 1) {
              text(
                "This feels so cozy. I've camped alone with Mr. Robert so many times. Not… in an urban place like this, though.",
              );
            } else {
              text('I could do with some coffee. How about you, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('?');
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else if (t.baltak === true) {
      html(
        " You're able to gather enough dry firewood and salvage a surprising amount of useful equipment left behind by the previous expedition to establish a comfortable camp among the ruins. With tents raised, supplies organized and a small fire crackling nearby, the site begins to feel almost livable again. <br>" +
          '<br><strong>Kateryna:</strong> <em>' +
          'Now this is the very essence of an adventure. A warm fire, a proper camp and ancient ruins all around us... (Smiles) I could get used to this.</em>' +
          '<br><br><strong>Stacey:</strong> <em>' +
          "Once you do, there's no going back. I've been in this business for years. Never gets old.</em><br>" +
          '<br><strong>Kateryna:</strong> <em>' +
          "(Nods in appreciation) Despite all the horrors we've encountered, I feel more alive than ever.</em> ",
      );
      if (t.dunhamhere === true) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.npc.av14.girlname, '$npc.av14.girlname');
          text(':');
        });
        html(
          ' <em>' +
            'I know what you mean. I never imagined tracking down my old Master would lead to an adventure like this.</em>' +
            ' ',
        );
      }
      text(' ');
    } else if (s.wopos >= 100) {
      text(' You decide to establish your camp in a clearing ');
      if (t.ran === 1) {
        text('next to a small babbling brook.');
      }
      text(' ');
      if (t.ran === 2) {
        text('that lies nestled between two large rocks.');
      }
      text(' ');
      if (t.ran === 3) {
        text("close to a massive cliff that'll hopefully offer some protection against the weather tonight.");
        t.will = 1;
      }
      text(' ');
      if (t.ran === 4) {
        text('hidden deep withing a thick grove of trees.');
      }
      text(' ');
      if (t.ran === 5) {
        text("that's also home to a mysterious ruin from a long-forgotten building.");
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        t.ran = random(1, 5);
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("It's so quiet around here. ");
            if (t.ran2 === 1) {
              text('Except for that stream.');
            }
            text(' I love it.');
          }
          text(' ');
          if (t.ran === 2) {
            text('This is just what we needed. Ahh… Camp is all set. Shall I get some firewood?');
          }
          text(' ');
          if (t.ran === 3) {
            text(' ');
            if (t.genwill <= 10) {
              text('If we need a lookout tonight, this rock will be a perfect place for that.');
            } else {
              text('Oh… I could sleep for days. How about we hang here for a while?');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 4) {
            if (t.genwill <= 4) {
              text("I'll make your bedsheets ready, Master, and wait for you inside the tent.");
            } else {
              text("Oh… I feel so wasted. I'm not doing the cooking, okay?");
            }
          }
          text(' ');
          if (t.ran === 5) {
            if (t.genwill <= 4) {
              text(
                "I'll wait inside the tent, Master. You want a massage? Or any other pleasures? I'll make myself ready.",
              );
            } else {
              text("I'll go fetch some firewood. You could perhaps ready the food? If we're eating tonight?");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.crew <= 0) {
        html(
          '<br><br>' +
            " You're alone, free to contemplate on the mysteries of the Universe without anyone disturbing you. ",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action3 === true && s.action3b !== true) {
    text('  You decide to kill some time by just chilling in your camp. ');
    if (s.camp === 0) {
      html("<br><br> You've regained <strong>1 Stamina Point!</strong> ");
      s.stampoints += 1;
      text(' ');
    }
    text(' ');
    if (s.camp === 1) {
      html("<br><br> You've regained <strong>2 Stamina Points!</strong> ");
      s.stampoints += 2;
      text(' ');
    }
    text(' ');
    if (s.camp === 2) {
      html("<br><br> You've regained <strong>4 Stamina Points</strong> and <strong>1 Health!</strong> ");
      s.stampoints += 4;
      text(' ');
      s.masterhealth += 1;
      text(' ');
    }
    text(' ');
    if (t.genmerc !== undefined) {
      html('<br><br>');
      t.ran = random(1, 20);
      el('strong', {}, () => {
        show(t.genmerc, '_genmerc');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Ah. This was nice.');
        }
        text(' ');
        if (t.ran === 2) {
          text('A good moment of rest.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Where are we heading next, Commander?');
        }
        text(' ');
        if (t.ran === 4) {
          text('A welcome break from the road.');
        }
        text(' ');
        if (t.ran === 5) {
          text('We really needed this.');
        }
        text(' ');
        if (t.ran === 6) {
          text('A little rest goes a long way.');
        }
        text(' ');
        if (t.ran === 7) {
          text('Feels good to sit for a while.');
        }
        text(' ');
        if (t.ran === 8) {
          text('A quiet moment at last.');
        }
        text(' ');
        if (t.ran === 9) {
          text('I could get used to this.');
        }
        text(' ');
        if (t.ran === 10) {
          text('Just what we needed.');
        }
        text(' ');
        if (t.ran === 11) {
          text('Ahh… A moment to breathe.');
        }
        text(' ');
        if (t.ran === 12) {
          text('Not a bad stop.');
        }
        text(' ');
        if (t.ran === 13) {
          text('So what are your plans, Commander? Heading back out soon?');
        }
        text(' ');
        if (t.ran === 14) {
          text('A small comfort...');
        }
        text(' ');
        if (t.ran === 15) {
          text('A bit of peace, at least.');
        }
        text(' ');
        if (t.ran === 16) {
          text('Ah. That helped.');
        }
        text(' ');
        if (t.ran === 17) {
          text('I feel better already.');
        }
        text(' ');
        if (t.ran === 18) {
          text('A decent pause in the journey.');
        }
        text(' ');
        if (t.ran === 19) {
          text('A welcoming pause.');
        }
        text(' ');
        if (t.ran === 20) {
          text("(Smiles) Back to it soon enough. Here's some water, Commander (throws you a water bottle)");
        }
        text(' ');
      });
      text(' ');
    }
    html('<br>');
    for (t.campers of values(s.npc)) {
      text(' ');
      if (t.campers.dayblock === 999) {
        text(' ');
        if (s.camp === 0) {
          html('<br>');
          show(t.campers.girlname, '_campers.girlname');
          html(' has regained <strong>1 Stamina point!</strong>');
          t.campers.tempstamina += 1;
        }
        text(' ');
        if (s.camp === 1) {
          html('<br>');
          show(t.campers.girlname, '_campers.girlname');
          html(' has regained <strong>2 Stamina points!</strong>');
          t.campers.tempstamina += 2;
        }
        text(' ');
        if (s.camp === 2) {
          html('<br>');
          show(t.campers.girlname, '_campers.girlname');
          html(' has regained <strong>4 Stamina points</strong> and <strong>1 Health!</strong>');
          t.campers.tempstamina += 4;
          t.campers.health += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.action3b = true;
    text(' ');
  }
}
