// Migrated from Twine passage "TownHall" (tags: no-transition gray).
import {
  action,
  audio,
  el,
  hovertip,
  html,
  image,
  include,
  link,
  linkReplace,
  popup,
  print,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'TownHall', tags: ['no-transition', 'gray'] };

export default function p_TownHall() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          if (s.bhpoints === undefined) {
            s.bhpoints = 0;
          }
          s.pic = 0;
          s.inside = true;
          s.noshow = true;
          s.wopos = 22;
          html('<div class="headsign">TOWN HALL</div>');
          if (
            s.action1 === true &&
            s.action2 === false &&
            s.action3 === false &&
            s.action4 === false &&
            s.action5 === false &&
            s.bolook === undefined &&
            s.action6 !== true &&
            s.action7 !== true
          ) {
            html(" You're standing inside the Town Hall of Ikaanos. <br><br>");
            s.noshow = false;
            include('WeatherTimeEffect');
            text(' ');
            s.noshow = true;
            text(' ');
          }
          text(' ');
          if (s.action1 === false) {
            text(
              ' You enter the Town Hall of Ikaanos - a towering stone building, erected over two centuries ago by a good-loving and faith-driven people that knew nothing of the post-severanced society that was to be. Opulent wall-paintings and crumbling statuettes in forgotten alcoves still whisper about their utopian dreams. Dreams that never came true. ',
            );
            if (s.mctraitpin >= 100) {
              html('<br><br> You spot the attention of ');
              if (s.weatherroll <= 4) {
                text('two guards who eye you with suspicion.');
              } else if (s.weatherroll <= 6) {
                text('one guard who looks at you with suspicion.');
              } else {
                text('a captain of the guards, whom you\'ve had some "dealings" with in the past.');
              }
              text(' ');
            }
            text(' ');
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            text(' ');
            if (s.action === 0) {
              html(
                ' A government-appointed slave agent will thoroughly examine and question your servant to determine his or her <em>' +
                  '<strong>Market value</strong></em>' +
                  ". The test, an invasive act that'll leave a lingering feeling of violation, focuses on the slave's sexual skills, domestic abilities, and academic/scientific knowledge. Obedience, submissiveness, and physical plasticity are also appreciated traits that'll increase <em>" +
                  '<strong>Market value</strong></em>. <br><br>' +
                  ' A slave agent can pay 2/3:s of the estimated value, upfront. If you accept, your slave is permanently removed from your household and taken to the slave auctions in Crystal Hill, or directly to the Mastersphere. <br>' +
                  '<br>',
              );
              if (s.slavetest <= 0) {
                text(' ');
                if (s.slave1state >= 1) {
                  html(
                    ' <strong><em>' +
                      'Letting a slave undergo an examination will, in most cases, decrease her Happiness and disposition toward you!</em>' +
                      '</strong> ',
                  );
                }
                text(' ');
                if (s.slave1state === -1 && s.avatars >= 1) {
                  text(' ');
                  el('strong', {}, () => {
                    el('em', {}, () => {
                      text('You have not assigned ');
                      show(s.girlname, '$girlname');
                      text(' as a follower! You must bring her here in person if you want to conduct the test!');
                    });
                  });
                  text(' ');
                }
                text(' ');
                if (s.avatars <= 0) {
                  html(
                    ' <strong><em>You have no slaves in your household to sell!<strong><em> </em></strong></em></strong>',
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.slavetest >= 1) {
                text(' ');
                el('strong', {}, () => {
                  el('em', {}, () => {
                    text('You have recently examined a slave! The agent will be able to perform a new test in ');
                    show(s.slavetest, '$slavetest');
                    text(' days.');
                  });
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 1) {
              text(' ');
              s.intalk = true;
              text(' ');
              show(s.girlname, '$girlname');
              text(' is taken away to an adjecent room, together with three well-equipped, ');
              linkReplace(
                'brawny men',
                () => {
                  html(
                    ' brawny men <b>' +
                      '(You know them as "slave scrutinisers" - meticulous guys that will leave no mental or physical cavity unexamined.)</b>',
                  );
                },
                true,
              );
              html('. <br><br> The test will last for approximately three hours. ');
              s.slavetest = 3;
              text(' ');
            }
            text(' ');
            if (s.action === 2) {
              text(' ');
              include('SellSystem');
              text(' ');
              include('TestReturn');
              text(' ');
            }
            text(' ');
            if (s.action === 3) {
              text(' Are you sure? ');
            }
            text(' ');
            if (s.action === 4) {
              text(' ');
              include('SellSystem');
              html(
                " <strong>You:</strong> <em>Deal! She's all yours!</em><br><br><strong>Agent:</strong> <em>" +
                  "Thank you, we'll take her from here. You can fetch your payment in the lobby. Nice doing business with you!</em>" +
                  '<br><br>',
              );
              s.removebutt = true;
              el('center', {}, () => {
                el('strong', {}, () => {
                  show(s.GIRLNAME, '$GIRLNAME');
                  text(' HAS BEEN REMOVED FROM YOUR HOUSEHOLD!');
                });
              });
              include('SlaveDel');
              text(' ');
              if (s.badslave !== true) {
                text(' ');
                s.cash += t.money;
                text(' ');
              }
              text(' ');
              if (s.badslave === true) {
                s.cash += 300;
              }
              text(' ');
              s.action = 0;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action4 === true) {
            text(' ');
            if (s.action4b === false) {
              html(
                ' The census records is a huge, analog database containing all registered inhabitants of Ikaanos, including slaves. This database will display names below if you have any active quests that enables this feature. Know that names can appear here without a Journal Entry telling so.   <br>' +
                  '<br>',
              );
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft ulvendor' }, () => {
                  if (s.quest_oldone === 4 || s.quest_oldone === 5) {
                    text(' ');
                    link('Atticus Leclerc', 'TownHall', () => {
                      s.event1 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.wateryspec4 >= 2) {
                    text(' ');
                    link('Janus Geller', 'TownHall', () => {
                      s.event2 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.oldone3 === 2 || s.oldone3 === 4) {
                    text(' ');
                    link('James Thorndike', 'TownHall', () => {
                      s.event3 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.oldone2 >= 1) {
                    text(' ');
                    link('Leia Winton', 'TownHall', () => {
                      s.event4 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.oldone4 >= 6) {
                    text(' ');
                    link('R. Blaylock', 'TownHall', () => {
                      s.event9 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                });
                el('div', { class: 'vendorleft ulvendor' }, () => {
                  if (s.quest_miche >= 1) {
                    text(' ');
                    link('Adrienne Keller', 'TownHall', () => {
                      s.event5 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.quest_miche === 9) {
                    text(' ');
                    link('Patrick Keller', 'TownHall', () => {
                      s.event6 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.atlow <= 2) {
                    text(' ');
                    link('Henry Atlow', 'TownHall', () => {
                      s.event7 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.quest_ai >= 1 && s.quest_ai <= 6) {
                    text(' ');
                    link('Amir Hasan', 'TownHall', () => {
                      s.event8 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.quest_bro === 26 && t.staceyhere === true) {
                    text(' ');
                    link('Iryna Wernadska', 'TownHall', () => {
                      s.event14 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.studyraxior === true) {
                    text(' ');
                    link('Leonard Raxior', 'TownHall', () => {
                      s.event11 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.quest_catho3 === 2) {
                    text(' ');
                    link('Derrik Hansen', 'TownHall', () => {
                      s.event12 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.catho5letter === 1) {
                    text(' ');
                    link('Angar White', 'TownHall', () => {
                      s.event13 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.quest_swg === 2) {
                    text(' ');
                    link('Lamar Brooks', 'TownHall', () => {
                      s.event10 = true;
                      s.action4b = true;
                    });
                    html('<br>');
                  }
                });
              });
            } else {
              text(' ');
              s.write = true;
              text(' ');
              if (s.event1 === true) {
                html(
                  '<div class="padd80side"> <strong>ATTICUS LECLERC</strong> <br><br> <strong>Born: </strong>' +
                    '12-12 2429, Leia Hospital<br> <strong>Died: </strong>05-06 2475, accident<br> <strong>' +
                    'Occupation: </strong>Professor (Science)<br> <strong>Residence: </strong>Doubloon street 2, CE<br>' +
                    ' <strong>Children: </strong> X<br> <strong>Father:</strong> Alde Leclerc (2388-2465)<br> <strong>' +
                    'Mother:</strong> Unknown </div><br><br>',
                );
                el('center', {}, () => {
                  action('Appears in news report (1256b/5-7-2475).', () => {
                    s.tutorial = 25;
                    popup('QuestTexts');
                  });
                });
                if (s.quest_oldone === 4) {
                  s.quest_oldone = 5;
                  addmins(18);
                  s.daycount += 3;
                  html('<br><br><strong><center>Journal updated!</center></strong>');
                }
                text(' ');
                s.event1 = false;
                text(' ');
              }
              text(' ');
              if (s.event2 === true) {
                html(
                  '<div class="padd80side"> <strong>JANUS GELLER</strong> <br><br> <strong>Born: </strong>' +
                    '02-10 2432, Leia Hospital<br> <strong>Died: </strong>X<br> <strong>Occupation: </strong>' +
                    'Professor (Academics)<br> <strong>Residence: </strong>Doubloon street 6, CE<br> <strong>' +
                    'Children: </strong> Joanna Geller, Michael Geller<br> <strong>Father:</strong>' +
                    ' Roman Geller (2378-2437)<br> <strong>Mother:</strong> Theresa (born Libor) (2415-2432) </div><br>' +
                    '<br>',
                );
                el('center', {}, () => {
                  action('Appears in news report (1259b/6-5-2480).', () => {
                    s.tutorial = 35;
                    s.wateryspec4 = 3;
                    popup('QuestTexts');
                  });
                  html('<br><br>');
                  action('Appears in news report (1260b/6-16-2480).', () => {
                    s.tutorial = 36;
                    s.wateryspec4 = 3;
                    popup('QuestTexts');
                  });
                });
                s.event2 = false;
              }
              text(' ');
              if (s.event3 === true) {
                html(
                  '<div class="padd80side"> <strong>JAMES THORNDIKE</strong> <br><br> <strong>Born: </strong>' +
                    '02-09 2459, Leia Hospital<br> <strong>Died: </strong>X<br> <strong>Occupation: </strong>Student<br>' +
                    " <strong>Residence: </strong>Jotter's Lane 55, Hamilton Square<br> <strong>Children: </strong>" +
                    ' None<br> <strong>Father:</strong> Haskar Thorndike (2423-)<br> <strong>Mother:</strong>' +
                    ' Julia (born Helle) (2443-) </div>',
                );
                if (s.oldone3 === 2) {
                  html(
                    '<br><br><center> <div class="blink_me"> <em><strong>Journal updated!</strong></em> </div> </center>',
                  );
                  s.oldone3 = 3;
                }
                text(' ');
                s.event3 = false;
                text(' ');
              }
              text(' ');
              if (s.event4 === true) {
                html(
                  '<div class="padd80side"> <strong>LEIA WINTON</strong> <br><br> <strong>Born: </strong>' +
                    '09-09 2466, Crystal Hospital<br> <strong>Died: </strong>X<br> <strong>Occupation: </strong>' +
                    "Unknown<br> <strong>Residence: </strong>Golden Trout Lane 1, Crow's End<br> <strong>" +
                    'Children: </strong> None<br> <strong>Father:</strong> Leebar Winton (2430-2484)<br> <strong>' +
                    'Mother:</strong> Sofia (born Dakkar) (2432-2484) </div><br><br>',
                );
                el('center', {}, () => {
                  action('Appears in news report (1262/6-5-2484).', () => {
                    s.tutorial = 43;
                    popup('QuestTexts');
                  });
                });
                s.event4 = false;
              }
              text(' ');
              if (s.event5 === true) {
                html(
                  '<div class="padd80side"> <strong>ADRIENNE KELLER</strong> <br><br> <strong>Born: </strong>' +
                    '2471/72, (Estimated birth)<br> <strong>Died: </strong>X<br> <strong>Occupation: </strong>Student<br>' +
                    ' <strong>Residence: </strong>Whitehaven Academy<br> <strong>Children: </strong> None<br> <strong>' +
                    'Father:</strong> Unknown<br> <strong>Mother:</strong> Unknown  </div><br><br>',
                );
                el('center', {}, () => {
                  action('Appears in news report (1164/6-5-2473).', () => {
                    s.tutorial = 211;
                    popup('QuestTexts');
                  });
                });
                html('<br>');
                el('center', {}, () => {
                  action('Appears in news report (1522/2-5-2488).', () => {
                    s.tutorial = 212;
                    popup('QuestTexts');
                  });
                });
                s.event5 = false;
              }
              text(' ');
              if (s.event6 === true) {
                html(
                  '<div class="padd80side"> <strong>PATRICK KELLER</strong> <br><br> <strong>Born: </strong>' +
                    '07-02-2430, Leia Hospital<br> <strong>Died: </strong>X<br> <strong>Occupation: </strong>' +
                    'Company holder<br> <strong>Residence: </strong>Emerald Ave. 6, Crystal Heights <br> <strong>' +
                    'Children: </strong> Patric Jr. (son), born 2465<br> <strong>Father:</strong> Valten Keller<br>' +
                    ' <strong>Mother:</strong> Maya Keller (born Goodenough)  </div><br>',
                );
                if (s.quest_miche === 9) {
                  s.quest_miche = 10;
                  html('<br><center><div class="blink_me"><strong>Journal updated!</strong></div></center><br>');
                }
                html('<br>');
                el('center', {}, () => {
                  action('Appears in news report (1532/2-2-2488).', () => {
                    s.tutorial = 213;
                    popup('QuestTexts');
                  });
                });
                s.event6 = false;
              }
              text(' ');
              if (s.event7 === true) {
                html(
                  '<div class="padd80side"> <strong>HENRY ATLOW</strong> <br><br> <strong>Born: </strong>' +
                    '07-02-2442, Leia Hospital<br> <strong>Died: </strong>12-12-2488 (PR)<br> <strong>' +
                    'Occupation:</strong>Professor<br> <strong>Residence:</strong> Helver Street 2b, Whitehaven<br>' +
                    ' <strong>Children: </strong> X<br> <strong>Father:</strong> Christian Atlow<br> <strong>' +
                    'Mother:</strong> Roue Atlow (born Xina)  </div><br>',
                );
                el('center', {}, () => {
                  action('Appears in news report (1831/12-12-2488).', () => {
                    s.tutorial = 223;
                    popup('QuestTexts');
                  });
                });
                if (s.atlow === 1) {
                  s.atlow = 2;
                }
                s.event7 = false;
              }
              text(' ');
              if (s.event8 === true) {
                html(
                  '<div class="padd80side"> <strong>AMIR HASAN</strong> <br><br> <strong>Born: </strong>' +
                    "02-05-2440, King's Hospital<br> <strong>Died: </strong> X<br> <strong>Occupation:</strong>" +
                    ' Chief-engineer, Onyx Corp.<br> <strong>Married:</strong> 07-07-2470. Amani (b. 2450)<br> <strong>' +
                    'Residence:</strong> Tumbleweed Ave. 3, The Palace District<br> <strong>Children: </strong>' +
                    ' Aisha, daughter (b. 2471)<br> <strong>Father:</strong> Muhammed Hasan (b. 2399, d. 2480)<br>' +
                    ' <strong>Mother:</strong> Esheia (b. 2412, d. 2488) </div><br><br>',
                );
                el('center', {}, () => {
                  action('Appears in news report (1531/4-5-2488).', () => {
                    s.tutorial = 237;
                    popup('QuestTexts');
                  });
                });
                s.event8 = false;
              }
              text(' ');
              if (s.event9 === true) {
                html(
                  '<div class="padd80side"> <strong>REGINALD BLAYLOCK</strong> <br><br> <strong>Born: </strong>' +
                    "02-01-2450, King's Hospital<br> <strong>Died: </strong> X<br> <strong>Occupation:</strong>" +
                    ' Lecturer<br> <strong>Married:</strong> 02-02-2478, div: 09-05-2487<br> <strong>Residence:</strong>' +
                    ' Pembroke Street 4, Whitehaven S.<br> <strong>Children: </strong> X<br> <strong>Father:</strong>' +
                    ' Reginald Blaylock Sr. (b. 2382, d. 2477)<br> <strong>Mother:</strong>' +
                    ' Rose (b. 2377, d. 2478) </div><br><br>',
                );
                el('center', {}, () => {
                  action('Appears in news report (1520/2-5-2487).', () => {
                    s.tutorial = 279;
                    popup('QuestTexts');
                  });
                });
                s.event9 = false;
              }
              text(' ');
              if (s.event10 === true) {
                html(
                  '<div class="padd80side"> <strong>LAMAR BROOKS</strong> <br><br> <strong>Born: </strong>' +
                    "02-01-2434, King's Hospital<br> <strong>Died: </strong> X<br> <strong>Occupation:</strong>" +
                    ' Military, retired<br> <strong>Married:</strong> 02-05-2462<br> <strong>Residence:</strong>' +
                    ' Dinga Street, Westside H.<br> <strong>Children: </strong> Camaro Brooks (b: 2464)<br> <strong>' +
                    'Father:</strong> Donald Brooks Sr. (b. 2380, d. 2457)<br> <strong>Mother:</strong>' +
                    ' Regina Brooks (b. 2397, d. 2469) </div>',
                );
                if (s.quest_swg === 2) {
                  html(
                    '<br><br><center> <div class="blink_me"><strong>New POI unlocked (Westside Heights)!</strong></div>' +
                      ' </center>',
                  );
                  s.quest_swg = 3;
                  s.missiontake = true;
                }
                text(' ');
                s.event10 = false;
                text(' ');
              }
              text(' ');
              if (s.event11 === true) {
                el('div', { class: 'padd80side' }, () => {
                  html(
                    "<strong>LEONARD RAXIOR</strong><br><br><strong>Born: </strong>02-05-2377, King's Hospital<br>" +
                      '<strong>Died: </strong> 05-07-2469<br><strong>Occupation:</strong> Professor<br><strong>' +
                      'Married:</strong> X<br><strong>Residence:</strong> X<br><strong>Children: </strong> X<br><strong>' +
                      'Father:</strong> Thomas Raxior (b. 2340, d. 2420)<br><strong>Mother:</strong>' +
                      ' Ester Ulagh (b. 2359, d. 2462) <br><br>',
                  );
                  el('center', {}, () => {
                    action('Appears in news report (1260/5-8-2469).', () => {
                      s.tutorial = 335;
                      popup('QuestTexts');
                    });
                  });
                });
                s.event11 = false;
              }
              text(' ');
              if (s.event12 === true) {
                el('div', { class: 'padd80side' }, () => {
                  html(
                    "<strong>DERRIK HANSEN</strong><br><br><strong>Born: </strong>02-05-2399, King's Hospital<br><strong>" +
                      'Died: </strong> -<br><strong>Occupation:</strong> Retired<br><strong>Married:</strong>' +
                      ' Svetlana Kucland (div 2488)<br><strong>Residence:</strong>' +
                      ' Emperor Road apartments, Crystal Heights<br><strong>Children: </strong> X<br><strong>' +
                      'Father:</strong> Lord Duncan Hansen (b. 2360, d. 2424)<br><strong>Mother:</strong>' +
                      ' Lady Tomina Darhassi (b. 2379, d. 2470) <br><br>',
                  );
                  el('center', {}, () => {
                    action('Appears in news report (1210/2-1-2488).', () => {
                      s.tutorial = 356;
                      popup('QuestTexts');
                    });
                  });
                });
                s.quest_catho3 = 3;
                s.event12 = false;
              }
              text(' ');
              if (s.event13 === true) {
                html(
                  '<div class="padd80side"> <strong>ANGAR WHITE</strong> <br><br> <strong>Born: </strong>' +
                    '02-02-2459, location unknown<br> <strong>Died: </strong> -<br> <strong>Occupation:</strong>' +
                    ' Unknown<br> <strong>Married:</strong> X<br> <strong>Residence:</strong>' +
                    ' Copper Street 4b, Westside Heights<br> <strong>Children: </strong> Unknown<br> <strong>' +
                    'Father:</strong> Unknown<br> <strong>Mother:</strong> Dominica White (b. 2426, d. 2471) <br><br>' +
                    ' <div class="blink_me"> <strong>NEW POI ADDED (Westside Heights &gt; Angar)!</strong> </div> </div>',
                );
                s.catho5letter = 2;
                s.event13 = false;
              }
              text(' ');
              if (s.event14 === true) {
                html(
                  '<div class="padd80side"> <strong>IRYNA WERNADSKA</strong> <br><br> <strong>Born: </strong>' +
                    '06-01-2297, location unknown<br> <strong>Died: </strong> -<br> <strong>Occupation:</strong>' +
                    ' Unknown<br> <strong>Married:</strong> Jasper Valcoryn (2442-2450) <br> <strong>Residence:</strong>' +
                    ' Tumbleweed Ave. 1, The Palace District<br> <strong>Children: </strong> Myroslav (b. 2449)<br>' +
                    ' <strong>Father:</strong> Volodymyr Wernadskiy (b. 2205, d. 2360)<br> <strong>Mother:</strong>' +
                    ' Kateryna Melnykska (b. 2260, d. 2340) <br><br> <div class="blink_me"> <strong>' +
                    'NEW POI ADDED (The Palace &gt; Iryna)!</strong> </div> </div>',
                );
                s.missiontake = true;
                s.quest_bro = 27;
                html('<br><br><strong>Stacey:</strong> <em>There she is. Alright, shall we head to The Palace?</em> ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                delete s.event14;
                text(' ');
              }
              text(' ');
              s.action4 = false;
              text(' ');
              s.action4b = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.bolook === 1) {
            el('div', { class: 'ulvendor' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">quest bounties</div><br>');
                  if (s.brian >= 1) {
                    link('Brian Calloway', 'TownHall', () => {
                      s.event = 1;
                      s.bolook = 2;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.tuner === undefined || s.tuner <= 2) {
                    link('Tuner Jackson', 'TownHall', () => {
                      s.event = 1;
                      s.bolook = 6;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.oldmonk === undefined || s.oldmonk === 1) {
                    link('Haruto Pai', 'TownHall', () => {
                      s.event = 1;
                      s.bolook = 3;
                      s.oldmonk = 1;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.oldmonk === 4) {
                    link('Haruto Pai', 'TownHall', () => {
                      s.event = 1;
                      s.bolook = 3;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.anders === undefined || s.anders === 1 || s.anders === 2) {
                    link('Anders Lundqvist', 'TownHall', () => {
                      s.event = 1;
                      s.bolook = 4;
                      s.anders = 1;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.anders === 3) {
                    link('Anders Lundqvist', 'TownHall', () => {
                      s.event = 1;
                      s.bolook = 4;
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.pq[0] === 2 || s.pq[0] === 3) {
                    link('Bank robbers', 'TownHall', () => {
                      s.event = 1;
                      s.bolook = 5;
                    });
                    html('<br>');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">common bounties</div><br>');
                  if (s.invhold >= 0) {
                    text(' ');
                    include('GenBH');
                    text(' ');
                    if (s.bh1 !== undefined && s.onbh !== 3) {
                      text(' ');
                      link(
                        () => show('' + s.bh1[0] + ' ' + s.bh1[1], '""+$bh1[0] +" "+$bh1[1]'),
                        'TownHall',
                        () => {
                          s.event = 1;
                          s.bolook = 10;
                        },
                      );
                      html('<br>');
                    }
                    text(' ');
                    if (s.onbh === 3) {
                      html('<br><strong><em>Check back tomorrow!</em></strong> ');
                    }
                    text(' ');
                  }
                });
              });
            });
            el('div', { class: 'storybottom center tex16px' }, () => {
              html('<strong>BOUNTIES COMPLETED:</strong> ');
              show(s.bhpoints, '$bhpoints');
            });
          }
          text(' ');
          if (s.bolook === 2) {
            text(' ');
            if (s.event === 1) {
              text(' ');
              if (s.brian === 1) {
                html(
                  '<center><strong>BRIAN CALLOWAY</strong></center><br><br><div class="padd80side"> <strong>' +
                    'Age: </strong>39<br> <strong>Occupation: </strong>Freebooter<br> <strong>Residence: </strong>' +
                    'Runner<br> <strong>Children: </strong>Unknown<br> <strong>Wanted for: </strong>' +
                    'Murder (02.02.89), Murder (02.02.89)<br> <strong>REWARD:</strong> $2,000 </div>',
                );
              }
              text(' ');
              if (s.brian === 2) {
                html(
                  '<center><div class="blink_me"><strong>REWARD CLAIMED!</strong></div> <br><br> <strong><em>' +
                    '2,000 dollars added to Inventory!</em></strong> <br><br> <em><strong>' +
                    'Your Influence has increased (+200)!</strong></em> </center>',
                );
                s.cash += 2000;
                s.credit += 200;
                s.bhpoints += 1;
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
                delete s.brian;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.bolook === 3) {
            text(' ');
            if (s.event === 1) {
              text(' ');
              if (s.oldmonk <= 2) {
                html(
                  '<center><strong>HARUTO PAI</strong></center><br><br><div class="padd80side"> <strong>Age: </strong>' +
                    '56<br> <strong>Occupation: </strong>Gardener<br> <strong>Residence: </strong>' +
                    'The Docks (Williams Street)<br> <strong>Children: </strong>JOHNNY PAI (2470-2488)<br> <strong>' +
                    'Wanted for: </strong>Murder (03.01.89)<br> <strong>REWARD:</strong> $1,200 </div>',
                );
                if (s.oldmonk === 1) {
                  html(
                    '<br><br><div class="blink_me"> <center><strong>POI added (The Docks)!</strong></center> </div>',
                  );
                  s.oldmonk = 2;
                }
                text(' ');
              }
              text(' ');
              if (s.oldmonk === 4 && s.haiclose !== true) {
                html(
                  '<center><div class="blink_me"><strong>REWARD CLAIMED!</strong></div> <br><br> <strong><em>' +
                    '1,200 dollars added to Inventory!</em></strong> <br><br> <em><strong>' +
                    'Your Influence has increased (+100)!</strong></em> </center>',
                );
                s.cash += 1200;
                s.credit += 100;
                s.oldmonk = 6;
                s.haiclose = true;
                s.bhpoints += 1;
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.bolook === 4) {
            text(' ');
            if (s.event === 1) {
              text(' ');
              if (s.anders <= 2) {
                html(
                  '<center><strong>ANDERS LUNDQVIST</strong></center><br><br><div class="padd80side"> <strong>' +
                    'Age: </strong>42<br> <strong>Occupation: </strong>Docks Loader<br> <strong>Residence: </strong>' +
                    'Unknown<br> <strong>Last seen: </strong>Stokke Hills<br> <strong>Children: </strong>None<br>' +
                    ' <strong>Wanted for: </strong>' +
                    'Insulting a Spheremaster (04.04.89), Rape (05.03.89), Unlawful coining (2488-2489), Striking a Skyguard officer (04.89), Theft (04.04.88), Desecration (01.02.89)<br>' +
                    ' <strong>REWARD:</strong> $600 </div>',
                );
                if (s.anders === 1) {
                  s.anders = 2;
                }
              }
              text(' ');
              if (s.anders === 3) {
                html(
                  '<center><div class="blink_me"><strong>REWARD CLAIMED!</strong></div> <br><br> <strong><em>' +
                    '600 dollars added to Inventory!</em></strong> <br><br> <em><strong>' +
                    'Your Influence has increased (+30)!</strong></em> </center>',
                );
                s.anders = 4;
                s.cash += 600;
                s.credit += 30;
                s.bhpoints += 1;
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.bolook === 5) {
            text(' ');
            if (s.event === 1) {
              text(' ');
              if (s.pq[0] === 2) {
                html(
                  '<center><strong>LUCIEN DENA &amp; MARK HOOE</strong></center><br><br><div class="padd80side">' +
                    ' <strong>Age: </strong>40/34<br> <strong>Occupation: </strong>Space Marines<br> <strong>' +
                    'Residence: </strong>Unknown<br> <strong>Last seen: </strong>Stokke Hills<br> <strong>' +
                    'Children: </strong>Unknown<br> <strong>Wanted for: </strong>Robbery<br> <strong>REWARD:</strong>' +
                    ' $2,500 </div>',
                );
              }
              text(' ');
              if (s.pq[0] === 3) {
                html(
                  '<center><div class="blink_me"><strong>REWARD CLAIMED!</strong></div> <br><br> <strong><em>' +
                    '2,500 dollars added to Inventory!</em></strong> <br><br> <em><strong>' +
                    'Your Influence has increased (+80)!</strong></em> </center>',
                );
                s.cash += 2500;
                s.credit += 80;
                s.bhpoints += 1;
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
                s.pq[0] = 4;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.bolook === 6) {
            text(' ');
            if (s.event === 1) {
              text(' ');
              if (s.tuner <= 1 || s.tuner === undefined) {
                html(
                  '<center><strong>TUNER JACKSON</strong></center><br><br><div class="padd80side"> <strong>' +
                    'Age:</strong> 37<br> <strong>Occupation:</strong> Performer<br> <strong>Residence: </strong>' +
                    'Unknown<br> <strong>Last seen: </strong>The Docks<br> <strong>Children: </strong>Unknown<br>' +
                    ' <strong>Wanted for: </strong>Embezzlement (04.02.88), Theft (01.10.88)<br> <strong>REWARD:</strong>' +
                    ' $900 </div>',
                );
                s.tuner = 1;
                html('<br><br>');
                el('center', {}, () => {
                  action('Appears in news report (1220/7-6-2487).', () => {
                    s.tutorial = 246;
                    popup('QuestTexts');
                  });
                });
                html('<br>');
                el('center', {}, () => {
                  action('Appears in news report (1322/2-1-2488).', () => {
                    s.tutorial = 247;
                    popup('QuestTexts');
                  });
                });
              }
              text(' ');
              if (s.tuner === 2) {
                html(
                  '<center><div class="blink_me"><strong>REWARD CLAIMED!</strong></div> <br><br> <strong><em>' +
                    '900 dollars added to Inventory!</em></strong> <br><br> <em><strong>' +
                    'Your Influence has increased (+30)!</strong></em> </center>',
                );
                s.tuner = 3;
                s.cash += 900;
                s.credit += 30;
                s.bhpoints += 1;
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.bolook === 10 && s.event === 1) {
            text(' ');
            if (s.onbh !== 1 && s.onbh !== 2 && s.onbh !== 3) {
              t.takeok = true;
            }
            text(' ');
            if (s.onbh === 1) {
              t.cancelok = true;
            }
            text(' ');
            if (s.onbh === 2) {
              t.claimok = true;
            }
            text(' ');
            if (s.bh1[5] === 1) {
              t.loci = 'Redhaven';
            }
            text(' ');
            if (s.bh1[5] === 2) {
              t.loci = 'Hamilton Square';
            }
            text(' ');
            if (s.bh1[5] === 3) {
              t.loci = 'Westside Heights';
            }
            text(' ');
            if (s.bh1[5] === 4) {
              t.loci = 'Marston Avenue';
            }
            text(' ');
            if (s.bh1[5] === 5) {
              t.loci = 'The Docks';
            }
            text(' ');
            if (s.bh1[5] === 6) {
              t.loci = 'Watery Eyes';
            }
            text(' ');
            if (s.bh1[5] === 7) {
              t.loci = 'Stokke Hills';
            }
            text(' ');
            if (s.bh1[5] === 8) {
              t.loci = "Kasey's Park";
            }
            text(' ');
            if (s.bh1[5] === 9) {
              t.loci = "Imogen's Barrow";
            }
            text(' ');
            if (s.bh1[5] === 10) {
              t.loci = "Preacher's Pond";
            }
            text(' ');
            if (s.bh1[5] === 11) {
              t.loci = 'Hamah Bay';
            }
            text(' ');
            if (s.bh1[3] >= 1) {
              el('center', {}, () => {
                el('strong', {}, () => {
                  el('div', { class: 'uppernocut' }, () => {
                    show(s.bh1[0], '$bh1[0]');
                    text(' ');
                    if (s.bh1[10] === 27) {
                      text('"The Mad"');
                    }
                    text(' ');
                    show(s.bh1[1], '$bh1[1]');
                  });
                });
              });
              html('<br>');
              el('div', { class: 'padd80side' }, () => {
                html('<strong>Age: </strong>');
                show(s.bh1[7], '$bh1[7]');
                html('<br><strong>Occupation: </strong>');
                show(s.bh1[8], '$bh1[8]');
                html('<br><strong>Additional crew: </strong>');
                if (s.bh1[2] <= 1) {
                  text('Unknown');
                } else {
                  text('Yes');
                }
                html('<br><strong>Last seen: </strong>');
                if (s.bh1[6] === 0) {
                  show(t.loci, '_loci');
                } else {
                  text('Unknown');
                }
                html('<br><strong>Wanted for: </strong>');
                show(s.bh1[9], '$bh1[9]');
                html('<br><strong>REWARD:</strong> $');
                print(setup.formatNumber(s.bh1[4]));
                html('<br><strong>LEVEL:</strong> ');
                if (s.bh1[3] === 1) {
                  html('<div class="green">Mommy\'s Boy (1/6)</div>');
                }
                if (s.bh1[3] === 2) {
                  html('<div class="green">Easy (2/6)</div>');
                }
                if (s.bh1[3] === 3) {
                  text('Medium (3/6)');
                }
                if (s.bh1[3] === 4) {
                  html('<div class="red">Very hard (4/6)!</div>');
                }
                if (s.bh1[3] === 5) {
                  html('<div class="red">Extreme (5/6)!</div>');
                }
                if (s.bh1[3] === 6) {
                  html('<div class="red">INSANE (6/6)!</div>');
                }
                if (s.bh1[3] === 7) {
                  html('<div class="red">LEGENDARY!</div>');
                }
              });
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  el('center', {}, () => {
                    if (s.bh1[6] >= 1) {
                      html('<div class="red"><strong>This bounty tries to avoid capture!</strong></div><br> Reveal ');
                      show(s.bh1[0], '$bh1[0]');
                      text(
                        "'s location by asking around in taverns! You can also search Ikaanos manually by using the Investigate Area button.  ",
                      );
                    } else {
                      html('<br> This bounty has a known location (');
                      show(t.loci, '_loci');
                      text('). Enter that district and click on the "Investigate area" button to track him down. ');
                    }
                  });
                  if (s.onbh === 1) {
                    text(' ');
                    s.bh_loc = s.bh1[5];
                    text(' ');
                    if (s.bh1[6] === 1) {
                      s.bh_target = true;
                    }
                    text(' ');
                  }
                  if (s.cleari === 1) {
                    text(' ');
                    delete s.bhtarget;
                    text(' ');
                    delete s.bhloc;
                    text(' ');
                    delete s.cleari;
                    text(' ');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  html('<strong>STATUS</strong><br>');
                  if (s.onbh === 1) {
                    html('<div class="green">Active</div>');
                  } else {
                    text('Not active');
                  }
                  html('<br>');
                  hovertip('Investigate area', () => {
                    el('div', { class: 'scale70' }, () => {
                      image(s.imgpath + 'Butt/manbuttinv.png');
                    });
                  });
                });
              });
            }
            text(' ');
            if (s.bh1[3] <= 0) {
              el('center', {}, () => {
                html('<div class="blink_me"><strong>REWARD CLAIMED!</strong></div><br><br>');
                el('strong', {}, () => {
                  el('em', {}, () => {
                    show(s.bh1[4], '$bh1[4]');
                    text(' dollars added to Inventory!');
                  });
                });
                html('<br><br><em><strong>Your Influence has increased (+50)!</strong></em>');
              });
              s.cash += s.bh1[4];
              s.credit += 50;
              s.bhpoints += 1;
              s.onbh = 3;
              if (s.effect === true) {
                text(' ');
                audio('complete', 'volume', 0.8, 'play');
                text(' ');
              }
              delete s.bh1;
            }
            text(' ');
          }
          text(' ');
          if (s.action6 === true) {
            el('center', {}, () => {
              html('<strong>Number of active soldiers/fighters:</strong><br><br><br>');
              el('div', { class: 'bigtex' }, () => {
                html(' BANDITS<br>');
                show(s.bandits, '$bandits');
                html('<br><br> SKYGUARD POLICE<br>');
                show(s.troop_sky, '$troop_sky');
                html('<br><br> HOUSE CYKER<br>');
                show(s.troop_cyk, '$troop_cyk');
                html('<br>');
              });
            });
          }
          text(' ');
          if (s.action7 === true && s.action8 !== true) {
            html(
              ' Are you sure you want to arrange for Caitlin to visit the Mastersphere? This will result in the immediate loss of $15,000.  <br>' +
                '<br> If you select ‘Depart,’ Caitlin will leave immediately and be unavailable for several days. ',
            );
          }
          text(' ');
          if (s.action8 === true) {
            text(
              ' Caitlin is overjoyed! You don’t ever recall having seen her so happy since you brought her home from the gallery ',
            );
            show(s.daysa, '$daysa');
            html(
              ' days ago. <br><br><em>“Oh, Master!”</em> she smiles, radiant. <em>' +
                '“Thank you, Master! Thank you! I promise that I won’t let you down – I swear it. You’ll see: We are going to help so many people! This is going to change everything!”</em>' +
                '<br><br>' +
                ' She covers you with a flurry of kisses: The first time she has ever kissed you with unreserved enthusiasm. It’s impossible not to be swept up in her emotion. You catch yourself smiling and kissing her back with genuine affection. <br>' +
                '<br>' +
                ' For the moment, you completely forget about the terrible toll this endeavor will take on your economy and what a possible failure would mean. You and this young woman – your slave – might be on the cusp of accomplishing something truly remarkable: Something legitimately good for everyone on Raana. Is this what it feels like to be part of history? <br>' +
                '<br>' +
                " You catch a last glimpse of her before she enters the carriage that'll take her to the space dock up north. She's smiling enthusiastically, waving at you, with her satchel slung over her shoulder. ",
            );
            s.pic = 5;
            text(' ');
            s.action7 = false;
            text(' ');
            s.action8 = false;
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            html(
              ' The archives contains over a million news papers, scrolls, building permits and government declarations, dating back almost three centuries. <br>' +
                '<br>' +
                ' This database will display various entries if you have an active quest that enables this feature. Know that entries may appear here without a Journal Entry telling so. <br>' +
                '<br>',
            );
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft ulvendor' }, () => {
                if (s.quest_armand === 10) {
                  text(' ');
                  action('NEWS ARTICLE "The masters of em city"', () => {
                    s.tutorial = 334;
                    s.quest_armand = 11;
                    s.nicolemaster = true;
                    popup('QuestTexts');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.studyraxior === true) {
                  text(' ');
                  action('Leonard Raxior', () => {
                    s.tutorial = 335;
                    popup('QuestTexts');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.enstart === 3 || s.enstart === 4 || s.enstart === 5) {
                  text(' ');
                  action('GLP554210', () => {
                    s.tutorial = 183;
                    popup('QuestTexts');
                  });
                  html('<br>');
                }
                text(' ');
                action('Legend of Sentinel hill', () => {
                  s.tutorial = 280;
                  popup('QuestTexts');
                });
                html('<br>');
                if (s.quest_book2 === 1) {
                  text(' ');
                  action('The Lesano chasm', () => {
                    s.tutorial = 304;
                    popup('QuestTexts');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_swg <= 2) {
                  text(' ');
                  action('SWG Radionics', () => {
                    s.tutorial = 295;
                    popup('QuestTexts');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_mai === 2) {
                  text(' ');
                  action('Hunt Laboratory building schematics', () => {
                    s.tutorial = 232;
                    popup('QuestTexts');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.owntext2 === 3) {
                  text(' ');
                  action('W.E.G.A. корпо vs. Akron H.U.L.C.', () => {
                    s.tutorial = 239;
                    popup('QuestTexts');
                  });
                  html('<br>');
                }
              });
              html('<div class="vendorleft"> </div>');
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.pic === 0) {
            text(' ');
            image(s.imgpath + '/Interiors/townhall.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 5) {
            text(' ');
            image(s.imgpath + 'qpics/cat5.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text('  ');
            if (t.takeok !== true && t.cancelok !== true && t.claimok !== true) {
              text(' ');
              if (s.quest_winton >= 1 && s.quest_winton <= 2) {
                text(' ');
                link('The case of Leia Winton', 'MScaving', () => {
                  s.mscaving = 14;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_black === 1) {
                text(' ');
                link('The case of Mrs. Sunderland', 'M2Scaving', () => {
                  s.m2scaving = 13;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_bro === 21) {
                text(' ');
                link('The case of McClung', 'M2Scaving', () => {
                  s.m2scaving = 31;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_space === 6 && s.credit >= 25000) {
                text(' ');
                link('The Spartan Company', 'M2Scaving', () => {
                  s.m2scaving = 41;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_tori === 3) {
                text(' ');
                link('Ask about The Helm family', 'M2Scaving', () => {
                  s.m2scaving = 2;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_tori === 4) {
                text(' ');
                if (s.cash >= 10000 && s.mcpower >= 25) {
                  link('Start Helm transfer (-$10,000)', 'M2Scaving', () => {
                    s.adpos = 3;
                    s.cash -= 10000;
                    s.m2scaving = 2;
                  });
                } else {
                  html('<p class="usedpass">start helm transfer (-$10,000)</p>');
                }
                text(' ');
              }
              text(' ');
              if (
                s.quest_dengi === 4 ||
                (s.lakewar >= 1 && s.lakewar <= 7) ||
                (s.redtidewar >= 1 && s.redtidewar <= 5) ||
                s.faction.ikaanos.state === 2 ||
                s.courtlevel >= 5
              ) {
                text(' ');
                link('Build army', 'M2Scaving', () => {
                  s.m2scaving = 19;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text('  ');
                link('war supplies', 'M3Scaving', () => {
                  s.m3scaving = 4;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text('  ');
              }
              text(' ');
              if (s.quest_book >= 4 && s.quest_book !== 99) {
                text(' ');
                link('Turn in s. garden evidence', 'M2Scaving', () => {
                  s.m2scaving = 24;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.takeok === true) {
              link('Activate bounty', 'TownHall', () => {
                s.onbh = 1;
                s.bolook = 10;
              });
            }
            text(' ');
            if (t.cancelok === true) {
              link('Cancel bounty', 'TownHall', () => {
                s.onbh = 0;
                s.bolook = 10;
                s.cleari = 1;
              });
            }
            text(' ');
            if (t.claimok === true && s.onbh === 2) {
              link('claim bounty!', 'TownHall', () => {
                s.bh1[3] = 0;
                s.bolook = 10;
              });
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.bolook >= 2) {
              text(' ');
              link('Back', 'TownHall', () => {
                s.bolook = 1;
              });
              text(' ');
              t.bhact = true;
              text(' ');
            }
            text(' ');
            if (s.intalk === false && t.bhact !== true) {
              text(' ');
              if (s.action2 === true || s.action3 === true) {
                text(' ');
                link('Back', 'TownHall', () => {
                  s.action2 = false;
                  s.action3 = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === false && s.action7 !== true && t.bhact !== true) {
              text(' ');
              link('faction overview', 'Factions', () => {
                s.activefac = 8;
              });
              text(' ');
              if (s.npc.av52.dayblock === 35 && s.daycount <= 150) {
                link('Arizona (interact)', 'M3Scaving', () => {
                  s.m3scaving = 45;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              link('Properties', 'M2Scaving', () => {
                s.m2scaving = 8;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
              if (s.action4 !== true) {
                link('census records', 'TownHall', () => {
                  s.action4 = true;
                  s.action5 = false;
                });
              } else {
                html('<p class="usedpass">census records</p>');
              }
              text(' ');
              if (s.action5 !== true) {
                link('Archives', 'TownHall', () => {
                  s.action5 = true;
                  s.action6 = false;
                  s.action4 = false;
                });
              } else {
                html('<p class="usedpass">archives</p>');
              }
              text(' ');
              if (s.bolook === undefined) {
                link('Active bounties', 'TownHall', () => {
                  s.bolook = 1;
                  s.action4 = false;
                  s.action5 = false;
                });
              } else {
                html('<p class="usedpass">Active bounties</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.ver < 10830) {
              text(' ');
              if (
                s.action2 === false &&
                s.action3 === false &&
                s.action5 === false &&
                s.intalk === false &&
                s.action6 === false &&
                s.bolook === undefined &&
                s.girlid === 13 &&
                s.credit >= 4000 &&
                s.cash >= 15000 &&
                s.quest_cat === 14 &&
                s.dayblock === 0 &&
                s.busy === 0
              ) {
                text(' ');
                if (s.action7 !== true) {
                  link("Arrange Caitlin's shuttle", 'TownHall', () => {
                    s.action7 = true;
                  });
                }
                text(' ');
                if (s.quest_cat === 14 && s.action7 === true) {
                  text(' ');
                  link('Wait for now', 'TownHall', () => {
                    s.action7 = false;
                  });
                  text(' ');
                  link('Depart!', 'TownHall', () => {
                    s.quest_cat = 15;
                    s.busy = 56;
                    s.cash -= 15000;
                    s.dooropen = true;
                    s.action8 = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (
                s.action2 === false &&
                s.action3 === false &&
                s.action4 === false &&
                s.action5 === false &&
                s.intalk === false &&
                s.action6 === false &&
                s.bolook === undefined &&
                s.credit >= 4000 &&
                s.cash >= 15000 &&
                s.quest_cat === 14 &&
                s.npc.av13.dayblock === 0 &&
                s.npc.av13.busy === 0
              ) {
                text(' ');
                if (s.action7 !== true) {
                  link("Arrange Caitlin's shuttle", 'TownHall', () => {
                    s.action7 = true;
                  });
                }
                text(' ');
                if (s.quest_cat === 14 && s.action7 === true) {
                  text(' ');
                  link('Wait for now', 'TownHall', () => {
                    s.action7 = false;
                  });
                  text(' ');
                  link('Depart!', 'TownHall', () => {
                    s.quest_cat = 15;
                    s.npc.av13.busy = 56;
                    s.cash -= 15000;
                    s.dooropen = true;
                    s.action8 = true;
                  });
                  text(' ');
                }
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
  s.action6 = false;
  delete s.bolook;
}
