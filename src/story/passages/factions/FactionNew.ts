// Migrated from Twine passage "FactionNew" (tags: nobr gray no-transition).
import { el, hovertip, html, image, include, link, linkReplace, print, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'FactionNew', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_FactionNew() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.nogo = true;
          if (s.activefac === 12) {
            text('  ');
            if (setup.raanaHeirStandingCeilingV16143(s.faction.christian, 150) > 150) {
              text(' ');
              s.faction.christian.standing = Math.min(
                s.faction.christian.standing,
                setup.raanaHeirStandingCeilingV16143(s.faction.christian, 150),
              );
              text(' ');
            } else {
              if (s.faction.christian.standing > 150) {
                text(' ');
                s.faction.christian.standing = 150;
                text(' ');
              }
            }
            text(' ');
            t.standing = s.faction.christian.standing;
            text(' ');
            if (s.quest_catho12 === undefined) {
              s.quest_catho12 = 0;
            }
            text(' ');
            if ((s.mcrel.faith === 5 && s.mcrel.devotion >= 60) || s.mctraitgod >= 100) {
              text(' ');
              t.goodfaith = true;
              text(' ');
            }
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            html('faction tasks<br><div class="tex6px"><br></div>');
            el('div', { class: 'tex15px' }, () => {
              html('<strong>Standing:</strong> ');
              show(t.standing, '_standing');
            });
          });
          if (s.facmi === undefined || s.facmi === 0) {
            text('  ');
            if (s.activefac === 12) {
              html('<br>');
              el('div', { class: 'row ulvendor padd20right' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho2 <= 2) {
                    link('The shrine', 'FactionNew', () => {
                      s.facmi = 1;
                    });
                  } else {
                    html('<p class="ulvendoriown">the shrine</p>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho3 <= 1 || s.quest_catho3 === 6) {
                    text(' ');
                    link('The relic', 'FactionNew', () => {
                      s.facmi = 2;
                    });
                    text(' ');
                  } else if (s.quest_catho3 >= 2 && s.quest_catho3 <= 5) {
                    html('<p class="ulvendorown">the relic</p>');
                  } else {
                    html('<p class="ulvendoriown">the relic</p>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho4 <= 0) {
                    text(' ');
                    if (t.standing >= 6) {
                      text(' ');
                      link('The knight', 'M3Scaving', () => {
                        s.m3scaving = 53;
                        s.adpos = 0;
                        s.break = true;
                        s.music = 1;
                      });
                      text(' ');
                    } else {
                      html('<p class="ulvendorown">Standing 6+</p>');
                    }
                    text(' ');
                  } else if (s.quest_catho4 <= 5) {
                    html('<p class="ulvendorown">the knight</p>');
                  } else if (s.quest_catho4 === 6) {
                    text(' ');
                    link('The knight', 'M3Scaving', () => {
                      s.m3scaving = 57;
                      s.adpos = 0;
                    });
                    text(' ');
                  } else if (s.quest_catho4 >= 7) {
                    html('<p class="ulvendoriown">the knight</p>');
                  }
                  html('<div class="tex4px"><br></div>');
                  el('center', {}, () => {
                    el('div', { class: 'padd5left' }, () => {
                      image(s.imgpath + 'Butt/classarrowdown.png');
                    });
                  });
                });
              });
              html('<div class="tex8px"><br></div>');
              el('div', { class: 'row ulvendor padd20right' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho5 <= 0 || s.quest_catho5 === 2) {
                    text(' ');
                    if (t.standing >= 6) {
                      text(' ');
                      link('The seed', 'FactionNew', () => {
                        s.facmi = 3;
                      });
                      text(' ');
                    } else {
                      html('<p class="ulvendorown">standing 6+</p>');
                    }
                    text(' ');
                  } else if (s.quest_catho5 === 3 || s.quest_catho5 === 1) {
                    html('<p class="ulvendorown">the seed</p>');
                  } else if (s.quest_catho5 >= 6) {
                    html('<p class="ulvendoriown">the seed</p>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho5 >= 6 && s.quest_catho10 === 2 && s.quest_catho4 >= 7 && s.quest_catho6 >= 1) {
                    text(' ');
                    link('The hunt', 'M3Scaving', () => {
                      s.m3scaving = 68;
                      s.adpos = 0;
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  } else if (s.quest_catho10 === 5) {
                    text(' ');
                    link('The hunt', 'FactionNew', () => {
                      s.facmi = 11;
                    });
                    text(' ');
                  } else if (s.quest_catho10 >= 6) {
                    html('<p class="ulvendoriown">the hunt</p>');
                  } else {
                    html('<p class="ulvendorown">the hunt</p>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho4 >= 7) {
                    text(' ');
                    if (s.quest_catho6 === 0) {
                      text(' ');
                      link('The iron order', 'M3Scaving', () => {
                        s.m3scaving = 64;
                        s.adpos = 0;
                      });
                      text(' ');
                    } else if (
                      s.quest_catho6 === 2 &&
                      (s.faction.christian.ironmen <= 4 ||
                        s.mcrel.faith !== 5 ||
                        s.mcrel.devotion <= 79 ||
                        s.melee <= 89 ||
                        s.ranged <= 89 ||
                        s.daycount <= 209 ||
                        s.daycount >= 235)
                    ) {
                      text(' ');
                      link('The iron order', 'FactionNew', () => {
                        s.facmi = 4;
                      });
                      text(' ');
                    } else if (
                      s.quest_catho6 === 2 &&
                      s.faction.christian.ironmen >= 5 &&
                      s.mcrel.faith === 5 &&
                      s.mcrel.devotion >= 80 &&
                      s.melee >= 90 &&
                      s.ranged >= 90 &&
                      s.daycount >= 210 &&
                      s.daycount <= 234
                    ) {
                      text(' ');
                      link('The iron order', 'M3Scaving', () => {
                        s.m3scaving = 65;
                        s.adpos = 0;
                      });
                      text(' ');
                    } else if (s.quest_catho6 === 7 && s.mctraitiron >= 1) {
                      text(' ');
                      link('The iron order', 'M3Scaving', () => {
                        s.m3scaving = 66;
                        s.adpos = 0;
                      });
                      text(' ');
                    } else if (s.quest_catho6 === 8 && s.mctraitiron >= 1) {
                      text(' ');
                      link('The iron order', 'M3Scaving', () => {
                        s.m3scaving = 67;
                        s.adpos = 0;
                      });
                      text(' ');
                    } else {
                      html('<p class="ulvendorown">the iron order</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendorown">the iron order</p>');
                  }
                });
              });
              html('<br><center><strong>- BUSINESS VENTURES -</strong></center><br>');
              el('div', { class: 'row ulvendor padd20right' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho7 === 0) {
                    text(' ');
                    if (t.standing >= 3) {
                      text(' ');
                      link('The carpenter', 'FactionNew', () => {
                        s.facmi = 6;
                      });
                    } else {
                      html('<p class="ulvendorown">standing 3+</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendoriown">the carpenter</p>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho8 === 0) {
                    text(' ');
                    if (t.standing >= 5) {
                      text(' ');
                      link('The winery', 'FactionNew', () => {
                        s.facmi = 7;
                      });
                    } else {
                      html('<p class="ulvendorown">standing 5+</p>');
                    }
                    text(' ');
                  } else if (s.quest_catho8 >= 1) {
                    html('<p class="ulvendoriown">the winery</p>');
                  }
                  html('<div class="tex4px"><br></div>');
                  el('center', {}, () => {
                    el('div', { class: 'padd5left' }, () => {
                      image(s.imgpath + 'Butt/classarrowdown.png');
                    });
                  });
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho9 === 0) {
                    text(' ');
                    if (t.standing >= 3) {
                      text(' ');
                      link('The saracen', 'FactionNew', () => {
                        s.facmi = 8;
                      });
                    } else {
                      html('<p class="ulvendorown"> standing 3+</p>');
                    }
                    text(' ');
                  } else if (s.quest_catho9 === 1) {
                    html('<p class="ulvendorown">the saracen</p>');
                  } else {
                    html('<p class="ulvendoriown">the saracen</p>');
                  }
                });
              });
              html('<div class="tex8px"><br></div>');
              el('div', { class: 'row ulvendor padd20right' }, () => {
                html('<div class="resholderbig"> </div>');
                el('div', { class: 'resholderbig' }, () => {
                  if (s.quest_catho8 >= 1) {
                    text(' ');
                    if (s.quest_catho12 === 0) {
                      text(' ');
                      link('The famine', 'FactionNew', () => {
                        s.facmi = 14;
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.quest_catho12 === 1) {
                      html('<p class="ulvendorown">the famine</p>');
                    }
                    text(' ');
                    if (s.quest_catho12 === 2) {
                      html('<p class="ulvendoriown">the famine</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendorown">the famine</p>');
                  }
                });
                html('<div class="resholderbig"> </div>');
              });
            }
            text('  ');
          }
          text('   ');
          if (s.facmi === 1) {
            text(' ');
            t.dacre = true;
            text(' ');
            if (s.quest_catho2 === 0) {
              html(' <strong>Father Dacré:</strong> ');
              el('em', {}, () => {
                if (s.quest_catho3 <= 0) {
                  text(
                    'Greetings, friend. I heard you wanted to help The Mother Church? Take an active part in rebuilding our grounds?',
                  );
                } else {
                  text('Hello, brother ');
                  show(s.pcFirstName, '$pcFirstName');
                  text(". I have another task I'd need help with, if you have some time to spare.");
                }
              });
              html(
                '<br><br><strong>You:</strong> <em>Maybe, yes. What would you need help with?</em><br><br><strong>' +
                  'Father Dacré:</strong> <em>' +
                  ' There is one thing. A rather pressing matter, to be honest. Our followers in the Stokke Hills–Myrdalen–Raikan region are in need of a neutral ground where they can safely hold mass. We recently secured a property grant from the magistrate of South Redhaven, but the area is currently overrun by a bandit group known as The Margrave Zealots. <br>' +
                  '<br>' +
                  ' Unfortunately, our church guards are poorly equipped to stand against assault rifles. If you could assist us in eliminating this threat, the Catholic Church would establish a strong and lasting foothold in South Ikaanos. </em>' +
                  '<br><br><strong>TASK STARTED:</strong>' +
                  ' Clear the enemy groups in Ishir Valley and return to The Holy Virgin. <br><br><strong>' +
                  'Reward:</strong> +',
              );
              if (s.mcrel.faith === 5) {
                text('4');
              } else {
                text('3');
              }
              html(' Standing.<br><strong>Effects (Catholics):</strong> +40 Power Value, +0.5% Influence.<br>');
              s.encatho2 = 1;
              s.encatho2b = 1;
              s.missiontake = true;
              s.quest_catho2 = 1;
              t.block = true;
            }
            text(' ');
            if (s.quest_catho2 === 1 && t.block !== true && (s.encatho2 >= 1 || s.encatho2b === 1)) {
              html(
                ' <strong>ACTIVE TASK:</strong>' +
                  ' Clear the enemy groups in Ishir Valley and return to The Holy Virgin. <br><br><strong>' +
                  'Reward:</strong> +',
              );
              if (s.mcrel.faith === 5) {
                text('4');
              } else {
                text('3');
              }
              html(' Standing.<br><strong>Effects (Catholics):</strong> +40 Power Value, +0.5% Influence.<br>');
            }
            text(' ');
            if (s.quest_catho2 === 1 && s.encatho2 === undefined && s.encatho2b === undefined) {
              html(' <strong>Father Dacré:</strong> ');
              el('em', {}, () => {
                text('God bless you, ');
                show(s.mctitle, '$mctitle');
                html(
                  ". They're all dealt with? That means we can finally begin construction of our church in Ishir Valley. Yet, I must admit it weighs heavily on me - we need assistance with one final matter. The Church's coffers are almost empty, most of our funds are bound to the upkeep of the dioceses, and we lack the materials needed to raise the sanctuary we have long envisioned. <br>" +
                    '<br> If you could supply the necessary building resources <strong>(3,000 units of wood)</strong>' +
                    ', our carpenters would be able to begin at once. ',
                );
              });
              html('<br><br><strong>TASK STARTED:</strong> Bring 3,000 units of Wood to The Holy Virgin. ');
              s.quest_catho2 = 2;
              text(' ');
              s.missiontake = true;
              text(' ');
              t.block = true;
              text(' ');
            }
            text(' ');
            if (s.quest_catho2 === 2 && t.block === undefined) {
              html(
                ' <strong>ACTIVE TASK:</strong> Bring 3,000 units of Wood to The Holy Virgin. <br><br><strong>' +
                  'Reward:</strong> +',
              );
              if (s.mcrel.faith === 5) {
                text('4');
              } else {
                text('3');
              }
              html(' Standing.<br><strong>Effects (Catholics):</strong> +40 Power Value, +0.5% Influence.<br>');
            }
            text(' ');
            if (s.quest_catho2 === 3) {
              html(
                ' <strong>3,000 units of Wood removed from Inventory!</strong><br><br><strong>Father Dacré:</strong> ',
              );
              el('em', {}, () => {
                text('Excellent. Now we have what we need. (Long pause) Again, thank you, ');
                show(s.mctitle, '$mctitle');
                text(", you've done a great deed for the holy church. This will not go unnoticed.");
              });
              html('<br><br><br>');
              s.take = 1;
              include('MissionComp');
              html('<br><strong>Standing (Catholics):</strong>');
              el('div', { class: 'green' }, () => {
                text('+');
                if (s.mcrel.faith === 5) {
                  text('4');
                  t.stand = 4;
                } else {
                  text('3');
                  t.stand = 3;
                }
              });
              html(
                '.<br><strong>Power Value (Catholics):</strong><div class="green">+40</div>.<br><strong>' +
                  'Religious Influence (Catholics):</strong><div class="green">+0.5%</div>. ',
              );
              s.faction.christian.power += 40;
              text(' ');
              s.faction.christian.standing += t.stand;
              text(' ');
              s.faction.christian.influence += 0.5;
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.facmi === 2) {
            text(' ');
            if (s.quest_catho3 === 0) {
              text(' ');
              t.dacre = true;
              html(' <strong>Father Dacré:</strong> ');
              el('em', {}, () => {
                text('Peace be upon you, ');
                show(s.mctitle, '$mctitle');
                text('. I heard from Father Marinelli that you wanted to help our Church?');
              });
              html(
                "<br><br><strong>You:</strong> <em>That's right. He said I could talk to you.</em><br><br><strong>" +
                  'Father Dacré:</strong> <em>' +
                  'Excellent. Yes, there are many problems and tasks that remain unresolved. Some may be impossible, while others are simply waiting for the right hands to take them on. <br>' +
                  '<br>' +
                  " (Long pause) We have an ongoing quest, for the lack of a better word, regarding a sacred item that we've actively tried to recover for several years. It's one of our Church's holy relics, a gold-plated helmet belonging to the great king Charlemagne, which has been missing for over a century. The item was brought to Raana by the venerable Patrick Lancour in 2256, roughly 250 years ago. onboard the USS Vega. <br>" +
                  '<br>' +
                  " It was lost during the late dark ages, when our Church was scattered across Ikaanos, right before the formation of the council of The Three Wise. The helmet is one of many relics that are still missing. Bringing those relics back is considered a sacred duty that constantly occupies our devoted archivists. Unfortunately, most of those archivists know little of the real world outside the Cathedral's library. Maybe you could assist them in some way?  </em>" +
                  '<br><br><strong>You:</strong> <em>I might actually be the right man for the job.</em><br><br>' +
                  '<strong>TASK STARTED:</strong> Speak to Archivist Dembler (The Holy Virgin). <br><br><strong>' +
                  'Reward:</strong> +',
              );
              if (s.mcrel.faith === 5) {
                text('5');
              } else {
                text('3');
              }
              html(' Standing.<br><strong>Effects (Catholics):</strong> +10 Power Value.<br><br>');
              include('Journal');
              html('<br>');
              s.missiontake = true;
              s.quest_catho3 = 1;
              t.block = true;
            }
            text(' ');
            if (s.quest_catho3 === 1 && t.block !== true) {
              html(' <strong>ACTIVE TASK:</strong> See Journal. <br><br><strong>Reward:</strong> +');
              if (s.mcrel.faith === 5) {
                text('5');
              } else {
                text('3');
              }
              html(' Standing.<br><strong>Effects (Catholics):</strong> +10 Power Value.<br>');
            }
            text(' ');
            if (s.quest_catho3 === 6) {
              text(' ');
              t.dacre = true;
              html(
                ' <strong>Father Dacré:</strong> <em>' +
                  "Saints be praised! You did it. You brought our sacred relic back. This priceless artifact was shipped to Raana from the Frauenkirche in Nuremberg. Lost for ages... But now... Oh, thank you, brother. You've done us a great favor.</em>" +
                  '<br><br><strong>Mystic effect added (Catholic Church).</strong><br><br><strong>Reward:</strong> +',
              );
              if (s.mcrel.faith === 5) {
                text('5');
                t.stand = 5;
              } else {
                text('3');
                t.stand = 3;
              }
              html(' Standing.<br><strong>Effects (Catholics):</strong> +10 Power Value, +2 Depravity.<br><br><br>');
              include('MissionComp');
              text(' ');
              s.quest_catho3 = 7;
              text(' ');
              s.faction.christian.power += 10;
              text(' ');
              s.faction.christian.standing += t.stand;
              text(' ');
              s.faction.christian.depravity += 2;
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.facmi === 3) {
            text(' ');
            if (s.quest_catho5 === 0) {
              text(' ');
              t.dever = true;
              html(' <strong>Father Devereaux:</strong> ');
              el('em', {}, () => {
                text('Ah, ');
                show(s.mctitle, '$mctitle');
                text(
                  ', do you have a moment? Allow me to introduce myself properly. I am Father Devereaux, one of the Three Wise. Yes - I serve on the Church Council, overseeing our ',
                );
                linkReplace(
                  'bishops',
                  () => {
                    html(
                      'bishops <strong>' +
                        '(three in total: the Bishop of New Paris, the Bishop of Charon, and the Bishop of Arvannis)</strong>',
                    );
                  },
                  true,
                );
                html(
                  ' and managing the Church’s infrastructure - a profoundly demanding duty, yet one I carry out with great pride. <br>' +
                    "<br> I've heard about your great deeds and thought I'd ask a favor of you. ",
                );
              });
              html(
                '<br><br><strong>You:</strong> <em>Sure, anything I can do to help.</em><br><br><strong>' +
                  'Father Devereaux:</strong> <em>Excellent.</em><br><br>' +
                  ' Father Devereaux gestures for you to follow as he walks slowly through a gallery adorned with pre-Severance church relics, each piece still shimmering with the reverence of a bygone age. He pauses before a stained-glass mural of Saint Christopher and says: <br>' +
                  '<br><em>' +
                  " You know, there's a persistent belief that the Catholic Church is a backwards, technophobic faction - a misconception that couldn't be further from the truth. We will adopt anything that proves useful: nanobots, pre-Severance hardware or bold new ideas. <br>" +
                  '<br>' +
                  ' Some time ago, our chief archivists followed a lead on a cache of engineered GMO seeds, the work of pre-Severance SWG scientists. Their quest brought them to a desolated part of Stokke Hills, where it was cut short by a massive durasteel gate - and then by an ambush from a gang of raiders. <br>' +
                  '<br>' +
                  ' I could dispatch a dozen militiamen to pry the gate open but that would likely end in disaster. Perhaps the situation looks brighter if you - the man Father Marinelli describes as possessing “worldly qualities” - try your hand at either hacking the gate or forcing entry into the bunker.</em>' +
                  '<br><br><strong>You:</strong> ',
              );
              el('em', {}, () => {
                text('Yeah, of course. I could at least try. ');
                if (t.goodfaith === true) {
                  text('I am certain the hand of God will guide me.');
                }
              });
              html('<br><br><strong>Father Devereaux:</strong> ');
              el('em', {}, () => {
                text('Excellent. I knew I could count on you, ');
                show(s.mctitle, '$mctitle');
                text(
                  ". Let me mark the location on your map. You'd also need an extra map of the complex - I've been informed it's quite the maze.",
                );
              });
              html('<br><br><strong>Reward:</strong> +');
              if (s.mcrel.faith === 5) {
                text('5');
              } else {
                text('3');
              }
              html(' Standing.<br><strong>Effects (Catholics):</strong> +30 Power Value.<br><br><br>');
              s.catho5loot1 = 1;
              s.catho5loot2 = 1;
              s.quest_catho5 = 1;
              include('Journal');
              html('<br>');
              t.block = true;
            }
            text(' ');
            if (s.quest_catho5 === 2) {
              text(' ');
              t.dever = true;
              html(
                ' <strong>Father Devereaux:</strong> <em>' +
                  "Praise God! You did it. These are indeed the seeds. I hope aquiring them wasn't too difficult.</em>" +
                  '<br><br>',
              );
              if (s.catho5loot2 === undefined) {
                html(' <strong>You:</strong> ');
                el('em', {}, () => {
                  if (t.goodfaith === true) {
                    text(
                      'Well... the place carried a demonic presence, Father - abominations. But God was with us, and we prevailed.',
                    );
                  } else {
                    text(
                      'We found a group of abominations sealed inside a small chamber. We destroyed them, but their presence there remains unexplained.',
                    );
                  }
                  text(
                    ' Have you ever seen such things before, Father? You know what I mean - unholy remains of human bodies, moving as though death itself refused to claim them.',
                  );
                });
                html('<br><br><strong>Father Devereaux:</strong> ');
                el('em', {}, () => {
                  text('(Long pause) Yes... I believe I know what you speak of, brother ');
                  show(s.pcFirstName, '$pcFirstName');
                  text(
                    '. This planet harbors an evil deeper than any the Church has faced elsewhere in other worlds. An evil that surpasses even that of our human adversaries.  But do not let it trouble your sleep - the light of God shields us, so long as our faith is true.',
                  );
                });
                html('<br><br><strong>You:</strong> <em>I hope so, father.</em> ');
              } else {
                html(" <strong>You:</strong> <em>It was a pretty spooky place but nothing we couldn't deal with.</em>");
                t.dd = true;
                text(' ');
              }
              html('<br><br><strong>Father Devereaux:</strong> ');
              el('em', {}, () => {
                text('(Smiles)');
                if (t.dd === true) {
                  text(' Excellent.');
                }
                text(
                  ' Now, if you could do The Church one last favor and deliver the seeds to our farms at Arvannis, everything can be set in motion. Speak with Bishop Lavigne - he knows who you are by now. God be with you.',
                );
              });
              html('<br><br>');
              s.quest_catho5 = 3;
              include('Journal');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.facmi === 4) {
            html(
              ' <strong>ACTIVE TASK:</strong> Become a member of The Iron Order. <br><br>' +
                ' One or several of these prerequisites have not yet been met: <br><br><strong>REQUIREMENTS</strong>',
            );
            el('div', { class: 'padd20left' }, () => {
              html(' - <strong>Time:</strong> Between ');
              if (s.clock === 1) {
                text('21:00-23:00.');
              } else {
                text('9 pm and 11 pm.');
              }
              html('<br> - <strong>Members (Iron Order):</strong> 5+ (current: ');
              show(s.faction.christian.ironmen, '$faction.christian.ironmen');
              html(').<br> - <strong>Faith (You):</strong> ');
              if (s.mcrel.faith === 5) {
                text('Christian.');
              } else {
                html('<div class="red">Christian.</div>');
              }
              html('<br> - <strong>Devotion (You):</strong> 80+ (current: ');
              show(s.mcrel.devotion, '$mcrel.devotion');
              html(').<br> - <strong>Ranged weapon skill (You):</strong> 90+ (current: ');
              show(s.ranged, '$ranged');
              html(').<br> - <strong>Melee weapon skill (You):</strong> 90+ (current: ');
              show(s.melee, '$melee');
              html(').<br>');
            });
          }
          text('  ');
          if (s.facmi === 5) {
            text(' ');
            t.drake = true;
            text(' ');
            if (s.adpos3 === 1) {
              html(' <strong>Drake:</strong> ');
              el('em', {}, () => {
                text('My blessings, brother ');
                show(s.pcFirstName, '$pcFirstName');
                text(
                  ". I will make sure this crate of durasteel reaches Arvannis within a couple of days, guarded by two dozen militiamen. The march'll do our soldiers good.",
                );
              });
              html(
                '<br><br><strong>Standing (Catholics):</strong><div class="green">+2.</div><br><strong>' +
                  'Power (Catholics):</strong><div class="green">+40.</div><br><br><strong>' +
                  'Durasteel (-750) removed from Inventory!</strong> ',
              );
              s.faction.christian.power += 40;
              text(' ');
              s.faction.christian.standing += 2;
              text(' ');
              s.missiontake = true;
              text(' ');
              delete s.catho6task1;
              text(' ');
            }
            text('  ');
            if (s.adpos3 === 2) {
              html(
                ' <strong>Drake:</strong> <em>' +
                  "Excellent. I'll task Sir Thad with taking these to the armory right away.</em><br><br><strong>" +
                  'Standing (Catholics):</strong><div class="green">+1.</div><br><strong>Power (Catholics):</strong>' +
                  '<div class="green">+40.</div><br><br><strong>Energy Cells (-750) removed from Inventory!</strong> ',
              );
              s.faction.christian.power += 40;
              text(' ');
              s.faction.christian.standing += 1;
              text(' ');
              s.missiontake = true;
              text(' ');
              delete s.catho6task2;
              text(' ');
            }
            text('  ');
            if (s.adpos3 === 3) {
              html(
                ' <strong>Drake:</strong> <em>' +
                  "Ah, an impressive batch. Cold, hammered steel. I'll task a group of militia men to take this crate up to Arvannis. </em>" +
                  '<br><br><strong>Standing (Catholics):</strong><div class="green">+1.</div><br><strong>' +
                  'Power (Catholics):</strong><div class="green">+20.</div><br><br><strong>' +
                  'Steel (-3,000) removed from Inventory!</strong> ',
              );
              s.faction.christian.power += 20;
              text(' ');
              s.faction.christian.standing += 1;
              text(' ');
              s.missiontake = true;
              text(' ');
              delete s.catho6task3;
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.facmi === 6) {
            text(' ');
            t.dacre = true;
            text(' ');
            if (s.quest_catho7 === 0) {
              html(' <strong>Father Dacré:</strong> ');
              el('em', {}, () => {
                text('Greetings, ');
                show(s.mctitle, '$mctitle');
                html(
                  ". There's something I'd like to discuss with you. Please, walk with me for a moment. <br><br>" +
                    ' Among our congregation is a rather enterprising man - a carpenter based in South Redhaven. You may have crossed paths with him already. He supplies much of the Westside–Redhaven district with fine furniture and wooden art. <br>' +
                    '<br>' +
                    ' His family, House Kai, now seeks to expand their trade into The Docks and Upper Westside. However, such an undertaking requires a considerable investment. When they first established themselves decades ago, the Church covered their expenses; since then, the Kai family has faithfully repaid us through their tithe. <br>' +
                    '<br>' +
                    ' Unfortunately, our coffers no longer hold the means to support their next step. Yet should a member of our congregation - or even an outsider acting with the Church’s blessing - provide the funds for this venture, they would be justly rewarded for their generosity.',
                );
              });
              html(
                '<br><br><strong>Investment cost:</strong> $90,000.<br><strong>Power Value (Catholics):</strong>' +
                  ' +35.<br><strong>Standing (Catholics):</strong> +2.<br><strong>Daily income (est):</strong> +$',
              );
              show(s.faction.christian.power, '$faction.christian.power');
              text('/day. ');
              if (s.mcrel.faith !== 5) {
                text(' ');
                hovertip('heathen penalty!', () => {
                  html('<div class="red">(-25%!)</div>');
                });
              }
              text(' ');
            }
            text(' ');
            if (s.quest_catho7 === 1) {
              html(
                ' <strong>You:</strong> <em>' +
                  "Sounds good. I'll instruct my accountant to bring you the money right away.</em><br><br><strong>" +
                  'Father Dacré:</strong> ',
              );
              el('em', {}, () => {
                text(
                  "Excellent. Expect the first monetary delivery within one week, we'll organize everything from our end here at The Holy Virgin. God bless you, ",
                );
                show(s.mctitle, '$mctitle');
                text('.');
              });
              html('<br><br><br><center> <strong>BUSINESS DEAL SIGNED!</strong> </center>');
              s.cash -= 90000;
              s.faction.christian.power += 35;
              s.faction.christian.standing += 2;
              s.write = true;
            }
            text(' ');
          }
          text('  ');
          if (s.facmi === 7) {
            text(' ');
            t.dacre = true;
            text(' ');
            if (s.quest_catho8 === 0) {
              html(' <strong>Father Dacré:</strong> ');
              el('em', {}, () => {
                html(
                  ' Have I ever told you about our winery in New Paris? New Paris stands as a proud Catholic stronghold, home to some two thousand faithful souls, resting peacefully along the beautiful shores of Prometheus Lake. <br>' +
                    '<br>' +
                    ' The winery is managed by a small order of monks who reside in the old Dorem Monastery just beyond the city walls. We’re currently seeking investors - both from within our congregation and from without - to help restore the estate to its former glory. With proper funding, it could produce far more than what the brothers currently consume. Mr. Dengrel and Mr. Walton have already expressed their interest in joining the effort. <br>' +
                    '<br> You are one of our more prominent ',
                );
                if (s.mcrel.faith === 5) {
                  text('members');
                } else {
                  text('friends');
                }
                text('. Maybe this is an opportunity worthy of your attention?  ');
              });
              html(
                '<br><br><strong>Investment cost:</strong> $50,000.<br><strong>Power Value (Catholics):</strong>' +
                  ' +25.<br><strong>Standing (Catholics):</strong> +1.<br><strong>Reward:</strong>' +
                  ' +10 units of Wine/day.<br>',
              );
            }
            text(' ');
            if (s.quest_catho8 === 1) {
              html(
                ' <strong>You:</strong> <em>' +
                  "Sounds good. I'll instruct my accountant to bring you the money right away.</em><br><br><strong>" +
                  'Father Dacré:</strong> ',
              );
              el('em', {}, () => {
                text(
                  'Fantastic! The first delivery should arrive within a week or two. Give it some time. Fine wine needs to age.  And God bless you, ',
                );
                show(s.mctitle, '$mctitle');
                text('.');
              });
              html('<br><br><br><center> <strong>BUSINESS DEAL SIGNED!</strong> </center>');
              s.cash -= 50000;
              s.faction.christian.power += 25;
              s.faction.christian.standing += 1;
              s.write = true;
            }
            text(' ');
          }
          text('  ');
          if (s.facmi === 8) {
            text(' ');
            t.dacre = true;
            html(
              ' <strong>Father Dacre:</strong> <em>Greetings, friend. You have a moment?</em><br><br><strong>' +
                "You:</strong> <em>Of course, father, that's why I'm here.</em><br><br><strong>Father Dacré:</strong>" +
                ' <em>' +
                " Good. Walk with me. (Long pause) Maybe you’ve heard of the Al-Dahiya network - a tightly run trading organization managed by our Muslim adversaries in the Procoms. We're only adversaries in faith, mind you; here on Raana we’ve made a wary peace with the Caliphate. In a world infected by ungodly cults, we share many of the same scriptures. <br>" +
                '<br>' +
                ' That doesn’t mean they’re easy to deal with. Their structure is meticulous; every route we’ve tried so far has come to nothing. <br>' +
                '<br>' +
                ' Maybe you’re the right person for the job. I need someone to go up to the mosque in the Procoms and persuade the trade viziers to accept our Catholic caravan. That would guarantee us a steady and secure passage to our strongholds in New Paris and Charion. <br>' +
                '<br>' +
                " If you succeed, we'll honor your task by providing a small percentage of our trade income. </em>" +
                '<br><br><strong>NEW TASK ADDED:</strong> Trade deal (Procoms &gt; The Mosque).<br>',
            );
            t.ald = s.faction.christian.power;
            t.ald *= 0.05;
            t.ald = Math.round(t.ald);
            html(
              '<br><strong>Standing (Catholics):</strong> +2.<br><strong>Power Value (Catholics):</strong> +25.<br>' +
                '<strong>Increased Treasury incomes (Catholics).</strong><br><strong>Reward (est):</strong> +$',
            );
            show(t.ald, '_ald');
            html('/day.<br>');
            s.missiontake = true;
            s.quest_catho9 = 1;
          }
          text('  ');
          if (s.facmi === 9) {
            text(' ');
            t.drake = true;
            text(' ');
            t.leave = true;
            html(' You contemplate on leaving the Iron Order. <br><br><strong>Drake:</strong> ');
            el('em', {}, () => {
              text('Are you absolutely sure, ');
              show(s.mctitle, '$mctitle');
              text("? I would not hold a grudge against you, considering how much you've already done for The Church.");
            });
            html(
              '<br><br><strong>EFFECTS:</strong><br><div class="padd10left"> <strong>-</strong>' +
                ' You cannot rejoin The Iron Order after leaving it.<br> <strong>-</strong> <strong>' +
                'Trait lost:</strong> Iron Knight.<br> <strong>-</strong> <strong>Task terminated:</strong>' +
                ' Crusades.<br> <strong>-</strong> <strong>Devotion:</strong> -25.<br> <strong>-</strong>' +
                ' You will be free to convert to other religions.<br> <br> </div>',
            );
          }
          text(' ');
          if (s.facmi === 11) {
            text(' ');
            t.marin = true;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            html(
              " You catch Marinelli inside The Holy Virgin, where he's just celebrated mass with a smaller group of Christian souls. <br>" +
                '<br> Rhea is walking by your side, looking downcast and disappointed.  <br><br><strong>' +
                'Marinelli:</strong> <em>' +
                'You carry a troubled brow, children. What happened? Have you any new information about our missing brothers?</em>' +
                '<br><br>' +
                " You start from the beginning, about your initial fruitless investigations and how you managed to track down a witch, or whatever she was, in Kasey's Park. You recount how the blasphemous woman had ensnared two of the men you've been searching for, Lucas and Rodan, and how a group of horrible abominations lunged at you after confronting the crone. <br>" +
                '<br><strong>You:</strong> ',
            );
            if (s.mctraitgod >= 100) {
              html(
                '<em>' +
                  'I also witnessed a miracle, Father. Rhea… she - she was mortally wounded by a spear. The entire shaft pierced her chest, and yet… our sister rose again. Her body healed before our eyes; the wound closed with a speed far beyond that of any tendstim. (Sighs in delight) It was as if the air itself trembled around her, charged with a light and warmth I had never felt. It was the presence of the Lord. <br>' +
                  '<br>' +
                  ' Take this report as truth, Father. I am a man of God; I saw what I saw, and I do not bear false witness.</em>' +
                  '<br><br> Father Marinelli gasps, obviously moved by your speech: <br><br>',
              );
              el('em', {}, () => {
                text('I hear you, brother ');
                show(s.pcFirstName, '$pcFirstName');
                text(
                  '. What you have witnessed… the Lord sees it, and so do I. Father Dacré and Father Devereaux must hear about this. I will speak to them, together with Rhea, as soon as they return from their prayers.',
                );
              });
              text(' ');
            } else {
              html(
                ' <em>' +
                  " I’m not certain, but I saw something happen to Sister Rhea. She was mortally wounded by a spear, yet she healed - almost as if she'd taken a combat tendstim injector. You may want to look into that further. I'm not claiming it was a miracle, but… it could have been the work of some higher power. </em>" +
                  '<br><br><strong>Father Marinelli:</strong> <em>' +
                  "We don't take reports like that lightly. You are certain of this? That none of your followers used their technology to heal her?</em>" +
                  '<br><br><strong>You:</strong> <em>I am certain, Father.</em><br><br><strong>' +
                  'Father Marinelli:</strong> <em>' +
                  'Alright. I will speak to Father Devereaux about this as soon as he returns. Thank you.</em> ',
              );
            }
            html(
              '<br><br> Rhea remains silent, her gaze fixed on the floor. <br><br><strong>' +
                'Father Marinelli:</strong> <em>' +
                'I will send an envoy, no, I will go myself, and tell the families that their husbands are… gone. But do not worry: the Church will provide for those who have lost. It is, after all, what our holy community is meant to do.</em>' +
                '<br><br>',
            );
            if (s.sirenbook >= 1) {
              html(
                ' <strong>You:</strong> <em>' +
                  "Oh, I almost forgot. We also found this book. Maybe you can make some sense out of it. It was part of the crone's possessions.</em>" +
                  '<br><br> Marinelli studies the book with a troubled look before responding: <br><br><em>' +
                  'Hmm. I will take this to archivist Dembler. Thank you. It looks... blasphemous. We better keep it in a safe storage.</em>' +
                  '<br><br>',
              );
              s.sirenbook = 2;
            }
            html(' <strong>Standing (Catholics):</strong>');
            el('div', { class: 'green' }, () => {
              if (t.goodfaith === true) {
                text('+3.');
                s.faction.christian.standing += 3;
              } else {
                text('+2.');
                s.faction.christian.standing += 2;
              }
            });
            html('<br><br>');
            s.quest_catho10 = 6;
            include('MissionComp');
            text(' ');
          }
          text(' ');
          if (s.facmi === 12) {
            text(' ');
            t.marin = true;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            html(
              ' Rhea is immediately taken into the care of the medicine-wise nuns when the two of you return to The Holy Virgin. <br>' +
                '<br>' +
                " Father Marinelli, who's just finished a sermon, directs the current available Iron Knights to strengthen the gates before leading you into a nearby alcove, his face marked by gratitude, relief and a quiet, gnawing concern. <br>" +
                '<br><strong>Father Marinelli:</strong> <em>' +
                "You did it. You actually did it. I've already recalled Sir Drake from Hamilton Square, where he and a handful of knights held their ground to draw attention away from your… operation, for lack of a better word. Tell me - how did it go?</em>" +
                '<br><br><strong>You:</strong> <em>' +
                "I got her out without shedding a drop of blood. She's here at The Holy Virgin; shaken, but safe. Keep her under lock for a couple of weeks. This isn't over.</em>" +
                '<br><br><strong>Father Marinelli:</strong> <em>' +
                "I’ll do better than locking her away. She's leaving for New Paris. Rhea burns too brightly here in Ikaanos - they'll come for her, in one way or the other.  <br>" +
                '<br>' +
                ' Anyway, I must go. As proprietor of The Holy Virgin, I need to convene with Sir Drake at once and get updated on the situation. Go home and rest. Come back tomorrow - I should know more by then. <br>' +
                '<br>' +
                " Oh, and stop by Rhea’s dorms before you leave. Say your goodbyes. You may tell her she’s bound for New Paris. She's not going to like it but she has no saying in the matter. </em>" +
                '<br><br>' +
                ' Father Marinelli gives you a short blessing before heading back out into The Holy Virgin. <br><br>',
            );
            include('Journal');
            text(' ');
            s.quest_catho11 = 8;
            text(' ');
          }
          text(' ');
          if (s.facmi === 13) {
            text(' ');
            t.marin = true;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            html(
              " You catch Marinelli running out of one of the Holy Virgin's alcoves.  <br><br><strong>" +
                'Father Marinelli:</strong> <em>' +
                'Oh, brother! I’m glad I caught you. The storm is upon us. Our Iron scouts report that a massive CTM army is gathering just a few miles from Arvannis. They intend to strike, seeking vengeance for the raid we carried out to free Rhea. <br>' +
                '<br>' +
                ' I’ve already dispatched a group of Iron Knights to Arvannis but if you have men to spare, brother, I beg you - join their ranks at once and help turn back this tide before it sweeps us all away. <br>' +
                '<br>' +
                ' The Church of the Two Moons cannot strike at us directly. They are using proxies - a fanatical zealot group calling themselves "The Chariots". Their numbers are formidable, nearly a hundred men strong, and they fight with the kind of blind devotion that makes them far more dangerous than ordinary soldiers. <br>' +
                '<br>' +
                ' The Catholic Church stands on the brink of annihilation. We must gather all the strength we have at our disposal, men, weapons and allies, if we are to survive what is coming. If they take Arvannis, they will not stop there. </em>' +
                "<br><br><strong>You:</strong> <em>Thanks for the update, Father. I'll see what I can do.</em><br>" +
                '<br><strong>Father Marinelli:</strong> <em>By the way, have you seen Rhea?</em><br><br><strong>' +
                'You:</strong> <em>No, what about her?</em><br><br><strong>Father Marinelli:</strong> <em>' +
                "She's missing. Again. But we'll have to find her later. The upcoming raid is a more pressing issue. Blessings, brother.</em>" +
                '<br><br>',
            );
            include('Journal');
            text(' ');
            s.quest_catho11 = 10;
            text(' ');
          }
          text(' ');
          if (s.facmi === 14) {
            text(' ');
            t.marin = true;
            text(' ');
            if (s.cathfam === undefined) {
              s.cathfam = 0;
            }
            text(' ');
            if (s.quest_catho12 === 1) {
              html(' <strong>2,000R removed from Inventory!</strong>');
              s.cathfam += 2000;
              s.take = true;
              s.foodstuff -= 2000;
              t.ran = random(1, 20);
              html('<br><br><strong>Father Marinelli:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text('God bless you, brother.');
                }
                text(' ');
                if (t.ran === 2) {
                  text('The Church will remember this mercy. Thank you, brother.');
                }
                text(' ');
                if (t.ran === 3) {
                  text('Thanks. You give more than food today, you give hope!');
                }
                text(' ');
                if (t.ran === 4) {
                  text('New Paris will surely appreciate this.');
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    'Thank you, brother. These rations will carry the families of New Paris through the cold nights. Thank you.',
                  );
                }
                text(' ');
                if (t.ran === 6) {
                  text('May God bless you, brother ');
                  show(s.pcFirstName, '$pcFirstName');
                  text('.');
                }
                text(' ');
                if (t.ran === 7) {
                  text('The faithful will say your name tonight, brother.');
                }
                text(' ');
                if (t.ran === 8) {
                  text('Thank you again, brother.');
                }
                text(' ');
                if (t.ran === 9) {
                  text('Your act will not go unnoticed.');
                }
                text(' ');
                if (t.ran === 10) {
                  text('May your path be blessed, brother.');
                }
                text(' ');
                if (t.ran === 11) {
                  text('This grain will feed many families. Thank you, brother');
                }
                text(' ');
                if (t.ran === 12) {
                  text('New Paris will surely endure. Thank you.');
                }
                text(' ');
                if (t.ran === 13) {
                  text("You're a paragon of mercy, brother.");
                }
                text(' ');
                if (t.ran === 14) {
                  text('You honor the message of Jesus Christ. Thank you, brother.');
                }
                text(' ');
                if (t.ran === 15) {
                  text('Blessings to you, brother.');
                }
                text(' ');
                if (t.ran === 16) {
                  text('This gift will surely help many families in New Paris. Thank you.');
                }
                text(' ');
                if (t.ran === 17) {
                  text('God bless you, brother ');
                  show(s.pcFirstName, '$pcFirstName');
                  text('.');
                }
                text(' ');
                if (t.ran === 18) {
                  text('Your kindness will be repaid - in spirit and in prayers.');
                }
                text(' ');
                if (t.ran === 19) {
                  text('Your ability to share your abundance is surely an act of God.');
                }
                text(' ');
                if (t.ran === 20) {
                  text('God bless you.');
                }
                text(' ');
              });
              text(' ');
              if (s.cathfam <= 49999) {
                el('div', { class: 'storybottom' }, () => {
                  el('center', {}, () => {
                    html('<strong>PROGRESS</strong><br>');
                    t.cathfam = s.cathfam;
                    if (t.cathfam === undefined) {
                      t.cathfam = 50000;
                    }
                    print(setup.formatNumber(t.cathfam));
                    text('/50,000 ');
                  });
                });
              }
              text(' ');
              if (s.cathfam >= 50000) {
                s.quest_catho12 = 2;
              }
              text(' ');
            }
            text(' ');
            if (s.quest_catho12 === 0) {
              text(' ');
              addmins(12);
              text(' ');
              s.daycount += 2;
              html(' <strong>Father Marinelli:</strong> ');
              el('em', {}, () => {
                text('Thank you for helping us expanding the winery in New Paris, brother ');
                show(s.pcFirstName, '$pcFirstName');
                html(
                  '. <br><br>' +
                    ' Unfortunately, another pressing matter has come to my attention. Our brothers and sisters living outside New Paris have recently been struck by a devastating infestation of vermin, leaving them in desperate need of food. Their stores have been ruined and without immediate aid, many face the threat of hunger and sickness.  <br>' +
                    '<br>' +
                    ' We are gathering resources as we speak, and every ration of food counts. But if you happen to control any farmlands beyond Ikaanos, I implore you, for the sake of the devout Christian souls of Raana, to extend your aid. Help them avoid a tragedy that would be spoken about for centuries, would it come true. <br>' +
                    '<br>' +
                    ' If you have food to spare, I humbly request that you send provisions to them as swiftly as possible. I assure you that such a deed will not go unnoticed.  ',
                );
              });
              html(
                '<br><br><strong>NEW TASK ADDED:</strong> Donate 50,000 Rations (Holy Virgin &gt; Tasks). <br><br>' +
                  '<strong>EFFECTS:</strong><br><strong>Standing (Catholics):</strong>',
              );
              el('div', { class: 'green' }, () => {
                if (s.mctraitgod >= 100) {
                  text('+5.');
                } else {
                  text('+4.');
                }
              });
              html(
                '<br><strong>Power (Catholics):</strong><div class="green">+100.</div><br><strong>' +
                  'Influence (You):</strong><div class="green">+10,000.</div><br>',
              );
              s.quest_catho12 = 1;
            } else if (s.quest_catho12 === 2) {
              text(' ');
              addmins(12);
              s.daycount += 2;
              html(
                '<br><br><strong>Father Marinelli:</strong> <em>' +
                  'May God bless you, brother. You have spared many from hunger this day. Your generosity will be remembered and the prayers of our people follow you wherever you go. I will send word to the Bishop of New Paris. No doubt they will honor you with a sermon in your name next Sunday.</em>' +
                  '<br><br><strong>Standing (Catholics):</strong>',
              );
              el('div', { class: 'green' }, () => {
                if (s.mctraitgod >= 100) {
                  text('+5.');
                  s.faction.christian.standing += 5;
                } else {
                  text('+4.');
                  s.faction.christian.standing += 4;
                }
              });
              html(
                '<br><strong>Power (Catholics):</strong><div class="green">+100.</div><br><strong>' +
                  'Influence (You):</strong><div class="green">+10,000.</div><br>',
              );
              delete s.cathfam;
              s.credit += 10000;
              s.missiontake = true;
              s.faction.christian.power += 100;
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (t.dacre === true) {
            text(' ');
            image(s.imgpath + 'Interiors/dacre.jpg');
            text(' ');
          } else if (t.dever === true) {
            text(' ');
            image(s.imgpath + 'qpics/cath23.jpg');
            text(' ');
          } else if (t.marin === true) {
            text(' ');
            image(s.imgpath + 'qpics/cath2.jpg');
            text(' ');
          } else if (t.drake === true) {
            text(' ');
            image(s.imgpath + 'qpics/cath37.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/facmain' + s.activefac + '.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.leave === true) {
              text(' ');
              link('confirm', 'FactionNew', () => {
                s.mctraitiron = 0;
                s.mcrel.devotion -= 25;
                s.missiontake = true;
                s.facmi = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.leave !== true) {
              text('  ');
              if (s.quest_catho2 === 2 && s.wood >= 3000 && s.facmi === 0) {
                text(' ');
                link('give wood', 'FactionNew', () => {
                  s.quest_catho2 = 3;
                  s.wood -= 3000;
                  s.facmi = 1;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho6 >= 1 && s.catho6task1 === 1 && s.durasteel >= 750 && s.facmi === 0) {
                text(' ');
                link('give durasteel', 'FactionNew', () => {
                  s.durasteel -= 750;
                  s.facmi = 5;
                  s.adpos3 = 1;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho6 >= 1 && s.catho6task2 === 1 && s.aenergy >= 750 && s.facmi === 0) {
                text(' ');
                link('give energy cells', 'FactionNew', () => {
                  s.aenergy -= 750;
                  s.facmi = 5;
                  s.adpos3 = 2;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho6 >= 1 && s.catho6task3 === 1 && s.steel >= 3000 && s.facmi === 0) {
                text(' ');
                link('give steel', 'FactionNew', () => {
                  s.steel -= 3000;
                  s.facmi = 5;
                  s.adpos3 = 3;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho12 === 1 && s.foodstuff >= 2000) {
                text(' ');
                link('give 2k food (famine)', 'FactionNew', () => {
                  s.facmi = 14;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho3 === 1 && s.facmi === 0) {
                text(' ');
                link('speak to archivist Dembler', 'M3Scaving', () => {
                  s.quest_catho3 = 2;
                  s.adpos = 0;
                  s.m3scaving = 49;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho7 === 0 && s.facmi === 6 && s.cash >= 90000) {
                text(' ');
                link('invest!', 'FactionNew', () => {
                  s.quest_catho7 = 1;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho8 === 0 && s.facmi === 7 && s.cash >= 50000) {
                text(' ');
                link('invest!', 'FactionNew', () => {
                  s.quest_catho8 = 1;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho6 >= 8 && s.facmi === 0 && s.npc.av53.state === 0) {
                text(' ');
                link('gabriel arwent', 'RoamAdd', () => {
                  s.c_npc = 'av53';
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho11 === 7 && s.facmi === 0) {
                text(' ');
                link('Rhea is safe', 'FactionNew', () => {
                  s.facmi = 12;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho11 === 9 && s.rheatype >= 3 && s.facmi === 0) {
                text(' ');
                link('update on CTM raid?', 'FactionNew', () => {
                  s.facmi = 13;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_catho11 === 13 && s.facmi === 0) {
                text(' ');
                link('raid report!', 'M3Scaving', () => {
                  s.m3scaving = 81;
                  s.adpos = 0;
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.mctraitiron >= 1 && s.facmi === 0) {
              text(' ');
              link('iron order (leave)', 'FactionNew', () => {
                s.facmi = 9;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.facmi >= 1) {
              text(' ');
              link('Back', 'FactionNew', () => {
                s.facmi = 0;
              });
              text(' ');
            } else if (s.activefac === 12) {
              text(' ');
              link('Return', 'Church');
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
