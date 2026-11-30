// Migrated from Twine passage "CrawlDoEngine" (tags: nobr).
import { action, either, el, html, include, popup, random, s, show, t, text, values } from '../../api';

export const meta = { name: 'CrawlDoEngine', tags: ['nobr'] };

export default function p_CrawlDoEngine() {
  t.crawlers = 0;
  for (t.crawl of values(s.npc)) {
    text(' ');
    if (t.crawl.title === 5) {
      t.crawlers += 1;
    }
    text(' ');
  }
  text(' ');
  if (t.menusingher === undefined) {
    text(' ');
    t.menusingher = [];
    text(' ');
  }
  text(' ');
  if (t.femusingher === undefined) {
    text(' ');
    t.femusingher = [];
    text(' ');
  }
  text(' ');
  t.blockbirth = true;
  text(' ');
  t.crawlload = 0;
  text(' ');
  t.femuse = 0;
  text(' ');
  t.menuse = 0;
  text(' ');
  for (t.testnpc of values(s.npc)) {
    text('     ');
    if (
      t.testnpc.state >= 1 &&
      t.testnpc.usecrawl >= 1 &&
      t.npc.age >= 18 &&
      t.npc.girlid !== 353 &&
      t.testnpc.actnpc !== t.npc.actnpc
    ) {
      text('     ');
      if (
        t.testnpc.likesadist >= 50 ||
        t.testnpc.traitperv >= 51 ||
        t.testnpc.traitnymfo >= 70 ||
        (t.testnpc.sex === 1 && t.testnpc.likesadist >= 25)
      ) {
        text('         ');
        t.crawlload += 3;
        text('                     ');
        if (t.testnpc.sex === 1) {
          t.crawlload += 2;
          t.menuse += 1;
        }
        text('         ');
        if (t.testnpc.sex === 0) {
          t.femuse += 1;
        }
        text('         ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.crawlers >= 2) {
    text(' ');
    t.crawlload /= t.crawlers;
    text(' ');
    t.crawlload = Math.round(t.crawlload);
    text(' ');
  }
  text('  ');
  if (t.crawlload <= 3) {
    text(' ');
    include('GirlDoEngine');
    text(' ');
    t.noload = true;
    text(' ');
  }
  text(' ');
  if (t.crawlload >= 4 && t.crawlload <= 9) {
    text(' ');
    show(t.girlname, '_girlname');
    text(
      ' is performing her normal daily chores, even if her assigned role as a floor crawler forces her to spend at least an hour spread throughout the day ',
    );
    if (t.menuse >= t.femuse) {
      text('blowing cocks and spreading her buttcheeks for the pleasure of your male servants');
    } else {
      text("servicing your other girls' pussies");
    }
    text('. ');
  }
  text(' ');
  if (t.crawlload >= 10 && t.crawlload <= 19) {
    text(' ');
    show(t.girlname, '_girlname');
    text(
      "'s daily chores are constantly getting interrupted by other household occupants that are seeking to use her for their sexual gratification. ",
    );
  }
  text(' ');
  if (t.crawlload >= 20 && t.crawlload <= 49) {
    text(' ');
    show(t.girlname, '_girlname');
    text(
      " is having trouble performing her assigned chores as she's forced to spend at least half-a-dozen hours spread throughout the day servicing other men and women in your household. ",
    );
  }
  text(' ');
  if (t.crawlload >= 5 && t.crawlload <= 49) {
    html('<br><br>');
    if (t.npc.likesadist <= 39) {
      text(
        "Your servant also seems pretty uncomfortable while doing it. She's trying to view her title as a soulless duty that's hopefully over soon.",
      );
    }
    text(' ');
    if (t.npc.likesadist >= 40 && t.npc.likesadist <= 69) {
      text('While her task is of a very invasive nature, your ');
      show(t.callit, '_callit');
      text(
        " seems curious and not at all rejectful when someone grabs her and declares that she's about to perform her duties.",
      );
    }
    text(' ');
    if (t.npc.likesadist >= 70) {
      text('While the task of a floor crawler is certainly invasive and degenerate, ');
      show(t.girlname, '_girlname');
      text(' throws herself willingly at any man or woman who wants to taste her flesh. Your ');
      show(t.callit, '_callit');
      html(" receives a small <strong>Happiness bonus</strong> as long as she's assigned to this role.");
    }
    text(' ');
  }
  text(' ');
  if (t.crawlload >= 50 && t.crawlload <= 79) {
    text(' ');
    show(t.girlname, '_girlname');
    text(
      " is more or less constantly occupied providing your household with sexual services. She only gets a couple of breaks now and then before it's time to ",
    );
    if (t.menuse >= t.femuse) {
      text('spread her legs or blow another throbbing cock');
    } else {
      text('bury her face in another wet pussy');
    }
    text('.  ');
  }
  text(' ');
  if (t.crawlload >= 80) {
    text(' Your ');
    show(t.callit, '_callit');
    html(
      ' is constantly occupied with performing her task as a floor crawler.<br><br>' +
        " There's no end to her abuse at the hands of the large group of corrupted men and women in your household. ",
    );
  }
  text(' ');
  if (t.crawlload >= 50) {
    html('<br><br>');
    if (t.npc.likesadist <= 39) {
      html(
        "As the girl herself isn't of a corrupted nature, the duty as a fuck-toy is a great burden that has severe negative effects on her <strong>" +
          'Happiness</strong> and general well-being.',
      );
    }
    text(' ');
    if (t.npc.likesadist >= 40 && t.npc.likesadist <= 69) {
      text('While ');
      show(t.girlname, '_girlname');
      text(
        " is pretty curious when it comes to getting dominated, even this burden seems like it's almost too heavy to bear for the poor girl.",
      );
    }
    text(' ');
    if (t.npc.likesadist >= 70) {
      text(' Despite the unhealthy amount of physical wear, ');
      show(t.girlname, '_girlname');
      text(" seems to fully enjoy her position as everyone's fucktoy.");
    }
    text(' ');
  }
  text(' ');
  if (t.crawlload >= 4) {
    text(' ');
    t.femuse = 0;
    text(' ');
    t.menuse = 0;
    text(' ');
    t.ran = random(1, 8);
    text(' ');
    for (t.meuse of values(s.npc)) {
      text('  ');
      if (
        t.meuse.usecrawl >= 1 &&
        t.meuse.busy === 0 &&
        t.meuse.health >= 1 &&
        t.meuse.bondage <= 0 &&
        t.meuse.actnpc !== t.npc.actnpc &&
        t.meuse.state >= 1 &&
        t.meuse.age >= 18 &&
        t.meuse.girlid !== 353
      ) {
        text('     ');
        if (
          t.meuse.likesadist >= 50 ||
          t.meuse.traitperv >= 51 ||
          t.meuse.traitnymfo >= 70 ||
          (t.meuse.sex === 1 && t.meuse.likesadist >= 25)
        ) {
          text(' ');
          t.useran = random(1, 4);
          text('  ');
          t.sexroll = either(1, 1, 0);
          text('  ');
          if (t.crawlload >= 8) {
            t.useran -= 1;
          }
          text(' ');
          if (t.crawlload >= 20) {
            t.useran -= 1;
          }
          text('  ');
          delete t.blockfc;
          text('  ');
          if (t.npc.girlid === 1 && (t.meuse.girlid === 42 || t.meuse.girlid === 214 || t.meuse.girlid === 362)) {
            t.blockfc = true;
          }
          text(' ');
          if (t.npc.girlid === 42 && (t.meuse.girlid === 1 || t.meuse.girlid === 214 || t.meuse.girlid === 362)) {
            t.blockfc = true;
          }
          text('  ');
          if (t.npc.girlid === 18 && t.meuse.girlid === 19) {
            t.blockfc = true;
          }
          text('  ');
          if (t.npc.girlid === 218 && (t.meuse.girlid === 217 || t.meuse.girlid === 23)) {
            t.blockfc = true;
          }
          text(' ');
          if (t.npc.girlid === 217 && t.meuse.girlid === 218) {
            t.blockfc = true;
          }
          text('  ');
          if (t.npc.girlid === 51 && (t.meuse.girlid === 48 || t.meuse.girlid === 52)) {
            t.blockfc = true;
          }
          text('  ');
          if (t.npc.girlid === 52 && (t.meuse.girlid === 48 || t.meuse.girlid === 51)) {
            t.blockfc = true;
          }
          text('  ');
          if (t.npc.girlid === 213 && t.meuse.girlid === 360) {
            t.blockfc = true;
          }
          text('  ');
          if (t.meuse.mychild === true && t.npc.mychild === true) {
            t.blockfc = true;
          }
          text(' ');
          if (t.meuse.mother === t.npc.girlname) {
            t.blockfc = true;
          }
          text(' ');
          if (t.npc.mother === t.meuse.girlname) {
            t.blockfc = true;
          }
          text(' ');
          if (t.blockfc !== true) {
            text(' ');
            if (t.meuse.sex === 0) {
              text(' ');
              t.name1 = t.meuse.girlname + ' ' + t.meuse.last + ' (' + 'Corruption: ' + t.meuse.likesadist + ')';
              text(' ');
              t.femuse += 1;
              text(' ');
              t.femusingher.push(t.name1);
              text(' ');
            }
            text(' ');
            if (t.meuse.sex === 1) {
              text(' ');
              t.menuse += 1;
              text(' ');
              t.name2 = t.meuse.girlname + ' ' + t.meuse.last + ' (' + 'Corruption: ' + t.meuse.likesadist + ')';
              text(' ');
              t.menusingher.push(t.name2);
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (
            t.useran <= 1 &&
            t.meuse.sex === t.sexroll &&
            t.blockfc !== true &&
            s.fcevent === undefined &&
            t.stopuse !== true
          ) {
            text(' ');
            t.user = t.meuse.girlname;
            text(' ');
            t.usersex = t.meuse.sex;
            text(' ');
            t.raanaVeraSelectedCrawlerUserV1628 = t.meuse;
            text(' ');
            t.stopuse = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.user !== undefined) {
      html('<br><br>');
      s.fcevent = true;
      if (
        t.raanaVeraSelectedCrawlerUserV1628 !== undefined &&
        t.raanaVeraSelectedCrawlerUserV1628.raanaVeraKestrel === true &&
        t.raanaVeraSelectedCrawlerUserV1628.raanaEvilBitch === true &&
        t.raanaVeraSelectedCrawlerUserV1628.age >= 18 &&
        t.npc.age >= 18
      ) {
        text('     ');
        t.raanaVeraSelectedCrawlerUserV1628.masterlove += 1;
        text('          ');
        t.raanaVeraSelectedCrawlerUserV1628.happiness += 1;
        text(' ');
      }
      if (t.usersex === 1) {
        text(' ');
        if (t.npc.belted >= 1) {
          text('  ');
          if (t.ran === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is currently providing ');
            show(t.user, '_user');
            text(' with a sloppy blowjob inside one of your storage rooms.');
          }
          text(' ');
          if (t.ran === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is currently being used by ');
            show(t.user, '_user');
            text(", who's holding her head firmly around the temples, thrusting his cock deep down her throat.");
          }
          text(' ');
          if (t.ran === 3) {
            text('You find ');
            show(t.npc.girlname, '_npc.girlname');
            text(" inside her designated bed chamber, where she's being deepthroated by ");
            show(t.user, '_user');
            text(". She's naked, except for the crude belt device that's strapped around her waist.");
          }
          text(' ');
          if (t.ran === 4) {
            text('You find ');
            show(t.npc.girlname, '_npc.girlname');
            text(' together with ');
            show(t.user, '_user');
            text(" inside your living room, where she's providing him with a blowjob. ");
          }
          text(' ');
          if (t.ran === 5) {
            text('You catch ');
            show(t.npc.girlname, '_npc.girlname');
            text(' together with ');
            show(t.user, '_user');
            text(", who's currently receiving a blowjob. ");
          }
          text(' ');
          if (t.ran === 6) {
            text('You find ');
            show(t.npc.girlname, '_npc.girlname');
            text(" inside one of your sheds, where she's currently serving ");
            show(t.user, '_user');
            text(' with a sloppy blowjob.');
          }
          text(' ');
          if (t.ran === 7) {
            text('You catch ');
            show(t.girlname, '_girlname');
            text(' emerging from one of your bedrooms after having served ');
            show(t.user, '_user');
            text(' orally.');
          }
          text(' ');
          if (t.ran === 8) {
            text('You catch ');
            show(t.npc.girlname, '_npc.girlname');
            text(' together with ');
            show(t.user, '_user');
            text(", who's just received a long and sloppy blowjob inside one of your bathrooms.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is currently providing ');
            show(t.user, '_user');
            text(' with a blowjob inside one of your storage rooms.');
          }
          text(' ');
          if (t.ran === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is currently being used by ');
            show(t.user, '_user');
            text(", who's bent the girl over a bed, where he's pounding her ass with savage thrusts.");
          }
          text(' ');
          if (t.ran === 3) {
            text('You find ');
            show(t.npc.girlname, '_npc.girlname');
            text(" inside her designated bed chamber, where she's being deepthroated by ");
            show(t.user, '_user');
            text('.');
          }
          text(' ');
          if (t.ran === 4) {
            show(t.user, '_user');
            text(' is currently pounding ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' pussy inside one of your bedrooms.');
          }
          text(' ');
          if (t.ran === 5) {
            text('You catch ');
            show(t.npc.girlname, '_npc.girlname');
            text(' together with ');
            show(t.user, '_user');
            text(", who's currently receiving a blowjob. ");
          }
          text(' ');
          if (t.ran === 6) {
            text('You find ');
            show(t.npc.girlname, '_npc.girlname');
            text(" inside one of your bedrooms, where she's just been relentlessly fucked by ");
            show(t.user, '_user');
            text('.');
          }
          text(' ');
          if (t.ran === 7) {
            text('You catch ');
            show(t.girlname, '_girlname');
            text(' emerging from one of your bedrooms after having served ');
            show(t.user, '_user');
            text(' orally.');
          }
          text(' ');
          if (t.ran === 8) {
            show(t.user, '_user');
            text(' has just finished pounding ');
            show(t.girlnames, '_girlnames');
            text(" body inside one of your household's bedrooms.");
          }
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(' together with ');
          show(t.user, '_user');
          text(", whose pussy's just been licked red by your designated floor crawler.");
        }
        text(' ');
        if (t.ran === 2) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(" inside one of your bedrooms, where she's been serving ");
          show(t.user, '_user');
          text(' orally with her tongue for over 30 minutes.');
        }
        text(' ');
        if (t.ran === 3) {
          text('You happen to catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' inside ');
          show(t.user, '_user');
          text(
            "'s designated bedchamber. Your Floor Crawler's lips are reddish after having serviced her female companion orally for close to 30 minutes.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('Your Floor Crawler is currently kneeling down between ');
          show(t.user, '_user');
          text("'s legs, with her face buried inside her female patron's pussy-lips.");
        }
        text(' ');
        if (t.ran === 5) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' together with ');
          show(t.user, '_user');
          text(' inside one of your bedchambers. Both girls are naked, ');
          show(t.npc.girlname, '_npc.girlname');
          text(' servicing her female companion orally. ');
        }
        text(' ');
        if (t.ran === 6) {
          text('Right now, ');
          show(t.npc.girlname, '_npc.girlname');
          text(' is occupied with serving ');
          show(t.user, '_user');
          text(', one of your other female household members, orally. ');
        }
        text(' ');
        if (t.ran === 7) {
          show(t.girlname, '_girlname');
          text(' has just finished licking ');
          show(t.user, '_user');
          text("'s pussy inside one of your bedrooms.");
        }
        text(' ');
        if (t.ran === 8) {
          show(t.girlname, '_girlname');
          text(' is currently being used by ');
          show(t.user, '_user');
          text(", who's holding your floor crawler's face tight against her wet pussy.");
        }
        text(' ');
      }
      html('<br><div class="tex10px"><br></div>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.likesadist <= 39) {
          text('  ');
          if (t.ran === 1) {
            text('Oh… ');
            show(s.mctitle, '$mctitle');
            text('. You need me for something?');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Wipes her mouth clean) Sir?');
          }
          text(' ');
          if (t.ran === 3) {
            text('(Tired look) Oh. ');
            show(s.callname, '$callname');
            text('. How can I assist you?');
          }
          text(' ');
          if (t.ran === 4) {
            text('(Looks at ');
            show(t.user, '_user');
            text(') I think ');
            show(s.callname, '$callname');
            text(' wants my attention. Thank… you for… using me.');
          }
          text(' ');
          if (t.ran === 5) {
            text('(Looks at ');
            show(t.user, '_user');
            text(') Thank… you, for using me. I believe ');
            show(s.callname, '$callname');
            text(' needs my attention now.');
          }
          text(' ');
          if (t.ran === 6) {
            text('Oh, ');
            show(s.callname, '$callname');
            text('. How… can I serve you?');
          }
          text(' ');
          if (t.ran === 7) {
            text('(Looks at you with watery eyes) You… need my services, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (t.ran === 8) {
            text('(Nods at ');
            show(t.user, '_user');
            text(") I… I think I'm needed elsewhere.");
          }
          text(' ');
        }
        text(' ');
        if (t.npc.likesadist >= 40 && t.npc.likesadist <= 69) {
          text('  ');
          if (t.npc.mychild === true) {
            text(' (Gives you a nervous smile) You want me for something? ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('(Smiles) Hello, ');
              show(s.callname, '$callname');
              text('. You want my services instead?');
            }
            text(' ');
            if (t.ran === 2) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. How may I be of service?');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Looks at ');
              show(t.user, '_user');
              text(') I… I believe ');
              show(s.callname, '$callname');
              text(' wishes my attention. Thank you for using me.');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Wipes her mouth clean) Sorry, ');
              show(s.callname, '$callname');
              text('. I was a bit occupied. How can I help you?');
            }
            text(' ');
            if (t.ran === 5) {
              text('Oh, ');
              show(s.callname, '$callname');
              text('. Am I needed somewhere?');
            }
            text(' ');
            if (t.ran === 6) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. Am I needed elsewhere?');
            }
            text(' ');
            if (t.ran === 7) {
              text('(Looks at ');
              show(t.user, '_user');
              text(") I hope you've enjoyed me… Yes, ");
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (t.ran === 8) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. You need me?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.npc.likesadist >= 70) {
          text('  ');
          if (t.npc.mychild === true) {
            text(' (Wipes her mouth and smiles at you) This is the best job ever, ');
            show(s.callname, '$callname');
            text('.  ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('(Smiles) Oh, ');
              show(s.callname, '$callname');
              text('. You want to use my body instead?');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Looks at ');
              show(t.user, '_user');
              text(') Thank you, I really enjoyed that. (Looks at you) Yes, how can I serve you, ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Smiles) MMmh… Hello, ');
              show(s.callname, '$callname');
              text('. You want to join in? I would be glad to have your cock inside me.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Mmmh… Oh, ');
              show(s.callname, '$callname');
              text('. You want my body for something?');
            }
            text(' ');
            if (t.ran === 5) {
              text('(Smiles) Oh, ');
              show(s.callname, '$callname');
              text('. You want me to serve you as well?');
            }
            text(' ');
            if (t.ran === 6) {
              text('(Looks at ');
              show(t.user, '_user');
              text(') Thank you for using my body like a fuck-toy. I now believe ');
              show(s.callname, '$callname');
              text(' wishes my presence elsewhere.');
            }
            text(' ');
            if (t.ran === 7) {
              text('(Pleasurable moans) Mmmh… ');
              show(s.callname, '$callname');
              text('. Want to join us?');
            }
            text(' ');
            if (t.ran === 8) {
              text('(Pleasurable moans, looks at ');
              show(t.user, '_user');
              text(') Thank you, but I believe ');
              show(s.callname, '$callname');
              text(' wants to take over. (Looks at you) How can I serve you?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text('   ');
  }
  text('  ');
  if (t.noload !== true) {
    el('div', { class: 'storybottom uppernocut' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          html('<strong>FEMALES SERVED</strong><br>');
          action(
            () => {
              show(t.femuse, '_femuse');
            },
            () => {
              s.tutorial = 374;
              popup('QuestTexts');
            },
          );
        });
        el('div', { class: 'resholderbig' }, () => {
          html('<strong>MALES SERVED</strong><br>');
          action(
            () => {
              show(t.menuse, '_menuse');
            },
            () => {
              s.tutorial = 375;
              popup('QuestTexts');
            },
          );
        });
        el('div', { class: 'resholderbig' }, () => {
          html('<strong>Workload</strong><br>');
          if (t.crawlload >= 50) {
            el('div', { class: 'red' }, () => {
              show(t.crawlload, '_crawlload');
              text('/100');
            });
          } else {
            text(' ');
            show(t.crawlload, '_crawlload');
            text('/100 ');
          }
        });
        el('div', { class: 'resholderbig' }, () => {
          html('<strong>active crawlers</strong><br>');
          show(t.crawlers, '_crawlers');
        });
      });
    });
  }
}
