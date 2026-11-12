// Migrated from Twine passage "Orphan" (tags: gray nobr no-transition).
import { el, html, image, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Orphan', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_Orphan() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 56;
          include('GirlCheck');
          if (s.inve === undefined) {
            text(' ');
            s.inve = { orph: { money: 0, main: 0, sec: 0, three: 0, four: 0, standing: 0, yield: 0 } };
            text(' ');
          }
          html('<div class="headsign">REDHAVEN ORPHANAGE</div>');
          if (s.action === 0) {
            text(' ');
            s.dooropen1 = true;
            html(
              ' You enter Redhaven Orphanage. <br><br>' +
                ' The building, currently overseen by "Mother Ardbegger", was originally a tavern. Roughly thirty years ago, the former owner deemed its aging foundations unsafe and sold the property to a Mrs. Keenan. Upon her passing, ownership was inherited by her sister, Mrs. Ardbegger, who converted the establishment into an orphanage. Today, it provides shelter for more than two dozen children between the ages of nine and thirteen. <br>' +
                '<br>',
            );
            if (s.weatherroll <= 4) {
              text(
                ' You barely have time to brush the rain from your coat before a crowd of curious girls descends upon you in the entrance hall. ',
              );
            } else {
              text(
                ' No sooner have you stepped inside than a crowd of curious girls gathers around you, eager to inspect the unexpected visitor. ',
              );
            }
            text(' ');
            if (s.quest_bro === 7 && t.dunhamhere === true) {
              html(
                '<br><br><strong>Miss Dunham:</strong> <em>' +
                  "Home... (Long sigh) I'll stay in the background if you don't mind. The memories are almost too much.</em>" +
                  ' ',
              );
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            if (s.adpos === 0) {
              html(
                ' After telling one of the older children that you\'d like to have a word with the proprietress of Redhaven Orphanage, Mrs, or "Mother" Ardbegger, you\'re immediately led to one of the many lecture rooms further inside the building. <br>' +
                  '<br><strong>Mrs. Ardbegger:</strong> ',
              );
              el('em', {}, () => {
                if (s.mcpower >= 20) {
                  text("Oh, it's you, Mr. ");
                  show(s.pcLastName, '$pcLastName');
                  text(". What is one of Redhaven's most prominent men doing in a place like this?");
                } else {
                  text('Yes, how can I help you?');
                }
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.action1 !== true) {
              html(
                ' <strong>You:</strong> <em>' +
                  'How do you manage this place all by yourself? There are raider camps just a couple of hundred yards away.</em>' +
                  '<br><br><strong>Mrs. Ardbegger:</strong> <em>' +
                  "(Confident smile) I have my ways. You don't have to worry about that. Was there anything else?</em> ",
              );
              s.action1 = true;
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 && s.action2 !== true) {
              html(
                ' <strong>You:</strong> <em>' +
                  'Are you in need of any help? Bothersome bandits, investments or any other stuff? You must be leaking gold here.</em>' +
                  '<br><br>',
              );
              if (s.mcpower <= 19) {
                el('center', {}, () => {
                  el('div', { class: 'red tex17px' }, () => {
                    text('Insufficient Power Value (');
                    show(s.mcpower, '$mcpower');
                    text('/20)!');
                  });
                });
                html(
                  '<br><br><strong>Mrs. Ardbegger:</strong> <em>' +
                    "Ehm. No. We're fine. ... I know your type. Don't bother. There's nothing for you to fetch here. I get a monthly sum of cash from the town hall in Hamilton Square. It's meager but it's enough to get us food on the table.</em>" +
                    ' ',
                );
              } else {
                el('center', {}, () => {
                  el('div', { class: 'green tex17px' }, () => {
                    text('Sufficient Power Value (');
                    show(s.mcpower, '$mcpower');
                    text('/20)!');
                  });
                });
                html('<br><br>');
                s.inve.orph.standing += 5;
                html('<strong>Mrs. Ardbegger:</strong> ');
                el('em', {}, () => {
                  text('(Blushing face) Oh, Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  html(
                    ". I wouldn't dare to ask anything from you. Never. You are considered to be the governing body of Redhaven and you've done more than enough for this district already.<br>" +
                      '<br>' +
                      "However, if you'd ever decide you'd want to \"help out\", I'd make it worth your while (wink). Trust me. The kids around here are very agile. They have very... lucrative fingers. To keep the older ones in check, I have them working a few hours per week down in the basement, doing baskets, garments and repairing scrap cloth. A larger donation would be considered an investment that'll benefit your household as well.",
                  );
                });
                html('<br><br><br><div class="blink_me center"><strong>Location menu unlocked!</strong></div>');
              }
              text(' ');
              s.action2 = true;
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              if (s.cashorph !== true) {
                html(' <strong>You:</strong> ');
                el('em', {}, () => {
                  if (s.action1 === true || s.action2 === true) {
                    text("Anyway, I'm actually here");
                  } else {
                    text("Mrs. Ardbegger. I'm here");
                  }
                  text(' to ask you about my brother, Joseph ');
                  show(s.pcLastName, '$pcLastName');
                  text('. He, ehm, acquired a girl from you several years ago. Miss Dunham');
                  if (t.dunhamhere === true) {
                    text(" - who's actually with me here today");
                    t.showdunham = true;
                  }
                  html(
                    '.  <br><br>' +
                      " I'm looking into his disappearance and there are still many unanswered questions. Joseph might've been here a couple of weeks before he went missing, asking for a Miss Lydia Swanson. I wonder if I could talk to her?",
                  );
                });
                text(' ');
                if (t.dunhamhere === true) {
                  html(
                    '<br><br>' +
                      ' Mrs. Ardbegger ignores your question and instead directs her attention toward Miss Dunham, whose sudden unease is impossible to miss. <br>' +
                      '<br><strong>Mrs. Ardbegger:</strong> <em>' +
                      "Miss Dunham. Well look at you. You've grown into a beautiful young woman. (Wry smile) It's so nice to see you're keeping up your health.</em>" +
                      '<br><br><strong>Miss Dunham:</strong> <em>(Gaze fixed at the floor) H... Hello Mother.</em><br><br>',
                  );
                  show(s.npc.av14.girlnames, '$npc.av14.girlnames');
                  html(' <strong>Stress (+4)</strong> has increased! ');
                  s.npc.av14.stress += 4;
                  html('<br><br> Mrs. Ardbegger smiles again before turning her eyes back on you. ');
                }
                text(' ');
              } else {
                html(
                  ' <strong>You:</strong> <em>' +
                    'Mrs. Ardbegger. This is a very important matter... Let me prove the seriousness by offering a donation to the orphanage. I have five hundred silver coins right here in my bag. It can be yours. Just give me a moment together with Miss Swanson.</em>' +
                    ' ',
                );
              }
              html('<br><br><strong>Mrs. Ardbegger:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (s.mcpower >= 20 || s.cashorph === true) {
                  text(' ');
                  if (s.cashorph === true) {
                    text(
                      " (Long silence) Ah, well, since you're so determined, and generous, I guess I could give you ten minutes together with the girl. Wouldn't hurt anyone. And we'll all get some bread on the table tonight. She's down in lecture room three. The African girl. Help yourself. ",
                    );
                  } else {
                    text(' Ehm, well of course, Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text(
                      ". I could not deny a man of your status something so simple as that. She's down in lecture room three. Take your time. She's the African girl with dark hair. ",
                    );
                  }
                  html('<br><br>');
                  include('Journal');
                  text(' ');
                  s.quest_bro = 8;
                  text(' ');
                } else {
                  text(" Miss Lydia Swanson? No, Sorry. I don't allow my girls alone together with strangers");
                  if (t.dunhamhere === true) {
                    text(" - doesn't matter if you're the owner of Miss Dunham here");
                  }
                  text(
                    ". Anyway. I might have a faint memory of this Joseph you're talking about. There are lots of... wholesome Masters around here looking for cheap household maids.  ",
                  );
                  t.mustcash = true;
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.action === 98) {
            text(' ');
            t.raney = random(1, 4);
            html(
              ' You decide to donate 200 rations to the children of Redhaven Orphanage. <br><br>' +
                ' Mrs. Ardbegger promises that any leftovers will be distributed to the sod villages further down in Marston Swamps. <br>' +
                '<br> Your <strong>Influence (+100)</strong> has increased! ',
            );
            s.credit += 100;
            text(' ');
            if (s.inve.orph.standing <= 39) {
              s.inve.orph.standing += 1;
            }
            text('  ');
            if (t.raney === 1 && s.cs1_aff <= 69) {
              s.cs1_aff += 1;
              html('<br><br>');
              show(s.cs1_name, '$cs1_name');
              html("'s <strong>Affection (+1)</strong> toward you has increased!");
            }
            text(' ');
            if (t.raney === 1 && s.cs2_aff <= 69) {
              s.cs2_aff += 1;
              html('<br><br>');
              show(s.cs2_name, '$cs2_name');
              html("'s <strong>Affection (+1)</strong> toward you has increased!");
            }
            text(' ');
            if (t.raney >= 3 && s.cs3_aff <= 69) {
              s.cs3_aff += 1;
              html('<br><br>');
              show(s.cs3_name, '$cs3_name');
              html("'s <strong>Affection (+1)</strong> toward you has increased!");
            }
            text(' ');
            if (t.raney <= 2 && s.cs4_aff <= 69) {
              s.cs4_aff += 1;
              html('<br><br>');
              show(s.cs4_name, '$cs4_name');
              html("'s <strong>Affection (+1)</strong> toward you has increased!");
            }
            text(' ');
            s.take = 1;
            text(' ');
            s.foodstuff -= 200;
            text(' ');
            s.feedmeter += 200;
            text(' ');
            if (s.feedmeter >= 2000) {
              if (s.faction.ikaanos.prosp <= 74) {
                s.faction.ikaanos.prosp += 1;
                html('<br><br><strong>Ikaanos (Prosperity):</strong><div class="green">+1.</div>');
              }
              s.feedmeter = 0;
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 99) {
            text(' ');
            t.firstshow = true;
            text(' ');
            include('InvEngine');
            text(' ');
            delete t.firstshow;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action <= 1) {
            text(' ');
            if (s.weatherroll <= 4) {
              image(s.imgpath + 'Interiors/orph1.jpg');
              text(' ');
            } else {
              image(s.imgpath + 'Interiors/orph2.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            if (t.showdunham === true) {
              text(' ');
              image(s.imgpath + 'Interiors/orph4dunham.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/orph4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 99 && s.event >= 1) {
            text(' ');
            include('InvEngine2');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action !== 2 && s.quest_bro === 8) {
              text(' ');
              link('Speak to Lydia Swanson', 'Scaving', () => {
                s.scaving = 63;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 2) {
              text(' ');
              if (s.adpos !== 3) {
                text(' ');
                if (s.action1 !== true) {
                  link('How do you manage this place?', 'Orphan', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">How do you manage this place?</p>');
                }
                text(' ');
                if (s.inve.orph.standing <= 4) {
                  text(' ');
                  if (s.action2 !== true) {
                    link('Need any help?', 'Orphan', () => {
                      s.adpos = 2;
                    });
                  } else {
                    html('<p class="usedpass">Need any help?</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_bro === 7) {
                text(' ');
                if (s.adpos !== 3) {
                  link('Regarding Joseph', 'Orphan', () => {
                    s.adpos = 3;
                  });
                } else {
                  html('<p class="usedpass">Regarding Joseph</p>');
                }
                text(' ');
                if (t.mustcash === true) {
                  text(' ');
                  link('How about a donation (-$500)?', 'Orphan', () => {
                    s.cashorph = true;
                    s.cash -= 500;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action !== 2 && s.action !== 99) {
              text(' ');
              if (s.inve.orph.standing >= 5) {
                text(' ');
                link('Location menu', 'Orphan', () => {
                  s.actinv = 1;
                  s.action = 99;
                });
                text(' ');
                if (s.foodstuff >= 200) {
                  link('Donate rations (x200)', 'Orphan', () => {
                    s.action = 98;
                  });
                } else {
                  html('<p class="usedpass">Donate rations (x200)</p>');
                }
                text(' ');
              } else {
                html('<p class="usedpass">Location menu</p>');
              }
              text(' ');
              link('Talk to owner', 'Orphan', () => {
                s.action = 2;
                s.adpos = 0;
              });
              text(' ');
            } else {
              text(' ');
              link('Back', 'Orphan', () => {
                s.action = 1;
                s.adpos = 0;
              });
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
