// Migrated from Twine passage "LibTexts" (tags: nobr).
import { action, el, goto, html, image, imageLink, include, link, popup, s, show, t, text, timed } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'LibTexts', tags: ['nobr'] };

export default function p_LibTexts() {
  el('div', { class: 'tex14px' }, () => {
    if (s.action === 1) {
      text(' ');
      if (t.side === 1) {
        html(
          '<div class="tex10px"><br></div><center><div class="tex19px"><strong>THE PROWLER</strong></div><br>' +
            ' <em>A short account by Atticus Leclerc – June, 2475</em>  </center><div class="tex10px"><br></div>' +
            ' I never saw it coming. I was so intrigued by the possibilities and the reality-bending insights it provided me, that withdrawal was too late when I finally realized it had latched onto and started to eat my soul. <br>' +
            '<div class="tex10px"><br></div>' +
            ' It was just a couple of months ago, after an old friend of mine had come for an afternoon drink in my garden, that the horrors began. This man, whose name shall remain unmentioned since his fate was even worse than mine, introduced me to a group of highly influential people after I\'d taken interest in something he called "a business arrangement". <br>' +
            '<div class="tex10px"><br></div>' +
            " The fellowship met up for a nightly round of introductions at Sinner's pond in Crow's End, opposite Lara's Inn, where they informed me about my responsibilities and what I should expect after fully devoting myself to their cause. ",
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          '<div class="tex10px"><br></div>' +
            ' The following two months filled my life with awe-inducing experiences that catapulted my mind into dimensions that I never thought existed.  <br>' +
            '<div class="tex10px"><br></div>' +
            ' There are powers on Raana, powers coming from below, seeping through the ground and churning its way into every living organism on the planet\'s surface. Most people ignore it, or talk about "radiation from the core", just to categorize and explain something that normal science can\'t explain. <br>' +
            '<div class="tex10px"><br></div>' +
            " My new acquaintances knew it was more than just geological frequencies. It was something intelligent. Something that slept deep below, talking to those who wanted to listen. If you open your mind and let IT inside, you'll be granted tremendous insights, but at the cost of soul-withering terror.  <br>" +
            '<div class="tex10px"><br></div>' +
            ' There are ways to unfold your senses and taste the nectar of knowledge. I trained diligently for weeks before I had my first experience with the powers from beyond. And it was marvelous, it was universe-expanding, thrilling, euphoric, but also terrifying in ways I cannot explain. <br>',
        );
        el('center', {}, () => {
          el('div', { class: 'libcont' }, () => {
            link('CONTINUE', 'Library', () => {
              s.action = 2;
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      if (t.side === 1) {
        html(
          " The first time I made contact with Raana's deeply buried powers left me astonished. I welcomed it wholeheartedly and danced in the spheres of new understandings that was made available to me. Everything was crystal clear. The insights made me able to understand and foresee the world in ways that are not explainable. I was possessed by such intelligence that mere words in a book cannot justify the vastness that opened up in my mind. <br>" +
            '<div class="tex8px"><br></div>' +
            ' But something was not right. The power inside me had a life of its own. I could feel it prowling around inside my head, stubbornly pulling me away from reality and into a state of mind that was not human. <br>' +
            '<div class="tex8px"><br></div>' +
            ' My teachers knew this. They knew that the prowling darkness from the depths wanted to devour the minds of whomever called upon it. And the teachers offered me protection, but in exchange for total obedience. <br>' +
            '<div class="tex8px"><br></div>' +
            " It was my own fault. I saw it too late. My mind is now a prisoner to a terrible entity from beyond, and my body belongs to a malicious organization who's spreading its influence over Ikaanos at an alarming rate.  ",
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          " Perhaps it's Raana itself, acting through my teachers, set on an unknown goal that might end the last existing human civilization in the universe.  <br>" +
            '<div class="tex8px"><br></div> Only the <strong>Pentacle</strong>' +
            " holds back the prowler from beyond. It's a protective symbol, forged from a special metal that can only be found in deep caverns below the Beryll mountains.  <br>" +
            '<div class="tex8px"><br></div>' +
            " But the darkness is still there, even if you wear the pentacle around your neck. It's in your dreams and in your thoughts. You can see it standing in the shadows, calling you.  <br>" +
            '<div class="tex8px"><br></div>' +
            " I must strike back. I must cleanse Ikaanos from this plague of darkness that threatens to push us into a dimension of horror and death. I'll act tonight. May the Moons help me. <br>" +
            '<div class="tex5px"><br></div>',
        );
        el('center', {}, () => {
          if (s.state === 0) {
            html('<img src="Pics/Stuff/pentacle.png">');
          }
          text(' ');
          if (s.state === 1) {
            html('<img src="Pics/Stuff/pentacle.png">');
          }
        });
        if (s.quest_oldone === 3) {
          s.quest_oldone = 4;
          s.occult += 2;
          html('<div class="tex4px"><br></div><center><strong><em>Journal updated!</em></strong></center>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      el('div', { class: 'written tex14px bold' }, () => {
        if (t.side === 1) {
          text(' Dear ');
          show(s.pcFirstName, '$pcFirstName');
          html(
            '!<br>' +
              " I don't know why I call you \"dear.\" That's never really been my style. But I guess things are different now. We're not fighting for our father's attention anymore, and I don't feel like I have anything left to prove. <br>" +
              '<div class="tex10px"><br></div>' +
              " I wish I hadn't left you alone when we were kids. I wish we'd had the chance to grow up together under better circumstances. That's something I've carried with me for a long time, and one of the regrets that weighs on me the most. But I don’t have time for setting things straight and I certainly don't have time to write you a fancy letter telling how much I love you and that I'm so sorry things turned out the way they did. <br>" +
              '<div class="tex10px"><br></div>' +
              " As you've probably noticed by now, I signed my house and belongings over to you. It’s not nearly as impressive once you step inside. I always meant to renovate it and turn it into one of Redhaven’s finest condos. But once again, time got in the way. The one thing I never had enough of. ",
          );
        }
        text(' ');
        if (t.side === 2) {
          html(
            '<br>' +
              " I'll go and leave the owner's document to the sheriff later tonight but there's a special box I don’t feel comfortable handing over to that corrupted asshole. A locked chest containing what's left of my fortune; and our past. <br>" +
              '<div class="tex10px"><br></div>' +
              ' Remember our old clubhouse down in Stokke Hills? We spent so many days and nights there together. Well, at least I did. You were usually still too young to join in, though that never stopped you from making a scene whenever you felt like it. <br>' +
              '<div class="tex10px"><br></div>' +
              " I've left everything there. Buried beneath the factory floor. You remember the old hatch, don't you? I've covered it with dirt and debris. No one will ever find it unless they know exactly where to look. Bring a sledgehammer. <br>" +
              '<div class="tex10px"><br></div> Until we meet again, <br><em>Joseph</em><br><br>',
          );
          if (s.quest_bro === 2) {
            html('<center><div class="blink_me">JOURNAL UPDATED!</div></center>');
            s.quest_bro = 3;
          }
          text(' ');
        }
      });
    }
    text(' ');
    if (s.action === 4) {
      el('div', { class: 'written tex16px bold' }, () => {
        if (t.side === 1) {
          html('<br>');
          if (s.wateryspec3 >= 2) {
            el('center', {}, () => {
              if (s.owntext2 >= 2) {
                html(
                  ' WHERE THREE OLD MASTERS STAND <br><br> SEEKING HARBOR IN MOON-LIT LAND <br><br>' +
                    ' MUST YOU TEST YOUR STRENGTH OF HAND. <br><br> FOR MANY A YEARS, THEIR SECRET HAS BEEN <br><br>' +
                    ' PROTECTED BY A BLADE SO THIN <br><br> FROM THE OLD WORLD COMES A DEVICE <br><br>' +
                    ' TURNING YOUR ENEMIES TO ICE ',
                );
              } else {
                html(
                  ' TENA MUR EXAM DUB ADROWA <br><br> VOLTIMA EREXO XO ASFLWQ <br><br> VAGAL LEORA <br><br>' +
                    ' HEMAGUL DOMHERRE <br><br> VALIMUS XOTELIS VARALX <br><br> VARANTV HUFZ X= OBLAP EMEZIR. <br><br>' +
                    ' HOMAR LE XO AF XO LETMAX HEMILAN <br><br> RODOMBAN LASE XEO XO ',
                );
              }
            });
          }
          text(' ');
        }
        text(' ');
        if (t.side === 2) {
          html('<br>');
          if (s.owntext2 === 1) {
            el('center', {}, () => {
              html(
                ' WRANO ESTA FRES RFES AB <br><br> VANDO RASEW CGT PAWO <br><br> RUBI ASW OGLEBAR <br><br>' +
                  ' HMILL MULLE ABELS <br><br> ABALTOR BERENDIEN <br><br> FREM DEN SKAM ASE WOLX ',
              );
              if (s.deattemt === true) {
                text(' ');
                include('DiceRolls');
                text(' ');
                s.chance = s.masterint;
                text(' ');
                s.chance += s.tech;
                text(' ');
                s.chance -= s.skillroll;
                text(' ');
                s.chance -= 60;
                text(' ');
                t.int = true;
                text(' ');
                addmins(12);
                s.daycount += 2;
                s.stampoints -= 2;
                html('<br><br>');
                el('div', { class: 'tex14px future center' }, () => {
                  t.nodec = true;
                  html(
                    ' You try to decipher the two similar texts by <br>comparing them against each other.  <br><br>',
                  );
                  if (s.chance >= 1) {
                    text(' ');
                    include('Success');
                    text(' ');
                    s.owntext2 = 2;
                    text(' ');
                    timed('0.8s', () => {
                      text(' ');
                      goto('Library');
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.chance <= 0) {
                    text(' ');
                    include('Fail');
                    text(' ');
                    timed('1.4s', () => {
                      text(' ');
                      goto('Library');
                      text(' ');
                    });
                    text(' ');
                  }
                  html('<br><br>');
                });
                delete s.deattemt;
              }
              text(' ');
              if (s.owntext2 === 1 && s.stampoints >= 10 && s.wateryspec3 >= 2 && t.nodec !== true) {
                html('<br><br><br><br>');
                el('div', { class: 'ulsmall' }, () => {
                  link('Decipher', 'Library', () => {
                    s.deattemt = true;
                  });
                });
              }
            });
          }
          text(' ');
        }
      });
    }
    text(' ');
    if (s.action === 5) {
      el('div', { class: 'written tex16px bold' }, () => {
        if (t.side === 1) {
          html(
            '<div class="tex8px"><br></div>' +
              " I met her again today after school. My lovely Joanna. So sweet and innocent looking, but with a nasty streak in her that I have come to enjoy exploring. She is very submissive, and her lack of personal limits has proven to be a table of goodies that always offer something new. But this evening was completely different. We were both naked down in my basement, and she was tied up at the rack as usual, ready to let her professor teach her things that he can't teach when they're in the classroom with all the other students. <br>" +
              '<br>' +
              " I began by blindfolding her, tying it tightly around her head so that she couldn't see me or anything else. Then I started playing with her tits. The sight of my beautiful young student tied up like that, being played with by an older man who has taught her for years, made my cock stiffer than ever. ",
          );
        }
        text(' ');
        if (t.side === 2) {
          html(
            '<div class="tex8px"><br></div> "What are you going to do to me?" she asked. <br>' +
              ' "Just what I want to do," I said, reaching into my bag of toys and pulling out a large butt plug. I imagine the size would terrify her, if she had the ability to see. <br>' +
              '<br>' +
              " We went on for hours and moved into that borderline world of pain and discomfort that we've visited so many times before. The world my young girl both loves and fears after countless nights together with her mentor.  <br>" +
              '<br>' +
              " Her pussy was sore from our previous session, and I knew that she wouldn't last long if I decided to push this evening further into the realms of forbidden ecstasy. <br>" +
              '<br>But I did. And it was glorious. <br>',
          );
          el('center', {}, () => {
            el('div', { class: 'libcont' }, () => {
              link('CONTINUE', 'Library', () => {
                s.action = 55;
              });
            });
          });
        }
      });
    }
    text(' ');
    if (s.action === 55) {
      el('div', { class: 'written tex16px bold' }, () => {
        if (t.side === 1) {
          html(
            '<div class="tex8px"><br></div>' +
              " It was almost morning before my stamina had been depleted and I couldn't find the strength to plow through her body crevasses any longer. It was impressive in either case, how a 55-year-old man could last for an entire night like that. But it was just nature - the sight of a young female body gives more power to a man than a thousand denaar hits.  <br>" +
              '<br>' +
              ' My lover, my slave, looked like a rag doll hanging there, her limbs splayed wide open, her breasts swollen and bruised, her face covered with sweat and tears. <br>' +
              '<br> "Thank you, Sir." She said, before finally passing out. <br><br>' +
              ' How lucky I am that the Two Moons sent me this beautiful angel. She gives my life purpose and joy in ways I never knew existed. ',
          );
        }
        text(' ');
        if (t.side === 2) {
          html(
            '<div class="tex8px"><br></div>' +
              " Her father, my dear colleague Prof. Geller, has unfortunately been causing me trouble lately. He's been paying me visits and threatening me at work.  <br>" +
              '<br>' +
              ' Joanna has also been acting weird around him, and our unnatural relationship is now causing murmuring gossip at the Academy.  <br>' +
              '<br>' +
              " But yesterday moved this into a completely different path. Geller came to my house, armed with a shotgun. I didn't let him in of course, but his screams and threats woke up half of Crow's End before he finally grew tired and returned back to his house. <br>" +
              "I should hire some mercenaries. This is getting out of control. But I'll never give up my sweet, innocent Joanna. ",
          );
          s.knowmurder = 1;
          html('<br><div class="tex8px"><br></div><center><strong>Journal updated!</strong></center>');
        }
      });
    }
  });
  if (s.action === 6) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html('<br> To ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          '!<br>' +
            ' Our parents never understood the potential they carried in their blood. They never stopped to consider what our NAME demanded of them. And now our family is nearly gone, fading into the shrouds of history. <br>' +
            '<div class="tex10px"><br></div>' +
            " I intend to change that. You and I spent countless nights talking about our legacy when we were younger – lying awake in the dark, dreaming of how we'd one day become the true Masters of Raana. I refuse to believe those were merely the fantasies of two naïve boys lost in their imaginations. <br>" +
            '<div class="tex10px"><br></div>' +
            " That's why I'm setting out on a long journey. I may be gone for months – perhaps even years. If fate should decide otherwise and I never return, I've transferred everything I own to you. Keep it safe. Protect what remains of our family, and continue building our legacy while I'm gone. ",
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          '<br>' +
            " I'm sorry I can't tell you more. You'd probably think I've lost my mind. Besides, I don't want you lying awake at night worrying about things you can't change when your focus needs to be on the family business in Ikaanos. <br>" +
            '<div class="tex10px"><br></div> I wish you the very best, my dear brother! <br><br><br>',
        );
        el('div', { class: 'future center' }, () => {
          if (s.ownbrobook2 !== 2) {
            s.mchouse = 'HALIDOR';
            s.ownbrobook2 = 2;
            html('<br><br><div class="blink_me"><strong>JOURNAL UPDATED!</strong></div><br>');
          }
        });
      }
    });
  }
  text(' ');
  if (s.action === 7) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          '<div class="tex10px"><br></div><center>FREDRIK AMBER\'S NOTEBOOK</center><br> (02-02-88)<br>' +
            " After a round of good wishes from my colleagues and from my mentor Prof. Wolf, I trotted through upper Ikaanos toward Westside, with the beautiful morning sun rising behind me. I'm staying at a lodge called Sloppy Moe's tonight. Ghastly place. Spoke to the locals here about sightings and mysteries surrounding Yidhra temple. Not much useful information I'm afraid. Will move down to Stokke Hills tomorrow and hopefully reach the temple before dark.  <br>" +
            '<div class="tex10px"><br></div> (03-02-88) <br>' +
            " Tried to converse with a Stokke Hills gentleman that occupies a beautiful park. Barely got away with my life. Deranged man. This will be the last time I make an expedition deep into Westside's old districts without the safety and comfort of an armed guard.  ",
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          '<br>' +
            ' Spoke to a German shopkeeper named Gero. He had some interesting information to share. Professor Wolf was indeed right! The cultists perished in 2469. The corrupted Skyguard militia was finally forced to act after several reports of disappeared children and an increase of mindless worshippers. About 150 cultists were killed or enslaved when over 200 armed police men attacked the temple. Some managed to escape, and their leader, the beautiful and supposedly undying Adina Lee, was never found. <br>' +
            '<div class="tex10px"><br></div> (04-02-88)<br>' +
            ' At the temple. Saw interesting carvings. Made simulacrums for Professor Wolf. Hired a local mercenary to help me down below the temple. According to IC maps, the building connects to the old inert fuel depot for the ',
        );
        action('Golan Colony Ship', () => {
          s.tutorial = 41;
          popup('QuestTexts');
        });
        html(' that never arrived on Raana.  <br>');
        el('center', {}, () => {
          el('div', { class: 'libcont' }, () => {
            link('CONTINUE', 'Library', () => {
              s.action = 77;
            });
          });
        });
      }
    });
  }
  text(' ');
  if (s.action === 77) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          '<br>' +
            " Made it down to the basement. This is indeed a pre-severance tunnel system - a network of passageways that supposedly cover the entire underground of Kasey's Park. It has caved in on several spots so the main area is only reachable through another entry. <br>" +
            '<div class="tex10px"><br></div>' +
            ' Found specimen. Two genome codes. Strange? Is it a field computer malfunction? <br>' +
            '<div class="tex10px"><br></div> 8876ggkjhA46Q790Kkh6gfoKbNINJ44321jj8f6Affro9W<br>' +
            ' 8876ggkjhiAggQ187LkohhvdKbNINJ4432jjiAq2uy5Wf5<br><br><div class="tex10px"><br></div>' +
            " Professor Wolf's genome map not compatible with either, but shows similarities to Code 1. Must report and investigate this further. <br>" +
            '<div class="tex10px"><br></div>' +
            ' Mercenary mysteriously disappeared. Will head to exit and leave before darkness. ',
        );
      }
      text(' ');
      if (t.side === 2) {
        html('<br><br><br>');
        if (s.quest_yid === 3) {
          html('<center> JOURNAL UPDATED! </center>');
          s.quest_yid = 4;
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.action === 8) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          '<center>2489 A.D.</center><br><strong>JANUARY 15</strong><br>' +
            " I was meant to write the first words in my new diary (and important notebook!) sooner, but work out on Avonmore has been hard. The work has, however, also been exceptionally fruitful. I'll present my findings to our head chaplain in a month and hope it'll contribute to the breakthroughs in his recent studies. <br>" +
            '<br>' +
            " A re-transformation is quite possible. I've tried the serum on myself and it looks like my values are back to normal. - I need to go through the rite of passage a few more times to confirm this, however. <br>" +
            '<br><strong>January 21</strong><br>' +
            " Things took a turn for the worse today. Need more serum. Will head back to chaplain earlier. New location – James Thorndike's house. Earlier establishment compromised. Remember this. ",
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          '<br><strong>February 4</strong><br>' +
            ' Got back from HSQ. Took serum at 22:05. Waiting for its effects to kick in. Reading through the Kessian fragments again.  <br>' +
            '<br><strong>February 5</strong><br> Took second dose of serum at 06:15. <br><br><strong>' +
            'February 7</strong><br>' +
            ' I feel like a new man! Skin blots are gone. Enhanced physique. The humming inside me feels like an endless source of power instead of the degrading effect it had after my first rite. I didn’t sleep at all last night, but I feel more powerful and rejuvenated than ever. <br>' +
            '<br><strong>February 9</strong><br>' +
            ' Effects of serum have started to fade. Took new dose at 14:15. <br>',
        );
        if (s.oldone3 === 1) {
          html('<center><div class="blink_me">JOURNAL UPDATED!</div></center>');
          s.oldone3 = 2;
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.action === 9) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          ' December 15th, 2484<br>' +
            ' I have super-charged my portable reactor again and reached the results needed to make a full chemical transfusion. This is indeed the start of a new era. Finally, we can reproduce, and even exceed the transformative effects of quantum-enabled nanites. A feat even scientists on Earth have struggled so long to achieve. <br>' +
            '<br>' +
            " The world has been so unforgiving, after all. While I'm right now being orally serviced by a young slave, sitting in a large mansion right next to the beautiful Red River, the fall from my home in the stars caused a wound that has never truly healed. <br>" +
            '<br>' +
            " Now, at the age of 132 years, it's finally time for my revenge. Or, should I say, my reentry on the great stage of Raana. My plans, or call it my creation, will make me unbelievably rich and powerful enough to take back what's rightfully mine.   ",
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          ' December 24th, 2484<br>' +
            " Snow on Raana? Never thought that was possible. I remember a gush of white powder landing on the streets of Ikaanos back in the 2450s, but it's a truly remarkable sight down here.  <br>" +
            '<br> Made some final calibrations. Will do the first test tomorrow. <br><br> December 26th<br>' +
            " A tragedy, but also a glorious victory! I made a successful transformation today, creating the essence that'll finally restore my glory. Doing so, I unfortunately blew up the portable reactor. Alas, what is a 25-million-dollar machine compared to the wealth I am about to create from simple metal? <br>" +
            '<br> Will have to make some extensive electrical repair. <br>',
        );
        el('center', {}, () => {
          el('div', { class: 'libcont' }, () => {
            link('CONTINUE', 'ClueRead', () => {
              s.action = 999;
            });
          });
        });
      }
    });
  }
  text(' ');
  if (s.action === 999) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          ' Jan 24th, 2485<br>' +
            " Cultists, or whatever they are, have been sneaking around in the woods, throwing curious eyes as I'm walking to the laboratory. Good thing my father built a gate to protect our earthly ancestors – which I now in turn use to protect my fortunes. Not even a troop of Black Gunners could break through that defense. The new encryption key I've programmed also makes it safe from potential hacker-freaks that might give it a go, if I ever should get compromised. <br>" +
            '<br> Feb 13th, 2485<br>' +
            ' Work has been slow. Energy cells are a viable replacement for the melted reactor but the amount needed demands a larger ship to transport. I will travel through the storm tomorrow and leave Ashbury in the hands of my slave. I have not ventured out for several decades but my mission cannot be stopped by old comfort zones.  <br>' +
            '<br>',
        );
      }
      text(' ');
      if (t.side === 2) {
        text(' ');
        if (s.quest_amel === 3) {
          html(
            '<br><br><center> NEW LOCATION ADDED (Mausoleum)! <div class="blink_me"> <br><br>' +
              ' Journal updated! </div> </center>',
          );
          s.quest_amel = 4;
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.action === 10) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          ' January 5th, 2489<br>' +
            " New Years was so rad. The gang roved through Hammie after the stud guards refused to let us over to Em City. Fucking losers. But we ended up at this mansion owned by a friend's friend's parents instead and we were there for like two days. I met Erica. No interest. Good thing I got my real friends. <br>" +
            '<br>' +
            " Now I'm back in the good old dorms. Michelle is lying next to me. She's so cute, my little sleepy-head. Gonna wake her up now and head down to The Raanic Bean for some coffee. Our night together was MAGIC. <br>" +
            '<br> January 10th, 2489<br>' +
            ' Been working for our next exam. So boring. Who the fuck cares if this president did that on a planet that probably never existed. I mean, come on? Ikaanos is so big and so old. We humans have been here forever. I think we evolved on Raana, just like Mother says. Earth is just one big hoax.     ',
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          ' January 19th, 2489<br>' +
            ' Life is so unfair. Yesterday was MAGIC. Spent it with Michelle. I was so happy. Then my fucking uncle came and said that my future position at the Emerald Agency had been cancelled due to me failing at the exams.  <br>' +
            '<br>' +
            " He was really mad. He said that if I didn’t get triple A's, I'll be assigned to some mad timberlord outside Ikaanos, as a maid or something even worse. That I'd at least contribute to the family by doing physical chores like some slave.  <br>" +
            '<br> January 21th, 2489<br>' +
            ' I don’t give a shit about those exams. That asshole will never control me. I don’t care about my "father\'s" legacy but maybe I should make a go for it just to show that old bastard who really controls things around here. I\'ll go fetch Michelle and throw a really magic party tonight! ',
        );
        el('center', {}, () => {
          el('div', { class: 'libcont' }, () => {
            link('CONTINUE', 'ClueRead', () => {
              s.action = 101;
            });
          });
        });
      }
    });
  }
  text(' ');
  if (s.action === 101) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          ' Jan 24th, 2489<br>' +
            " I'm completely destroyed. Got a letter today. Uncle has cancelled my tutorship here at the Academy and wants me to start working with the timberlord right away. I'm crying as I'm writing these words. Why? It's a paradise here. Michelle. Fiona. Little Faye. Mother and my other Sisters in the Belows. Why are the Moons doing this to me? <br>" +
            '<br>' +
            " Can't tell anything to Michelle. That'll just upset my little heart. I'll never go to that asshole of a timberlord. I'm gonna solve this. Adrienne. You rule. <br>" +
            '<br> Feb 1st, 2489<br>' +
            " My day of reckoning. Plans have been set in motion. I'm moving to The Belows until this is settled. Will speak to Michelle once I've cleared everything. Don’t know how I'm gonna do that, though. Moons be with me. <br>" +
            '<br>',
        );
      }
      text(' ');
      if (t.side === 2) {
        text(' ');
        if (s.quest_miche === 8) {
          html('<br><br><br><br><center> <div class="blink_me"> Journal updated! </div> </center>');
          s.quest_miche = 9;
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.action === 102) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (s.action2 !== true) {
        text(' ');
        if (t.side === 1) {
          html(
            '<div class="tex10px"><br></div><strong>INTRODUCTION</strong><br>' +
              " The incantations and methods provided in this book are only meant for those who've begun their journey. They shalt not be read as a calling or as inspiration to start dabbling in the powers that lurk below us. <br>" +
              '<div class="tex10px"><br></div>' +
              ' In fact, this book should be seen as a stark warning – connecting your consciousness with <strong>' +
              'the chant from the depths</strong>' +
              " means, in almost all cases, a sentence worse than death. I am an exception, for various reasons. I don’t know if I should call myself lucky. Of course, as the legends say, finishing the path means that the walker will receive tremendous powers and insights about the universe's existence. Is it worth it? And I'm not only referring to the risk – just one in maybe 200 serious adventurers finish their inner quest – it's the overwhelming \"knowledge\" that seeps through you when you stagger past the glowing gates of Haalu – that experience alone could prove too much for your consciousness to handle. ",
          );
        }
        text(' ');
        if (t.side === 2) {
          html(
            '<br>' +
              " It's a knowledge that not only upends the universe as you know it, it's also an understanding about what terrible, uncontrollable forces that are now dwelling inside you.   <br>" +
              '<br>' +
              " If you have started your journey, it's not uncommon to experience the first signs of the Haalu rot, as it's commonly referred to in our circles. The rot will slowly transform you into an unspeakable being, strong but mindless, eventually killing your body and destroying your soul unless you know how to reverse its effects. <br>" +
              '<br>' +
              " The rot happens to those who fail to vibrate with the chant from the depths, it's the voice of Adem who has begun the act of discarding an unworthy seeker. Just like a dead animal rots in the forest, will a seeker rot away until there's nothing left but a carcass, animated by a lingering energy residue created by the presence of that which has been called forth. ",
          );
          el('div', { class: 'libcont2 lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/arrow.png', 'Library', () => {
              s.action2 = true;
            });
          });
        }
        text(' ');
      }
      text(' ');
      if (s.action2 === true) {
        text(' ');
        if (t.side === 1) {
          html(
            '<div class="tex10px"><br></div>' +
              ' What practical methods can then be used to avoid the rot? How can a seeker stay away from becoming tainted? Unfortunately, nothing exists in the physical world that can help with that matter. There are no psychedelic plants or strengthening potions that shield you from the side-effects of NOT having the same tone as the song of Adem. A seeker in the void must carry a strength of his own, a soul that can take the withering that all adventurers go through when adjusting their inner vibrations. <br>' +
              '<br> I myself almost became lost, despite carrying an inner belief that I was ready.   <br><br>' +
              " Now consider yourself warned. I'd advice a reader to close this book and never open its pages again. For any foolish seeker refusing my command, I hope my insights can offer a guiding hand that allows you to tread the abyss without becoming permanently lost.    ",
          );
          el('div', { class: 'libcont3 lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/arrow2.png', 'Library', () => {
              s.action2 = false;
            });
          });
        }
        text(' ');
        if (t.side === 2) {
          html('<div class="tex10px"><br></div>');
          el('center', {}, () => {
            el('div', { class: 'tex18px' }, () => {
              html('<br>');
              if (s.ownkessian === 1) {
                html(
                  '<div class="blink_me"> <strong>KESSIAN MANUSCRIPTS</strong><br>' +
                    ' added to "Skill Books" section!  </div>',
                );
                s.missiontake = true;
                s.ownkessian = 2;
              }
            });
          });
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.action === 103) {
    el('div', { class: 'written2' }, () => {
      if (s.action2 !== true) {
        text(' ');
        if (t.side === 1) {
          html(
            '<div class="tex10px"><br></div><strong>Day 1</strong><br>' +
              " I have to praise my own mental fortitude and ability to communicate with Raana's humanoid creatures. I've managed to get myself released from a dengi feeding camp after convincing the warlord Mub-Eh-Rak that my skills could come to use in their planned invasion of Hakusan. I've gotten all my equipment back and thought I'd make a thorough account of my unholy alliance with the dengi.  <br>" +
              '<div class="tex10px"><br></div>' +
              " I'm actually thrilled about the adventure that awaits me. I know for certain that Ikaanos cannot withstand the fury of the skull bearers. They are too powerful for mortal men, who'll break like twigs once the dengi have organized themselves. Two hundred and fifty years of waiting have created an army that cannot be matched by the pitiful remnants of the once great human race. <br>" +
              '<div class="tex10px"><br></div>' +
              " From what I've been able to estimate, a legion of war-frenzied dengis, counting above 5,000, are standing ready to invade northern Ikaanos at any day. They've armed and armored themselves with scrapped durasteel from pillaged Beryll research facilities. I see the fall of man unfolding in front of me. And I do nothing to stop it. ",
          );
        }
        text(' ');
        if (t.side === 2) {
          html(
            '<div class="tex10px"><br></div><strong>Day 3</strong><br>' +
              ' Under the protection of Mub-Eh-Rak, I\'ve been granted the honor of speaking with the other warlords. Dengi tongues are twisted but I was able to make out sounds that were intelligible enough to allow me to get an insight into what they\'re planning. Their spiritual leader, the "Garak-Ab-Atul", which means, "he who speaks with the monsters from the underground", has called for an unholy crusade against Ikaanos to secure a location of some sort that they want as their new sanctuary. The humans of Ikaanos are meant to be a sacrifice upon their new altar.  <br>' +
              '<div class="tex10px"><br></div>' +
              " Moons… I'm beginning to have second thoughts about this. As soon as I reach the coast of Irendoria, I have to secure a vessel and head for The Maiden Islands. Dengis fear water so that place should be safe even after Ikaanos has been overrun.   <br>" +
              '<div class="tex10px"><br></div>',
          );
          if (s.dengiocc === undefined) {
            html('<br><br><div class="future blink_me"> Your <strong>Occult skill (+1)</strong> has increased! </div>');
            s.occult += 1;
            s.dengiocc = true;
            s.missiontake = true;
          }
          el('div', { class: 'libcont2 lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/arrow.png', 'Library', () => {
              s.action2 = true;
            });
          });
        }
        text(' ');
      }
      text(' ');
      if (s.action2 === true) {
        text(' ');
        if (t.side === 1) {
          html(
            ' <strong>Day 4</strong><br>' +
              ' I\'ve had a chance to witness one of their "sacred" rituals today. The priests viciously killed two humans and hung their dismembered remains from a tree, before they were pulled down by The Plague Bearers, who make up a "God-infused" war party of some sort. The Plague Dengis seem to be able to communicate with the beasts that are held in walled-off crevasses. Beasts that the dengis plan to set free and use in the upcoming invasion. <br>' +
              '<br><strong>Day 6</strong><br>' +
              " We started our march today. Have reached outskirts of The Hakusan Empire. I'm exhausted. Dengis can travel over 50 miles per day without any signs of fatigue.    <br>" +
              '<br>' +
              " I've seen two other opportunists like myself in the dengi horde. Guess I'm not entirely alone. I try to convince myself that I am standing on the winning side.   ",
          );
          el('div', { class: 'libcont3 lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/arrow2.png', 'Library', () => {
              s.action2 = false;
            });
          });
        }
        text(' ');
        if (t.side === 2) {
          html(
            ' <strong>Dakon Castle</strong><br>' +
              " I'm writing this while sitting in the former Earl of Dakon's private chambers. We took Castle Dakon earlier today, and it was a display of unimaginable cruelty; I saw how the proud militia was dismembered, while still being alive, thrown to beasts and plague bearers like pieces of meat.  <br>" +
              '<br>' +
              " Sitting here, watching the beautiful artworks of a culture centuries old being burned on large bonfires, has made me confident on fulfilling my plans of escaping. I'll follow the war party down to Kasey's Park and then make my way into the city. There must be tons of vessels heading east, toward the Maidens. <br>" +
              '<br>' +
              " I have enough Dakon gold to purchase a comfortable seat in one of those ships. May the Moons give me enough strength to break away from the horrible events that've currently trapped me. I will repent. I will work for restoring the human race, wherever I might end up. That is my solemn promise.    <br>" +
              '<br> We marsh south tomorrow. ',
          );
        }
        text(' ');
      }
    });
  }
  text('  ');
  if (s.action === 104) {
    el('div', { class: 'tex13px' }, () => {
      if (t.side === 1) {
        html('<div class="tex10px"><br></div>');
        el('strong', {}, () => {
          text('Note 1 (');
          show(s.bookclue1.girlname, '$bookclue1.girlname');
          text('):');
        });
        html(
          ' A couple of days after I started working, one of the girls, Everette, invited me to a "girl luncheon" down in the basement. It was… a very special lunch, if I could even call it that. The two other girls were there as well, Maria and Elsa. After poking through her salad, Everette suggested they\'d all invite me to something she called "The Lesano Dance" tradition.  <br>' +
            '<br>' +
            ' The other girls agreed and stripped naked as casual as an emkid puts his shades on. Then they started dancing around in a circle to a rhythm that was shockingly unique, praising ',
        );
        if (s.bookclue1.int >= 80) {
          html(
            '<div class="green">(INTELLIGENCE check passed!)</div>' +
              ' someone they called "The Yellow Queen" – which seemed to be more of a vacant title than a real, existing person.',
          );
        } else {
          html(
            '<div class="red">(INTELLIGENCE check failed!)</div>' +
              " some strange benefactor that I couldn't really perceive or get my head around.",
          );
        }
        text(' ');
        if (s.bookclue1.likesadist >= 60) {
          html(
            '<div class="green">(Corruption check passed!)</div>' +
              ' It was pretty thrilling so I took my clothes off and joined the dance, which lasted for almost 30 minutes. I felt like there was someone watching us all the time – like from a hole in the door or something. It was a very strange and almost exciting feeling. Eventually, the girls shouted out some strange words and stopped dancing. We were all covered in sweat, panting from the exhausting orgy-like swirl of naked, young bodies.',
          );
        } else {
          html(
            '<div class="red">(Corruption check failed!)</div>' +
              " I decided not to join. It felt macabre in ways I couldn't deal with. The girls didn’t mind, though, swirling their naked bodies, shouting out strange words, going on for almost half an hour. I couldn’t help but notice that someone was watching from the other side of the door, however. I saw a pair of feet standing there, and the door was open by maybe an inch or two, giving a spectator a good view to watch the girls' sweat-covered bodies as they did their perverted thing.",
          );
        }
        text('  ');
      }
      text(' ');
      if (t.side === 2) {
        html('<div class="tex10px"><br></div>');
        el('strong', {}, () => {
          text('Note 2 (');
          show(s.bookclue2.girlname, '$bookclue2.girlname');
          text('):');
        });
        html(
          ' I\'ve noticed a strange "pattern" regarding a visitor that doesn’t seem to be a usual customer at The Secret Garden.  <br>' +
            '<br> At ten occasions, spread out over almost two weeks, a ',
        );
        if (s.bookclue2.aca >= 60) {
          html(
            '<div class="green">(Academics check passed!)</div>' +
              ' woman dressed in rural-like clothes common in the northern baronies',
          );
        } else {
          html('<div class="red">(Academics check failed!)</div> strangely-dressed woman');
        }
        html(
          ' has asked for Mrs. Bouchard, who led the visitor upstairs to the attic, where they discussed something privately. The woman then always leaves the bookstore with a package of unknown content. It doesn’t seem to contain books.  <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          text('Note 3 (');
          show(s.bookclue3.girlname, '$bookclue3.girlname');
          text('):');
        });
        text(
          " Today, one of Mrs. Buchard's girls, Elsa Wender, had a really bad panic attack. She was sobbing uncontrollably for almost an hour. ",
        );
        if (s.bookclue3.kind >= 50 && s.bookclue3.traitpure >= 25) {
          html(
            '<div class="green">(Kindness check passed!)</div>' +
              ' I managed to calm the girl down and she was very appreciative of the comfort I gave her. Miss Wender said Mrs. Bouchard doesn’t like it when her girls lose their sacred focus and excused herself, saying that I should forget all about it. She mentioned something about how Mrs. Bouchard had entrusted her with an important task but she didn’t say what that was. Elsa should definitely be investigated further. ',
          );
        } else {
          html(
            '<div class="red">(Kindness/Malevolent trait checkers failed!)</div>' +
              " It looked pretty pathetic. She's definitely not fit for surviving in this world. But I've suspected she's hiding something or has information about things that could be important. Maybe investigating her further could reveal more about what's so <em>" +
              'secret</em> about The Secret Garden. ',
          );
        }
        text(' ');
        if (s.quest_book === 1) {
          html('<br><br>');
          s.quest_book = 2;
          s.missiontake = true;
          s.quest_book2 = 1;
          s.quest_book3 = 1;
          s.quest_book4 = 1;
          html('<center><div class="blink_me"><strong>JOURNAL UPDATED!</strong></div></center>');
        }
        text(' ');
      }
    });
  }
  text('   ');
  if (s.action === 105) {
    el('div', { class: 'written' }, () => {
      if (t.side === 1) {
        html(
          '<div class="tex10px"><br></div><strong>My beloved and glorious Empress!</strong><br>' +
            " I'm entrusting your messenger with two vials of our newest version of the elixir. These should have none or very mild side-effects, even if the mind-zapping reaction is still present. I do believe that reaching a state of unconsciousness is vital for the molecules to properly attach to the brain's receptors. The surge would otherwise be too much to handle – especially when administrating the formulae to a young and inexperienced mind. <br>" +
            '<br>' +
            " Sister Everette is almost ready. I'll send her to you in a couple of weeks. I've also had a new student, ",
        );
        show(s.bookclue1.girlname, '$bookclue1.girlname');
        text(", who's been initiated by the other girls. ");
        if (s.bookclue1.likesadist >= 60) {
          text('She already seems very open-minded to our cause.');
        } else {
          text(
            "We still have a lot of work before she's open to our cause, however, but my maids are diligently doing their best.",
          );
        }
        text('  ');
      }
    });
    if (t.side === 2) {
      html(
        '<div class="written"> <div class="tex10px"><br></div>' +
          " I believe that we're still on schedule to administer the elixir on a wider scale. We'll begin with female students at The Academy, through my contacts with the convent in The Belows. <br>" +
          '<br>' +
          " The dreams I've been having lately, about our new world where women will rise up and take command over mankind, tell me that we're getting closer to our sacred goal. Soon, the <em>" +
          'men</em>' +
          " of Ikaanos are going to be our servants and you'll be crowned as the righteous Empress of Raana.  <br>" +
          '<br> I am forever your eternal servant. </div>',
      );
      if (s.quest_book3 === 3) {
        html('<br><br><br><br><br><center><div class="blink_me"><strong>JOURNAL UPDATED!</strong></div></center>');
        s.missiontake = true;
        s.quest_book3 = 4;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 106) {
    el('div', { class: 'written tex15px bold' }, () => {
      if (t.side === 1) {
        html(
          '<br> Eve leaves The Garden of Eden tomorrow. <br><br> Kill her followers and burn their bodies. <br>' +
            '<br> Take Eve to the canyon. The Snake wants her alive. <br><br>' +
            ' Alastor has been informed and knows her route. Rendezvous at the old location before striking.  <br>' +
            '<br><strong>Merihem</strong> ',
        );
      }
      text(' ');
      if (t.side === 2) {
        text(' ');
        if (s.quest_smr === 22) {
          html('<br><br><br>');
          include('Journal');
          text(' ');
          s.quest_smr = 23;
          text(' ');
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.action === 107) {
    text(' ');
    if (t.side === 1) {
      html(
        '<div class="tex14px"> <br> <strong>Mr. Blackwell</strong> <br><div class="tex5px"><br></div>' +
          " I am happy to inform you that I've reached the third stage in testing the cylinders you provided. The waves they emit are indeed a sub-radionic frequency that equals those readings we've recovered from the old SWG plant.   <br>" +
          '<div class="tex5px"><br></div>' +
          ' I believe we are standing on the threshold of breaching the Delta barrier with this new discovery. My project is however in need of a second cylinder as I have to cross their oscillation into a quantum state. Maybe your connections with USS Seneca might help in procuring another unit. Let me know if that is possible.  <br>' +
          '<div class="tex5px"><br></div>' +
          ' I am also sorry to hear about your recent backlash with the Lords of our House. Know that I believe in your research, what you do is decades ahead of its time. You are indeed a pioneer whose name will be recorded in history books to come. <br>' +
          '<br> Amir Hasan<br> 01.02.2487 </div>',
      );
    }
    text(' ');
    if (t.side === 2) {
      text(' ');
      image(s.imgpath + 'qpics/stuff/onyx.png');
      html('<br><br><br>');
      if (s.blackamir === 1) {
        html(
          '<center> <div class="blink_me"><strong>NEW DIALOGUE OPTIONS!<br>' +
            '(Kansas Adler &gt; Talk &gt; Ask)</strong></div> </center>',
        );
        s.blackamir = 2;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 108) {
    el('div', { class: 'tex13px' }, () => {
      if (t.side === 1) {
        html(
          ' <strong>PROJECT OVERLORD</strong><br> Notes on 3W cylinder effects<br><br><li><strong>' +
            'Compliance factor (human):</strong> 3(S1), 5(S2), 9(S3).</li>' +
            ' Test Subject 3 (Erebos) shows genuine signs of patriotism and desired submissiveness. Stage two initiated for S3. Test Subject 1 (Maid) shows disappointing results most likely attributed to insufficient intelligence. Test Subject 2 will (starting 100989) undergo another round of OL2 radiation. <br>' +
            '<br><li><strong>Compliance factor (ape):</strong> 1(S1), 2(S2), 1(S2).</li>' +
            ' Overall disappointing results, most likely attributed to the YG gene found in the Beryll test subjects. <br>' +
            '<br><li><strong>Compliance factor (baneclaw):</strong> 6(S1), 10(S2), 10(S3).</li>' +
            "  Test subject 1's mediocre results are most likely caused by brain damage inflicted upon capture. The other subjects have reached all of PROJECT OVERLORD'S parameters. See Mr. Hasan's notes for more details.  ",
        );
      }
      text(' ');
      if (t.side === 2) {
        html(
          '<div class="padd10left"> <strong>PROJECT OVERLORD (II)</strong><br>' +
            ' Lakka Mar site compromised. Testing new equipment at the old Sanguine facility in Watery Eyes shows varied results. Need to secure at least two additional cylinders.  <br>' +
            '<br> Mr. Hasan has moved the baneclaw subjects to a secret location in Celior (070889). <br><br>' +
            ' Ape (S1) terminated (081089). <br><br> Ape (S3) escaped (081189). <br><br> <strong>' +
            'The Fall of Constantinople</strong> second phase initiated.  </div>',
        );
        if (s.quest_smr === 33) {
          html('<br><br><br><br>');
          include('Journal');
          text(' ');
          s.quest_smr = 34;
          text(' ');
        }
        text(' ');
      }
    });
  }
  text(' ');
  if (s.action === 109) {
    el('div', { class: 'written' }, () => {
      if (t.side === 1) {
        html(
          ' Your enemy is not dead; it is in fact gaining strength. Powerful forces want to change the face of your beloved city.  <br>' +
            '<br> Next strike is imminent. <br><br>' +
            ' The truth can be revealed at the old Convay building in Watery Eyes. <br><br>' +
            ' Let this information be the first of many future exchanges.  <br><br> Servants of The Yellow Queen ',
        );
      }
    });
    if (t.side === 2) {
      html('<br><br><br>');
      if (s.quest_smr === 51) {
        text(' ');
        include('Journal');
        text(' ');
        s.quest_smr = 52;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
