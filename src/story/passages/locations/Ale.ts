// Migrated from Twine passage "Ale" (tags: gray nobr no-transition).
import { el, hovertip, html, image, include, link, linkReplace, random, s, show, t, text } from '../../api';

export const meta = { name: 'Ale', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_Ale() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 77;
          s.inside = true;
          include('GirlCheck');
          if (s.alewins === undefined) {
            text(' ');
            s.alewins = 0;
            text(' ');
            s.aleboardwins = 0;
            text(' ');
            s.alerep = 0;
            text(' ');
            s.trulsnote = 0;
            text(' ');
          }
          t.kniferank = 33;
          t.kniferank -= s.alewins;
          if (s.days >= 300) {
            t.kniferank += 8;
          }
          if (s.days >= 500) {
            t.kniferank += 8;
          }
          if (s.days >= 800) {
            t.kniferank += 8;
          }
          if (s.days >= 1200) {
            t.kniferank += 8;
          }
          if (s.days >= 2000) {
            t.kniferank += 8;
          }
          if (t.kniferank < 1) {
            t.kniferank = 1;
          }
          t.boardrank = 28;
          t.boardrank -= s.aleboardwins;
          if (s.days >= 300) {
            t.boardrank += 5;
          }
          if (s.days >= 500) {
            t.boardrank += 4;
          }
          if (s.days >= 800) {
            t.boardrank += 5;
          }
          if (s.days >= 1200) {
            t.boardrank += 4;
          }
          if (s.days >= 2000) {
            t.boardrank += 5;
          }
          if (t.boardrank < 1) {
            t.boardrank = 1;
          }
          t.alerep = s.alerep;
          t.alerep += s.alewins;
          t.alerep += s.aleboardwins;
          html('<div class="headsign">THE ALEBARREL</div>');
          if (s.action === 0) {
            html(
              " You step into The Alebarrel, Myrdalen's most established tavern, run by the Baardson family since two generations back. <br>" +
                '<br>' +
                ' The heavy scent of smoke, fermented brews and tar hits your senses like a battle horn and the air hums pleasantly with low murmurs and laughter, punctuated by the occasional clatter of tankards.  <br>' +
                '<br> A worn painting of a ',
            );
            linkReplace(
              ' spaceship',
              () => {
                html(
                  '<strong>' +
                    'spaceship (The ISA Verrix - which carried the first 650 Scandinavians who settled on Raana)</strong>' +
                    ' ',
                );
              },
              true,
            );
            text(
              ' breaks the illusion of the otherwise medievalesque atmosphere, even if the motif is also a relic from a by-gone era.  ',
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 99) {
            text(' You decide to end your festivities at The Alebarrel - at least for now.  ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action >= 2) {
            text(' ');
            include('AleTexts');
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            html(
              " You're able to find the owner, Sten Baardson, at the bar counter. He's a broad-shouldered man with the look of someone who's spent more time at the allting fights than lifting coins in a tavern.  <br>" +
                '<br> Nearby stands his daughter, Agnes, a sharp-eyed ',
            );
            if (s.days <= 300) {
              text('seventeen-year-old girl');
            } else if (s.days <= 635) {
              text('18-year-old girl');
            } else if (s.days <= 990) {
              text('19-year-old girl');
            } else {
              text('young woman');
            }
            html(
              ' who helps run the tavern alongside her father, keeping a close watch on both the drinks and the guests. <br>' +
                '<br>',
            );
            t.ran = random(1, 10);
            html('<strong>Sten:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (s.trulsnote === 1) {
                text(' ');
                if (t.ran <= 4) {
                  text('Greetings, friend.');
                }
                text(' ');
                if (t.ran === 5) {
                  text('Greetings, ');
                  show(s.mctitle, '$mctitle');
                  text(". How's my brother doing?");
                }
                text(' ');
                if (t.ran === 6) {
                  text('Welcome, patron. I hope all is well.');
                }
                text(' ');
                if (t.ran === 7) {
                  text('Welcome. How can we serve you, my friend?');
                }
                text(' ');
                if (t.ran >= 8) {
                  text('Hello. How can I help you, friend?');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran === 1) {
                  text('Greetings. How can I help you, traveller?');
                }
                text(' ');
                if (t.ran === 2) {
                  text("Welcome in. Sit if you like. What'll it be?");
                }
                text(' ');
                if (t.ran === 3) {
                  text('Hello. What brings you to my bar?');
                }
                text(' ');
                if (t.ran === 4) {
                  text('You look like you’ve come a long way. Speak your business.');
                }
                text(' ');
                if (t.ran === 5) {
                  text('Good ');
                  if (s.daycount >= 40 && s.daycount <= 110) {
                    text('morning');
                  } else if (s.daycount <= 190) {
                    text('day');
                  } else {
                    text('evening');
                  }
                  text('. You need a drink? Food?');
                }
                text(' ');
                if (t.ran === 6) {
                  text('Greetings. Drink, food, or something else?');
                }
                text(' ');
                if (t.ran === 7) {
                  text('(Nods) Here to spend coin or just passing by?');
                }
                text(' ');
                if (t.ran === 8) {
                  text("What can I do for you? I got cold ale if you'd fancy a glass.");
                }
                text(' ');
                if (t.ran === 9) {
                  text('(Nods) Welcome.');
                }
                text(' ');
                if (t.ran === 10) {
                  text('(Nods) Traveller. How can I help you?');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (t.trulshere === true && s.trulsnote === 0) {
              html(
                '<br><br> The innkeeper suddenly turns toward one of your followers. <br><br><strong>Sten:</strong>' +
                  ' <em>' +
                  'Thor’s hammer… Truls!? Is that really you, brother? I have not seen you in years. Explain yourself.</em>' +
                  '<br><br><strong>Truls:</strong> <em>' +
                  'Explain myself? You know which path I chose when we last parted.</em><br><br>' +
                  ' He pauses for a long moment before continuing: <br><br>',
              );
              el('em', {}, () => {
                show(s.mctitle, '$mctitle');
                text(
                  ' here was once my enemy, but he defeated me in combat. I now serve him, and I have sworn my allegiance.',
                );
              });
              html('<br><br><strong>Sten:</strong> ');
              el('em', {}, () => {
                text('(Sighs) Then I can only hope ');
                show(s.mctitle, '$mctitle');
                text('’s path is a more righteous one, and that he keeps you from getting yourself killed.');
              });
              html(
                '<br><br><strong>Truls:</strong> <em>' +
                  'Ha. Righteous. You always were the pious one of the family, brother.</em><br><br>' +
                  ' After a long silence, the two brothers suddenly break into laughter and embrace each other. <br>' +
                  '<br><strong>Sten:</strong> <em>' +
                  'Truls… the black wolf of our family. I am truly glad to see you again. Enjoy yourself. All drinks are on the house - for you and your new commander.</em>' +
                  '<br> He gestures toward a young woman nearby. <br><em>' +
                  'And allow me to introduce Agnes, my daughter. You remember her from before. I have made her co-owner of The Alebarrel.</em>' +
                  '<br><br> Truls studies his niece for a moment before speaking. <br><br><strong>Truls:</strong> <em>' +
                  'You have grown, girl. Into a fine woman. Your father must be exhausted chasing suitors away.</em>' +
                  '<br><br><strong>Agnes:</strong> <em>Hello, uncle. No need to worry. I can take care of myself.</em>' +
                  '<br><br><strong>Sten:</strong> <em>' +
                  '(Laughs) She bites back, that one. I am not worried. Agnes is doing just fine.</em><br><br>' +
                  ' Sten pulls his brother into another embrace and speaks quietly, his voice muffled. <br><br><em>' +
                  'Härligt att se dig igen, bror. (Glances toward you) Är den här mannen pålitlig? Han ger dig inte mer problem nu, hoppas jag?</em>' +
                  '<br><br><strong>Truls:</strong> <em>' +
                  'Han är… väldigt speciell. Men jag trivs i hans hushåll. Det passar mig bättre än att stanna i Myrdalen. Det finns för mycket gammalt ont blod här.</em>' +
                  '<br><br> Sten nods, then turns back toward you with a smile. <br><br><em>' +
                  'As I said before, a friend of Truls does not pay for drink here. Help yourself to whatever we have to offer.</em>' +
                  '<br><br> Your <strong>Reputation (Alebarrel)</strong> has increased <strong>(+10)</strong>! ',
              );
              s.alerep += 10;
              text('  ');
              t.trulsshow = true;
              text(' ');
              s.trulsnote = 1;
              text(' ');
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 3 || s.action === 4) {
            text(' ');
            image(s.imgpath + 'Interiors/alebarrel3.jpg');
            text('  ');
          } else if (s.action === 5) {
            text(' ');
            image(s.imgpath + 'Interiors/alebarrel4.jpg');
            text('  ');
          } else if (s.action === 6) {
            text(' ');
            if (
              s.action7 === 'Jenny Svensson' ||
              s.action7 === 'Holly Holmgren' ||
              s.action7 === 'Engla Sot' ||
              s.action7 === 'Sigrid Åkesdotter'
            ) {
              text(' ');
              image(s.imgpath + 'Interiors/alebarrel5fem.jpg');
              text('  ');
            } else if (s.action7 === 'Agnes Baardson') {
              text(' ');
              image(s.imgpath + 'Interiors/alebarrel5agnes.jpg');
              text('  ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/alebarrel5.jpg');
              text('  ');
            }
            text(' ');
          } else if (s.intalk !== true) {
            text(' ');
            image(s.imgpath + 'Interiors/alebarrel.jpg');
            text(' ');
          } else {
            text(' ');
            if (t.trulsshow === true) {
              text(' ');
              image(s.imgpath + 'Interiors/alebarrel2truls.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/alebarrel2.jpg');
              text(' ');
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
            if (s.action <= 1) {
              text(' ');
              if (s.intalk !== true) {
                if (s.alefeast !== true) {
                  link('feast', 'Ale', () => {
                    s.action = 2;
                    s.alefeast = true;
                  });
                } else {
                  html('<p class="usedpass">feast</p>');
                }
              }
              text(' ');
            } else {
              text(' ');
              t.nogo = true;
              text(' ');
              if (s.action === 6 && s.action6 !== true) {
                text(' ');
                link('play for fun', 'Ale', () => {
                  s.action = 6;
                  s.action6 = true;
                  s.hbet = 50;
                });
                text(' ');
                if (s.cash >= 50) {
                  link('bet $50', 'Ale', () => {
                    s.action = 6;
                    s.action6 = true;
                    s.hbet = 50;
                  });
                }
                text(' ');
                if (s.cash >= 250) {
                  link('bet $250', 'Ale', () => {
                    s.action = 6;
                    s.action6 = true;
                    s.hbet = 250;
                  });
                }
                text(' ');
                if (s.cash >= 1000) {
                  link('bet $1,000', 'Ale', () => {
                    s.action = 6;
                    s.action6 = true;
                    s.hbet = 1000;
                  });
                }
                text(' ');
                t.noend = true;
                text(' ');
              } else {
                text(' ');
                if (s.action3 !== true) {
                  link('socialize', 'Ale', () => {
                    s.action = 3;
                    s.action3 = true;
                  });
                } else {
                  html('<p class="usedpass">socialize</p>');
                }
                text(' ');
                if (s.action4 !== true) {
                  link('drink!', 'Ale', () => {
                    s.action = 4;
                    s.action4 = true;
                  });
                } else {
                  html('<p class="usedpass">drink!</p>');
                }
                text(' ');
                if (s.action5 !== true) {
                  link('throw knives', 'Ale', () => {
                    s.action = 5;
                    s.action5 = true;
                  });
                } else {
                  html('<p class="usedpass">throw knives</p>');
                }
                text(' ');
                if (s.action6 !== true) {
                  link('play Hnefatafl', 'Ale', () => {
                    s.action = 6;
                  });
                } else {
                  html('<p class="usedpass">play Hnefatafl</p>');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action <= 1) {
              text(' ');
              if (s.intalk !== true) {
                text(' ');
                link('talk to owner', 'Ale', () => {
                  s.intalk = true;
                });
                text(' ');
              } else {
                text(' ');
                link('end conversation', 'Ale', () => {
                  s.intalk = false;
                });
                text(' ');
              }
              text(' ');
            } else if (s.action >= 2 && t.noend !== true) {
              text(' ');
              link('end', 'Ale', () => {
                s.action = 99;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            el('div', { class: 'interactbox' }, () => {
              t.alerep = s.alerep;
              t.alerep += s.alewins;
              t.alerep += s.aleboardwins;
              if (t.alerep > 150) {
                t.alerep = 150;
              }
              html('<strong>- KNIFE THROWING -</strong><br>');
              el('div', { class: 'tex11px' }, () => {
                html('<strong>TOTAL WINS:</strong> ');
                show(s.alewins, '$alewins');
                html('. <br><strong>CURRENT RANK:</strong> ');
                show(t.kniferank, '_kniferank');
                text('. ');
              });
              html('<div class="tex4px"><br></div><strong>- HNEFATAFL -</strong><br>');
              el('div', { class: 'tex11px' }, () => {
                html('<strong>TOTAL WINS:</strong> ');
                show(s.aleboardwins, '$aleboardwins');
                html('. <br><strong>CURRENT RANK:</strong> ');
                show(t.boardrank, '_boardrank');
                text('. ');
              });
              html('<div class="tex4px"><br></div><strong>- REPUTATION -</strong><br>');
              hovertip(
                () => {
                  show(t.alerep, '_alerep');
                  text('/150');
                },
                () => {
                  text(' ');
                  if (t.alerep <= 2) {
                    text(' Unfamiliar. ');
                  } else if (t.alerep <= 6) {
                    text(' Commoner. ');
                  } else if (t.alerep <= 14) {
                    text(' Familiar. ');
                  } else if (t.alerep <= 49) {
                    text(' Respected. ');
                  } else if (t.alerep <= 79) {
                    text(' Well-known. ');
                  } else if (t.alerep <= 99) {
                    text(' Renowned. ');
                  } else if (t.alerep <= 149) {
                    text(' Arch Patron. ');
                  } else {
                    text(' Legendary. ');
                  }
                  text(' ');
                },
              );
            });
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
