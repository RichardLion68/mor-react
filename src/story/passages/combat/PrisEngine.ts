// Migrated from Twine passage "PrisEngine" (tags: nobr).
import { el, html, include, random, s, show, t, text, values } from '../../api';

export const meta = { name: 'PrisEngine', tags: ['nobr'] };

export default function p_PrisEngine() {
  t.strength = true;
  t.ran1 = random(1, 3);
  t.strug = random(4, 15);
  t.guards = 0;
  include('DiceRolls');
  text(' ');
  t.chance = s.masterstrength;
  text(' ');
  if (s.melee >= 70) {
    t.chance += 10;
  }
  text(' ');
  if (s.melee >= 90) {
    t.chance += 10;
  }
  text(' ');
  if (t.npc.status >= 3) {
    t.chance -= 10;
  }
  text(' ');
  t.chance -= t.npc.str;
  text(' ');
  if (t.npc.likesadist >= 80) {
    t.chance += 20;
  }
  text(' ');
  if (t.npc.body <= 2) {
    t.chance += 20;
  }
  text(' ');
  if (t.npc.body <= 3) {
    t.chance += 20;
  }
  text(' ');
  if (t.npc.traitwarrior >= 80) {
    t.chance -= 10;
  }
  text(' ');
  if (t.npc.traitbrawler >= 80) {
    t.chance -= 10;
  }
  text(' ');
  if (t.npc.body >= 7) {
    t.chance -= 10;
  }
  text(' ');
  if (t.npc.girlid === 353 || t.npc.transformed >= 1) {
    t.chance += 500;
  }
  text(' ');
  for (t.guard of values(s.npc)) {
    text(' ');
    if (
      t.guard.actnpc !== t.npc.actnpc &&
      (t.guard.dayblock === 16 || t.guard.dayblock === 17 || t.guard.dayblock === 999)
    ) {
      text(' ');
      if (t.guard.masterlove >= 75 || t.guard.likesadist >= 80 || t.npc.status <= 2) {
        text(' ');
        t.chance += t.guard.str;
        text('  ');
        if (t.guard.raanaVeraKestrel === true && t.guard.raanaEvilBitch === true) {
          text(' ');
          t.chance += 5;
          text(' ');
        }
        text(' ');
        t.guards += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  t.chance -= s.skillroll;
  text(' ');
  s.chance = t.chance;
  text(' ');
  if (t.npc.girlid === 39) {
    s.vallaspris = true;
  }
  text(' ');
  if (t.chance >= 1) {
    text(' ');
    include('Success');
    s.prison = true;
    html('<br><br> You successfully imprison ');
    show(t.npc.girlname, '_npc.girlname');
    text('! ');
    if (t.chance <= 14 && t.npc.likesadist <= 79) {
      html('<br><br> The vicious struggle has unfortunately left you bruised (');
      el('strong', {}, () => {
        text('HEALTH -');
        show(t.strug, '_strug');
      });
      text(')! ');
      s.masterhealth -= t.strug;
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid !== 353) {
        text(' ');
        if (t.npc.status <= 2) {
          text(' ');
          if (t.npc.likesadist <= 79) {
            text(' ');
            if (t.ran1 === 1) {
              text('What are you doing?');
            }
            text(' ');
            if (t.ran1 === 2) {
              text("What's this supposed to mean?");
            }
            text(' ');
            if (t.ran1 === 3) {
              text('Ex... What... What have I done?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran1 === 1) {
              text('Mmh... I love a good dungeon.');
            }
            text(' ');
            if (t.ran1 === 2) {
              text("You're so tough, Master. I love the feeling of your hands around my shoulders.");
            }
            text(' ');
            if (t.ran1 === 3) {
              text('Okay. I can play this game.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.npc.status === 3) {
          text(' ');
          if (t.npc.likesadist <= 79) {
            text(' ');
            if (t.ran1 === 1) {
              text("No! I'm a free person!");
            }
            text(' ');
            if (t.ran1 === 2) {
              text('What are you doing? This is illegal!');
            }
            text(' ');
            if (t.ran1 === 3) {
              text('Do you know who I am? What is this??');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran1 === 1) {
              text('Okay. Okay. I yield. This is a bit... sexy, after all.');
            }
            text(' ');
            if (t.ran1 >= 2) {
              text('(Laughter) Alright. Advanced dungeon games. I like it.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.npc.status >= 4 && t.npc.status <= 8) {
          text(' ');
          if (t.npc.likesadist <= 79) {
            text(' ');
            if (t.ran1 === 1) {
              text("What the hell! I'm gonna kill you for this!");
            }
            text(' ');
            if (t.ran1 === 2) {
              text("You're dead, asshole! Let me go!");
            }
            text(' ');
            if (t.ran1 === 3) {
              text('What the fuck?! Who do you think you are?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran1 === 1) {
              text('Dungeons have a special place in my heart (smile).');
            }
            text(' ');
            if (t.ran1 >= 2) {
              text('Mmh... This is a game I can play.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.npc.status === 9) {
          text(' ');
          if (t.ran1 === 1) {
            text('What are you doing, dad?');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Hey, dad. Come on! What did I do?');
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Are you fucking serious? Come on, dad!');
          }
          text(' ');
        }
        text(' ');
        if (t.npc.status === 10) {
          text(' ');
          if (t.ran1 === 1) {
            text('Do you think your wife really deserves this?');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Eh... Please. Why are you doing this?');
          }
          text(' ');
          if (t.ran1 === 3) {
            text("I... I... I don't know what to say, husband.");
          }
          text(' ');
        }
        html(' <em> </em>');
      } else {
        html(' <em>Uuuugh....</em> ');
      }
      text(' ');
    });
  }
  text(' ');
  if (t.chance <= 0) {
    text(' ');
    include('Fail');
    html('<br><br> You fail to imprison ');
    show(t.npc.girlname, '_npc.girlname');
    text('! ');
    if (t.sex === 0) {
      text("She's");
    } else {
      text("He's");
    }
    text(' too powerful for you ');
    if (t.guards >= 1) {
      text('and your guards');
    }
    text(' to handle! ');
    if (t.chance >= -49 && t.chance <= -20) {
      t.strug += 5;
      html('<br><br> The vicious struggle has also left you injured (');
      el('strong', {}, () => {
        text('HEALTH -');
        show(t.strug, '_strug');
      });
      text(')! ');
      s.masterhealth -= t.strug;
      text(' ');
    }
    text(' ');
    if (t.chance <= -50) {
      t.strug += 15;
      html('<br><br> The vicious struggle has unfortunately left you severely injured (');
      el('strong', {}, () => {
        text('HEALTH -');
        show(t.strug, '_strug');
      });
      text(')! ');
      s.masterhealth -= t.strug;
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.npc.girlname, '_npc.girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.status <= 2) {
        text(' ');
        if (t.ran1 === 1) {
          text("I refuse to go in there! I'm not your cattle.");
        }
        text(' ');
        if (t.ran1 === 2) {
          text("That's a no! I refuse!");
        }
        text(' ');
        if (t.ran1 === 3) {
          text('What the hell? No way!');
        }
        text(' ');
      }
      text(' ');
      if (t.npc.status === 3) {
        text(' ');
        if (t.ran1 === 1) {
          text("You can't do that to me!");
        }
        text(' ');
        if (t.ran1 === 2) {
          text("I'm a servant, not a slave. I refuse to go in there.");
        }
        text(' ');
        if (t.ran1 === 3) {
          text("Are you serious? No way, Sir. I'm a free person.");
        }
        text(' ');
      }
      text(' ');
      if (t.npc.status >= 4 && t.npc.status <= 8) {
        text(' ');
        if (t.ran1 === 1) {
          text('This will fucking cost you, asshole!');
        }
        text(' ');
        if (t.ran1 === 2) {
          text("I'm not sleeping in there. Fucking asshole. I'm this close to blowing your brains out.");
        }
        text(' ');
        if (t.ran1 === 3) {
          text('What the hell are you trying to pull?');
        }
        text(' ');
      }
      text(' ');
      if (t.npc.status === 9) {
        text(' ');
        if (t.ran1 === 1) {
          text('Stop it, dad! I refuse!');
        }
        text(' ');
        if (t.ran1 === 2) {
          text('No, dad, I will not go in there!');
        }
        text(' ');
        if (t.ran1 === 3) {
          text("You're the worst father ever! Why do you want to lock me up in there?");
        }
        text(' ');
      }
      text(' ');
      if (t.npc.status === 10) {
        text(' ');
        if (t.ran1 === 1) {
          text('No, husband. I refuse!');
        }
        text(' ');
        if (t.ran1 >= 2) {
          text("I'm never going in there! You're a... terrible husband.");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    if (t.npc.bondage === 10) {
      s.mch.room10.occ = 0;
    }
    text(' ');
    if (t.npc.bondage === 11) {
      s.mch.room11.occ = 0;
    }
    text(' ');
    if (t.npc.bondage === 12) {
      s.mch.room12.occ = 0;
    }
    text(' ');
    s.bondage = 0;
    text(' ');
    t.npc.bondage = 0;
    text(' ');
    t.npc.busy = 0;
    text(' ');
    s.busy = 0;
    text(' ');
  }
  text(' ');
  if (t.npc.likesadist <= 79 && t.npc.girlid !== 353) {
    html('<br><br>');
    show(s.girlnames, '$girlnames');
    html(' <strong>Affection (-10)</strong> and <strong>Anger (+4)</strong> have been modified!  ');
    s.masterlove -= 10;
    s.scarefactor += 4;
    text(' ');
    t.npc.masterlove -= 10;
    t.npc.scarefactor += 4;
    text(' ');
    if (t.npc.status === 4 && s.guardpool >= 5) {
      html('<br><br> Your unlawful act has also negatively affected your <strong>Influence (-250)</strong>! ');
      s.credit -= 250;
      text(' ');
    }
    text(' ');
    if (t.npc.status === 5 && s.guardpool >= 5) {
      html('<br><br> This unlawful act has also negatively affected your <strong>Influence (-500)</strong>! ');
      s.credit -= 500;
      text(' ');
      t.npc.masterlove -= 10;
      text(' ');
    }
    text(' ');
  }
}
