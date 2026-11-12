// Migrated from Twine passage "Toshi" (tags: gray no-transition nobr).
import { action, el, goto, html, image, include, link, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Toshi', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Toshi() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.toshpic = 0;
          include('GirlCheck');
          html('<div class="headsign">TOSHI GARDENS</div>');
          if (s.action === 0) {
            text(
              " You enter the once-thriving household of Toshi Oshiro - Raikan's Master Gardener. The garden's lushness indeed tells of this house's proud past and there's still a vibrant atmosphere of magic clinging to the ancient trees above you. ",
            );
            if (s.quest_mai === 1 && t.maihere !== true) {
              html('<br><br> Toshi Gardens seems eerily deserted today, however. ');
            }
            text(' ');
            if (s.quest_mai === undefined && t.maihere !== true) {
              html('<br><br> Toshi Gardens seems eerily deserted today, however. ');
            }
            text(' ');
            if (s.quest_mai === undefined && t.maihere === true) {
              html(
                '<br><br> Toshi Gardens seems eerily deserted today, however. <br><br><strong>Mai-Lynn:</strong> <em>' +
                  'This is... actually were I grew up. One day, the two of us can perhaps talk about my background. I wonder where my father is?</em>' +
                  ' ',
              );
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.adpos >= 1) {
            text(' ');
            if (s.adpos === 1) {
              html(
                ' You spot a sorry-looking man in his late 50s standing next to a koi pond in the western parts of the garden. <br>' +
                  '<br>' +
                  " You don't get any chance to act before Mai-Lynn rushes over to where the man is standing, bowing respectfully, like she's greeting a prominent teacher. <br>" +
                  '<br>' +
                  " They have time to exchange a few words before you're able to join their conversation, noting that they've not expressed any loving emotions so far that would indicate they're family. <br>" +
                  '<br><strong>Mai-Lynn:</strong> ',
              );
              el('em', {}, () => {
                html('(Whisper) Kono katadesu, Oto-sama.  <br><br> Oh. Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. Let me present my father. Toshi Gato Oshiro.');
              });
              text(' ');
              t.toshpic = 1;
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              t.toshpic = 2;
              html(' <strong>You:</strong> ');
              el('em', {}, () => {
                text("Mr. Oshiro. I'm ");
                show(s.pcFirstName, '$pcFirstName');
                text(' ');
                show(s.pcLastName, '$pcLastName');
                text(
                  ", your daughter's... employer. I must say, she's really impressed me so far and I'm enjoying her skills a great deal. You've taught her well.",
                );
              });
              html(
                '<br><br>' +
                  " Mr. Oshiro looks at you with sad eyes, like he's holding the weight of three generations of sorrow on his shoulders. <br>" +
                  '<br><strong>Mr. Oshiro:</strong> <em>' +
                  'Ah. Nice to finally meet you. Maji lives at a great distance after her last adventure. It is unfortunate but I am happy you finally brought her here.</em>' +
                  ' ',
              );
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              t.toshpic = 2;
              html(
                ' <strong>You:</strong> <em>' +
                  "By the way, Mr. Oshiro. Your flowering daughter told me about the hardships you've had to endure here in Raikan. Regarding some street gang and other nuisances. What's the issue, really? Can I help? </em>" +
                  '<br><br><strong>Mr. Oshiro:</strong> <em>' +
                  "(Long silence) It's all lost. Kurayami. I do not belong in this age, I'm afraid. What I do, what I specialize in, requires another way of life. It's hard to explain. <br>" +
                  '<br>' +
                  " Yes. Street gangs have run me out of business but I've also been affected by thieves and deceit. It's a mess and there's no way the house of Oshiro can regain their former glory in the current Seifu age. </em>" +
                  '<br><br> Mai-Lynn looks at you with an awkward gaze: <br><br><em>' +
                  'I\'m sorry. I warned you. My father talks in riddles. He\'s hard to understand sometimes. I tell him, "Pa Toshi, you speak like old story book".</em>' +
                  "<br><br> Both Mai-Lynn and Toshi chuckle over what's just been said. ",
              );
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              t.toshpic = 2;
              html(
                ' <strong>You:</strong> <em>' +
                  '(Laughter) No worries. I think I understand. What happened? Thieves? They stole your gold?</em><br>' +
                  '<br>',
              );
              if (s.raien1 >= 1) {
                html(
                  ' <strong>Mr. Oshiro:</strong> <em>' +
                    "It's a long story. We pay tax to Black Scorpion Gang on this side of river. Only 25 spearmen remain of our Botani, our army. They hold the other side of Fujami. That's the name of our life's stream going through Raikan.</em>" +
                    ' ',
                );
              } else {
                html(
                  ' <strong>Mr. Oshiro:</strong> <em>' +
                    "First of all - I've heard you've defeated The Black Scorpion. That means we don't have to pay more taxes to the evil blackness of Suriati. Raikan will soon prosper again, unless a new darkness rises from the Burakumin village. ... But it's too late for my business.</em>" +
                    ' ',
                );
              }
              html(
                '<br><br><em>' +
                  'At my lowest point, when Mai was up at that auction house, standing naked in front of hundred men who all knew that she came from established household in Raikan. At that point, I sold my precious winter seeds. I was planning to restart my garden when Mai got back but it never came to that. I made contact with local Raikan dealer. A businessman. He sold my famous seeds to the research facility in Crystal Hills. They are of great value - hybrids and spore prints of trans-continental origin. But I never got any money. I was promised twenty thousand dollars. The only thing I got was kūki (sad smile). <br>' +
                  '<br>' +
                  ' No money, not enough seeds. I have bled out like baneclaw mother getting defeated by Uriji. </em> ',
              );
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              t.toshpic = 2;
              html(
                ' <strong>You:</strong> <em>' +
                  'If someone would get those seeds back, would you be able to thrive again? Maybe we could make a business arrangement?</em>' +
                  '<br><br><strong>Mr. Oshiro:</strong> ',
              );
              el('em', {}, () => {
                text('Of course, that would enable me to restart everything and make both of us rich. But Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(
                  ", I'm afraid it's impossible. You'd need to be a Spheremaster lord to even get into that laboratory. It's a lost cause for us mortals.",
                );
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              t.toshpic = 2;
              html(
                " <strong>You:</strong> <em>Let's see what I can do. Okay. I'm a man with contacts.</em><br><br>" +
                  '<strong>Mai-Lynn:</strong> <em>Ota, this man is the real deal. Maybe he can help!</em><br><br>' +
                  '<strong>Mr. Oshiro:</strong> <em>' +
                  'Oh, Mai. Remember what I said. Hope is a silent killer. Never <strong>hope</strong>' +
                  ' for anything.</em><br><br><div class="blink_me"><strong>Journal updated!</strong></div><br><strong>' +
                  'New Interaction option enabled (TEA)!</strong><br><br><strong>Task:</strong>' +
                  ' Acquire x400 Ikoria seeds, x50 Danugah spore prints and x400 Letric seeds from Hunt Research Laboratories. ',
              );
              s.toshitea = 5;
              text(' ');
              s.quest_mai = 2;
              text(' ');
              s.adpos = 0;
              text(' ');
              s.intalk = false;
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              t.toshpic = 2;
              html(
                ' Toshi Oshiro eyes shine like The Two Moons when you present him the seeds inside his meager office. <br>' +
                  '<br><strong>Mr. Oshiro:</strong> <em>' +
                  'You did it! You actually did it, Sir. This is wonderful. I am truly in debt to you for the rest of my life (long bow).</em>' +
                  '<br><br><em>' +
                  "I hate to bring you bad news but these seeds, and especially the spores, are useless, or inert, without the proper fertilizer. I used to know a great hunter, Akira Ito, before he succumbed to the dangers of his own profession. He used to gather baneclaw dung for my hybrids - and it is that unique mix of chemicals I need to let these seeds grow. Well... That goes for all my seeds. There's no better fertilizer than baneclaw dung. It's my business secret (strained smile).</em>" +
                  '<br><br><em>' +
                  "If you could retrieve the dung somehow, maybe from traders in Kahill outpost, or directly from the baneclaw's lair, our business could start right away. But you have to promise me not to include Mai-Lynn in any dangerous excursions!</em>" +
                  '<br><br><div class="blink_me"><strong>Journal updated!</strong></div><br><br>',
              );
              s.quest_mai = 8;
              s.adpos = 0;
            }
            text(' ');
            if (s.adpos === 8) {
              html(
                ' You present a large batch of dung to Mr. Oshiro, who looks childishly thrilled over the smelly excrements. <br>' +
                  '<br><strong>Mr. Oshiro:</strong> ',
              );
              el('em', {}, () => {
                text('Hai! I am eternally grateful! We can now finally start our enterprise, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. Thank you. ');
                if (s.raien1 >= 1) {
                  text('Hopefully, The Black Scorpion will not demand too much pay to keep his goons away.');
                  t.budask = true;
                }
              });
              text(' ');
              if (t.budask === true && t.budhere === true) {
                html("<br><br><strong>Bud:</strong> <em>Haha, that rimes. You're awesome, Toshiman!</em> ");
              }
              html('<br><br>');
              include('MissionComp');
              text(' ');
              s.quest_mai = 10;
              text(' ');
              if (s.impflowers_toshi === undefined) {
                text(' ');
                s.impflowers_toshi = 0;
                text(' ');
                s.gale_toshi = 0;
                text(' ');
              }
              text(' ');
              s.adpos = 0;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 99) {
            text(' ');
            if (s.impflowers_toshi === undefined) {
              text(' ');
              s.impflowers_toshi = 0;
              text(' ');
              s.gale_toshi = 0;
              text(' ');
            }
            text(' ');
            t.firstshow = true;
            text(' ');
            include('InvEngine');
            text(' ');
            delete t.firstshow;
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                if (s.impflowers_toshi >= 1) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/buttflower.png');
                      },
                      () => {
                        text(' \t');
                        goto('Toshi');
                        text('     \t');
                        s.impflowers_toshi -= 1;
                        text(' ');
                        s.ownimpflowers += 1;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/buttflower.png');
                  });
                }
                text(' ');
                if (s.gale_toshi >= 1) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/galebutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Toshi');
                        text('     \t');
                        s.gale_toshi -= 1;
                        text(' ');
                        s.owngale += 1;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/galebutt.png');
                  });
                }
              });
              html('<br><br>');
              el('div', { class: 'padd10left' }, () => {
                el('div', { class: 'row padd40left' }, () => {
                  el('div', { class: 'resholder' }, () => {
                    html('<strong>AVAILABLE:</strong> ');
                    show(s.impflowers_toshi, '$impflowers_toshi');
                  });
                  el('div', { class: 'resholder padd50left' }, () => {
                    html('<strong>AVAILABLE:</strong> ');
                    show(s.gale_toshi, '$gale_toshi');
                  });
                });
              });
            });
            html('<br>');
            if (s.impflowers_toshi >= 1 || s.gale_toshi >= 1) {
              el('div', { class: 'ulvendor' }, () => {
                el('center', {}, () => {
                  action('harvest all', () => {
                    text(' ');
                    goto('Toshi');
                    text(' ');
                    if (s.impflowers_toshi >= 1) {
                      s.ownimpflowers += s.impflowers_toshi;
                    }
                    text(' ');
                    if (s.gale_toshi >= 1) {
                      s.owngale += s.gale_toshi;
                    }
                    text(' ');
                    s.take = true;
                    text('     \t');
                    s.impflowers_toshi = 0;
                    text('     \t');
                    s.gale_toshi = 0;
                    text(' ');
                  });
                });
              });
            } else {
              html('<center> <p class="ulvendorown">Harvest all</p> </center>');
            }
            text(' ');
          }
          text(' ');
          if (s.daycount <= 200 && s.action <= 1 && s.intalk !== true && s.quest_mai >= 9 && s.toshitea >= 1) {
            el('div', { class: 'bellplace' }, () => {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + '/Stuff/tea.png');
                  },
                  () => {
                    text(' \t');
                    goto('Toshi');
                    text('     \t');
                    s.stampoints += 1;
                    text('             \t');
                    s.toshitea -= 1;
                    text(' \t');
                    addmins(18);
                    text('     ');
                    s.daycount += 3;
                    text('     ');
                    s.masterhunger += 1;
                    text(' ');
                  },
                );
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 99) {
            text(' ');
            if (s.event >= 1) {
              text(' ');
              include('InvEngine2');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/toshi1.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action !== 99) {
            text(' ');
            if (t.toshpic === 0) {
              text(' ');
              image(s.imgpath + 'Interiors/toshi1.jpg');
              text(' ');
            }
            text(' ');
            if (t.toshpic === 1) {
              text(' ');
              image(s.imgpath + 'Interiors/toshi2.jpg');
              text(' ');
            }
            text(' ');
            if (t.toshpic === 2) {
              text(' ');
              image(s.imgpath + 'Interiors/toshi3.jpg');
              text(' ');
            }
            text('  ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.quest_mai === 1 && t.maihere === true) {
              text(' ');
              if (s.adpos === 0) {
                link('Talk to owner', 'Toshi', () => {
                  s.adpos = 1;
                  s.intalk = true;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                link('Present yourself', 'Toshi', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">Present yourself</p>');
                link('Inquire about investments', 'Toshi', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Tell me what happened', 'Toshi', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('What if you got them back?', 'Toshi', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link("I'll see what I can do", 'Toshi', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_mai >= 10 && s.inve.harg.three >= 2 && s.action === 1) {
              text(' ');
              link('Harvest', 'Toshi', () => {
                s.action = 4;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.quest_mai <= 9) {
              html('<p class="usedpass">Location menu</p>');
            }
            text(' ');
            if (s.quest_mai === 7) {
              link('Return seeds', 'Toshi', () => {
                s.adpos = 7;
              });
            }
            text(' ');
            if (s.quest_mai === 9 && s.ownbanedung >= 4) {
              link('Offer dung', 'Toshi', () => {
                s.adpos = 8;
                s.todung = s.ownbanedung;
                s.ownbanedung = 0;
                s.inve.harg.standing = 50;
              });
            }
            text(' ');
            if (s.quest_mai >= 10 && s.action !== 99 && s.action !== 4) {
              link('Location menu', 'Toshi', () => {
                s.actinv = 2;
                s.action = 99;
              });
            }
            text(' ');
            if (s.ver >= 10830) {
              text(' ');
              if (s.quest_mai >= 10 && s.action !== 99 && s.action !== 4 && s.npc.av12.state === 0) {
                link('Interact (Mai-Lynn)', 'RoamAdd', () => {
                  s.c_npc = 'av12';
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action === 99 || s.action === 4) {
              link('Back', 'Toshi', () => {
                s.action = 1;
              });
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
          if (s.adpos <= 0) {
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
