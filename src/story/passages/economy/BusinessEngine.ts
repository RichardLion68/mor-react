// Migrated from Twine passage "BusinessEngine" (tags: menu gray no-transition).
import { action, el, goto, html, image, include, link, print, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'BusinessEngine', tags: ['menu', 'gray', 'no-transition'] };

export default function p_BusinessEngine() {
  setup.raanaTitanRepairCapturedNamesV1678();
  html('<br>');
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          el('div', { class: 'headsign' }, () => {
            if (s.scaving === 57) {
              text('Captured slaves');
            } else {
              text('BUSINESS OVERVIEW');
            }
          });
          if (s.scaving !== 57) {
            text(' ');
            if (s.invest === 1) {
              text(' ');
              if (s.stokkeen4 === 1) {
                html(
                  " You have the possibility to invest in the Felton Gang's business. They run several distilleries in Stokke Hills and sell their wares to poor worker families in the entire Westside area. <br>" +
                    '<br>' +
                    ' One in twenty bottles might cause temporary or permanent blindness until the unfortunate drinker gets his hands on a tendstim unit. <br>' +
                    '<br>' +
                    ' The Feltons see your investment as a life-long commitment. You will be involved in their business until someone takes them out. <div class="storybottom">' +
                    ' <div class="row"> <div class="vendorleft"> <center> <div class="introchofilled lefttex">' +
                    ' <div class="tex6px"><br></div> <center><strong>BUSINESS DETAILS</strong> </center>' +
                    ' <div class="vsmalltex"><hr color="black"></div> <div class="tex6px"><br></div> <strong>' +
                    'Cost: </strong> $1,200<br> <strong>Income:</strong> $18/day<br> <strong>Risks:</strong>' +
                    ' <div class="green">Minimal</div><br> </div> </center> </div> <div class="vendorright"> <em><strong>' +
                    ' <center>NOTE!</center><br>' +
                    ' Working with the Feltons will decrease your Influence (-2/day)! </strong></em> </div> </div> </div>',
                );
              } else {
                html('<center><em><strong>Business deal signed!</strong></em></center><br><br>');
                s.write = true;
                html(
                  '<strong>Boe:</strong> <em>Welcome onboard, fucker! Hey, boys, bring him a bottle of our finest!</em>' +
                    ' ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 2) {
              text(' ');
              if (s.wateryen3 === 1) {
                html(
                  " You have a possibility to invest in the Fälth brother's security business. They protect caravans, hunt slaves, and guard outposts all over Ikaanos Colony. <br>" +
                    '<br>' +
                    ' The Fälths see your investment as a life-long commitment. You will be involved in their business until someone takes them out. <div class="storybottom">' +
                    ' <div class="row"> <div class="vendorleft"> <center> <div class="introchofilled lefttex">' +
                    ' <div class="tex6px"><br></div> <center><strong>BUSINESS DETAILS</strong> </center>' +
                    ' <div class="vsmalltex"><hr color="black"></div> <div class="tex6px"><br></div> <strong>' +
                    'Cost: </strong> $1,500<br> <strong>Income:</strong> $25/day<br> <strong>Risks:</strong>' +
                    ' <div class="green">Minimal</div><br> </div> </center> </div> <div class="vendorright"> </div>' +
                    ' </div> </div>',
                );
              } else {
                html('<center><em><strong>Business deal signed!</strong></em></center><br><br>');
                s.write = true;
                html(
                  '<strong>Johan:</strong> <em>' +
                    "It's a nice to have you with us brother! We usually don't sell our shares for reduced price. You are a lucky man!</em>" +
                    '<br><br> The brawny man turns toward his brother and yells: <br><br><em>' +
                    'Du Erik, hämta en öl för helvete, vi har fått en investerare. Äntligen. Hoppas han håller denna gång bara...</em>' +
                    '<br><br><strong>Erik: </strong> <em>' +
                    'Det tror jag knappast. Du vet väl vad som hände sist? Jaja, okej, han får väl en fulöl då.</em><br>' +
                    '<br>' +
                    ' The other guy, Erik, throws you a glass bottle with a brownish liquid inside. It smells of hops when you remove the lid with a bottle opener. <br>' +
                    '<br><strong>Erik: </strong><em>Welcome onboard my friend and brother!</em> ',
                );
                s.falthday = 100;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 3) {
              text(' ');
              if (s.dockpunkspay === undefined) {
                text(' You can pay of the Dockyard Punks with a one-time fee');
                if (s.mctraitlaw >= 100) {
                  html('<div class="red">Disabled!</div> (trait effect)');
                }
                html(
                  ". That'll make them leave all your shipments alone - IF you have struck any deals, made investments, or started a business of your own. The Dockyard Punks will not disturb mercenary ventures or any other affairs involving excessive amounts of soldiers. <br>" +
                    '<br><strong>Punk leader: </strong><em>' +
                    "So yer' havin' some trouble, hey? Let us help you with that.</em> ",
                );
                if (s.mctraitlaw >= 100) {
                  html("<br><br><strong>You:</strong> <em>I won't deal with scums like you!</em> ");
                }
                html(
                  '<div class="storybottom"> <div class="row"> <div class="vendorleft"> <center>' +
                    ' <div class="introchofilled lefttex"> <div class="tex6px"><br></div> <center><strong>' +
                    'DETAILS</strong> </center> <div class="vsmalltex"><hr color="black"></div> <div class="tex6px"><br>' +
                    '</div> <strong>Required pay: </strong> $800<br> <strong>Validity:</strong> Permanent<br> </div>' +
                    ' </center> </div> <div class="vendorright"> <em><strong> <center>TRADE REVENUE LOSS</center>' +
                    ' <center>25-50%</center> </strong></em> </div> </div> </div>',
                );
              } else {
                html(
                  "<center><em><strong>Protector's fee has been paid!</strong></em></center><br><br><strong>" +
                    "Punk leader:</strong> <em>No one's gonna touch your goods from now on. You have my word.</em> ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 4) {
              text(' ');
              if (s.knowmurder === 2) {
                html(
                  ' <strong>You: </strong><em>' +
                    "I guess we could come to some form of agreement, if you're willing to pay for it.</em><br><br>" +
                    '<strong>Professor Geller: </strong><em>' +
                    'I\'ll do anything. Just... Just promise you\'ll leave me alone.</em><div class="storybottom">' +
                    ' <div class="row"> <div class="vendorleft"> <center> <div class="introchofilled lefttex">' +
                    ' <div class="tex6px"><br></div> <center><strong>DETAILS</strong> </center> <div class="vsmalltex">' +
                    '<hr color="black"></div> <div class="tex6px"><br></div> <strong>Income: </strong> $15/day<br>' +
                    ' <strong>Risks:</strong> Special<br> </div> </center> </div> <div class="vendorright"> <em><strong>' +
                    ' <center>NOTE!</center> <div class="padd10side">' +
                    " Involving yourself with the erratic professor will have a negative impact on your Influence (-2/day)! There's also a 1% daily risk that the professor dies or disappears from Ikaanos, which will immediately end your agreement. </div>" +
                    ' </strong></em> </div> </div> </div>',
                );
              } else {
                html('<center><em><strong>Extortion deal signed!</strong></em></center><br><br>');
                s.take = 2;
                html(
                  '<strong>Professor Geller:</strong> <em>' +
                    'Oh... Why does this still bother me. After all these years...</em> ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 5 && s.kaseytrade === undefined) {
              text(' ');
              s.descroll = random(1, 4);
              text(' ');
              if (s.action1 !== true) {
                html(
                  " The caravans passing through Kasey's orifice have been under the German tradesman Moritz Amboss' control since at least 20 years back.  <br>" +
                    '<br>' +
                    " You spot the old caravan master in one of the roomy tents, where he's currently discussing something with one of his colleagues: <br>" +
                    '<br>',
                );
                el('em', {}, () => {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      '"Verdammt ! Nur zwei Wagen heute? Die Marines werden richtig sauer sein ! Du weißt zu was Sie imstande sind!" ',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      '"Versuch einfach die Felle unter dem Getreide zu verstecken. Wir werden sie dann über die Skandinavier in Watery Eyes verticken."',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      '"Mann, das hast du echt gut hinbekommen, Stefan. Mit diesem hier werden wir einen weiteren Monat überstehen - mindestens." ',
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text(
                      '"Wir haben gerade echt nicht genug Kohle um einen weiteren Wagen kaufen zu können. Schon mal gar nicht bevor uns der Monsun erwischt." ',
                    );
                  }
                  text(' ');
                });
                html(
                  '<br><br> He shakes his head, looking troubled, and turns toward you: <br><br><em>' +
                    '"Yes? How may I help you, brother?"</em> ',
                );
              }
              text(' ');
              if (s.action1 === true && s.action2 !== true) {
                html(
                  " You know that Kasey's orifice is currently under the dominion of a dreaded <strong>" +
                    'SPACE HULK</strong> and his followers. <br><br><strong>Moritz: </strong>',
                );
                el('em', {}, () => {
                  html(
                    "They take over 60% of our profits. We are scraping our knees here. It feels like we're barely makin' a chim each day! Oh and the stories I could tell you... <br>" +
                      '<br>',
                  );
                  if (s.descroll === 1) {
                    text(
                      "Sometimes I believe it's his woman who controls everything. An Asian girl. Big sword. She comes here sometimes. Takes young men. They never return.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    html(
                      'His soldiers are haalu deserters. You know that incident at the tar pits? They saw something there that changed them. Now, they come back to Ikaanos, trying to take over the city. They are like machines. Like robots. Looking for something.<br>' +
                        '<br>' +
                        " Except that girl of his. The Asian woman with the big sword. She's different. She's the only one who talks.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      "The Hulk's marines are strangely effective. They only want money, gold, and materials. We have many pretty, young girls here, but they don't even notice. Very odd.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text(
                      "If you want me to be really honest, my friend, I think a demon has possessed them. Or that Asian woman with the big sword. Maybe she also saw the abomination of Haalu... I don't know. Rumors say it was a horror with a thousand eyes. A great darkness that eats souls.",
                    );
                  }
                  text(' ');
                });
                text('  ');
              }
              text(' ');
              if (s.action2 === true && s.action3 !== true) {
                html(
                  ' <strong>You:</strong> <em>This can\'t go on! Can I help somehow?</em><br><div class="tex8px"><br>' +
                    '</div><strong>Moritz: </strong><em>' +
                    "If the Skyguard's too afraid to touch them, who could? But I think I know what you're up to. And you're not the first guy der sich überlegt on taking them out and claiming their trade rights. <br>" +
                    '<div class="tex8px"><br></div>' +
                    " (Whispering) You didn't hear this from me, okay? They only have one weakness that I can think off. Their drinking water. It's coming from below. A still working pump station underneath that old Skyguard fortress they've occupied. It would be very bad if someone poisoned that water, making them sick and not as combat agile as they are now. I mean, then they can't protect us. And they can't protect themselves. Very bad! <br>" +
                    '<div class="tex8px"><br></div> </em>' +
                    ' Moritz walks over to a chest where he picks up a small leather purse. He stuffs it into your pocket before leaving the tent, smiling. <br>' +
                    '<div class="tex8px"><br></div>',
                );
                s.quest_hulk = 1;
                html('<strong>Poison added to inventory!</strong><br><strong>Journal updated!</strong> ');
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 5 && s.kaseytrade >= 1) {
              text(' ');
              if (s.kaseytrade === 1) {
                html(
                  " Moritz and his fellow caravaneers are overjoyed that the SPACE HULK'S dominion is finally over. <br>" +
                    '<br><strong>Moritz: </strong><em>' +
                    "We don't have enough money to show our gratitude, but I'll let you in on a deal. For every wagon and beast you purchase for our caravans, we'll give you a hefty percentage, and have one of our boys deliver the profit daily to your house. What do you say? </em>" +
                    ' ',
                );
              } else {
                html('<br>');
                el('strong', {}, () => {
                  el('center', {}, () => {
                    text(' TOTAL WAGONS OWNED: ');
                    if (s.kaseytrade === 1) {
                      text('0');
                    }
                    if (s.kaseytrade === 2) {
                      text('1');
                    }
                    if (s.kaseytrade === 3) {
                      text('2');
                    }
                    if (s.kaseytrade === 4) {
                      text('3');
                    }
                    text('. ');
                  });
                });
                text(' ');
              }
              el('div', { class: 'storybottom' }, () => {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
                      '</div> <center><strong>DETAILS</strong> </center> <div class="vsmalltex"><hr color="black"></div>' +
                      ' <div class="tex6px"><br></div> <strong>Cost: </strong> $1600 (per wagon)<br> <strong>' +
                      'Income:</strong> $20/day (per wagon)<br> <strong>Risks:</strong> <div class="green">Minimal</div>' +
                      '<br> </div> </center> </div>',
                  );
                  el('div', { class: 'vendorright' }, () => {
                    html('<br>');
                    el('em', {}, () => {
                      el('strong', {}, () => {
                        html(" You can invest a maximum of three<br>wagons in Ikaanos' German caravaneer's guild. ");
                        if (s.quest_dengi === 4) {
                          html(
                            '<br><br>This location is currently not providing any revenue due to the ongoing dengi invasion.',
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
            if (s.invest === 6) {
              text(' ');
              if (s.geroinvest === undefined) {
                html(
                  " You can lend Gero Falkenstein money to invest in goods that'll bring enough income to provide you and the Skyguard sheriff with a satisfying trickle of gold.  <br>" +
                    '<br> There\'s however a daily risk that his business will be attacked. <div class="storybottom">' +
                    ' <div class="row"> <div class="vendorleft"> <center> <div class="introchofilled lefttex">' +
                    ' <div class="tex6px"><br></div> <center><strong>DETAILS</strong> </center> <div class="vsmalltex">' +
                    '<hr color="black"></div> <div class="tex6px"><br></div> <strong>Required pay: </strong> 900$<br>' +
                    ' <strong>Income: </strong> $50/day<br> <strong>Risk:</strong> <div class="red">High!</div><br>' +
                    ' </div> </center> </div> <div class="vendorright"> <em><strong> <center>NOTE!</center> <center>' +
                    "There is a daily 1% risk that<br>a governing power will terminate Gero's <br>" +
                    'business, including your income. <br>The risk drops to 0 if city Control is below 15. </center>' +
                    ' </strong></em> </div> </div> </div>',
                );
              } else {
                s.write = true;
                html('<center><em><strong>Business deal signed!</strong></em></center><br><br>');
                s.geroinvest = 1;
                html(
                  '<strong>Gero:</strong> <em>' +
                    "Hervorragend, mein Freund! I'll take this cash and invest it right away. I know this herr who just found a lot of crates in an abandoned warehouse in Hamilton Square. It's good stuff.</em>" +
                    ' ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 7) {
              text(' ');
              if (s.walkerinvest === undefined) {
                text(' ');
                if (s.swamptribe >= 4) {
                  text(
                    ' Helping the Walker family in their fight against aggressive locals will decrease the strength of the northern swamp tribe faction!   ',
                  );
                } else {
                  text(
                    ' The Walkers are no longer in need of help as the swamptribe has sunken to manageable levels. ',
                  );
                  t.noin = true;
                  text(' ');
                }
                html(
                  '<div class="storybottom"> <div class="row"> <div class="vendorleft"> <center>' +
                    ' <div class="introchofilled lefttex"> <div class="tex6px"><br></div> <center><strong>' +
                    'DETAILS</strong> </center> <div class="vsmalltex"><hr color="black"></div> <div class="tex6px"><br>' +
                    '</div> <strong>Cost: </strong> $1600<br> <strong>Risk:</strong> <div class="green">None</div><br>' +
                    ' </div> </center> </div> <div class="vendorright"> </div> </div> </div>',
                );
              } else {
                html('<center><em><strong>Money donated!</strong></em></center><br><br>');
                s.swamptribe -= 28;
                if (s.swamptribe <= 4) {
                  s.swamptribe = 4;
                }
                s.walkerinvest = 1;
                html(
                  '<strong>Old Blore:</strong> <em>' +
                    'Thank you. We cannot let those bastards win. Okay, sons, gear up!</em> ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 8) {
              text(' ');
              if (s.adpos === undefined) {
                text(' ');
                if (s.stralsund === undefined) {
                  html(
                    ' Oboray Redoubt is owned and controlled by the German-Scandinavian trade house Stralsund. <br><br>' +
                      " You can invest in their caravans for a one-time fee that'll guarantee income from the Docks-Westside-Kasey route. <br>" +
                      '<br><strong>Head tradesman Gerard:</strong> ',
                  );
                  if (s.swampking === undefined) {
                    html(
                      '<em>' +
                        "Your work for our community and the safety of this area have not gone unnoticed. We'll make sure you get a great deal if you choose to join us.</em>",
                    );
                  } else {
                    html(
                      '<em>' +
                        "We're currently experiencing some difficulities with the northern swamp tribes so full investment returns are not guaranteed. But yer' more than welcome to fund our caravans. More help will benefit everyone!</em>",
                    );
                  }
                  el('div', { class: 'storybottom' }, () => {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'vendorleft' }, () => {
                        el('center', {}, () => {
                          el('div', { class: 'introchofilled lefttex' }, () => {
                            html(
                              '<div class="tex6px"><br></div><center><strong>DETAILS</strong> </center><div class="vsmalltex">' +
                                '<hr color="black"></div><div class="tex6px"><br></div><strong>Cost: </strong> $2,000<br><strong>' +
                                'Yield: </strong> ',
                            );
                            if (s.swampking >= 1) {
                              text('$10');
                            } else {
                              text('$35');
                            }
                            html('/day<br><strong>Risk:</strong><div class="green">None</div><br>');
                          });
                        });
                      });
                      el('div', { class: 'vendorright' }, () => {
                        el('center', {}, () => {
                          if (s.swampking >= 1) {
                            html(
                              " <em> <strong> NOTE!<br> Tribesmen from Preacher's Pond are currently<br>" +
                                'distrupting trade in this area! Taking them<br> out will more than triple your <br>' +
                                'incomes from this trading post. </strong> </em> ',
                            );
                          }
                        });
                      });
                    });
                  });
                } else {
                  html('<center><em><strong>Business deal signed!</strong></em></center><br><br>');
                  s.stralsund = 1;
                  html(
                    '<strong>Head tradesman Gerard:</strong> <em>' +
                      "I'll have the revenues delivered directly to your house. Welcome, my friend!</em> ",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html(
                  " You approach the Master Caravaneer about the issues surrounding the highwaymen in Preacher's Pond: <br>" +
                    '<br><em>' +
                    "Mr. Gerard. I am a representative of the Redhaven merchants. There seems to have risen some problems in this area lately. I've heard about a group of heavily armed highwaymen that disturbs the caravans going through Kasey's Crack.</em>" +
                    '<br><br><strong>Mr. Gerard:</strong> <em>' +
                    "Ja. Ich know what you're talking about. Pathetic scum. But they pay the local Skyguard captain and steal just enough not to be too troublesome. They're smart. Businessmen from the other side, you could call them. <br>" +
                    '<br>' +
                    " We are trying to fortify our positions here but we're not economically strong enough to get the manpower that we need. <strong>" +
                    "Conny's Snapphanar</strong>" +
                    ', a group of Scandinavian mercenaries, were about to help us, but they now want 350 golden dollars for their efforts. We have not that kind of money. </em>' +
                    ' ',
                );
              }
              text(' ');
              if (s.adpos2 === 1) {
                html(
                  ' You take out 350 golden coins from your bag and hand them over to Mr. Gerard while saying: <br><br>' +
                    '<em>' +
                    "Here you go, Master Caravaneer. Spend them wisely. Redhaven counts on you doing what is necessary to end this menace. And if this problem goes away, preferably within a week, you can expect my district's fullest gratitude and cooperation in the future.</em>" +
                    '<br><br><strong>Gerard:</strong><em>' +
                    'My humblest thanks, dear Sir. I will send word to Conny right away. Trust me, Redhaven will hear the roaring gunfire from twenty armed Scandis tonight. I promise you that!</em>' +
                    '<br><br><strong>Journal updated!</strong> ',
                );
                s.pq[6] = 5;
                text(' ');
                delete s.adpos2;
                text(' ');
                delete s.adpos;
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 2) {
                html(
                  ' <strong>You:</strong> <em>' +
                    'That is a hefty sum. Alright, thanks for informing me about your situation. Redhaven will act, on one way or the other. Good day, Master Caravaneer.</em>' +
                    '<br><br><strong>Gerard:</strong> <em>' +
                    'And a good day to you too, Sir. Send my regards to Mr. Abbot Roo and Mr. Walton.</em> ',
                );
                delete s.adpos;
                text(' ');
                delete s.adpos2;
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.invest === 9) {
              text(' ');
              if (s.roobus === undefined) {
                html(
                  " You have the possibility to invest in Abbot Roo's business. The shopkeeper demands a rather hefty sum, but purchasing shares in his trade will give you a life-long trickle of cash. <br>" +
                    '<br><strong>Abbot:</strong> <em>' +
                    "Your... donation enables me to open up a branch in the Swedetown-Raikan district - from which you'll receive a substantial part of the profit.</em>" +
                    '<div class="storybottom"> <div class="row"> <div class="vendorleft"> <center>' +
                    ' <div class="introchofilled lefttex"> <div class="tex6px"><br></div> <center><strong>' +
                    'BUSINESS DETAILS</strong> </center> <div class="vsmalltex"><hr color="black"></div>' +
                    ' <div class="tex6px"><br></div> <strong>Required investment: </strong> $75,000<br> <strong>' +
                    'Income:</strong> $350/day<br> <strong>Risks:</strong> <div class="green">Minimal</div><br> </div>' +
                    ' </center> </div> <div class="vendorright"> <em><strong> <div class="green">' +
                    ' Working with Abbot Roo provides you with<br> a daily <strong>Influence (+8)</strong> boost! </div>' +
                    ' </strong></em> </div> </div> </div>',
                );
              } else {
                html('<center><em><strong>Business deal signed!</strong></em></center><br><br>');
                s.write = true;
                html(
                  '<strong>Abbot:</strong> <em>' +
                    "Great to have you onboard. This means we'll be the strongest trade-axis south of Hamilton Square. <br>" +
                    '<br> Here, as a little token of my appreciation! </em><br><br><strong>' +
                    '15 TendStims added to Inventory!</strong> ',
                );
                s.ownstimb += 15;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 11) {
              text(' ');
              if (s.wroolbus === undefined) {
                html(
                  ' <strong>The Wrangler:</strong> <em>' +
                    "Lookin' for the best opportunity in your life? Raana's a gray world. Who decides what's right and wrong? The only thin' worth a jot is a man's word. And you have mine. Help us out and we'll supply you with spoils good enough to live the life of a nobleman.</em>" +
                    '<div class="storybottom"> <div class="row"> <div class="vendorleft"> <center>' +
                    ' <div class="introchofilled lefttex"> <div class="tex6px"><br></div> <center><strong>' +
                    'BUSINESS DETAILS</strong> </center> <div class="vsmalltex"><hr color="black"></div>' +
                    ' <div class="tex6px"><br></div> <strong>Required investment: </strong> $90,000<br> <strong>' +
                    'Income:</strong> $350/day<br> <strong>Effects:</strong> <em>-1 City control/day (10%)</em><br>' +
                    ' </div> </center> </div> <div class="vendorright"> <em><strong> <div class="red center">' +
                    ' Siding with The Wrool Cat Wranglers will <br> also cost you 2,000 Influence points! </div>' +
                    ' </strong></em> </div> </div> </div>',
                );
              } else {
                html('<center><em><strong>Business deal signed!</strong></em></center><br><br>');
                s.write = true;
                html("<strong>The Wrangler:</strong> <em>Ye'll not regret this, emboy. </em> ");
              }
              text(' ');
            }
            text(' ');
            if (s.invest === 10) {
              text(' ');
              if (s.waltbus === undefined) {
                html(
                  " You have the possibility to provide Mr. Walton with enough cash to hire a 75-man strong army that'll guard his trade caravans and fight off bandit attacks. <br>" +
                    '<br><strong>Walton:</strong> <em>' +
                    "Are you serious? That army would enable me to build up enough means to hire a squadron on my own once your initial investment runs out. I'll give you a life-long percentage on the profits from my store in return.</em>" +
                    '<div class="storybottom"> <div class="row"> <div class="vendorleft"> <center>' +
                    ' <div class="introchofilled lefttex"> <div class="tex6px"><br></div> <center><strong>' +
                    'BUSINESS DETAILS</strong> </center> <div class="vsmalltex"><hr color="black"></div>' +
                    ' <div class="tex6px"><br></div> <strong>Required investment: </strong> $200,000<br> <strong>' +
                    'Income:</strong> $750/day<br> <strong>Risks:</strong> <div class="green">None</div><br> </div>' +
                    ' </center> </div> <div class="vendorright"> <em><strong> <div class="green">' +
                    ' Working with Mr. Walton provides you with<br> a daily <strong>Influence (+12)</strong>' +
                    ' boost! </div> </strong></em> </div> </div> </div>',
                );
              } else {
                html('<center><em><strong>Business deal signed!</strong></em></center><br><br>');
                s.write = true;
                html(
                  '<strong>Walton:</strong> <em>' +
                    "Great! I'll personally head to the Scandinavian quarters and start building that army. Thank you!</em>" +
                    '<br><br>',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.scaving === 57) {
            text(' ');
            if (s.wopos === 3 || s.wopos === 60 || s.wopos === 92 || s.wopos === 105) {
              t.okpro = true;
            }
            text(' ');
            if (s.wopos === 62) {
              t.grant = true;
            }
            text(' ');
            if (s.wopos === 55 && s.quest_sera >= 3) {
              t.grant = true;
            }
            text(' ');
            if (s.wopos === 57 && s.quest_sera >= 3) {
              t.grant = true;
            }
            text(' ');
            if (s.quest_aria >= 10 && s.quest_aria <= 13 && s.wopos === 140) {
              text(' ');
              t.grant = true;
              text(' ');
            }
            text(' ');
            if (s.donatecom === true) {
              text(' ');
              if (s.wopos === 62) {
                text(' ');
                s.mcrel.devotion += 5;
                text(' ');
                if (s.faction.viking.power <= 150) {
                  s.faction.viking.power += 1;
                }
                text(' ');
                if (s.faction.viking.standing <= 29) {
                  s.faction.viking.standing += 1;
                }
                text(' ');
                if (s.faction.viking.standing >= 30) {
                  s.faction.viking.standfill += 100;
                }
                text(' ');
                s.takensl -= 1;
                text(' ');
                s.take = 1;
                text(' ');
              }
              text(' ');
              if (s.wopos === 140) {
                text(' ');
                s.faction.rebel.men += 1;
                text(' ');
                s.takensl -= 1;
                text(' ');
                s.take = 1;
                text(' ');
                s.faction.rebel.standfill += 5;
                text(' ');
                if (s.faction.rebel.power <= 1999) {
                  s.faction.rebel.power += 1;
                }
                text(' ');
              }
              text(' ');
              if (s.wopos === 55 || s.wopos === 57) {
                text(' ');
                s.faction.warlord1.men += 1;
                text(' ');
                if (s.faction.warlord1.power <= 99) {
                  s.faction.warlord1.power += 1;
                }
                text(' ');
                if (s.faction.warlord1.power >= 100) {
                  s.faction.warlord1.standfill += 15;
                }
                text(' ');
                if (s.donatepower >= 5 && s.donatepower <= 17) {
                  s.faction.warlord1.power += 1;
                }
                text(' ');
                s.faction.warlord1.standing += 1;
                text(' ');
                s.takensl -= 1;
                text(' ');
                s.take = 1;
                text(' ');
              }
              text(' ');
              delete s.donatepower;
              text(' ');
              delete s.donatecom;
              text(' ');
            }
            text(' ');
            s.action7b = false;
            text(' ');
            t.femsl = 0;
            text(' ');
            t.malesl = 0;
            text(' ');
            include('GirlCheck');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholderbig2 ulsmall' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- ');
                    if (s.taken.slot1.state === 1) {
                      show(s.taken.slot1.name, '$taken.slot1.name');
                    } else {
                      text('SLOT I');
                    }
                    text(' -');
                  });
                });
                html('<div class="tex5px padd10side"><hr></div>');
                if (s.taken.slot1.state === 1) {
                  el('div', { class: 'padd30left' }, () => {
                    html('<strong>Skill level:</strong> ');
                    if (s.taken.slot1.id <= 16) {
                      show(s.taken.slot1.id, '$taken.slot1.id');
                      text('/16');
                    } else {
                      text('Scripted');
                    }
                    html('<br><strong>Age:</strong> ');
                    if (s.taken.slot1.age <= 18) {
                      text('Young');
                    } else {
                      text('Adult');
                    }
                    html('<br><strong>Sex:</strong> ');
                    if (s.taken.slot1.body >= 6) {
                      text('Male');
                      t.malesl += 1;
                    } else {
                      text('Female');
                      t.femsl += 1;
                    }
                  });
                  if (t.okpro === true) {
                    link('Process', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.takeslot = 1;
                      s.tookbody = s.taken.slot1.body;
                    });
                  } else {
                  }
                  text(' ');
                  if (t.grant === true) {
                    link('Donate', 'BusinessEngine', () => {
                      s.taken.slot1.state = 0;
                      s.donatecom = true;
                      s.donatepower = s.taken.slot1.id;
                    });
                  } else {
                  }
                  text(' ');
                } else {
                  html('<div class="opac center"> <br> UNOCCUPIED </div>');
                }
              });
              el('div', { class: 'resholderbig2 ulsmall' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- ');
                    if (s.taken.slot2.state === 1) {
                      show(s.taken.slot2.name, '$taken.slot2.name');
                    } else {
                      text('SLOT II');
                    }
                    text(' -');
                  });
                });
                html('<div class="tex5px padd10side"><hr></div>');
                if (s.taken.slot2.state === 1) {
                  el('div', { class: 'padd30left' }, () => {
                    html('<strong>Skill level:</strong> ');
                    if (s.taken.slot2.id <= 16) {
                      show(s.taken.slot2.id, '$taken.slot2.id');
                      text('/16');
                    } else {
                      text('Scripted');
                    }
                    html('<br><strong>Age:</strong> ');
                    if (s.taken.slot2.age <= 18) {
                      text('Young');
                    } else {
                      text('Adult');
                    }
                    html('<br><strong>Sex:</strong> ');
                    if (s.taken.slot2.body >= 6) {
                      text('Male');
                      t.malesl += 1;
                    } else {
                      text('Female');
                      t.femsl += 1;
                    }
                  });
                  if (t.okpro === true) {
                    link('Process', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.takeslot = 2;
                      s.tookbody = s.taken.slot2.body;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (t.grant === true) {
                    link('Donate', 'BusinessEngine', () => {
                      s.taken.slot2.state = 0;
                      s.donatecom = true;
                      s.donatepower = s.taken.slot2.id;
                    });
                  }
                  text(' ');
                } else {
                  html('<div class="opac center"> <br> UNOCCUPIED </div>');
                }
              });
              el('div', { class: 'resholderbig2 ulsmall' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- ');
                    if (s.taken.slot3.state === 1) {
                      show(s.taken.slot3.name, '$taken.slot3.name');
                    } else {
                      text('SLOT III');
                    }
                    text(' -');
                  });
                });
                html('<div class="tex5px padd10side"><hr></div>');
                if (s.taken.slot3.state === 1) {
                  el('div', { class: 'padd30left' }, () => {
                    html('<strong>Skill level:</strong> ');
                    if (s.taken.slot3.id <= 16) {
                      show(s.taken.slot3.id, '$taken.slot3.id');
                      text('/16');
                    } else {
                      text('Scripted');
                    }
                    html('<br><strong>Age:</strong> ');
                    if (s.taken.slot3.age <= 18) {
                      text('Young');
                    } else {
                      text('Adult');
                    }
                    html('<br><strong>Sex:</strong> ');
                    if (s.taken.slot3.body >= 6) {
                      text('Male');
                      t.malesl += 1;
                    } else {
                      text('Female');
                      t.femsl += 1;
                    }
                  });
                  if (t.okpro === true) {
                    link('Process', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.takeslot = 3;
                      s.tookbody = s.taken.slot3.body;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (t.grant === true) {
                    link('Donate', 'BusinessEngine', () => {
                      s.taken.slot3.state = 0;
                      s.donatecom = true;
                      s.donatepower = s.taken.slot3.id;
                    });
                  }
                  text(' ');
                } else {
                  html('<div class="opac center"> <br> UNOCCUPIED </div>');
                }
              });
            });
            html('<br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholderbig2 ulsmall' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- ');
                    if (s.taken.slot4.state === 1) {
                      show(s.taken.slot4.name, '$taken.slot4.name');
                    } else {
                      text('SLOT IV');
                    }
                    text(' -');
                  });
                });
                html('<div class="tex5px padd10side"><hr></div>');
                if (s.taken.slot4.state === 1) {
                  el('div', { class: 'padd30left' }, () => {
                    html('<strong>Skill level:</strong> ');
                    if (s.taken.slot4.id <= 16) {
                      show(s.taken.slot4.id, '$taken.slot4.id');
                      text('/16');
                    } else {
                      text('Scripted');
                    }
                    html('<br><strong>Age:</strong> ');
                    if (s.taken.slot4.age <= 18) {
                      text('Young');
                    } else {
                      text('Adult');
                    }
                    html('<br><strong>Sex:</strong> ');
                    if (s.taken.slot4.body >= 6) {
                      text('Male');
                      t.malesl += 1;
                    } else {
                      text('Female');
                      t.femsl += 1;
                    }
                  });
                  if (t.okpro === true) {
                    link('Process', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.takeslot = 4;
                      s.tookbody = s.taken.slot4.body;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (t.grant === true) {
                    link('Donate', 'BusinessEngine', () => {
                      s.taken.slot4.state = 0;
                      s.donatecom = true;
                      s.donatepower = s.taken.slot4.id;
                    });
                  }
                  text(' ');
                } else {
                  html('<div class="opac center"> <br> UNOCCUPIED </div>');
                }
              });
              el('div', { class: 'resholderbig2 ulsmall' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- ');
                    if (s.taken.slot5.state === 1) {
                      print(s.taken.slot5.name);
                    } else {
                      text('SLOT V');
                    }
                    text(' -');
                  });
                });
                html('<div class="tex5px padd10side"><hr></div>');
                if (s.taken.slot5.state === 1) {
                  el('div', { class: 'padd30left' }, () => {
                    html('<strong>Skill level:</strong> ');
                    if (s.taken.slot5.id <= 16) {
                      show(s.taken.slot5.id, '$taken.slot5.id');
                      text('/16');
                    } else {
                      text('Scripted');
                    }
                    html('<br><strong>Age:</strong> ');
                    if (s.taken.slot5.age <= 18) {
                      text('Young');
                    } else {
                      text('Adult');
                    }
                    html('<br><strong>Sex:</strong> ');
                    if (s.taken.slot5.body >= 6) {
                      text('Male');
                      t.malesl += 1;
                    } else {
                      text('Female');
                      t.femsl += 1;
                    }
                  });
                  if (t.okpro === true) {
                    link('Process', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.takeslot = 5;
                      s.tookbody = s.taken.slot5.body;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (t.grant === true) {
                    link('Donate', 'BusinessEngine', () => {
                      s.taken.slot5.state = 0;
                      s.donatecom = true;
                      s.donatepower = s.taken.slot5.id;
                    });
                  }
                  text(' ');
                } else {
                  html('<div class="opac center"> <br> UNOCCUPIED </div>');
                }
              });
              el('div', { class: 'resholderbig2 ulsmall' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- ');
                    if (s.taken.slot6.state === 1) {
                      show(s.taken.slot6.name, '$taken.slot6.name');
                    } else {
                      text('SLOT VI');
                    }
                    text(' -');
                  });
                });
                html('<div class="tex5px padd10side"><hr></div>');
                if (s.taken.slot6.state === 1) {
                  el('div', { class: 'padd30left' }, () => {
                    html('<strong>Skill level:</strong> ');
                    if (s.taken.slot6.id <= 16) {
                      show(s.taken.slot6.id, '$taken.slot6.id');
                      text('/16');
                    } else {
                      text('Scripted');
                    }
                    html('<br><strong>Age:</strong> ');
                    if (s.taken.slot6.age <= 18) {
                      text('Young');
                    } else {
                      text('Adult');
                    }
                    html('<br><strong>Sex:</strong> ');
                    if (s.taken.slot6.body >= 6) {
                      text('Male');
                      t.malesl += 1;
                    } else {
                      text('Female');
                      t.femsl += 1;
                    }
                  });
                  if (t.okpro === true) {
                    link('Process', 'SlaveHall', () => {
                      s.event = 4;
                      s.action = 3;
                      s.action1 = true;
                      s.takeslot = 6;
                      s.tookbody = s.taken.slot6.body;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (t.grant === true) {
                    link('Donate', 'BusinessEngine', () => {
                      s.taken.slot6.state = 0;
                      s.donatecom = true;
                      s.donatepower = s.taken.slot6.id;
                    });
                  }
                  text(' ');
                } else {
                  html('<div class="opac center"> <br> UNOCCUPIED </div>');
                }
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.scaving !== 57) {
            text(' ');
            if (s.invest !== 5 && s.invest !== 6 && s.invest !== 11 && s.invest !== 8) {
              text(' ');
              image(s.imgpath + 'Interiors/business.jpg');
              text(' ');
            }
            text(' ');
            if (s.invest === 5) {
              text(' ');
              image(s.imgpath + 'Exterior/caravan.jpg');
              text(' ');
            }
            text(' ');
            if (s.invest === 6) {
              text(' ');
              image(s.imgpath + 'Exterior/gero.jpg');
              text(' ');
            }
            text(' ');
            if (s.invest === 11) {
              text(' ');
              image(s.imgpath + 'Exterior/wcw.jpg');
              text(' ');
            }
            text(' ');
            if (s.invest === 8) {
              text(' ');
              image(s.imgpath + 'Exterior/straalsund.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 87 && s.nsfw === undefined && s.scaving === 57) {
            text('  ');
            include('GirlCheck');
            text(' ');
            if (s.takensl === 0) {
              text(' ');
              if (t.budhere === true) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves0bud.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves0.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.takensl === 1) {
              text(' ');
              if (t.malesl > t.femsl) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves1male.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.takensl === 2) {
              text(' ');
              if (t.femsl >= 2) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves2.jpg');
                text(' ');
              } else if (t.femsl >= 1) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves2b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves2c.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.takensl === 3) {
              text(' ');
              if (t.femsl >= 3) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves3.jpg');
                text(' ');
              } else if (t.femsl >= 2) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves3b.jpg');
                text(' ');
              } else if (t.femsl >= 1) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves3c.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves3d.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.takensl === 4) {
              text(' ');
              if (t.femsl >= 4) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves4.jpg');
                text(' ');
              } else if (t.femsl >= 3) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves4b.jpg');
                text(' ');
              } else if (t.femsl >= 2) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves4c.jpg');
                text(' ');
              } else if (t.femsl >= 1) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves4d.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves4e.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.takensl >= 5) {
              text(' ');
              if (t.femsl >= 5) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves5.jpg');
                text(' ');
              } else if (t.femsl >= 4) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves5b.jpg');
                text(' ');
              } else if (t.femsl >= 3) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves5c.jpg');
                text(' ');
              } else if (t.femsl >= 2) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves5d.jpg');
                text(' ');
              } else if (t.femsl >= 1) {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves5e.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/myslaves5f.jpg');
                text(' ');
              }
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
            if (s.scaving !== 57) {
              text(' ');
              if (s.invest === 1 && s.stokkeen4 !== 2 && s.cash >= 1200 && s.mctraitlaw === undefined) {
                link('Accept', 'BusinessEngine', () => {
                  s.stokkeen4 = 2;
                  s.cash -= 1200;
                });
              }
              text(' ');
              if (s.invest === 2 && s.wateryen3 !== 2 && s.cash >= 1500 && s.mctraitlaw === undefined) {
                link('Accept', 'BusinessEngine', () => {
                  s.wateryen3 = 2;
                  s.cash -= 1500;
                });
              }
              text(' ');
              if (s.invest === 3 && s.cash >= 700 && s.dockpunkspay !== 1 && s.mctraitlaw === undefined) {
                link('Accept', 'BusinessEngine', () => {
                  s.dockpunkspay = 1;
                  s.cash -= 800;
                  s.take = 2;
                });
              }
              text(' ');
              if (s.invest === 4 && s.knowmurder !== 3 && s.mctraitlaw === undefined) {
                link('Pay up!', 'BusinessEngine', () => {
                  s.knowmurder = 3;
                });
              }
              text(' ');
              if (s.invest === 6 && s.geroinvest === undefined && s.cash >= 900 && s.mctraitlaw === undefined) {
                link('Invest', 'BusinessEngine', () => {
                  s.geroinvest = 1;
                  s.cash -= 900;
                });
              }
              text(' ');
              if (s.invest === 7 && s.walkerinvest === undefined && s.cash >= 1600 && s.swamptribe >= 4) {
                link('Invest', 'BusinessEngine', () => {
                  s.walkerinvest = 1;
                  s.cash -= 1600;
                });
              }
              text(' ');
              if (s.invest === 8 && s.stralsund === undefined) {
                text(' ');
                if (s.adpos === undefined && s.cash >= 2000) {
                  link('Invest', 'BusinessEngine', () => {
                    s.stralsund = 1;
                    s.cash -= 2000;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.invest === 8 && s.pq[6] === 4) {
                text(' ');
                if (s.adpos !== 1 && s.adpos !== 2) {
                  link('About those highwaymen', 'BusinessEngine', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  if (s.cash >= 3500) {
                    link('Pay ($3,500)', 'BusinessEngine', () => {
                      s.adpos2 = 1;
                      s.adpos = 2;
                      s.cash -= 3500;
                    });
                  } else {
                    html('<p class="usedpass">About those highwaymen</p>');
                  }
                  text(' ');
                  link("We'll see", 'BusinessEngine', () => {
                    s.adpos2 = 2;
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.invest === 5) {
                text(' ');
                if (s.kaseytrade === undefined) {
                  text(' ');
                  if (s.action1 !== true) {
                    link("How's business?", 'BusinessEngine', () => {
                      s.action1 = true;
                    });
                  }
                  text(' ');
                  if (
                    s.action1 === true &&
                    s.action2 !== true &&
                    s.quest_hulk === undefined &&
                    s.kaseytrade === undefined
                  ) {
                    link('There has to be a way to stop them?', 'BusinessEngine', () => {
                      s.action2 = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.kaseytrade >= 1 && s.kaseytrade <= 3 && s.cash >= 1600) {
                  text(' ');
                  link('Invest', 'BusinessEngine', () => {
                    s.kaseytrade += 1;
                    s.removebutt = true;
                    s.cash -= 1600;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.invest === 9) {
                text(' ');
                if (s.cash >= 75000 && s.roobus === undefined) {
                  link('Sign deal', 'BusinessEngine', () => {
                    s.roobus = 1;
                    s.cash -= 75000;
                  });
                } else {
                  html('<p class="usedpass">Sign deal</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.invest === 10) {
                text(' ');
                if (s.cash >= 200000 && s.waltbus === undefined) {
                  link('Sign deal', 'BusinessEngine', () => {
                    s.waltbus = 1;
                    s.cash -= 200000;
                  });
                } else {
                  html('<p class="usedpass">Sign deal</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.invest === 11) {
                text(' ');
                if (s.cash >= 90000 && s.wroolbus === undefined && s.credit >= 2000) {
                  link('Sign deal', 'BusinessEngine', () => {
                    s.wroolbus = 1;
                    s.cash -= 90000;
                    s.credit -= 2000;
                  });
                } else {
                  html('<p class="usedpass">Sign deal</p>');
                }
                text(' ');
              }
              text('  ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.scaving !== 57) {
              text(' ');
              if (s.invest !== 4 && (s.adpos === undefined || s.adpos === 0)) {
                text(' ');
                action(
                  'Return',
                  () => {
                    delete s.noclick;
                  },
                  s.return,
                );
                text(' ');
              }
              text(' ');
              if (s.invest === 4 && s.knowmurder !== 3) {
                text(' ');
                action(
                  'On second thought',
                  () => {
                    s.action = 3;
                    delete s.noclick;
                  },
                  s.return,
                );
                text(' ');
              }
              text(' ');
              if (s.invest === 4 && s.knowmurder === 3) {
                text(' ');
                action(
                  'Return',
                  () => {
                    delete s.noclick;
                  },
                  s.return,
                );
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.scaving === 57) {
              text(' ');
              if (s.comesfromfaction === true) {
                text(' ');
                action('Return', () => {
                  delete s.comesfromfaction;
                  goto('Factions');
                  delete s.newrandie;
                });
                text(' ');
              } else {
                text(' ');
                action(
                  'Return',
                  () => {
                    delete s.noclick;
                    delete s.newrandie;
                    include('UnsetRan');
                  },
                  s.return,
                );
                text(' ');
              }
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
          include('HomeGo');
        });
      });
    });
  });
}
