// Migrated from Twine passage "OrgEngine" (tags: nobr).
import { either, el, hovertip, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'OrgEngine', tags: ['nobr'] };

export default function p_OrgEngine() {
  t.randesc = random(1, 3);
  t.rannymf = random(1, 5);
  t.ran1 = random(1, 4);
  t.ran10 = random(1, 10);
  t.inorgengine = true;
  t.likesadistcap = 20;
  t.likesadistinc = 1;
  t.affcap = 60;
  t.incaff = 1;
  if (t.pussyorg === true) {
    text(' ');
    t.arousalcap = 10;
    text('  ');
    if (t.npc.likepussy >= 60) {
      t.arousalcap = 9;
    }
    text(' ');
    t.sexxp = t.npc.pussyxp;
    text(' ');
    t.inclikepussy = 1;
    text(' ');
  }
  if (t.analorg === true) {
    text(' ');
    t.arousalcap = 11;
    text(' ');
    if (t.npc.likeanal >= 60) {
      t.arousalcap = 10;
    }
    text(' ');
    if (t.npc.traitanal >= 51) {
      t.arousalcap = 9;
    }
    text(' ');
    t.sexxp = t.npc.analxp;
    text(' ');
    t.likesadistcap += 5;
    text('  ');
    if (t.bondsex === true) {
      t.incaff += 1;
    }
    text(' ');
    t.inclikeanal = 1;
    text(' ');
  }
  if (t.oralorg === true) {
    text(' ');
    t.arousalcap = 11;
    text(' ');
    if (t.npc.likeoral >= 60) {
      t.arousalcap = 10;
    }
    text(' ');
    if (t.bondsex === true) {
      t.arousalcap = 16;
    }
    text(' ');
    t.inclikeoral = 1;
    text(' ');
  }
  if (t.npc.traitkali >= 100) {
    text(' ');
    t.arousalcap = 18;
    text(' ');
  }
  if (
    t.bondorg === true &&
    t.whiporg !== true &&
    (s.groping === 1 || s.groping === 2 || s.adildoing >= 1 || s.dildoing >= 1 || s.hooking === 1)
  ) {
    text(' ');
    t.arousalcap = 12;
    text(' ');
    if (t.npc.likesadist >= 60) {
      t.arousalcap = 11;
    }
    text(' ');
    if (t.npc.traitvanilla >= 1) {
      t.arousalcap = 14;
    }
    text(' ');
    t.likesadistcap += 15;
    text(' ');
    if (t.npc.pain >= 6 && t.npc.traitpain >= 75) {
      t.arousalcap = 9;
    }
    text(' ');
    t.bonddev = true;
    text('  ');
  }
  if (t.whiporg === true) {
    text(' ');
    t.arousalcap = 14;
    text(' ');
    if (t.npc.likeoral >= 60) {
      t.arousalcap = 11;
    }
    text(' ');
    if (t.npc.traitvanilla >= 1) {
      t.arousalcap = 14;
    }
    text(' ');
    t.likesadistcap += 15;
    text(' ');
    t.bonddev = true;
    text('  ');
  }
  if (t.lickorg === true) {
    text(' ');
    t.arousalcap = 13;
    text(' ');
    if (t.npc.traitanalfix >= 51) {
      t.arousalcap = 15;
    }
    text(' ');
    t.likesadistcap += 8;
    text(' ');
  }
  if (s.actway === 1) {
    t.likesadistcap = 0;
  }
  if (s.actway === 2) {
    t.likesadistcap = random(0, 8);
  }
  if (s.actway >= 3) {
    t.likesadistcap += random(5, 25);
    t.likesadistinc += either(0, 0, 1);
  }
  if (t.npc.orgtoday >= 1) {
    text(' ');
    t.arousalcap += t.npc.orgtoday;
    text(' ');
    if (t.npc.orgtoday >= 3 && s.arousal >= 16) {
      text(' ');
      s.arousal -= either(0, 1, 1);
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitpure >= 51 && t.likesadistcap >= 20) {
    t.likesadistcap -= random(0, 12);
  }
  if (t.bondsex === true || t.bonddev === true) {
    text(' ');
    if (s.bondskill >= 40) {
      text(' ');
      t.likesadistcap += s.bondskill / 5;
      text(' ');
    }
    text(' ');
    t.likesadistcap = Math.round(t.likesadistcap);
    text(' ');
    t.likesadistcap += random(0, 20);
    text(' ');
    if (t.npc.arousal >= 15) {
      text(' ');
      t.likesadistcap += 15;
      text(' ');
      t.likesadistinc += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.arousal >= 18) {
      text(' ');
      t.likesadistcap += 10;
      text(' ');
      t.likesadistinc += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.traitpure >= 51 && t.likesadistcap >= 30) {
      t.likesadistcap -= random(0, 5);
    }
    text('  ');
    if (
      t.likesadistcap > 100 &&
      t.npc.traitsmr === undefined &&
      (t.npc.traitkali === undefined || t.npc.traitkali <= 99)
    ) {
      t.likesadistcap = 100;
    }
    text('  ');
    if (t.likesadistcap > 130 && t.npc.traitkali >= 100) {
      t.likesadistcap = 130;
    }
    text('  ');
    if (t.likesadistcap > 150 && t.npc.traitsmr >= 1) {
      t.likesadistcap = 150;
    }
    text(' ');
  }
  if (t.npc.orgden >= 1) {
    text(' ');
    t.orgrest = 1;
    text('  ');
    if (t.npc.respect >= 5) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.npc.willpower >= 60) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.npc.discipline <= 19) {
      t.orgrest -= 1;
    }
    text(' ');
    if (t.npc.discipline >= 60) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.npc.discipline >= 90) {
      t.orgrest += 2;
    }
    text(' ');
    if (t.npc.discipline >= 120) {
      t.orgrest += 3;
    }
    text(' ');
    if (t.npc.likesadist >= 40) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.npc.likesadist >= 80) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.bondsex === true) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.npc.tempstamina <= 19) {
      t.orgrest -= 1;
    }
    text(' ');
    if (t.npc.tempstamina >= 60) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.npc.age <= 21) {
      t.orgrest -= 1;
    }
    text(' ');
    if (t.npc.age >= 30) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.npc.age >= 35) {
      t.orgrest += 1;
    }
    text(' ');
    if (t.pussyorg === true) {
      text(' ');
      if (t.npc.likepussy <= 19) {
        t.orgrest += 2;
      }
      text(' ');
      if (t.npc.likepussy <= 29) {
        t.orgrest += 1;
      }
      text(' ');
      if (t.npc.pussyxp >= 60) {
        t.orgrest += 1;
      }
      text(' ');
      if (t.npc.pussyxp >= 90) {
        t.orgrest += 1;
      }
      text(' ');
      if (t.npc.pussyxp >= 120) {
        t.orgrest += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.masterlove <= 59 && t.npc.willpower >= 10) {
      text(' ');
      t.orgrest -= 3;
      text(' ');
    }
    text('  ');
    t.orgrest -= either(0, 0, 0, 1, 1, 2, 2, 3, 4);
    text('   ');
    if (t.orgrest >= 1) {
      t.arousalcap += t.orgrest;
    }
    text(' ');
  }
  if (s.arousal >= t.arousalcap) {
    t.orggo = true;
  }
  if (t.npc.traitpain >= 75 && t.npc.pain <= 5 && t.ran10 >= 2) {
    text(' ');
    delete t.orggo;
    text(' ');
    if (s.arousal >= 18) {
      s.arousal -= either(0, 1, 2);
    }
    text(' ');
  }
  if (t.orggo === true) {
    s.callorgasm = true;
    if (t.pussyorg === true || t.analorg === true) {
      text(' ');
      t.mcfuck = 0;
      text(' ');
      if (s.fuckskill >= 70 && s.chance >= 1) {
        text(' ');
        s.arousal += 1;
        text(' ');
        t.mcfuck += 1;
        text(' ');
      }
      text(' ');
      if (s.fuckskill >= 90) {
        text(' ');
        s.arousal += 1;
        text(' ');
        t.mcfuck += 1;
        text(' ');
      }
      text(' ');
      if (s.fuckskill >= 120) {
        text(' ');
        s.arousal += 1;
        text(' ');
        t.mcfuck += 1;
        text(' ');
      }
      text(' ');
    }
    if (s.arousal >= 25) {
      text(' ');
      t.callorg = 'Legendary';
      text(' ');
      t.incaff += 2;
      text(' ');
    } else if (s.arousal >= 20) {
      text(' ');
      t.callorg = 'Massive';
      text(' ');
      t.incaff += 1;
      text(' ');
    } else if (s.arousal >= 18) {
      text(' ');
      t.callorg = 'Powerful';
      text(' ');
      t.incaff += 1;
      text(' ');
    } else if (s.arousal >= 16) {
      text(' ');
      t.callorg = 'Intense';
      text(' ');
      t.incaff += random(0, 1);
      text(' ');
    } else if (s.arousal >= 12) {
      text(' ');
      t.callorg = 'Strong';
      text(' ');
    } else {
      text(' ');
      t.callorg = 'Normal';
      text(' ');
    }
    html('<br><br>');
    hovertip(
      () => {
        html(' <strong>Arousal:</strong> ');
        show(s.arousal, '$arousal');
        html('.<br><strong>Corruption cap:</strong> ');
        show(t.likesadistcap, '_likesadistcap');
        html('.<br><strong>Corruption inc:</strong> ');
        show(t.likesadistinc, '_likesadistinc');
        html('.<br>');
        el('strong', {}, () => {
          show(s.girlnames, '$girlnames');
          text(' Corruption:');
        });
        text(' ');
        show(s.likesadist, '$likesadist');
        if (t.likesadistcap < s.likesadist) {
          text(' (failed inc)');
        }
        html('.<br><strong>Action for orgasm:</strong> ');
        if (s.actway === 1) {
          text('Careful.');
        } else if (s.actway === 2) {
          text('Normal.');
        } else if (s.actway === 3) {
          text('Hard!');
        } else {
          text('not defined.');
        }
        html('<br><strong>MC skill arousal bonus:</strong> +');
        if (t.mcfuck === undefined) {
          text('0');
        } else {
          show(t.mcfuck, '_mcfuck');
        }
        html('.<br>');
      },
      () => {
        text(' ');
        if (s.arousal >= 25) {
          el('div', { class: 'purple' }, () => {
            text('ORGASM THRESHOLD REACHED (');
            show(t.callorg, '_callorg');
            text(')!');
          });
        } else {
          el('div', { class: 'green' }, () => {
            text('ORGASM THRESHOLD REACHED (');
            show(t.callorg, '_callorg');
            text(')!');
          });
        }
        text(' ');
      },
    );
    html('<br>');
    if (t.pussyorg === true) {
      text('  ');
      if (s.arousal >= 13) {
        t.inclikepussy += 1;
      }
      text(' ');
      if (s.arousal >= 20) {
        t.inclikepussy += 1;
      }
      text(' ');
      if (s.arousal >= 25) {
        t.inclikepussy += 1;
      }
      text(' ');
      if (s.arousal >= t.arousalcap) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.randesc === 1) {
            text(' Suddenly, ');
            show(s.girlname, '$girlname');
            text(
              ' lets out a loud cry as ecstatic shivers surge through her body. You can feel her pussy pulling together around your',
            );
            if (s.cock >= 3) {
              text(' massive');
            }
            text(' shaft in a delightful cramping sensation.  ');
          } else if (t.randesc === 2) {
            text(' Suddenly, you notice how ');
            show(s.girlnames, '$girlnames');
            text(' pussy starts to convulsing and cramping around your');
            if (s.cock >= 3) {
              text(' massive');
            }
            text(' shaft. ');
            if (s.cock >= 3 && s.body <= 2) {
              text('The combination of your huge manhood and ');
              show(s.girlnames, '$girlnames');
              text(' petite body makes it feel almost like a rubber band tightly clasping your cock.');
            }
            text(
              ' After a short moment, she screams out loud as the jolt of perverted energy rides through her body.  ',
            );
          } else if (t.randesc === 3) {
            text(' ');
            show(s.girlname, '$girlname');
            text(' is suddenly overcome by a ');
            if (t.npc.arousal >= 13) {
              text('powerful');
            } else {
              text('strong');
            }
            text(' burst of energy and screams out loud as the flurry of sensations flow through her ');
            if (t.npc.body <= 2) {
              text('petite');
            }
            text(' body. ');
          }
          text(' ');
        });
        text('  ');
        if (s.likepussy >= 100 && s.likepussy <= 119 && s.arousal >= 18) {
          html('<br><br> Her <strong>Disposition (+1)</strong> toward vaginal sex has increased! ');
          s.likepussy += 1;
          text(' ');
        }
        text(' ');
        if (s.likepussy <= 99 && t.inclikepussy >= 1) {
          html('<br><br> Her ');
          el('strong', {}, () => {
            text('Disposition (+');
            show(t.inclikepussy, '_inclikepussy');
            text(')');
          });
          text(' toward vaginal sex has increased! ');
          s.likepussy += t.inclikepussy;
          text(' ');
        }
        text(' ');
        if (t.npc.lesbian >= 41 && t.ran10 <= 2 && t.npc.masterlove >= 60) {
          html('<br><br> Her <strong>Lesbian devotion (-1)</strong> has decreased! ');
          t.npc.lesbian -= 1;
          text(' ');
        }
        text(' ');
        if (s.girlid === 201 && s.av_int <= 119 && s.descroll4 === 1 && s.masterlove >= 40) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>INTELLIGENCE (+1)</strong> has increased due to a mysterious, mental discharge! ');
          s.av_int += 1;
          text(' ');
        }
        text(' ');
        if (s.traitnymfo <= 99 && s.fuckskill >= 80 && t.rannymf === 1) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' heavenly experience has increased her <strong>Nymphomaniac Trait value (+1)</strong>! ');
          s.traitnymfo += 1;
          text(' ');
        }
        text(' ');
        if (s.actway === 3 && t.ran1 <= 1 && s.traitvanilla >= 1) {
          html('<br><br> Your rough act has decreased ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Vanilla Trait value (-1)</strong>! ');
          s.traitvanilla -= 1;
          text(' ');
        }
        text(' ');
        s.likepussy += 1;
        text(' ');
        s.sexfeel += 3;
        text(' ');
        if (s.actway === 3 && s.likesadist <= 29) {
          s.likesadist += 1;
        }
        text(' ');
        if (s.afraid >= 3 && t.ran1 <= 2) {
          s.afraid -= 1;
        }
        text(' ');
        if (s.traitperv >= 51) {
          s.happiness += 1;
          text(' ');
          if (s.scarefactor >= 1) {
            s.scarefactor -= 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.analorg === true) {
      text('  ');
      if (s.arousal >= 14) {
        t.inclikeanal += 1;
      }
      text(' ');
      if (s.arousal >= 22) {
        t.inclikeanal += 1;
      }
      text(' ');
      if (s.arousal >= 25) {
        t.inclikeanal += 1;
      }
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.randesc === 1) {
          text(' ');
          if (t.bondsex === true) {
            text(' The helpless body of ');
            show(s.girlname, '$girlname');
            text(
              ' suddenly turns limp and hangs from the ropes like a sack of shivering, sweat-covered flesh. She moans from delight as the sensations of pure ecstasy run through her. The only thing that is still moving is her convulsing butthole as it pulls your shaft in a series of ecstatic cramps.  ',
            );
          } else {
            text(' Suddenly, ');
            show(s.girlname, '$girlname');
            text(
              " burst out in a loud scream as she's overcome by a strong emotion of pure, perverted satisfaction. You can feel her sphincter pulling together in delicious cramps as it tightens around your shaft. ",
            );
          }
          text(' ');
        } else if (t.randesc === 2) {
          text(' ');
          if (t.bondsex === true) {
            text(' Suddenly, ');
            show(s.girlname, '$girlname');
            text(
              ' grabs the ropes holding her to the rack and bursts out in a loud scream. You can feel her sphincter pulling together in delicious cramps as it tightens around your shaft.  ',
            );
          } else {
            text(" Suddently, you're able to feel how ");
            show(s.girlnames, '$girlnames');
            text(' convulsing pussy causes her ');
            if (t.npc.analxp <= 39) {
              text('tight');
            }
            text(
              ' butthole to constrict in a series of delightful spasms. She moans out loud as the orgasm rides through her ',
            );
            if (t.npc.body <= 2) {
              text('petite');
            }
            text(' body, which turns limp for a couple of seconds until the sensation dissipates. ');
          }
          text(' ');
        } else if (t.randesc === 3) {
          text(' ');
          if (t.bondsex === true) {
            text(' ');
            show(s.girlnames, '$girlnames');
            text(
              ' helpless body suddenly stiffens as a violent wave of blissful shivers tears through her, overwhelming her for several long seconds. Every sensation seems to converge in her trembling butthole as it clutches at your shaft, spasming in a series of desperate, pleasurable cramps. A moment later, she grabs the ropes holding her to the rack before a raw, primal scream rips from her throat - loud enough to be heard upstairs. ',
            );
          } else {
            text(' ');
            show(s.girlname, '$girlname');
            text(' is suddenly snapped away by a series of delightful cramps that constrict her ');
            if (t.npc.analxp <= 39) {
              text('tight');
            }
            text(
              ' butthole around your shaft. Soft moans of pleasure escape her lips as the sensation flows through her body for a couple of seconds',
            );
            if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 3) {
              text(
                " - a sensation she tries to hide, as she obviously doesn't want to show you she's enjoying herself.",
              );
            } else {
              text(' before turning her head, giving you a satisfied smile.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.gagged === true) {
          text(' Mmppphf...! ');
        } else {
          text(' ');
          if (t.ran10 === 1) {
            text('Mmmh... Oh... Gods....');
          }
          text(' ');
          if (t.ran10 === 2) {
            text('Oooh.... Yes....!');
          }
          text(' ');
          if (t.ran10 === 3) {
            text('Awww!! Yes!');
          }
          text(' ');
          if (t.ran10 === 4) {
            text('Oooh.... ');
            if (t.npc.traitrel <= 3) {
              text('By the Moons');
            } else if (t.npc.traitrel === 4) {
              text("Odin's grace");
            } else if (t.npc.traitrel === 5) {
              text('Jesus Christ');
            } else if (t.npc.traitrel === 6) {
              text('By the Eye');
            } else if (t.npc.traitrel === 8) {
              text('Merciful heavens');
            } else {
              text('By all that is sacred');
            }
            text('... Yes...');
          }
          text(' ');
          if (t.ran10 === 5) {
            text('(Continued moans of pleasure)...');
          }
          text(' ');
          if (t.ran10 === 6) {
            if (t.npc.masterlove <= 9 || t.npc.scarefactor >= 4 || t.npc.hate >= 5) {
              text("I... hate... you... Ooh.... Gods... That's so nice...");
            } else {
              text('Fuck! Yes! Oh... Mmmh...');
            }
          }
          text(' ');
          if (t.ran10 === 7) {
            if (t.npc.masterlove <= 9 || t.npc.scarefactor >= 4 || t.npc.hate >= 5) {
              text("(Conflicting emotions)... Damn... You're so... mean.... Why... Oh... Yes...");
            } else {
              text('Yes... Please... Fuck me again... So... wonderful...');
            }
          }
          text(' ');
          if (t.ran10 === 8) {
            if (t.npc.masterlove <= 9 || t.npc.scarefactor >= 4 || t.npc.hate >= 5) {
              text('You... Bastard... Why are you doing this to me... Mmmh... I love it...');
            } else {
              text("Oooh... Yes... You're so... so good...");
            }
          }
          text(' ');
          if (t.ran10 >= 9) {
            text('Oooooh.... Yes...!');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
      if (s.likeanal >= 100 && s.likeanal <= 119 && s.arousal >= 18) {
        html('<br><br> Her <strong>Disposition (+1)</strong> toward anal sex has increased! ');
        s.likeanal += 1;
        text(' ');
      }
      text(' ');
      if (s.likeanal <= 99 && t.inclikeanal >= 1) {
        html('<br><br> Her ');
        el('strong', {}, () => {
          text('Disposition (+');
          show(t.inclikeanal, '_inclikeanal');
          text(')');
        });
        text(' toward anal sex has increased! ');
        s.likeanal += t.inclikeanal;
        text(' ');
      }
      text(' ');
      if (s.actway === 3 && t.ran <= 1 && s.traitvanilla >= 1) {
        html('<br><br> Your rough act has decreased ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Vanilla Trait value (-1)</strong>! ');
        s.traitvanilla -= 1;
        text(' ');
      }
      text(' ');
      if (t.npc.traitvestal >= 1 && t.npc.traitanal <= 99) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Anal Fixation Trait value (+1)</strong> has increased! ');
        t.npc.traitanal += 1;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.oralorg === true) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.randesc === 1) {
          text(' ');
          if (t.bondsex === true) {
            text(' Suddenly, ');
            show(s.girlname, '$girlname');
            text(' snaps her knees together and pulls the ropes as a fierce surge of ecstasy rushes through her ');
            if (s.body <= 2) {
              text('petite');
            }
            text(
              " body. The sensation travels straight into the frantic tongue that's wrapped around your shaft, twitching and spasming in response to the overwhelming pleasure coursing through every fibre of her being. ",
            );
          } else {
            text(' Suddenly, ');
            show(s.girlname, '$girlname');
            text(
              " burst out in a scream as she's overwhelmed by an orgasm! The girl's touching herself intensively and you feel waves of arousal in her mouth as it clamps frantically around your shaft. ",
            );
          }
          text(' ');
        } else if (t.randesc === 2) {
          text(' ');
          if (t.bondsex === true) {
            text(' You can feel it coming a couple of seconds before ');
            show(s.girlname, '$girlname');
            text(
              " explodes in a series of delightful cramps that surge through her body. The girl's tongue moves submissively up and down the underside of your shaft as she grabs the ropes holding her, a sensation that lasts for almost a minute. ",
            );
          } else {
            text(' You notice it a second before she utters a delightful cry - ');
            show(s.girlnames, '$girlnames');
            text(
              ' cramping mouth, wrapped tightly around your shaft, signaling a pending climax that suddenly explodes inside her ',
            );
            if (s.body <= 2) {
              text('small');
            }
            text(
              " body while she's frantically working her pussy with her hand. The girl's eyes continue to flicker for several seconds as the emotions settle in her abdomen before eventually fading away. ",
            );
          }
          text(' ');
        } else if (t.randesc === 3) {
          text(' ');
          if (t.bondsex === true) {
            text(
              ' The kneeling, helpless girl suddenly launches forward and accidentally deepthroats your shaft as a series of ecstatic shivers run through her body. She allows herself to be gagged, not caring about the lack of oxygen, stuck in a heavenly state as the sensation ripples through her for what feels like an eternity. ',
            );
            t.deepx = true;
            text(' ');
          } else {
            text(' ');
            show(s.girlname, '$girlname');
            text(' suddently stops and utters a loud, delightful cry as waves of sexual ecstasy run through her ');
            if (s.age <= 21) {
              text('young');
            }
            text(
              " body. The girl's eyes continue to flicker as the sensation slowly settles in her abdomen, enabling her to continue the blowjob. ",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran10 === 1) {
          text('Mmppphf...');
        }
        text(' ');
        if (t.ran10 === 2) {
          text('(Slurping sounds) Ooh... Yes...');
        }
        text(' ');
        if (t.ran10 === 3) {
          text('(Faint mumblings)...');
        }
        text(' ');
        if (t.ran10 === 4) {
          text('(Slurping) Mmpph... Mmmh...');
        }
        text(' ');
        if (t.ran10 === 5) {
          text("I'm... totally... blown away...");
        }
        text(' ');
        if (t.ran10 === 6) {
          text('Oh Gods... (Continues slurping)');
        }
        text(' ');
        if (t.ran10 === 7) {
          text('(Slurps)...');
        }
        text(' ');
        if (t.ran10 === 8) {
          text('(Slurping moans)...');
        }
        text(' ');
        if (t.ran10 >= 9) {
          text('Ooh... Gods...');
        }
        text(' ');
      });
      text(' ');
      if (s.likeoral <= 99 && t.inclikeoral >= 1) {
        html('<br><br> Her ');
        el('strong', {}, () => {
          text('Disposition (+');
          show(t.inclikeoral, '_inclikeoral');
          text(')');
        });
        text(' toward oral sex has increased! ');
        s.likeoral += t.inclikeoral;
        text(' ');
      }
      text('  ');
      t.ranoo = random(1, 8);
      text(' ');
      if (s.oralxp >= 60) {
        t.ranoo -= 1;
      }
      text(' ');
      if (s.oralxp >= 80 && s.traitoralfix <= 20) {
        t.ranoo -= 1;
      }
      text(' ');
      if (t.ranoo <= 1 && s.traitoralfix <= 99) {
        html('<br><br>');
        s.traitoralfix += 1;
        show(s.girlname, '$girlname');
        html("'s <strong>Oral Fixation Trait Value (+1)</strong> has increased! ");
      }
      text(' ');
    }
    text('   ');
    if (t.bondorg === true) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.randesc === 1) {
          text(' Suddenly, ');
          show(s.girlname, '$girlname');
          text(' bends her ');
          if (s.body <= 2) {
            text('petite');
          }
          text(
            " body backwards and screams out loud as a strong sensation of delight burns through every fibre of her being. She's tugging frantically at the ropes and her hips continue to shiver for almost a minute before the feeling fades away.  ",
          );
        } else if (t.randesc === 2) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' suddently pulls the ropes and claps her legs together, moaning out loud as the ecstatic shivers ripple through her body. ',
          );
        } else if (t.randesc === 3) {
          text(' A surge or perverted ecstasy suddenly runs through ');
          show(s.girlnames, '$girlnames');
          text(
            " body, engulfing her completely in a helpless dance. It looks like she's a puppeter's doll, dangling from the ropes that bind her to the rack.  ",
          );
        }
        text(' ');
      });
      text(' ');
      if (t.npc.traitpure >= 75 && t.ran10 >= 7 && t.npc.willpower >= 1) {
        html('<br><br><strong>Pure Trait Effect!</strong><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.whiporg === true) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.randesc === 1) {
          text(' Your strike lands just in the right spot, sending shivers up ');
          show(s.girlnames, '$girlnames');
          text(' pussy lips, causing a huge surge of delight that ripples through her ');
          if (t.npc.tempstamina <= 19) {
            text('exhausted');
          }
          text(' body. ');
        } else if (t.randesc === 2) {
          text(' The angle of your strike was just perfect, hitting ');
          show(s.girlnames, '$girlnames');
          text(' ');
          if (s.body <= 2) {
            text('small');
          }
          text(' buttocks in a way that causes ripples of sexual energy to surge through her body. ');
        } else if (t.randesc === 3) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            " screams out loud as she's completely overwhelmed by a surge of perverted energy, which more or less forces her to climax right there, hanging helplessly from the rack. ",
          );
        }
        text(' ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (t.ran10 === 1) {
            text('Mmpphf...');
          }
          text(' ');
          if (t.ran10 === 2) {
            text('Oh.. G...');
          }
          text(' ');
          if (t.ran10 === 3) {
            text('(Muffled moans)...');
          }
          text(' ');
          if (t.ran10 === 4) {
            text('(Bites down on the gag and moans loudly)...');
          }
          text(' ');
          if (t.ran10 === 5) {
            text('Ouuughh...');
          }
          text(' ');
          if (t.ran10 === 6) {
            text('Hmmmfpph!');
          }
          text(' ');
          if (t.ran10 === 7) {
            text('(Muffled shrieks)...');
          }
          text(' ');
          if (t.ran10 === 8) {
            text('(Moans loudly)...');
          }
          text(' ');
          if (t.ran10 >= 9) {
            text('Ooooow... Y....');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran10 === 1) {
            text('Oohh... Gods....');
          }
          text(' ');
          if (t.ran10 === 2) {
            text('Ooooow... yes...!');
          }
          text(' ');
          if (t.ran10 === 3) {
            text('(Muffled moans)...');
          }
          text(' ');
          if (t.ran10 === 4) {
            text("Awww! Yes... That's... it...");
          }
          text(' ');
          if (t.ran10 === 5) {
            text('Oooooh! Yes...');
          }
          text(' ');
          if (t.ran10 === 6) {
            text('Fuuuuck... Yes...!');
          }
          text(' ');
          if (t.ran10 === 7) {
            text('Oooh... Gods... Save me... Yes...!');
          }
          text(' ');
          if (t.ran10 === 8) {
            text('Ooooouch.... Yes...!');
          }
          text(' ');
          if (t.ran10 >= 9) {
            text('OUCH! Oh, my Gods... Yes... Mmmh...');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (t.npc.traitsub >= 50 && t.ran10 <= 3 && t.npc.willpower >= 1) {
        html('<br><br><strong>Submissive Trait Effect!</strong><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
      if (t.npc.traitpure >= 75 && t.ran10 >= 7 && t.npc.willpower >= 1) {
        html('<br><br><strong>Pure Trait Effect!</strong><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.lickorg === true) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.randesc === 1) {
          text(' Your tongue works wonders. ');
          show(s.girlname, '$girlname');
          text(
            ' grabs your head and lets out a loud moan, her pussy trembling as wave after wave of pleasure courses through her body. ',
          );
        } else if (t.randesc === 2) {
          text(' A shudder suddenly runs through ');
          show(s.girlname, '$girlname');
          text("'s body. She grips your head tightly and crawls together as a helpless moan escapes her lips. ");
        } else if (t.randesc === 3) {
          text(' Unable to hold back any longer, ');
          show(s.girlname, '$girlname');
          text(
            " pulls your face closer and bury it between her pussy lips. You're able to feel how the girl's entire body trembles, overwhelmed by the intense sensations coursing through her. ",
          );
        }
        text(' ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran10 === 1) {
          text('Oohh... Gods!.');
        }
        text(' ');
        if (t.ran10 === 2) {
          text('By... the Moons...');
        }
        text(' ');
        if (t.ran10 === 3) {
          text('(Muffled moans)...');
        }
        text(' ');
        if (t.ran10 === 4) {
          text("Awww! Yes... That's... it...");
        }
        text(' ');
        if (t.ran10 === 5) {
          text('Oooooh! Yes!');
        }
        text(' ');
        if (t.ran10 === 6) {
          text("Fuuuuck... You're so good..!");
        }
        text(' ');
        if (t.ran10 === 7) {
          text('OOOOW!!! YES!');
        }
        text(' ');
        if (t.ran10 === 8) {
          text("MMmh... Don't stop licking it... Oh... Yes!");
        }
        text(' ');
        if (t.ran10 >= 9) {
          text('Oh DEAR... Yes... Mmmh...');
        }
        text(' ');
      });
      text(' ');
      if (t.npc.traitpure >= 75 && t.ran10 >= 7) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Pure Trait Value (-1)</strong> has decreased! ');
        t.npc.traitpure -= 1;
        text(' ');
      }
      text(' ');
    }
    text('    ');
    if (s.masterlove <= t.affcap && t.incaff >= 1) {
      html('<br><br> Her ');
      el('strong', {}, () => {
        text('Affection (+');
        show(t.incaff, '_incaff');
        text(')');
      });
      text(' toward you has increased! ');
      s.masterlove += t.incaff;
      text(' ');
      t.blockaff = true;
      text(' ');
    }
    text('  ');
    if (
      s.masterlove >= 60 &&
      s.masterlove <= 110 &&
      t.incaff >= 2 &&
      s.arousal >= 20 &&
      t.blockaff !== true &&
      s.fuckskill >= 100
    ) {
      html('<br><br>');
      t.incaff -= 1;
      text(' Her ');
      el('strong', {}, () => {
        text('Affection (+');
        show(t.incaff, '_incaff');
        text(')');
      });
      text(' toward you has increased! ');
      s.masterlove += t.incaff;
      text(' ');
    }
    text('  ');
    if (s.likesadist < t.likesadistcap && t.likesadistinc >= 1) {
      html('<br><br> Her ');
      el('strong', {}, () => {
        text('Corruption (+');
        show(t.likesadistinc, '_likesadistinc');
        text(')');
      });
      text(' has increased! ');
      s.likesadist += t.likesadistinc;
      text(' ');
    }
    text(' ');
    if (t.deepx === true && t.npc.deepxp <= 99) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Deepthroat skill (+1)</strong> has increased! ');
      t.npc.deepxp += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.hate >= 2 && s.arousal >= 20 && s.fuckskill >= 100 && t.ran10 <= 5) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Hate (-1)</strong> has decreased! ');
      t.npc.hate -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.traitkali >= 100 && t.ran10 <= 2 && t.npc.taint >= 1) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Taint (-1)</strong> has decreased! ');
      t.npc.taint -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.scarefactor >= 1 && s.arousal >= 13 && t.ran10 >= 6) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Anger (-1)</strong> has decreased! ');
      t.npc.scarefactor -= 1;
      text(' ');
      s.scarefactor -= 1;
      text(' ');
    }
    text(' ');
    if (
      t.npc.willpower >= 1 &&
      s.arousal >= 15 &&
      s.actway >= 3 &&
      t.bondsex === true &&
      s.humiliation >= 3 &&
      (t.ran10 === 2 || t.ran10 === 9)
    ) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
      t.npc.willpower -= 1;
      text(' ');
      s.willpower -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.traitrhea <= 99) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Sinbearer Trait Value (+1)</strong> has increased! ');
      t.npc.traitrhea += 1;
      text(' ');
    }
    text(' ');
    if (t.bondsex === true) {
      text(' ');
      t.ranny = random(1, 90);
      text(' ');
      if (s.clamped === true) {
        t.ranny -= 2;
      }
      text(' ');
      if (s.gagged === true) {
        t.ranny -= 2;
      }
      text(' ');
      if (s.analhook === true) {
        t.ranny -= 2;
      }
      text(' ');
      if (t.ranny <= 6 && s.traitperv <= 99) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Perverted Trait Value (+1)</strong> has increased! ');
        s.traitperv += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.bondsex === true && s.traitfem >= 1 && t.ran10 >= 8) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Feminist Trait value (-1)</strong> has decreased! ');
      s.traitfem -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.traitpure >= 51 && t.ran10 <= 2 && (t.bondsex === true || s.actway === 3 || t.bonddev === true)) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Pure Trait value (-1)</strong> has decreased! ');
      t.npc.traitpure -= 1;
      text(' ');
    }
    text(' ');
    if (t.bondsex === true && s.traitvanilla >= 1 && t.ran10 <= 2 && (t.pussyorg === true || t.analorg === true)) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Vanilla Trait value (-1)</strong> has decreased! ');
      s.traitvanilla -= 1;
      text(' ');
    }
    text(' ');
    if (s.plimp[5] >= 1 && s.traitvanilla >= 1 && (t.pussyorg === true || t.analorg === true)) {
      html('<br><br><strong>Touch of Adonis effect!</strong><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Vanilla Trait value (-1)</strong> has decreased! ');
      s.traitvanilla -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.traitanal >= 51 && t.analorg === true) {
      html('<br><br><strong>Anal Fixation Trait Effect!</strong><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Happiness (+1)</strong> ');
      if (t.npc.masterlove <= 74) {
        html('and <strong>Affection (+1)</strong> toward you have');
        s.masterlove += 1;
      } else {
        text('has');
      }
      text(' increased! ');
      s.happiness += 1;
      text(' ');
    }
    text(' ');
    if (s.traitnymfo >= 51 && (t.analorg === true || t.pussyorg === true)) {
      html('<br><br><strong>Nymphomaniac Trait Effect!</strong><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong> toward you have increased! ');
      s.happiness += 1;
      s.masterlove += 1;
      text(' ');
    }
    text(' ');
    if (
      s.cock >= 3 &&
      t.ran10 >= 5 &&
      s.willpower >= 1 &&
      t.bondsex === true &&
      (t.pussyorg === true || t.analorg === true)
    ) {
      html('<br><br><strong>Huge Cock Effect!</strong><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
      s.willpower -= 1;
      text(' ');
    }
    text('  ');
    if (t.bondorg === true || t.whiporg === true) {
      text(' ');
      t.kalic = t.ran1;
      text(' ');
    } else {
      text(' ');
      t.kalic = 0;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 25 && t.kalic <= 2 && s.kalioff !== 1) {
      text(' ');
      if (t.npc.traitkali !== 100) {
        html('<br><br>');
        if (t.npc.traitkali === undefined) {
          t.npc.traitkali = 0;
        }
        t.npc.traitkali += 1;
        html(" Her <strong>Siren's Touch Trait (+1)</strong> has increased! ");
      }
      text(' ');
    }
    text(' ');
    if (s.happiness <= 74) {
      s.happiness += 1;
    }
    text(' ');
    s.arousal = 3;
    text('   ');
    if (t.npc.orgtoday === undefined) {
      t.npc.orgtoday = 0;
    }
    text(' ');
    if (t.npc.orgtot === undefined) {
      t.npc.orgtot = 0;
    }
    text(' ');
    t.npc.orgtoday += 1;
    text(' ');
    t.npc.orgtot += 1;
    text('  ');
  }
}
