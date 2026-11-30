// Migrated from Twine passage "PartyTexts2" (tags: nobr).
import { either, el, html, include, random, s, show, t, text, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'PartyTexts2', tags: ['nobr'] };

export default function p_PartyTexts2() {
  if (s.round === 1) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
  }
  text(' ');
  if (s.round === 2) {
    text(' ');
    addhours(1);
    text(' ');
    s.daycount += 10;
    text(' ');
  }
  text(' ');
  if (s.round === 3) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    s.round = 4;
    text(' ');
  }
  text(' ');
  if (s.round === 4) {
    text(' ');
    addhours(1);
    text(' ');
    s.daycount += 10;
    text(' ');
  }
  text(' ');
  t.jestereff = 0;
  text(' ');
  t.jestereff2 = 0;
  text(' ');
  for (t.jester of values(s.npc)) {
    text(' ');
    if (t.jester.atparty === 1 && t.jester.state >= 1 && t.jester.traitjester >= 51) {
      text(' ');
      t.jestereff += 2;
      text(' ');
      if (t.jester.masterlove >= 60) {
        t.jestereff2 += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 1) {
    text(' ');
    s.partiesheld += 1;
    text(' ');
    if (t.guys <= 0) {
      text(' ');
      if (s.pfocus === 1) {
        text(
          " You decide to throw a girls-only party tonight, and have invited your household's inhabitants to enjoy this special occasion.  ",
        );
      }
      text(' ');
      if (s.pfocus === 2) {
        text(
          "You have decided to arrange a girls-only feast for tonight – at least if you're not counting the Master himself, who'll act as a party guide and, hopefully, an entertaining host. ",
        );
      }
      text(' ');
      if (s.pfocus === 3) {
        text(
          'You decide to arrange a party together with your female slaves, excluding any possible mercenaries or other people from outside your household. ',
        );
      }
      text(' ');
      if (s.pfocus === 4) {
        text(
          'You decide to arrange a party for your household only and set up the necessary preparations to make this a joyous occasion. At least for you. ',
        );
      }
      text(' ');
      if (s.pfocus === 5) {
        text(
          'You decide to arrange a colorful psytrance party together with your girls and spend some time decorating your living room with wall-hangings and psychedelic handicrafts your brother left lying around in his house.  ',
        );
      }
      text('  ');
    } else {
      text(' ');
      if (s.pfocus === 1) {
        text(
          'You decide to throw a grand feast for a select crew of friends and invite them over to your household as the sun is setting over Ikaanos.',
        );
      }
      text(' ');
      if (s.pfocus === 2) {
        text(
          'You have arranged a special party for a few select friends that you call on as the sun begins to set over the metropolis of Ikaanos.',
        );
      }
      text(' ');
      if (s.pfocus === 3) {
        text(
          'You have decided to arrange a special party for a few select friends and invite them over just as the sun is setting over Ikaanos.',
        );
      }
      text(' ');
      if (s.pfocus === 4) {
        text(
          "This will hopefully be a fantastic night – you decide to invite some friends over to a special party that'll show your hospitality and generosity. ",
        );
      }
      text(' ');
      if (s.pfocus === 5) {
        text(
          "You decide to arrange a colorful psytrance party for a select group of guests and spend an hour decorating your living room with various psychedelic handicrafts that you've found in your brother's old basement. ",
        );
      }
      text('  ');
    }
    html('<br><br>');
    if (s.pfocus === 1) {
      text(
        ' The music theme is old country songs, preferably from the new wave in the 2050s that pulls a lot of inspiration from American Folk music during the 1900s.',
      );
    }
    text(' ');
    if (s.pfocus === 2) {
      text(' The ');
      if (t.guys >= 1) {
        text('guests');
      } else {
        text('girls');
      }
      text(
        ' will hopefully enjoy your pick of songs for tonight – Embel Bleu: a mix of earthly 23rd century pop songs, with a sprinkle of new Ikaanian hits. ',
      );
    }
    text(' ');
    if (s.pfocus === 3) {
      text(
        ' The music theme for tonight brings back an old Earth era called "The Eighties". This immensely popular, and very short time-period (1979-1991), had a tremendous revival during the early 23rd century and stayed in Ikaanos after The Severance. ',
      );
    }
    text(' ');
    if (s.pfocus === 4) {
      text(
        "The music theme for this gathering will be a mix of rock, counting both creations from Earth and modern 25th-century ballads from Ikaanos' surprisingly large rock scene. ",
      );
    }
    text(' ');
    if (s.pfocus === 5) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Tonight's mix will return to a group of mid-21st century artists that dominated the post-WW3 Goa trance scene in India and New St. Petersburg. ",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "Tonight's trance mix is a blend of late 21st century hits and electronic techno, featuring cult artists like Foobar, Extrawelt, Transnistrian Nights and Barkhäxan.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('Your ');
        if (t.guys >= 1) {
          text('guests');
        } else {
          text('female companions');
        }
        text(
          ' will enjoy a mix of old and new trance artists tonight, featuring classics like Rishi and Digicult, but also more contemporary, and still-alive, music groups from the New Tokyo scene.',
        );
      }
      text(' ');
      if (t.ran >= 4) {
        text(
          "Tonight's mix will return to the roots of psytrance – particularly touching on the creations of Israeli and German based artists from the 20th century.  ",
        );
      }
      text(' ');
      s.trance = true;
      text(' ');
    }
    html('<br><br>');
    t.partyini = true;
    include('PartySay');
    text('  ');
  }
  text(' ');
  if (s.round === 2) {
    text(' ');
    if (s.partsoc === undefined && s.fcevent === undefined) {
      text('  ');
      if (t.guys <= 0) {
        text(' ');
        if (s.pfocus === 1) {
          text(
            'The country night continues for a couple of hours and you and your girls dance, laugh and try to have a jovial occasion while listening to the tunes from ancient times.',
          );
        }
        text(' ');
        if (s.pfocus === 2) {
          text(
            'You hope that the tunes of modern pop songs and other quirky hits played on the Ikaanian radio bring a feeling of belonging and satisfaction to your female clientele, as the night moves on into later hours.',
          );
        }
        text(' ');
        if (s.pfocus === 3) {
          text(
            "It's hard not to succeed when you're doing an Eighties Night, and the tunes of ultra-popular artists like Back Bag, Silent Circle and My Mine almost make the beams of your brother's old mansion shake in their foundations.",
          );
        }
        text(' ');
        if (s.pfocus === 4) {
          text(
            'The mix of rock ballads, speedy metal hits and old classics encase the room in a "guyish" vibe that you hope will excite your female crowd and make them feel comfortable.',
          );
        }
        text(' ');
        if (s.pfocus === 5) {
          text(
            "The hours pass quickly as the throbbing bass from your trance records vibrate through the beams of your brother's old mansion. The girls walk around like colorful wraiths and you hope the enjoy this occasion as much as you do.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.guys >= 1) {
        text(' ');
        if (s.pfocus === 1) {
          html(
            'You walk around casually, making sure your guests, especially those coming from outside your household, feel at ease and are enjoying themselves. <br>' +
              '<br> The country music is loud but still adds a relaxing atmosphere to your party.',
          );
        }
        text(' ');
        if (s.pfocus === 2) {
          text(
            'The hours pass as the party moves further into the night, while modern pop songs stream out from your open windows and onto the streets outside.',
          );
        }
        text(' ');
        if (s.pfocus === 3) {
          text(
            "The songs from The Eighties bless Raana's sunless skies tonight, with a mix that touches on every inch of Italo Disco and the tunes from old America. It's hopefully as delightful for your guests as it is for you. ",
          );
          if (s.action6 !== true && s.action3 !== true) {
            text(
              "The lack of alcohol does not help, however, and you've spotted many unwanted yawns and tired eyes as you move through the crowd of your friends.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.pfocus === 4) {
          text(
            'The hours pass quickly as the rock tunes blast out from your speakers, creating a stimulating and energizing vibe of freshness that you hope will affect your guests positively.',
          );
        }
        text(' ');
        if (s.pfocus === 5) {
          html(
            "The trance party moves into later hours, blasting out its throbbing sound onto Redhaven's otherwise quiet streets. You hope that your guests appreciate this occasion, and make sure everything is set up to ensure their enjoyment.  <br>" +
              '<br>',
          );
          if (s.action6 !== true && s.action1 !== true) {
            text(
              "The lack of alcohol does not help, however, and you've spotted a growing number of unwanted yawns and tired eyes as the hours pass.",
            );
          } else {
            text("They're at least quick on emptying the table where you've placed the alcohol!");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action5 === true && s.action6 === true) {
        html('<br><br>');
        if (s.pfocus !== 5) {
          text(" There's also plenty of alcohol for everyone");
          if (t.blocksex === true) {
            text(' of mature age');
          }
          text(", and you've designated a small table that people can use for partaking in heavier drugs. ");
          t.drugshere = true;
          text(' ');
        } else {
          text(
            " Apart from colorful drinks, there's also a decorated box with a vial – for people wanting to take a hit of acid. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action5 !== true && s.action6 === true) {
        html('<br><br>');
        if (s.pfocus !== 5) {
          text(
            " There's also a designated table for people to snort cocaine, score denaar resin and take a shot of raxin speed. ",
          );
          t.drugshere = true;
          text(' ');
        } else {
          text(
            ' There\'s also enough lysergic acid in a special vial on top of your mantlepiece, for people who want a "complete experience" tonight. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action6 !== true && s.action5 === true) {
        html(
          '<br><br>' +
            " You've also made sure there's plenty of heavy alcohol for everyone to drink their brains out. ",
        );
        if (t.blocksex === true) {
          text('At least for the mature participants of this party.');
        }
        text(' ');
        t.boozehere = true;
        text(' ');
      }
      html('<br><br>');
      for (t.gue of values(s.npc)) {
        text(' ');
        t.hap = 1;
        text(' ');
        t.aff = 1;
        text(' ');
        if (s.mctraitparty >= 75) {
          text(' ');
          t.hap = 2;
          text(' ');
          t.aff = 2;
          text(' ');
        }
        text(' ');
        t.hap += t.jestereff;
        text(' ');
        t.aff += t.jestereff2;
        text(' ');
        if (t.gue.traitatt >= 95 && t.gue.atparty === 1) {
          t.gue.traitatt -= 1;
        }
        text(' ');
        if (t.jestereff >= 1 && t.gue.atparty === 1 && t.gue.traitjester >= 51) {
          t.hap = 1;
          t.aff = 1;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded >= 50) {
          t.aff = 1;
          t.hap = 1;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.masterlove >= 75 && t.jestereff >= 1) {
          text(' ');
          t.aff = 1;
          text(' ');
          t.hap = 1;
          text(' ');
          if (s.mctraitparty >= 75) {
            text(' ');
            t.hap = 2;
            text(' ');
            t.aff = 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.gue.atparty === 1) {
          show(t.gue.girlnames, '_gue.girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Happiness (+');
            show(t.hap, '_hap');
            text(')');
          });
          text(' and ');
          el('strong', {}, () => {
            text('Affection (+');
            show(t.aff, '_aff');
            text(')');
          });
          html(' toward you have increased!<br>');
          t.gue.masterlove += t.aff;
          t.gue.happiness += t.hap;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitrhea <= 99) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Sinbearer Trait Value (+1)</strong> has increased!');
          t.gue.traitrhea += 1;
          html('<br>');
        }
        text(' ');
        if (
          t.gue.atparty === 1 &&
          t.gue.traitaddict >= 1 &&
          t.gue.traitaddict <= 55 &&
          t.gue.traitaddictstr >= 1 &&
          t.drugshere === true &&
          t.gue.traitaddict !== 4 &&
          t.gue.traitaddict !== 6
        ) {
          text(' ');
          el('strong', {}, () => {
            text('Drug addiction satisfied (');
            show(t.gue.girlname, '_gue.girlname');
            text(')!');
          });
          text(' ');
          if (t.gue.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(' <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong> toward you have increased!<br>');
          t.gue.happiness += 3;
          t.gue.masterlove += 1;
          t.gue.traitaddictgood = 1;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitaddictstr >= 1 && s.action4 === true && t.gue.traitaddict === 4) {
          text(' ');
          el('strong', {}, () => {
            text('Tobacco addiction satisfied (');
            show(t.gue.girlname, '_gue.girlname');
            text(')!');
          });
          text(' ');
          if (t.gue.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(' <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong> toward you have increased!<br>');
          t.gue.happiness += 3;
          t.gue.masterlove += 1;
          t.gue.traitaddictgood = 1;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitaddictstr >= 1 && t.boozehere === true && t.gue.traitaddict === 6) {
          text(' ');
          el('strong', {}, () => {
            text('Alcohol addiction satisfied (');
            show(t.gue.girlname, '_gue.girlname');
            text(')!');
          });
          text(' ');
          if (t.gue.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(' <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong> toward you have increased!<br>');
          t.gue.happiness += 3;
          t.gue.masterlove += 1;
          t.gue.traitaddictgood = 1;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.jestereff >= 1 && t.gue.scarefactor >= 1) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Anger (-1)</strong> has decreased!<br>');
          t.gue.scarefactor -= 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.partsoc === 1) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      t.partsoc = true;
      html(
        " You spend some time socializing with your guests, hoping that your action will make them appreciate tonight's party even more. <br>" +
          '<br> You round it up by saying: <br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran6 <= 2) {
          text(' ');
          if (s.back_sold >= 3) {
            text(
              " Yeah, those parties over at the barracks were wild. Damn. I miss my days before I was promoted to captain. The officer's mess was such a drab. ",
            );
          } else if (s.back_hunt >= 3) {
            text(
              ' So… If you ever decide to start a party in the forest, light the fire before you start drinking the booze. Take it as good advice from an outdoors man! ',
            );
          } else if (s.back_doc >= 3) {
            text(
              ' … the rumors are true. Effects from alcohol can actually be cured by tendstims. Of course, you could also spike your drink with pure 77H-nanites if you wanna skip the needle. I remember we did that back at med school in Emerald City. We partied all night, took a couple of billion 77s and then surfed through a five-hour exam the next day feeling refreshed. Yeah. Crazy times. ',
            );
          } else if (s.back_aca >= 3) {
            text(
              " Yeah. So, we're actually still doing stuff as they did back in the 2120s. The holy Age of Corruption. Everyone fucked everyone. Earth couldn't get out of its bed (laughter). No, but seriously, the inheritance from that area still lives on in the subspace acceptance many humans have about sex. Alright. perhaps another round of drinks, my friends? ",
            );
          } else if (s.back_slave >= 3) {
            html(
              " Speaking of big parties, this client of mine, he wanted six slaves trained to be party groupies. It was very odd request; I'd have to get them to actually appreciate partying and teach them everything from how to talk and act to making discrete blowjobs in the couch. <br>" +
                '<br>' +
                'The academical aspect was purely teaching them about old movies, music styles, music artists and how to mix drinks. (Laughter). The pay was good, though. Gave me enough cash to purchase my Adora-ble treasure.',
            );
            if (t.adorahere === true) {
              html("<br><br>Hey, Adora! You're having a good time?");
            }
            text('  ');
          } else if (s.back_bus >= 3) {
            text(
              " Yeah, a party is only a party if it passes the 3k mark. Emkids talk about 3k parties like it's a trip to the coffee house. It's become a pretty odd phenomenon in this decadent culture that we all secretly love. Alright! More drinks! ",
            );
          } else {
            text(
              " Yeah, everyone needs to let out some steam on a regular basis. Have fun, guys, and don't hold back on anything!  ",
            );
          }
          text(' ');
        }
        text('  ');
        if (t.ran6 === 3) {
          text('I fucking love you guys! Alright, more drinks to everyone! ');
        }
        text('  ');
        if (t.ran6 === 4) {
          text(
            " We're the fucking kings of Redhaven! Turn up the volume and pour some more drinks! Everything's on the house!",
          );
        }
        text('  ');
      });
      html('<br><br>');
      t.hap = 0;
      t.aff = 1;
      if (s.mctraitparty >= 100) {
        t.aff += 1;
      }
      t.charm = true;
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= s.guests;
      text(' ');
      s.chance -= s.guests;
      text(' ');
      s.chance += t.lux;
      text(' ');
      s.chance += t.lux;
      text(' ');
      if (s.mctraitparty >= 75) {
        s.chance += 15;
        t.aff += 1;
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html("<br><br> You're perceived as a cool and likeable guy. <br><br>");
        for (t.gue of values(s.npc)) {
          text(' ');
          if (s.guests >= 5) {
            t.rand = random(1, 3);
          } else {
            t.rand = 1;
          }
          text(' ');
          if (t.gue.atparty === 1 && t.rand === 1) {
            show(t.gue.girlnames, '_gue.girlnames');
            text(' ');
            el('strong', {}, () => {
              text('Affection (+');
              show(t.aff, '_aff');
              text(')');
            });
            html(' toward you has increased!<br>');
            t.gue.masterlove += t.aff;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' Your attempt at socializing is gone unnoticed. It could be the loud music, over-intoxication or just plain awkwardness.  ',
        );
      }
      text(' ');
      s.partsoc = 99;
      text(' ');
    }
    text(' ');
    if (s.fcevent === 1) {
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      if (t.femonly === undefined) {
        text(' ');
        if (t.fcs >= 2) {
          text(' Your assigned floor crawlers do their best to satisfy you and your ');
          if (s.guests >= 2) {
            text('followers');
          } else {
            text('follower');
          }
          text(
            ' as the party continues, handing out blowjobs in dark corners or offering fuck-sessions in adjacent rooms. ',
          );
        } else {
          text(' Your assigned floor crawler, ');
          show(t.mainatt_girlname, '_mainatt_girlname');
          text(', ');
          if (t.mainatt_likesadist >= 40) {
            text('doesn’t hesitate');
          } else {
            text('does her best');
          }
          text(' to satisfy you and your guest');
          if (s.guests >= 2) {
            text('s');
          }
          text(', gulping down loads of cum and bending her ass submissively when commanded to do so. ');
        }
        text(' ');
      }
      text(' ');
      if (t.femonly === true) {
        text(' ');
        if (t.fcs <= 1) {
          text(' ');
          if (t.mainatt_lesbian >= 40 || t.mainatt_likesadist >= 50) {
            text(' ');
            t.ranl = random(1, 3);
            text(' ');
            if (t.ranl === 1) {
              text(' ');
              show(t.mainatt_girlname, '_mainatt_girlname');
              text(
                ' plunges herself willingly in between the legs of your party guests, serving them with an aroused devotion that quickly leaves her face drenched in bodily fluids. ',
              );
            }
            text(' ');
            if (t.ranl === 2) {
              text(' ');
              show(t.mainatt_girlname, '_mainatt_girlname');
              text(
                ' plunges her tongue into the slick folds of your guests, causing them to shift uncomfortably beneath the table to give her better access. They obviously find your floor crawler’s ministrations too pleasurable or too distracting to stay focused. ',
              );
            }
            text(' ');
            if (t.ranl === 3) {
              text(
                " Unprompted, your corrupted floor crawler slides her tongue across a female guest's anus after planting a kiss on her perineum. This is met with a gasp, but she shifts to allow your floor crawler better access. ",
              );
            }
            text(' ');
            if (t.mainatt_lesbian >= 60 && t.pussies >= 1) {
              html(
                "<br><br>Your floor crawler's <strong>Lesbian Devotion</strong>" +
                  ' adds a surge of additional ecstasy to the women she serves.',
              );
              t.superlesb = true;
            }
            text(' ');
            if (t.pussies <= 0) {
              html("<br><br> Unfortunately, none of your followers seem interested in using tonight's floor crawler. ");
              s.badnight = true;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.pussies >= 2 && s.weatherroll >= 6) {
              text(
                ' Some of your guests began undressing, waiting for their turn to be serviced by your floor crawler. It was an arousing sight to see your female guests in various stages of undress and their faces contorted in pleasure. You feel the urge to look under the table but remember that you had to display some amount of decorum as a host. ',
              );
            } else {
              text(' ');
              show(t.mainatt_girlname, '_mainatt_girlname');
              text(' does her best to serve your female companions with her tongue');
              if (t.pussies >= 1) {
                text(' and it doesn’t take long before her entire face is drenched in pussy juices');
              }
              text('. ');
            }
            text(' ');
            if (t.pussies <= 0) {
              html(
                '<br><br>' +
                  " Unfortunately, none of your female followers are interested in using tonight's floor crawler. ",
              );
              s.badnight = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(
            ' You command your assigned floor crawlers to service your female followers as they continue to enjoy the party.  ',
          );
          if (t.pussies <= 0) {
            html(
              '<br><br>' +
                ' Unfortunately, none of your followers are interested in letting your floor crawlers serve them orally. ',
            );
            s.badnight = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      t.wear = s.guests;
      t.wear2 = s.guests;
      if (t.femonly === true && t.pussies >= 0) {
        t.wear = t.pussies;
      }
      t.wear += 1;
      t.wear /= t.fcs;
      t.wear2 += 1;
      t.wear2 /= t.fcs;
      t.wear = Math.round(t.wear);
      t.wear2 = Math.round(t.wear2);
      if (t.wear < 1) {
        t.wear = 1;
      }
      for (t.crawl of values(s.npc)) {
        text(' ');
        if (t.crawl.atparty === 3) {
          text(' ');
          show(t.crawl.girlnames, '_crawl.girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Oral wear (+');
            show(t.wear, '_wear');
            text(')');
          });
          if (t.golesb !== true) {
            text(' and ');
            el('strong', {}, () => {
              text('Vaginal wear (+');
              show(t.wear2, '_wear2');
              text(')');
            });
            text(' have increased! ');
            t.crawl.pussywear += t.wear2;
          } else {
            text(' has increased!');
          }
          html('<br>');
          t.crawl.oralwear += t.wear;
          if (t.crawl.likesadist >= 50 || t.crawl.traitperv >= 90 || t.crawl.traitnymfo >= 90) {
            show(t.crawl.girlnames, '_crawl.girlnames');
            html(' <strong>Happiness (+1)</strong> and <strong>Arousal (+3)</strong> have also increased. ');
            t.crawl.happiness += 1;
            t.crawl.arousal += 3;
            html('<br>');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br>');
      for (t.crawlget of values(s.npc)) {
        text(' ');
        if (t.crawlget.atparty === 1) {
          text(' ');
          if (t.crawlget.likesadist <= 14 && t.crawlget.sex === 1) {
            show(t.crawlget.girlname, '_crawlget.girlname');
            html(' is negatively affected by the presence of such depravity <strong>(Affection -3)</strong>. <br>');
            t.crawlget.masterlove -= 3;
          }
          text(' ');
          if (t.crawlget.likesadist >= 25 && t.crawlget.sex === 1) {
            show(t.crawlget.girlnames, '_crawlget.girlnames');
            html(
              ' <strong>Happiness (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! <br>',
            );
            t.crawlget.masterlove += 3;
            t.crawlget.happiness += 1;
          }
          text(' ');
          if (t.femonly === true) {
            text(' ');
            t.lesbhap = 1;
            text(' ');
            if (t.superlesb === true) {
              t.lesbhap += 2;
            }
            text(' ');
            if (t.crawlget.likesadist <= 24 && t.crawlget.sex === 0) {
              show(t.crawlget.girlname, '_crawlget.girlname');
              html(
                ' is negatively affected by having to watch another female perform such a depraved act <strong>' +
                  '(Affection -3)</strong>! <br>',
              );
              t.crawlget.masterlove -= 3;
            }
            text(' ');
            if (t.crawlget.likesadist >= 25 && t.crawlget.lesbian <= 39 && t.crawlget.likesadist <= 39) {
              show(t.crawlget.girlname, '_crawlget.girlname');
              html(
                " takes no initiative to use tonight's entertainment but she doesn’t seem negatively affected by it.<br>",
              );
              t.crawlget.masterlove -= 3;
            }
            text(' ');
            if (t.crawlget.likesadist >= 40 || t.crawlget.lesbian >= 40) {
              show(t.crawlget.girlnames, '_crawlget.girlnames');
              text(' ');
              el('strong', {}, () => {
                text('Happiness (+');
                show(t.lesbhap, '_lesbhap');
                text(')');
              });
              html(' and <strong>Affection (+2)</strong> toward you have increased! <br>');
              t.crawlget.masterlove += 3;
              t.crawlget.happiness += t.lesbhap;
            }
            text(' ');
          } else {
            text(' ');
            if (t.crawlget.likesadist <= 24 && t.crawlget.sex === 0) {
              show(t.crawlget.girlname, '_crawlget.girlname');
              html(
                ' is negatively affected by having to watch another female perform such a depraved act <strong>' +
                  '(Affection -3)</strong>! <br>',
              );
              t.crawlget.masterlove -= 3;
            }
            text(' ');
            if (t.crawlget.likesadist >= 40 && t.crawlget.sex === 0 && t.crawlget.traitvanilla <= 50) {
              show(t.crawlget.girlnames, '_crawlget.girlnames');
              html(
                ' <strong>Happiness (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! <br>',
              );
              t.crawlget.masterlove += 3;
              t.crawlget.happiness += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.round === 4) {
    text(' ');
    include('DiceRolls');
    text(' ');
    t.event = true;
    text(' ');
    s.chance = either(30, 20, 80, 30, 50, 50);
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance += t.lux;
    text(' ');
    if (s.mcpower >= 30) {
      s.chance += 15;
    }
    text(' ');
    if (s.mastercharm >= 70) {
      s.chance += 15;
    }
    text(' ');
    s.descroll = random(1, 8);
    text(' ');
    s.descroll2 = random(1, 6);
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.descroll === 1) {
        html(
          ' The evening ends satisfactorily and you feel a really good vibe right before calling it for tonight. <br>' +
            '<br>' +
            " And there's been some serious talks, laughs and other joyful moments tonight that've considerably strengthened the feelings you have about yourself. ",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(' ');
        if (t.guys >= 1) {
          text(' The party has been fantastic in almost every way and you notice how your ');
          if (s.guests >= 2) {
            text('guests have fully enjoyed themselves');
          } else {
            text('guest has enjoyed this wholeheartedly');
          }
          text('. ');
          if (s.fcevent === 99) {
            text(
              'The touch of adding sex slaves to the event has further fueled the sense of status and satisfaction for everyone involved. At least for some.',
            );
          }
          text('  ');
        } else {
          text(
            " Most of your female participants seem to have enjoyed themselves and you're feeling extremely satisfied while talking and moving around in the mist of girly perfumes and their snickering laughter. ",
          );
        }
        text('  ');
      }
      text(' ');
      if (s.descroll === 3) {
        html(' What a night! <br><br>');
        if (t.fcs === 1 && t.guys >= 3) {
          show(t.mainatt_girlname, '_mainatt_girlname');
          text(
            ' is forced to spend the last hour bent over a table, again, and fucked viciously by your male guests as they try to squeeze the last drops of manjuice from their ball-sacks before the host calls it for tonight. ',
          );
          if (s.action5 === true) {
            text(
              'But an influx of drugs, an unhealthy number of orgasms, and a primal submissive force that causes her legs to shiver, somehow manage to stimulate her immensely and pull her deeper down the well of depravity. ',
            );
            for (t.mai of values(s.npc)) {
              text(' ');
              if (t.mainatt === t.mai.girlid && t.mainatt_girlname === t.mai.girlname) {
                t.mai.likesadist += 4;
                html('<br><br>');
                show(t.mai.girlnames, '_mai.girlnames');
                html(' <strong>Corruption (+4)</strong> has increased! ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(
              "The final bout leaves her severely exhausted, but you're almost certain that she's had at least one orgasm during the ordeal. This might've affected her Corruption to a smaller degree. ",
            );
            for (t.mai of values(s.npc)) {
              text(' ');
              if (t.mainatt === t.mai.girlid && t.mainatt_girlname === t.mai.girlname) {
                t.mai.likesadist += 1;
                html('<br><br>');
                show(t.mai.girlnames, '_mai.girlnames');
                html(' <strong>Corruption (+1)</strong> has increased! ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.anselhere === true) {
            html(
              "The evening turned out to be a fantastic event that'll leave a mark on several of your guests. <br>" +
                '<br> Particularly one of your tent dwelling friends. <br><br><strong>Ansel:</strong> ',
            );
            el('em', {}, () => {
              text(
                'Man… I consider myself lucky. (Incoherent mumblings) And… We Mottes have this… ehm, tradition. You leave a little something as a token of your appreciation. Here, ',
              );
              show(s.pcFirstName, '$pcFirstName');
              text('. Take this.');
            });
            html('<br><br><strong>x1 Merchandise added to Inventory!</strong> ');
            s.swag += 1;
            text(' ');
          } else {
            html(
              " You've managed to pull together a fantastic evening that'll leave your household's name considerably more gilded than before. <br>" +
                '<br>' +
                ' You also discover that the expenditure calculations don’t really add up. In a positive way. Or maybe one of your guests dropped or deliberately left some cash before leaving your house. <br>' +
                '<br>',
            );
            t.ran = random(5, 80);
            s.cash += t.ran;
            el('strong', {}, () => {
              show(t.ran, '_ran');
              text(' dollars has been returned to your Inventory!');
            });
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.descroll === 4) {
        text(" You've managed to create a wholesome ");
        if (s.action5 === true) {
          text('(despite the drugs)');
        }
        text(" and pleasant party that'll leave a lasting effect on all attendees. ");
      }
      text(' ');
      if (s.descroll === 5) {
        text(' ');
        if (t.budhere === true) {
          html(
            " You've arranged a perfect evening for your friends and there's no question that it'll leave a permanent mark in their affection toward you. There's especially one person who've appreciated your initiative. <br>" +
              '<br><strong>Bud:</strong>',
          );
          el('em', {}, () => {
            text(' ');
            if (s.sexfocus === 1) {
              text(' ');
              if (t.ran === 1) {
                text('Oh man, ');
                show(s.pcFirstName, '$pcFirstName');
                text(
                  ". You're insane! This party… Shit… And getting my cock blown by this beautiful angel. My… God… Thanks!",
                );
              }
              text(' ');
              if (t.ran === 2) {
                text("This was insane, man. We're brothers for real. The Bud juice and The ");
                show(s.pcFirstName, '$pcFirstName');
                text(' juice are in the same girls now. Hehe! Much appreciated.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Ooh… Jikes. By St. Graves. I got no Bud juice left. Man, this was perfect!');
              }
              text(' ');
              if (t.ran === 4) {
                text('Holy cow, ');
                show(s.pcFirstName, '$pcFirstName');
                text('. Brother! This was one partay! Come over to Club Bud next time, okay?');
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  "Fucking insane man… I love you, brother. Thanks for sharing your girls with me. That's the best sign of friendship the Budman can get.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('This was freaking Rad man! Thanks for inviting your brother.');
              }
              text(' ');
              if (t.ran === 2) {
                text("You're such a great brother! Thanks for inviting me.");
              }
              text(' ');
              if (t.ran === 3) {
                text("You're awesome ");
                show(s.pcFirstName, '$pcFirstName');
                text('. Thanks.');
              }
              text(' ');
              if (t.ran === 4) {
                text('This was an insane party, man. ');
                if (s.pfocus === 5) {
                  text('I never thought trance could sound so gooood!');
                }
                text(' Thanks!');
              }
              text(' ');
              if (t.ran === 5) {
                text("You're awesome man. The only think lacking was da ladies. But you can't have everything, hey?");
              }
              text(' ');
            }
            text(' ');
          });
          html("<br><br> Bud's <strong>Affection (+5)</strong> toward you has increased! ");
          s.npc.av30.masterlove += 5;
          text(' ');
        } else {
          html(
            " There's no question that your party has been appreciated by the attendants and you move through the debris and empty glasses with a smile of satisfaction as the last guest leaves your living room. <br>" +
              '<br>' +
              ' You don’t know where it comes from, but you manage to pull together some left-behind stuff that you might be able to recycle. <br>' +
              '<br><strong>4 units of Merchandise added to Inventory!</strong> ',
          );
          s.swag += 4;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 6) {
        text(' ');
        if (t.guys >= 1) {
          text(
            " This has been a great evening that you know will leave a lasting mark on your influence over Redhaven. There's a new guy in town and people are becoming more and more aware of it.  ",
          );
        } else {
          text(
            " Holding this girl-only party was very much a success and it'll leave your female participants feeling considerably more affectionate toward you in the future. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 7) {
        text(' ');
        if (t.nichere === true) {
          html(
            " This was a fantastic party in every possible way and you hope it'll leave a satisfying mark on all attendees.  <br>" +
              '<br>' +
              " But the best thing from tonight was when you shared a very special moment together with one particular attendants. The two of you ended up cuddling and making out in your kitchen and outside in the yard for some reason, which has considerably boosted the girl's feelings for her Master. ",
          );
          if (s.action6 === true) {
            text("It's probably the booze!");
          }
          html("<br><br> Nicole's <strong>Affection (+6)</strong> toward you has increased! ");
          s.npc.av7.masterlove += 6;
          text(' ');
        } else {
          text(
            " You enjoy a perfectly executed night together with your friends and there's no question that the party has increased your standing in Ikaanos. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 8) {
        text(' ');
        if (t.lovhere === true) {
          html(
            ' What a great party! <br><br>' +
              " And it's even better for you, as you get to spend some alone time together with Lovisa, of all girls, who you bond with in ways you didn’t think was possible earlier tonight. <br>" +
              '<br> Her <strong>Affection (+4)</strong> toward you has increased! ',
          );
          s.npc.av1.masterlove += 4;
          text(' ');
        } else {
          html(
            ' What an evening! <br><br>' +
              ' The people attending your party will most certainly spread the word about your generosity and how great a host you are. ',
          );
        }
        text('  ');
      }
      text('  ');
      t.misroll = random(1, 10);
      text(' ');
      if (s.mctraitmis >= 100 && t.misroll <= 4 && t.guys >= 1) {
        html(
          '<br><br><strong>Misandrist Trait Effect!</strong><br>' +
            ' Despite the overall success of your party, the lingering tension between you and the other male attendants erupts into open disputes on several occasions. <br>' +
            '<br>',
        );
        for (t.mis of values(s.npc)) {
          text(' ');
          if (t.mis.sex === 1 && t.mis.age >= 18 && t.mis.atparty === 1) {
            text(' ');
            show(t.mis.girlnames, '_mis.girlnames');
            html(' <strong>Affection (-5)</strong> toward you has decreased!<br>');
            t.mis.masterlove -= 5;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.chroll <= t.chfactor && s.chance <= 0) {
      s.chance = 1;
      el('center', {}, () => {
        el('div', { class: 'red' }, () => {
          include('Fail');
          html('<br><br>CHAOS ERUPTS!');
        });
      });
      html('<br>');
      if (s.descroll === 1) {
        text(' ');
        if (t.fcs === 1 && t.guys >= 2) {
          text(' Allowing your guests to use your ');
          if (t.fcs >= 2) {
            text('slaves as toys');
          } else {
            text('poor slave as a fuck-toy');
          }
          html(
            ' wasn’t the best idea after all. One of your male attendants is all over her and use the girl as a cum dumpster, when not viciously fucking her with his massive hardon.  <br>' +
              '<br>' +
              ' Anal wear (+15), Oral wear (+20), Vaginal wear (+15), Pain (+8), Health (-20), Humiliation (+6) and Happiness (-6) have been modified! ',
          );
          if (t.riflehere === true) {
            html("<br><br><strong>Rifle Savant:</strong> <em>I'm sorry, Mister, but she was so soft.</em> ");
          }
          text(' ');
        } else {
          html(
            ' Your place is absolutely trashed! Damaged windows, spoiled cushions and destroyed wine glasses will cost a fortune to replace. <br>' +
              '<div class="tex8px"><br></div><strong>300 dollars removed from Inventory!</strong> ',
          );
          s.cash -= 300;
          text('   ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          ' This party will go down in history as one of the craziest happenings in Redhaven ever. You don’t know if it was the loud cries up on the roof, the wrestling match on your yard or the peeing on the streets outside – or a combination of everything. <br>' +
            '<div class="tex8px"><br></div> Your <strong>Influence (-40)</strong> has decreased! ',
        );
        s.infgain -= 40;
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(' ');
        if (t.partyslaves >= 1) {
          text(' There was a really unpleasant scene between you and ');
          show(t.girl, '_girl');
          html(
            " at the end of tonight's feast. She had some ideas that you didn’t like, and ended up throwing a wine glass that shattered in a thousand pieces. A couple of slaps, curses and cries later, everything settled, but the scene will unfortunately leave a lasting mark in your relationship. <br>" +
              '<div class="tex8px"><br></div> Her <strong>Affection (-6)</strong> toward you has decreased!<br>' +
              '<strong>2 dollars removed from your Inventory!</strong> ',
          );
          s.cash -= 2;
          text(' ');
          if (s.party1slave === 1) {
            s.masterlove -= 6;
            s.scarefactor += 2;
            text(' ');
          } else {
            s.avIn_masterlove -= 6;
            s.avIn_scarefactor += 2;
            text(' ');
          }
          text(' ');
        } else {
          html(
            ' You didn’t know what caused it, but you ended up fighting another participant over something trivial. The two of you pushed each other, broke some wine glasses and made loud noises out on the yard. <br>' +
              '<div class="tex8px"><br></div>' +
              " Everything settled in the end and you hugged each other, but you'll still have to pay the consequences of your drunken behavior.  <br>" +
              '<div class="tex8px"><br></div>',
          );
          s.infgain -= 20;
          s.cash -= 20;
          s.masterhealth -= 8;
          html(
            ' Your <strong>Influence (-20)</strong> has decreased!<br><div class="red">Your <strong>' +
              'Health (-8)</strong> has decreased!</div><br><strong>20 dollars removed from Inventory!</strong> ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 4) {
        text(' ');
        if (t.girlids === 9 && t.will >= 30) {
          t.ok = true;
        }
        text(' ');
        if (t.girl2ids === 9 && t.will2 >= 30) {
          t.ok = true;
        }
        text(' ');
        if (s.outguests >= 1 && t.ok === true && t.nosex !== true) {
          text(' Of course! Your fiery Latina does it again. She runs away with ');
          show(s.name1, '$name1');
          text(' at one occasion and makes out with your guest in another room somewhere. You catch ');
          show(s.name1, '$name1');
          html(
            " with her lipstick all over his face and conclude that she's been cheating with another man. <br>" +
              '<div class="tex8px"><br></div> Sofia\'s <strong>WILLPOWER (+4)</strong> has increased! ',
          );
          if (s.girlid === 9) {
            s.willpower += 4;
          } else {
            s.avIn_willpower += 4;
          }
          text(' ');
        } else {
          html(
            " It's a deplorable mess – in every possible way. The party spirals into depravity half way through the show and you manage to anger several of your attendees that are either too high or too drunk to act respectfully. <br>" +
              '<div class="tex8px"><br></div>' +
              ' The failure will leave a lasting mark in your feelings toward yourself. <br><div class="tex8px">' +
              '<br></div> Your <strong>WILLPOWER (-1)</strong> has decreased! ',
          );
          s.masterwill -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll >= 5) {
        text(' ');
        if (s.action5 === true) {
          text(' The drugs are just too much. ');
          if (s.pfocus === 5) {
            text(
              'You get a really bad trip after scoring too much acid and stumble into the bathroom, beset by anxiety and panic attacks. You feel better after a couple of hours',
            );
            if (s.masterlove >= 60 && s.busy === 0) {
              text(', especially with the help of ');
              show(s.girlname, '$girlname');
              text(', who tends to your with sincere affection,');
              t.good = true;
            }
            text(' and can return to the living room just when people are about to retire.');
          } else {
            text(
              "After scoring two lines of bad cocaine, you get some serious panic attacks and migraines that'll leave a lasting phycological mark in your mind.",
            );
          }
          html('<br><div class="tex8px"><br></div>');
          t.down = -3;
          if (t.good === true) {
            t.down = -1;
          }
          s.masterwill += t.down;
          text(' Your ');
          el('strong', {}, () => {
            text('WILLPOWER (');
            show(t.down, '_down');
            text(')');
          });
          text(' has decreased! ');
        } else {
          text(
            ' The alcohol is just too much and your party quickly spirals out of control; brawls, loud cries and broken furniture leaves a noticeable hole in your economy, as well as in your social standing.  ',
          );
          t.do = random(60, 400);
          t.do2 = random(6, 60);
          html('<br><div class="tex8px"><br></div> Your ');
          el('strong', {}, () => {
            text('Influence (');
            show(t.do2, '_do2');
            text(')');
          });
          html(' has decreased!<br>');
          el('strong', {}, () => {
            show(t.do, '_do');
            text(' dollars removed from Inventory!');
          });
          text(' ');
          s.cash -= t.do;
          text(' ');
          s.infgain -= t.do2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.descroll === 1) {
        html(
          ' Your party eventually ebbs out and turns dull and quiet. Some attendants retire early and you get no positive feedback at all during the last couple of hours. <br>' +
            '<br> Damn! ',
        );
        if (t.budhere === true) {
          html('<br><br><strong>Bud:</strong> <em>You try too hard, bro. But I thought it was great!</em> ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          ' You did some loud jokes earlier that people didn’t really appreciate. Your clumsy behavior slowly kills the party and most attendees retire early.  <br>' +
            '<br>' +
            ' This will, unfortunately, also leave a mark in your social standing, when the word gets out tomorrow. Your ',
        );
        el('strong', {}, () => {
          text('Influence (-');
          show(s.guests, '$guests');
          text(')');
        });
        text(' has decreased! ');
        s.credit -= s.guests;
        text(' ');
        if (t.anselhere === true) {
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text("I guess it's just you and me left ");
            show(s.pcFirstName, '$pcFirstName');
            text(
              '. Wanna score some denaar and go find us some willing, or unwilling, girls? Hehe. I know this great hunting place!',
            );
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          " Maybe it's your choice of guests or your own inability to host a proper party. Anyway, nothing good comes out from tonight and you retire way earlier than you thought you would. <br>" +
            '<br> There are no negative long-term consequences, however. ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(' ');
        if (t.guys >= 3) {
          text(' There are some unpleasant scenes playing out between your guests, ');
          if (t.anselhere === true) {
            text('especially involving Ansel,');
          } else {
            text('involving one of your male guests in particular,');
          }
          html(
            ' and it effectively kills the party after an hour has passed. <br><br>' +
              ' It was completely out of your control, however, and you suffer no negative consequences except the bad ending.  ',
          );
        } else {
          html(
            ' A fight breaks out between two of the female attendants and the marred mood quickly kills the party after another hour has passed.  <br>' +
              '<br>' +
              ' It was completely out of your control, however, and you suffer no negative consequences except the bad ending. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll >= 5) {
        html(
          ' The party was alright, but nothing out of the ordinary, and it will not leave any lasting marks on your standing in Ikaanos. <br>' +
            '<br>',
        );
        if (t.ran <= 3) {
          html(
            'Unfortunately, some glass utensils broke during an aroused moment between your attendees. <br><br>' +
              '<strong>15 dollars removed from Inventory!</strong>  ',
          );
          s.cash -= 15;
          text(' ');
        }
        text(' ');
        if (t.ran === 4) {
          html(
            'You get at least some comfort after finding a golden dollar lying tucked between the cushions in your sofa. <br>' +
              '<br><strong>10 dollars added to Inventory!</strong>  ',
          );
          s.cash += 10;
          text(' ');
        }
        text(' ');
        if (t.ran >= 5) {
          html(
            ' Unfortunately, one of your cushions needs to be replaced after an inattentive guest spoiled it with his or her drink. <br>' +
              '<br><strong>5 dollars removed from Inventory!</strong>  ',
          );
          s.cash -= 5;
          text(' ');
        }
        text('  ');
      }
      text('  ');
      t.misroll = random(1, 10);
      text(' ');
      if (s.mctraitmis >= 100 && t.misroll <= 7 && t.guys >= 1) {
        html(
          '<br><br><strong>Misandrist Trait Effect!</strong><br>' +
            ' Sadly, the lingering tension between you and the other male attendants also erupts into open disputes on several occasions during the evening. <br>' +
            '<br>',
        );
        for (t.mis of values(s.npc)) {
          text(' ');
          if (t.mis.sex === 1 && t.mis.age >= 18 && t.mis.atparty === 1) {
            text(' ');
            show(t.mis.girlnames, '_mis.girlnames');
            html(' <strong>Affection (-5)</strong> toward you has decreased!<br>');
            t.mis.masterlove -= 5;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
  }
}
