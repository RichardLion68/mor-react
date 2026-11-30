// Migrated from Twine passage "MScavingTexts" (tags: nobr).
// @ts-nocheck -- passage is too large for TypeScript control-flow analysis (TS2563); consider splitting it into smaller passages
import {
  action,
  audio,
  either,
  el,
  hovertip,
  html,
  include,
  link,
  linkReplace,
  popup,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  timed,
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'MScavingTexts', tags: ['nobr'] };

export default function p_MScavingTexts() {
  if (s.mscaving === 2) {
    text(' ');
    s.mpic = 10;
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in the deplorable gathering of shacks and sod houses known as Drenner village. This is a last resort for convicts, denaar addicts and runaway slaves that don’t mind the dangerously high concentration of smoke in The Underworld, or the frequently occurring robbery-rapes that eventually befall anyone who's not under <em>" +
          "The Below-King's</em> protection. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' You ask around for jobs and interesting rumors circulating in Drenner village. <br><br>');
      el('div', { class: 'row ulvendor' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          link('Collect meat', 'MScaving', () => {
            s.adpos = 9;
          });
          html('<br>');
          link('Collect hides', 'MScaving', () => {
            s.adpos = 10;
          });
        });
        html('<div class="vendorleft"> </div>');
      });
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      s.mpic = 11;
      text(' ');
      if (s.torimeat === undefined) {
        s.torimeat = 0;
      }
      html(
        " Torilei, a local butcher, can't visit the overworld as she's wanted for killing her old Master. Providing the woman with batches of 250 raw meat could give both of you a good revenue, however. <br>" +
          '<br>',
      );
      if (s.additem === undefined) {
        html(
          ' <strong>Torilei:</strong> <em>' +
            "Brin' em' as soon as you've cut it, okay? I'll take anything from boar meat to charuck tails. Get ya' a good amount of silver and a small… surprise item with every sale, okay? Whatever's in my daughter's scavvie box. I'll process roughly 250 chunks of meat per day. If my storage is full, come back next day, okay?</em>" +
            '<br><br>',
        );
      } else {
        text(' ');
        el('strong', {}, () => {
          text(' ');
          if (s.additem === 1) {
            text('1 Artifact (uncommon)');
            s.ownartifact2 += 1;
          }
          text(' ');
          if (s.additem === 2) {
            text('3 Energy cells');
            s.aenergy += 3;
          }
          text(' ');
          if (s.additem === 3) {
            text('1 Energy cell');
            s.aenergy += 1;
          }
          text(' ');
          if (s.additem === 4) {
            text('1 Artifact (common)');
            s.ownartifact += 1;
          }
          text(' ');
          if (s.additem === 5) {
            text('1 string bikini');
            s.ownstring += 1;
          }
          text(' ');
          if (s.additem === 6) {
            text('15 Merchandise');
            s.swag += 15;
          }
          text(' ');
          if (s.additem === 7) {
            text('25 Bolts (crossbow)');
            s.bolts += 25;
          }
          text(' ');
          if (s.additem === 8) {
            text('1 pipe gun');
            s.ownprifle += 1;
          }
          text(' ');
          if (s.additem === 9) {
            text('12 units of Steel');
            s.steel += 12;
          }
          text(' ');
          if (s.additem === 10) {
            text('25 units of gunpowder');
            s.gpow += 25;
          }
          text(' added to Inventory!');
        });
        html('<br><br><strong>$300 added to Inventory!</strong> ');
        t.rand = random(1, 5);
        text(' ');
        if (s.faction.bandit.standing <= 15 && t.rand === 1) {
          s.faction.bandit.standing += 1;
          html('<br><br><strong>Standing (Bandits):</strong> +1.');
        }
        text(' ');
        delete s.additem;
        text(' ');
      }
      el('div', { class: 'row ulvendor storybottom' }, () => {
        el('div', { class: 'vendorleft left padd40left tex16px' }, () => {
          html('<strong>My supply:</strong> ');
          print(setup.formatNumber(s.meat));
          html("<br><strong>Torilei's supply:</strong> ");
          print(setup.formatNumber(s.torimeat));
          html('/2,000 <br>');
        });
        el('div', { class: 'vendorleft' }, () => {
          if (s.meat >= 250 && s.torimeat <= 1750) {
            link('Sell meat (-250)', 'MScaving', () => {
              s.meat -= 250;
              s.removebutt = true;
              s.additem = random(1, 10);
              s.cash += 300;
              s.torimeat += 250;
            });
          } else {
            html('<p class="ulvendorown">Sell meat (-250)</p>');
          }
          html('<br><br>');
        });
      });
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      s.mpic = 12;
      text(' ');
      if (s.hskin === undefined) {
        s.hskin = 0;
      }
      html(
        ' Hannes, the proud leather tanner of Drenner village, is willing to offer you two silver coins per skin that you bring to his workshop. <br>' +
          '<br>',
      );
      if (s.additem === undefined) {
        html(
          ' <strong>Hannes:</strong> <em>' +
            "I take 'em in chunks of 200. And once you've brought me a thousand skins, I'll give you a big, nice bonus.</em>" +
            '<br><br>',
        );
      } else {
        text(' ');
        if (s.hskin === 1000) {
          text(' ');
          el('strong', {}, () => {
            text(' ');
            if (s.additem === 1) {
              text('Rare Artifacts (x2)');
              s.ownartifact3 += 2;
            }
            text(' ');
            if (s.additem === 2) {
              text('Energy cells (x50)');
              s.aenergy += 50;
            }
            text(' ');
            if (s.additem === 3) {
              text('9mm ammo (x500)');
              s.a9mm += 500;
            }
            text(' ');
            if (s.additem === 4) {
              text('Automatic rifle');
              s.ownautorifle += 1;
            }
            text(' ');
            if (s.additem === 5) {
              text('Eden dress');
              s.owneden += 1;
            }
            text(' ');
            if (s.additem === 6) {
              text('Merchandise (x500)');
              s.swag += 500;
            }
            text(' ');
            if (s.additem === 7) {
              text('Gold (x5)');
              s.gold += 5;
            }
            text(' ');
            if (s.additem === 8) {
              text('Coil gun');
              s.owncoil += 1;
            }
            text(' ');
            if (s.additem === 9) {
              text('DuraSteel (x4)');
              s.durasteel += 4;
            }
            text(' ');
            if (s.additem === 10) {
              text('Gunpowder (300)');
              s.gpow += 300;
            }
            text(' added to Inventory!');
          });
          html('<br><br>');
          s.take = 1;
          delete s.additem;
          s.hskin = 0;
        }
        html(' <strong>$400 added to Inventory!</strong> ');
        t.rand = random(1, 5);
        text(' ');
        if (s.faction.bandit.standing <= 15 && t.rand === 1) {
          s.faction.bandit.standing += 1;
          html('<br><br><strong>Standing (Bandits):</strong> +1.');
        }
        text(' ');
        delete s.additem;
        text(' ');
      }
      el('div', { class: 'row ulvendor storybottom' }, () => {
        el('div', { class: 'vendorleft left padd40left tex16px' }, () => {
          html('<strong>My supply:</strong> ');
          print(setup.formatNumber(s.skins));
          html("<br><strong>Hannes' supply:</strong> ");
          print(setup.formatNumber(s.hskin));
          html('/1,000 <br>');
        });
        el('div', { class: 'vendorleft' }, () => {
          if (s.skins >= 200) {
            link('Sell skins (-200)', 'MScaving', () => {
              s.skins -= 200;
              s.removebutt = true;
              s.additem = random(1, 10);
              s.cash += 400;
              s.hskin += 200;
            });
          } else {
            html('<p class="ulvendorown">Sell skins (-200)</p>');
          }
          html('<br><br>');
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 3) {
    text(' ');
    s.mpic = 14;
    text(' ');
    if (s.firstmob === undefined) {
      text(' ');
      s.moben1 = 1;
      text(' ');
      s.moben2 = 1;
      text(' ');
      s.moben3 = 1;
      text(' ');
      s.moben4 = 1;
      text(' ');
      s.moben5 = 1;
      text(' ');
      s.moben6 = 1;
      text(' ');
      s.moben7 = 1;
      text(' ');
      s.moben8 = 1;
      text(' ');
      s.moben9 = 1;
      text(' ');
      s.firstmob = 1;
      text(' ');
    }
    html(
      " You're standing in front of House Carozza's Whitehaven Mansion. This palace is guarded by a well-armed group of elite soldiers showing an undying loyalty to their chief Don Carozza. <br>" +
        '<br>' +
        " After reaching an Influence of 20,000 or more, you're able to invest in Carozza's shady business empire through the faction Donate menu. Each Standing point gives you $15/daily revenue. ",
    );
    if (s.faction.ikaanos.control <= 39) {
      html(
        '<br><br>' +
          " Due to House Carozza's shrouded state, The Republic would turn a blind eye to anyone attacking this location. <br>" +
          '<br><center> <strong>NOTE!</strong><br>' +
          " After initiating an assault against Carozza mansion, you cannot exit until you've <br>" +
          'cleared all enemies. Losing a fight means <strong>GAME OVER.</strong> </center>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 4) {
    text(' ');
    s.mpic = 26;
    text(' ');
    if (s.adpos === 0) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          'Hey... Ehm… I was asked by an associate of mine to keep a look out for a missing ring. An old Raikan ring, to be exact. It belongs to Mr. Haruki. ',
        );
        if (s.quest_ring === 2) {
          text("That's why I… was just peaking around. Okay? ");
        } else {
          text(' I have information that you could\'ve acquired using "questionable manners."');
        }
      });
      html('<br><br> Elin gives you a long, silent smile before responding. <br><br><strong>Elin:</strong> ');
      el('em', {}, () => {
        html(
          "Mr. Haruki. Yes. I know who that is. I took his ring as my due payment. He's the cheapest bastard in Ikaanos. He wouldn't pay me for my services. I don’t have it anymore. I cashed it for some <strong>" +
            "<em>D</em></strong>. So, sorry. Can't help you. ",
        );
        if (s.quest_ring === 2) {
          text("(Laughter) I'm obviously surrounded by thieves!");
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance += 10;
      text(' ');
      t.mani = true;
      text(' ');
      if (s.mcpower >= 1) {
        s.chance += s.mcpower;
      }
      text(' ');
      if (s.credit >= 6000) {
        s.chance += 30;
      }
      text(' ');
      if (s.credit >= 15000) {
        s.chance += 30;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "You know who I am? Yeah? You better tell me who you sold it to, or you'll be sorry.</em><br><br>",
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> The girl is obviously shaken by your dominant words, even if she tries to hide it. <br><br>' +
            '<strong>Elin:</strong> <em>' +
            "D… Don’t start crying now. Okay. I… Sold it to Damian Watts. He's a punk in Watery Eyes. Sells the best Denaar in Ikaanos. Go speak to him. Lives in the old Baltor Hotel building west from here. I'm sorry. That's all I can help you with, hun.</em>" +
            '<br><br>',
        );
        s.quest_ring = 3;
        include('Journal');
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " The girl is unaffected by your harsh words – and you were probably just a decibel of two from having Scandi guards storming into Miss Jonsson's chamber. <br>" +
            "<br><strong>Elin:</strong> <em>(Laughter) You think I'll give up my sources? No fucking way.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Ehh… How about some compensation for that information. Okay? We all good? I'll not tell anyone. Here's 300 silver dollars.</em>" +
          '<br><br> Miss Jonsson smiles wryly. <br><br><strong>Elin:</strong> <em>' +
          "I'm a businesswoman. Everything has its price. And this seems fair. Okay. I sold it to Damien Watts. He's a punk here in Watery Eyes. Lives down at the old Baltor Hotel building. Sells the best Deenar in Ikaanos. That's all I can help you with.</em>" +
          '<br><br><strong>300 Dollars removed from Inventory!</strong><br><br>',
      );
      s.quest_ring = 3;
      include('Journal');
      text(' ');
      s.cash -= 300;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 5) {
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.masterstealth;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance += 10;
    text(' ');
    t.stealth = true;
    html(
      " During a moment when the Miss Jonsson is occupied elsewhere in her chamber, you make a hasty search through her belongings, hoping to find Mr. Haruki's ring. <br>" +
        '<br>',
    );
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html("<br><br> You remain undetected but conclude that the ring is NOT in Elin's chamber. ");
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html(
        '<br><br>' +
          " Unfortunately, you're too clumsy to avoid getting caught while rummaging through her belongings.<br>" +
          '<br><strong>Elin:</strong> <em>' +
          'What are you doing? Leave my stuff alone, okay. I think we have to punish you for this. A filthy thief (evil smile). This is a serious offence.</em>' +
          ' ',
      );
      s.quest_ring = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 6) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.mpic = 15;
      text(
        " You're standing in front of the once-impressive entrance to Baltor Hotel. This building is the very definition of the pre-Severance luxury that was everywhere in Ikaanos before the ",
      );
      action('stargate closed', () => {
        s.history = 2;
        popup('History');
      });
      text('. ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.mpic = 16;
      html(
        " You're standing in the grand lobby of Baltor Hotel. Everything worth more than a jot has already been removed – except for a couple of brass candelabra hanging from the ceiling, like a last reminder of Ikaanos lost golden age. <br>" +
          '<br>' +
          ' Dozens of people are here, some lying on filthy mattresses, others sitting in small groups on the floor, passing pipes and mumbling about everyday things. <br>' +
          '<br> The thick smell of denaar is everywhere. ',
      );
      if (s.quest_ring === 6) {
        html(
          '<br><br>' +
            "You spot the girl Watts talked about – she's alone, standing in one of the corners looking afraid and tired.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        " You've defeated the punks and taken whatever spoils that's worth taking from their ramshackle home. <br>" +
          "<br> You're able to return downstairs through one of the stairways.  ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      s.mpic = 17;
      html(
        ' You spot a lonely vagrant that doesn\'t seem too "lost" in the opulent worlds offered by the sweet denaar resin. <br>' +
          '<br> He looks up at you with tired eyes as you approach him. <br><br><strong>You:</strong> <em>' +
          "Hey. I'm looking for Damien. Is he here? It's like a fucking maze with all these rooms.</em><br><br>" +
          '<strong>Vagrant:</strong> <em>' +
          "(Raspy voice) Heh, tell me about it. Good to know that most rooms have either collapsed or're full of stuff – so it's easy to spot those who ain't used for toilets and stovin' things away. You can tell by the smell. <br>" +
          '<br>' +
          " Yeah. I've been livin' here for a couple of years. My wifey left me, I can't take workin' up at the Assembly plant. Don’t have the discipline for it. Heh, good knowing that my young missus who decided she deserved better actually ended up worse – as merchandise up at Crystal Heights. I bet some old slave owner's havin' his way with her as we speak. Don't think I'm a bad pe…  </em>" +
          '<br><br><strong>You:</strong> <em>(Cough) Mr. Watts. I want to see him now.</em><br><br><strong>' +
          'Vagrant:</strong> <em>' +
          "Oh, sorry. Not a lot of good folks you can talk to r'nd here. He's up at room 1055, top floor. Take the left ov' there up the stairways. Hope you're healthy. It's not an easy trek up.</em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_ring = 4;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.mpic = 18;
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        s.stampoints -= 3;
        html(
          ' After a good climb that leaves you covered in sweat, you step into a relatively well-kept corridor on the tenth floor, partially illuminated by a set of ever-glowing nanite lamps. <br>' +
            '<br>' +
            " You don’t have to look for room 1055, however, as a gang of punks emerge from a vending machine alcove just a second after you've left the stairwell. <br>" +
            '<br><strong>Damien:</strong> <em>' +
            "I could hear a mile away we got company of the unusual sort. So, what you want? You look like a fucking bounty hunter. This is a peaceful establishment. We're payin' freebooter's holding to the Scandies. Nothing bad goin' on here. We're a charity organization, takin' in drifters and addicts.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos2 === 1 && s.action10 !== true) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('I am Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". You've heard of me? I'm not here to purchase from or enquire anything about your business. I'll leave you to it.",
          );
        });
        html('<br><br>');
        if (s.mcpower >= 15) {
          el('center', {}, () => {
            el('div', { class: 'green tex18px' }, () => {
              text('Sufficient Power Value (');
              show(s.mcpower, '$mcpower');
              text('/15)!');
            });
          });
          html(
            "<br> The punks react strongly to your name. It's obvious that they've heard about you. <br><br>" +
              '<strong>Damien:</strong> <em>' +
              "Yeah. Yeah. I know who you are. So… Ehm, there's gotta be a reason for you climbing all those stairs.</em>" +
              '<br><br><strong>Persuasion bonus activated!</strong> ',
          );
        } else {
          el('center', {}, () => {
            el('div', { class: 'red tex18px' }, () => {
              text('Insufficient Power Value (');
              show(s.mcpower, '$mcpower');
              text('/15)!');
            });
          });
          html(
            '<br> The punks seem oblivious to your name. <br><br><strong>Damien:</strong> <em>' +
              "There are a lot of \"Misters\" in Ikaanos. Can't say I'm familiar with you. Should I? Anyway, why have you climbed all them stairs if you're not here for business?</em>" +
              ' ',
          );
        }
        text(' ');
        s.action10 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      t.mani = true;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.action10 === true && s.mcpower >= 15) {
        text(' ');
        s.chance += s.mcpower;
        text(' ');
        s.chance += s.mcpower;
        text(' ');
      } else {
        s.chance -= 30;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "I'm searching for a ring. Belonging to Mr. Haruki. I'm not accusing you of anything. This ring was stolen by a whore from Divine Juices. She… ehm, donated it to your charity organization a while back. Miss Elin Jonsson.</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>Damien:</strong> <em>' +
            "Haha. A lot of crap pass through here. But… Eh, anything tied to that bitch sure leaves a memory. Yeah. She's of a really special kind. Perhaps you know that already? <br>" +
            '<br>' +
            " Anyway. Haruki? That's the storeowner in Raikan? Yeah. I remember that ring. A silver thing with a strange Japanese symbol? Probably pre-severance. Not that I care. It's worth a couple of golden bucks on the market.  <br>" +
            '<br>' +
            " I gave it to one of my holler trainees downstairs a week ago. (Laughs) Made her feel special. She thinks it's worth a fortune. Just ask for \"Luckie\" and you'll find her. Oh. Go easy on her. Okay? Nothing that'll leave a mark. </em>" +
            '<br><br>',
        );
        include('Journal');
        text(' ');
        s.quest_ring = 6;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Watts:</strong> <em>' +
            "Sorry. I get a lot of crap passin' through here. Wouldn’t remember a silver ring from a simple whore. Who do you think I am? An academy professor?</em>" +
            "<br><br> Damien's friends laugh wholeheartedly at his joke before he continues: <br><br><em>" +
            "Was that all? We're busy here, okay. Get lost.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>Okay. That wasn’t so hard? I got what I wanted.</em><br><br><strong>' +
          'Damien:</strong> ',
      );
      el('em', {}, () => {
        text('Oh, yeah? Good for you. ');
        if (s.mcpower >= 15) {
          text(
            "And just because you're some kind of king-pin up in Redhaven, don’t believe you can come down here and pull that wise-ass emkid game. Okay. Now, get the hell outta my building.",
          );
        } else {
          text('Now, get the hell outta my building. My generous hospitality is beginning to fade, punk.');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      t.mani = true;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.crew >= 3) {
        s.chance += 20;
      }
      text(' ');
      if (s.action10 === true && s.mcpower >= 15) {
        text(' ');
        s.chance += s.mcpower;
        text(' ');
        s.chance += s.mcpower;
        text(' ');
      }
      html(
        ' <strong>You:</strong> <em>' +
          'If you don’t give me the information I need, I have contacts that could shut this house down within two hours. You wouldn’t want that now, would you?</em>' +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>Damien:</strong> <em>' +
            "Hey, chill man. Stop being such a fucking asshole. (Long silence). Hmm… Yeah. We're talking about a ring with a strange Raikanic symbol? I might've found one on the floor here the other day. Gave it to \"Luckie\" downstairs. That's one of my trainees. A holler. Not that we need anyone here. We're doin' wholesome business. It's not worth anything but made her feel special. Buy it from her.<br>" +
            '<br>Now get the fuck outta here!</em><br><br>',
        );
        include('Journal');
        text(' ');
        s.quest_ring = 6;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Damien:</strong> <em>' +
            "Ohh… Man. What a treat you are. Get out, or we'll bring you down you in four seconds, punk!</em> ",
        );
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>You:</strong> <em>(Sigh) Would five hundred silver dollars improve your memory?</em><br>' +
          '<br> The crew of punks smile when you reveal your willingness to pay for information. <br><br>' +
          '<strong>Damien:</strong> <em>' +
          'A donation? To my charity organization? Sure. Why not. It just happens that I think I remember what you… Ah, thanks. Take this bag of silver and hide it at the usual spot, Zenny. <br>' +
          '<br>' +
          "Where were we. Oh. Yeah. A silver ring, marked with a strange Raikan symbol. Anything coming from Miss Jonsson leaves a mark. She's a special case. I gave it to \"Luckie\" downstairs. She's a holler girl. A little too young for my taste, but I got some plans for her. The ring made her feel really special. Talk to her and you might be able to buy it or somethin'. <br>" +
          '<br> Okay, get lost. We got stuff to do here. </em> ',
      );
      s.quest_ring = 6;
      text(' ');
      s.cash -= 500;
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      s.mpic = 19;
      text(' ');
      if (s.action6 !== true) {
        html(
          " You carefully approach the young girl known as \"Luckie\". There's no question she's the carrier of a very special ring of polished silver – it shines like one of the moons despite the room's dark atmosphere. <br>" +
            '<br>' +
            ' The girl looks up at you nervously, speaking in a surprisingly educated and unspoiled tone: <br>' +
            '<br><strong>Luckie:</strong> <em>Y… Yes? How can I help you? </em> ',
        );
      }
      text(' ');
      if (s.action6 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hello Luckie. I'm sorry to disturb you like this but I just spoke to your boss Damien. You see, there's been a terrible mistake. He gave you a ring a couple of days ago that belonged to a client of mine. … I'm willing to buy it back from you. <br>" +
            "<br> Yes. That's the one you got right there. With the Japanese symbol.  </em><br><br><strong>" +
            'Luckie:</strong> <em>' +
            "Oh, this? You can have it. I don’t want to associate with him anymore. He scares me and… Oh… It's hard to explain. I might be called Luckie but I'm the most unluckiest woman in Ikaanos. My life is just one big mistake. I just wanna run away - from this planet if I had the choice! <br>" +
            "<br> </em> <strong>Haruki's ring added to Inventory!</strong><br><br><strong>Luckie:</strong> <em>" +
            'You… look like a decent person. Compared to the rabble living in this neighborhood. I\'ve been sleeping here for a week but I know that my usual "luck" is going to catch up with me very soon, leaving me either dead, or, in a best-case scenario, sexually abused and tossed into an alleyway like a used napkin. <br>' +
            '<br>' +
            " If… If you have a place I can stay, I'd be willing to work for food and lodgings. I won't demand any pay. It's a humble request. You don’t have to accept.   </em>" +
            ' ',
        );
        s.quest_ring = 7;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' <strong>You:</strong> <em>' +
          "Not right now, Luckie. My household is pretty occupied. Maybe soon, though, but I can't make any promises.</em>" +
          '<br><br><strong>Luckie:</strong> <em>' +
          "Alright. I'll be waiting here if you change your mind. Thank you for considering it.</em> ",
      );
      s.luckwait = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        ' <strong>You:</strong> <em>This is no place for a young girl like you. Come with me.</em><br><br>' +
          "<strong>Luckie:</strong> <em>Thank you, thank you, thank you! Let's go. Now!</em><br><br><br>",
      );
      t.blockadd = 1;
      t.outadd = 205;
      t.call = 205;
      include('IncludeSlave');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 7) {
    text(' ');
    s.mpic = 20;
    html(
      " You approach Mr. Haruki as he's about to type in yesterday's meager sales in the ledger. <br><br>" +
        '<strong>You:</strong> <em>Mr. Haruki. I have your ring.</em><br><br>' +
        " The aged storeowner spins around, looking terribly shaken, like he's just been given the news that Raana's star portal has opened again after three centuries. <br>" +
        '<br><strong>Haruki:</strong> ',
    );
    el('em', {}, () => {
      html(
        "M… Wo… Are you sure? Yes! It's the ring! Gaijin, I am wholeheartedly at your service. Thank you, thank you so much. I knew I could trust you. I hope it was not too much effort for you to secure the ring. In either case, I will spread the good word of your person to all people of Raikan. Rest assured! <br>" +
          '<br>' +
          " There's also always a tea pot ready for you here to enjoy, my friend. And I hope to see a lot more of you, Mr. ",
      );
      show(s.pcLastName, '$pcLastName');
      text(' – both in Raikan and elsewhere.');
    });
    html(
      '<br><br><strong>Permanent location interaction enabled!</strong><br><br><strong>' +
        "Haruki's ring removed from Inventory.</strong><br><br><strong>" +
        'Imperial flowers (x8) added to Inventory!</strong><br><br>',
    );
    s.ownimpflowers += 8;
    t.credgain = 600;
    include('MissionComp');
    html('<br><br><br>');
  }
  text(' ');
  if (s.mscaving === 8) {
    text(' ');
    s.mpic = 16;
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in the lobby of Baltor Hotel.  <br><br>" +
          " There's a girl here, Luckie, who's willing to enter your household as a slave-servant whenever you feel ready. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.mpic = 19;
      text(' ');
      delete s.luckwait;
      html(
        ' <strong>You:</strong> <em>This is no place for a young girl like you. Come with me.</em><br><br>' +
          "<strong>Luckie:</strong> <em>Thank you, thank you, thank you! Okay. Let's go.</em><br><br><br>",
      );
      t.blockadd = 1;
      t.outadd = 205;
      t.call = 205;
      include('IncludeSlave');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 9) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in front of a 250-year-old DuraSteel security door. There's a glowing keypad right next to the entrance. <br>" +
          '<br><strong>Mai-Lynn:</strong> <em>' +
          "I'll keep a lookout if you need to hack your way through, Sir.</em> ",
      );
      if (t.aydenhere === true) {
        html("<br><br><strong>Ayden:</strong> <em>I'll cover your back.</em> ");
      }
      text(' ');
      s.mpic = 21;
      text(' ');
      if (s.mairan1 === undefined) {
        text(' ');
        s.mairan1 = random(0, 9);
        text(' ');
        s.mairan2 = random(0, 9);
        text(' ');
        s.mairan3 = random(0, 9);
        text(' ');
        s.mairan4 = random(0, 9);
        text(' ');
        s.mairan1b = random(0, 9);
        text(' ');
        s.mairan2b = random(0, 9);
        text(' ');
        s.mairan3b = random(0, 9);
        text(' ');
        s.mairan4b = random(0, 9);
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text('  ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (
                s.string1 === s.mairan1 &&
                s.string2 === s.mairan2 &&
                s.string3 === s.mairan3 &&
                s.string4 === s.mairan4
              ) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' You enter through the old DuraSteel door and are now standing in a dwindling corridor that leads down to a basement level. <br>' +
          "<br> It's eerily quite in here. ",
      );
      s.mpic = 21;
      text(' ');
      s.execute = false;
      text(' ');
      s.open = false;
      text(' ');
      s.key = -1;
      text(' ');
      s.string1 = -1;
      text(' ');
      s.string2 = -1;
      text(' ');
      s.string3 = -1;
      text(' ');
      s.string4 = -1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You continue down through a broad stairway that turns east. According to the blueprints, the bio vault should be through one of the doors up ahead, approximately 50 meters away. <br>' +
          '<br>',
      );
      if (s.quest_mai === 3) {
        s.mpic = 22;
        html(
          '<div class="red">' + "Suddenly, you hear approaching footsteps and mumbling voices. Someone's coming!</div>",
        );
        t.scie = true;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.crew >= 4) {
        s.chance -= 15;
      }
      text(' ');
      if (s.crew <= 2) {
        s.chance += 15;
      }
      html(
        ' You rush into one of the many alcoves down here and try to stay as hidden as you possibly can. <br>' + '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " Two men, one wearing a scientist's robe, the other a more simple-clothed man wearing a set of tools, pass by without noticing you. ",
        );
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Fuck! The two men notice a foot sticking out from behind an old vending machine. You've been caught! They must be silenced or you'll be in deep trouble. <br>" +
            '<br><div class="red">NOTE! Losing this fight means GAME OVER!</div>',
        );
        t.fight = true;
      }
      text(' ');
      s.quest_mai = 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' You decide it\'s better to silence any "problems" before they get a chance to act! <br><br>' +
          " You rush out and confront a man wearing a scientist's robe. The other is a more simple-clothed man with a set of heavy tools over his shoulder. There's something in the toolman's face that tells you he's not an ordinary man. ",
      );
      t.fight = true;
      html(
        '<br><br><strong>Scientist:</strong> <em>Joe! Help!</em><br><br><strong>Janitor:</strong> <em>' +
          "(Laughter) Looks like we got ourselves a gang of thieves here. Guess it's not your lucky day.</em> ",
      );
      s.quest_mai = 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      if (s.scifight === true) {
        html(' The bodies of the scientist and his janitor lie motionless on the floor in front of you. <br><br>');
        delete s.scifight;
      }
      text(' ');
      s.mpic = 23;
      text(
        " Using the blueprints, you're able to localize the bio door just 20 meters further up east. It's a massive high-tech gate – you've never seen anything like it before. ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text('  ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (
                s.string1 === s.mairan1b &&
                s.string2 === s.mairan2b &&
                s.string3 === s.mairan3b &&
                s.string4 === s.mairan4b
              ) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      if (s.event === 0) {
        html(' Your <strong>Science skill (+1)</strong> has increased! <br><br>');
        s.tech += 1;
      }
      text(
        " You're standing inside Hunt Research Laboratories' great bio vault. There are hundreds of specimens in here – ranging from old Earth bacteria to confined horror-viruses originating from other planets. ",
      );
      if (s.event === 0) {
        html(
          '<br><br><strong>Mai-Lynn:</strong> <em>' +
            "Oh look. They're labeled. Here's Ikoria. Guess you didn’t need my help in here after all.</em> ",
        );
      }
      s.mpic = 24;
      s.quest_mai = 7;
      html('<br><br>');
      if (s.event === 1) {
        html(' <strong>Ikoria seeds added to Inventory!</strong> ');
      }
      text(' ');
      if (s.event === 2) {
        html(
          ' <strong>Danugah spores added to Inventory!</strong><br><br><div class="red blink_me">' +
            'SOMEONE HAS TRIGGERED AN ALARM!</div>',
        );
        s.alarmsound = true;
      }
      text(' ');
      if (s.event === 3) {
        html(' <strong>Letric seeds added to Inventory!</strong> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' You rush out from the bio vault and hurry back west through the dwindling corridors. <br><br>' +
          ' Suddenly, you hear approaching footsteps. It sounds like military boots! <br><br><strong>' +
          'Mai-Lynn:</strong> <em>Look! Black guards! We need to hurry! What are THEY doing down here?</em>  ',
      );
      s.mpic = 25;
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterdex;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.days <= 29) {
        s.chance += 20;
      }
      text(' ');
      if (s.crew <= 2) {
        s.chance += 20;
      }
      text(' ');
      t.dex = true;
      html(
        ' You continue running as fast as you possibly can, up the stairs, to the right and on towards the exit. <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " You're able to increase the distance to the black guards and make it out of the building – just when you were hearing the sound of their coilguns charging up. ",
        );
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " The black guards are faster than you and there's no other option than to set this place on fire! <br>" +
            '<br><div class="red">NOTE! Losing this fight means GAME OVER!</div>',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 10 && s.adpos === 0) {
    text(' ');
    if (s.inve.bura.standing === 0) {
      html(
        " After walking through the desolate remnants of an old Raikan park, you're approached by an old man who introduces himself as Ruyko Kaibor, the village elder of Haatu Ichi, a group of houses commonly known as <em>" +
          'Burakumin village</em>. <br><br><strong>Ruyko:</strong> <em>' +
          'Gaijin, I am heartwarmed by your actions. The Black Scorpion no longer poisons our hamlet. For the first time in years, our young daughters can walk freely on the streets of Raikan and we can eat our own food without fearing punishment.</em>' +
          "<br><br> The man pauses and bows deeply, looking like he's performing an ancient ritual. ",
      );
    }
    text(' ');
    if (s.inve.bura.standing === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'No problem at all. They had it coming, disrupting not only you but also most of Raikan and its business. We couldn’t have that.</em>' +
          '<br><br><strong>Ruyko:</strong> <em>' +
          "Hai. … We had very little to put up against them. The Black Scorpion ruled like a dark king over Raikan. Just like the Scandi warlord rules over Watery Eyes to the west. He plucked us like a ripe fruit a long time ago and has eaten an emperor's meal ever since by using us for labor and… other despicable actions. Now, when his reign is finally over, we shall rise again, from the ashes of what he burned down. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.inve.bura.standing === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Yeah. About that. How will you manage? These fields surrounding your village look… I'm going to be honest. They look like a wasteland. What happened here?</em>" +
          '<br><br><strong>Ruyko:</strong> <em>' +
          'The Black Scorpion never cared about our lands. He bled us dry. Used us as slaves. They got their food from raiding caravans outside the city. We have not made a harvest in years. <br>' +
          '<br>' +
          ' But… as the destroyer of The Black Scorpion, these lands, ungoverned, untaken, now belong to you, gaijin. You are our new warlord. Under the grace of Amiago.  </em>',
      );
    }
    text(' ');
    if (s.inve.bura.standing === 3) {
      html(
        " <strong>You:</strong> <em>That's good to know. I'll see if I can help you.</em><br><br><br><center>" +
          ' <div class="blink_me"> <strong>LOCATION MENU UNLOCKED!</strong> </div> </center>',
      );
      s.inve.bura.standing = 15;
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 10 && s.adpos === 1) {
    text(' ');
    include('InvEngine');
    text(' ');
  }
  text(' ');
  if (s.mscaving === 11) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.ranny = random(1, 5);
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 122;
      html(
        " <strong>Loren:</strong> <em>Alright. We're here. All alone (smile). What did you have in mind?</em>" +
          '<br><br>',
      );
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 === 0) {
      text('  ');
      s.pic = 123;
      text(' ');
      if (t.ran === 1) {
        text('You move over to Loren and ');
        if (s.degrade >= 1) {
          text('pull her clothes off with aggressive determination');
        } else {
          text('carefully start to strip her naked, while smiling with anticipating affection');
        }
        text(
          '. Then, after giving her salty and shivering skin a flurry of kisses, you bend the girl over your couch and start churning your cock inside her warm body.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('After giving Loren a flurry of kisses');
        if (s.degrade >= 1) {
          text(' and biting her neck with aggressive determination');
        } else {
          text(', while whispering affectionate words into her ear');
        }
        html(
          ", you start removing the girl's clothes, slowly and teasingly, until her shivering body lies completely naked on your mattress. <br>" +
            '<br>',
        );
        t.ranny = random(1, 5);
        html('<strong>Loren:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ranny === 1) {
            if (s.avatars >= 1 && s.bondage <= 0 && s.avatarunc !== true && s.busy === 0) {
              text('Close the door, will you? I think ');
              show(s.girlname, '$girlname');
              text(' is sneaking around out there. Maybe she wants to join the orgy. Haha!');
            } else {
              text('Mmmh… Take me… Take me hard!');
            }
          }
          text(' ');
          if (t.ranny === 2) {
            text("There's nothing like a good fuck-break, don't you agree? (laughter)");
          }
          text(' ');
          if (t.ranny === 3) {
            text('Mmmh… I want that big cock of yours inside me. Now! Mmh… Take me…');
          }
          text(' ');
          if (t.ranny === 4) {
            text('Yeah… Ooh… I want to feel you… Take me, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". Show me who's the boss around here.");
          }
          text(' ');
          if (t.ranny === 5) {
            text("Mmmh… I'm so wet right now. Please… Take me!");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        html(
          'Loren whimpers from pain as you start the act by groping her ass a bit too hard, but that doesn’t stop her from kicking her panties off and throwing her top away. It takes less than 30 seconds before both of you are naked, pressing your warm bodies against each other underneath the blanket. There, Loren suddenly speaks out in a shivering, lustful voice: <br>' +
            '<br>',
        );
        t.ranny = random(1, 5);
        el('em', {}, () => {
          text(' ');
          if (t.ranny === 1) {
            text('Go easy on me now, Master (smile). ');
            if (s.degrade >= 1) {
              text('I know you like it rough.');
            }
          }
          text(' ');
          if (t.ranny === 2) {
            text("Ooh… You're really hard. It looks like I'm in for a ride…");
          }
          text(' ');
          if (t.ranny === 3) {
            text(' ');
            if (s.cock >= 3) {
              text("Wow… You're… So big… You have to promise to be careful now, okay?");
            } else {
              text("Mmmh… You're so hard… I can't wait to feel your manhood inside me.");
            }
            text(' ');
          }
          text(' ');
          if (t.ranny === 4) {
            text('I hope this is not how you treat all your servants, Sir. Haha… ');
          }
          text(' ');
          if (t.ranny === 5) {
            if (s.cock >= 3) {
              text("Mmh… Now let's see if that huge thing of yours fits inside me. ");
            } else {
              text("I'm a really fortunate girl, wouldn't you say? ");
              if (s.degrade >= 1) {
                text('Having such a badass boss that knows how to treat his women.');
              }
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      if (t.ran2 === 1) {
        text(
          "The following thirty minutes offer a lustful carnage of sweat, loud shrieks and pounding flesh as the two of you roll around like two wrestling charuck youths - while tightly holding each other. You get to explore every part of Loren's body, feeling the inside of her pussy with your cock, whilst your frantic hands squeeze all over her ass.",
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "What follows is a lustful 30-minute odyssey through Loren's feminine features. You get to feel her firm breasts, wet pussy and trembling buttocks while your tongues dance in a slithering swirl of passion inside her mouth.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text(
          "The next half hour is a swirling dance of passion as the two of you explore each other's bodies with uttermost thoroughness. Loren's mouth makes the journey between your hardon and neck several times, while you focus on drilling her cunt as deep as you possibly can, trying to summon those moaning shrieks that serve as a confirmation in your endeavor to arouse your servant.",
        );
      }
      html('<br><br><strong>Suddenly, you feel an urgent need to cum!</strong>  ');
    }
    text(' ');
    if (s.adpos === 2 && s.adpos2 === 0) {
      text(' ');
      t.ran = random(1, 3);
      text(' ');
      s.pic = 125;
      html(
        ' You push Loren down over the sofa with a firm hand and start climbing up behind her, your cock throbbing from arousal. <br>' +
          '<br>' +
          ' As you gaze down on her pink butthole, which looks incredibly tight, she turns her head and says, smiling:  <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Alright, champ. You think you can break through me? Give it your best shot.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Oow… This little ass is ready for you, Master. Make sure to fuck it really good, okay?');
        }
        text(' ');
        if (t.ran === 3) {
          text('My ass has waited for your large cock all day. Make sure to leave an impression now, okay?');
        }
        text(' ');
      });
      html('<br><br> You smile back and nod confidently before starting to churn your ');
      if (s.cock >= 3) {
        text('massive');
      }
      html(
        " cock into her asshole. You bury the entire shaft in one push, not wanting to disappoint her call for masculine domination. She whimpers and cries out in pain before her expression turns into a smile again, although with a shaky nervousness over what she's gotten herself into. <br>" +
          '<br>' +
          ' Unfortunately, you only get to feel her tight ass for five minutes before you feel how the cum starts tunneling its way up your manhood! ',
      );
    }
    text(' ');
    if (s.adpos2 >= 1) {
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.stampoints -= 5;
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.pic = 124;
        text(' ');
        if (t.ran === 1) {
          text(
            "You pull you cock out from Loren's pussy, push her down on her knees and drop a thick load of cum straight over her tongue.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You pull out from Loren's pussy and push your cock deep into her mouth – where you drop a large load of hot, oozing jizm straight over her tongue. ",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "While moaning and squinting eagerly, you pull out from Loren's pussy and start filling her mouth with a surprisingly large load of bubbling jizm.",
          );
        }
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            'She has no trouble taking it – in fact, she actually seems to enjoy the degrading act and swallows every last drop of your manjuice with hungry gulps.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "And there's no hesitation as she gulps your manjuice – in fact, your servant doesn’t spill a single drop and looks up at you with suggestive affection after you slump down on a nearby seat. ",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "Fortunately, your servant seems to enjoy the degrading act, gulping every drop of your manjuice down, stroking her belly suggestively after she's finished.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        text(' ');
        t.ran = random(1, 4);
        text(' ');
        s.pic = 126;
        html(
          " You give it one more powerful push and park your shaft deep inside Loren's ass, slapping your ball-sack against her wet pussy as a confirmation it's over. <br>" +
            '<br>' +
            " The whimpering, sweat-covered woman takes five large squirts in her intestines before you've fully emptied yourself, and she falls flat down on the couch, breathing like she's just run from a feral charuck. ",
        );
      }
      html('<br><br><strong>Loren:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("Shit. I'm gonna feel this for days. (smile). Well. Better get back to my other duties.");
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Wow. You're like a fucking bull. Too bad I can't tame you. Maybe I shouldn't, though. (smile). Anyway. Back to my other duties.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Damn, boy. That was… intense. You know I have other duties too, right? Gotta be careful with this girl, okay? (smile) Anyway. Catch you later!',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Man… That was really… Wow. I dunno what to call it. I'm gonna feel this for hours. Anyway, thanks, champ. I owe you one.",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 12) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After stepping into the dusty Winton Town House, expecting a naked Leia standing ready as she always does, you're met by a fully-clothed, tear-smeared girl who looks at you with an expression completely bereft of her usual hunger: <br>" +
          '<br><strong>Leia:</strong> ',
      );
      el('em', {}, () => {
        text('Oh, ');
        show(s.pcLastName, '$pcLastName');
        text(". It… It's all over. My life's chapter in this godforsaken town. It's finished.");
      });
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Hold on. What happened?</em><br><br><strong>Leia:</strong> <em>' +
          "They were here. A magistrate and two guards. They… They handed me this notice. I'm getting… sold off. All this. My family home. Everything. They've taken it. Just because I've not… paid my debts. I just don’t have the energy to handle all that after my brother's death. Now it's too late. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'Ehm. Okay. Just my luck. I was getting very used to this (smile). So… What will happen to you? A street urchin?</em>' +
          '<br><br><strong>Leia:</strong> <em>' +
          "No. Another adventure. They'll sell me. As a slave. At the auctions. While the idea thrills me somewhat, there's no telling where I'll end up. A gritter, a maid… Or something worse. Like a nanny or a noblewoman's helper. Imagine the disgrace.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Nah. We might be able to do something about that. I'll go talk to the magistrate.</em><br><br>" +
          '<strong>Leia:</strong> ',
      );
      el('em', {}, () => {
        text('Oh. Will you? That would make me very happy. Thank you, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". Thank you for taking care of a frail, young woman who's not equipped to deal with the real terrors of this world.",
        );
      });
      html(
        '<br><br><div class="blink_me center"><strong>' +
          'New conversation options unlocked (Hamilton Square&gt;Town Hall)!</strong></div>',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          'Oh. Damn. I guess this is the end for our little sessions. I don’t want to get involved. This mess sounds expensive.</em>' +
          '<br><br><strong>Leia:</strong> ',
      );
      el('em', {}, () => {
        text("That's probably wise, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(
          ". I'll pray that I'll end up with a firm slave master of your caliber. But I doubt my luck in this world. Good day. It was nice knowing you.",
        );
      });
      text(' ');
      s.quest_winton = 99;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 13) {
    text(' ');
    if (s.adpos === 0 && s.quest_winton <= 3) {
      html(' <strong>Leia:</strong> ');
      el('em', {}, () => {
        text('Oh. Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. How did it go?');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 0 && s.quest_winton === 4) {
      html(' <strong>Leia:</strong> ');
      el('em', {}, () => {
        text('Ready whenever you are, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        '<strong>You:</strong> <em>' +
          'Problem solved (smile). I own you now. Every particle of what is Leia Winton.<br><br>' +
          ' I hope you understand what that means? In legal terms.</em><br><br><strong>Leia:</strong> <em>' +
          "Of course (smile). I'm ready to be </em>owned",
      );
      el('em', {}, () => {
        text('. Especially by a man of your caliber, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "Unfortunately, your house has already been purchased. I can't do anything about that I'm afraid.</em>" +
          '<br><br><strong>Leia:</strong> ',
      );
      el('em', {}, () => {
        html(
          "Yes. Yes, I know. I've heard it's been bought by a Cyker family member. They're eating up all real-estate in Crow's End. … I'm going to miss this place very much.<br>" +
            "<br>Anyway, I'm ready to follow you, wherever you want to take me. You got me on a leash, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
      text(' ');
      s.quest_winton = 4;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      t.blockadd = 1;
      text(' ');
      t.outadd = 208;
      text(' ');
      t.call = 208;
      text(' ');
      include('IncludeSlave');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 14) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After making some enquires about Miss Leia Winton at the magistrate's office, your fears are confirmed - her household has recently gone into bankruptcy with a total debt of just over $320,000. All properties belonging to the house at Trout Lane is being auctioned off in a couple of months. <br>" +
          '<br>' +
          ' This also includes servants and house occupants, since Miss Winton is the sole debtor of the entire Winton estate.  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'About Miss Winton. And her household. How much is she worth? Can I… purchase her contract right away so she doesn’t have to experience the awful conditions at the slave halls?</em>' +
          '<br><br><strong>Magistrate helper:</strong> <em>' +
          "Ah. You're right. Miss Winton will most likely end up at the auction hall in Crystal Hills but we can transfer her ownership document to you, for an extra fee. That would be a total sum of $10,250, paid here at the magistrate's office.<br>" +
          '<br>' +
          'Her property has just been taken off the market, however, purchased by one of her neighbors, so that part of the Winton estate is currently outside of our grasp. </em>' +
          '<br><br><strong>You:</strong> <em>Alright, got it.</em> ',
      );
      s.quest_winton = 2;
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>Leia Winton contract purchased!</strong><br><br><div class="blink_me"><strong>' +
          "New PoI added (Crow's End)!</strong></div>",
      );
      s.removebutt = true;
      s.cash -= 10250;
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 15) {
    text(' ');
    t.nogo = true;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.mpic = 27;
      text(' ');
      s.knock = true;
      html(
        " After knocking on the robust wooden entrance of the Hasan residence, it takes no longer than 30 seconds before a sandy-haired gentleman, dressed in a butler's uniform, opens the door.  <br>" +
          '<br><strong>Butler:</strong> <em>Ah… And you are?</em><br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("I'm ");
        show(s.mctitle, '$mctitle');
        text('. I believe Mr. Hasan is expecting me?');
      });
      html('<br><br><strong>Butler:</strong> ');
      el('em', {}, () => {
        text('Oh. Yes. Indeed he is. ');
        if (s.courtlevel >= 5) {
          text('The Honorable Senator');
        } else {
          text('The Man from Redhaven');
        }
        text('. Sure. Step inside. Mr. Hasan will be with you in a minute.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.mpic = 28;
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        addmins(12);
        text(' ');
        s.clearthroat = true;
        text(' ');
        s.daycount += 2;
        html(
          ' You wait for almost <em>ten</em>' +
            ' minutes before the creaking floorboards reveal that someone is about to make you company in the richly-decorated hallway. <br>' +
            '<br>' +
            ' A middle-eastern man in his mid-40s approaches from behind a curtain, greeting you with a warm smile. He surprises you by speaking out in a very British dialect: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('Sorry to have you waiting, ');
          show(s.mctitle, '$mctitle');
          text(
            ". You caught me in the busiest hour of the day (laughter). Anyway. I'm Amir Hasan, the head of this household.",
          );
        });
        html(
          '<br><br> Amir shakes your hand before continuing: <br><br><em>' +
            "I'm glad to have you here, please follow me inside the great hall. Come!</em><br><br>" +
            ' You have no other option than to accompany the man into an adjacent room, where he invites you to sit down in a comfortable chair, adorned in middle-eastern inspired decorations. <br>' +
            '<br><strong>Amir:</strong> <em>' +
            'I try to stay away from the hard drinks but help yourself over at the bar if you want to take yourself a drink.</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        s.take = 1;
        text(' ');
        s.mpic = 29;
        text(' ');
        s.drunk += 3;
        text(' ');
        s.coffeesip = true;
        html(
          ' You decide to pour yourself a drink over at the bar. <br><br>' +
            "Despite its humble size, over a dozen $500 dollar bottles cover the disk, bragging that you're visiting a real nobleman's household – if not the actual townhouse would be enough to tell you that fact.   <br>" +
            '<br><strong>Amir:</strong> <em>' +
            'Ah, great choice. The Arlean Whiskey. Actually my old favorite before I returned to the true ways.</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.mpic = 29;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.adpos2 === 1) {
          text('Yeah. I understand why (laughter). This was a strong whiskey!');
        } else {
          text("No, I'm fine, thank you.");
        }
        html(
          '<br><br>' +
            ' So… Don’t let me keep you busy. I understand you wanted to discuss something?  That you needed my help?',
        );
      });
      html(
        '<br><br><strong>Amir:</strong> <em>' +
          "Ah. A man of action. I like that. Yes. I need your help. Rather urgently. I've inquired about your skills from a colleague of mine and he recommended that I'd contact you. Don't get your hopes up that I'm offering you a grand adventure that'll reward you with virgins and gold - it's actually a rather simple bounty hunter's mission. <br>" +
          '<br>You believe you could help me with that?</em><br><br>',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      audio('missiontake', 'volume', 0.8, 'play');
      html(
        ' <strong>You:</strong> <em>Yes, of course. Give me the details.</em><br><br>' +
          ' Amir smiles and continues: <br><br><em>' +
          "It's a renegade officer from the security rep. of Onyx Corporation. He's stolen some items and killed another guard. Name's Savan Peltior. I have his location but I need this to be handled discretely. And immediately.  <br>" +
          '<br>' +
          ' Sorry for the obvious abstruseness but… (long sigh) Okay. Let me give you the short explanation. <br>' +
          '<br>' +
          " You see, I belong to the Republic Council. Simpletons call us \"Spheremasters\" – you know, those 150-year-old slave lords who drink expensive wine, fornicate with underage girls and spread our evil over Ikaanos? Yes. That's me (smile). I would say that description only fits a handful of my peers, however. We're actually a quite uncorrupted group of statesmen only wanting what's best for our glorious republic.  <br>" +
          '<br>' +
          " Anyway. The reason I need this to be handled discretely is because we council members have eyes and ears on us from a million different directions. This mission must look like a raider attack. You'll be paid ten times the normal rate of a bounty of this magnitude. That way, I'll also buy your discretion. Don't mention this to anyone. If someone would ask, you're here for an interview as one of my new security guards. Everything's clear? <br>" +
          "<br>This is his exact location. Not far from where you're living. I'll mark it on your map.</em><br>" +
          '<br>',
      );
      include('Journal');
      s.quest_ai = 3;
      html('<br><br>');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "I think this is a little over my league I'm afraid. I don’t want to get involved in any of the conflicts of the Spherematers. I hope you're not disappointed.</em>" +
          "<br><br> Amir's face turns ashen, looking like the lid of a sarcophagus. <br><br>",
      );
      el('em', {}, () => {
        text('Alright. … Well. I am disappointed. I thought more highly of you, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          '. The rumors about you were not true. Anyway. I don’t have any more time to waste on a simple Redhavenite. You know where the door is. Adieu. ',
        );
      });
      text(' ');
      s.quest_ai = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      s.mpic = 293;
      html(" <strong>You:</strong> <em>Yes! I'll start preparations.</em><br><br><strong>Amir:</strong> ");
      el('em', {}, () => {
        text("Excellent. Return to me when you've completed your mission. Adieu for now, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
      html(
        '<br><br> Amir rises from his chair, fighting hard to conceal his apparent stressful mood. <br><br>' +
          '<strong>Amir:</strong> <em>A pleasure meeting you. You know the way out (smile).</em><br><br>' +
          ' You return to the hallway after saying your goodbyes to Mr. Hasan, who hurries back downstairs to the basement.  <br>' +
          '<br>' +
          " Just when you're about to open the door and head back out, you observe two teenage girls walking down one of the extravagantly decorated stairways from the upper floors. <br>" +
          '<br> They carry the same middle-eastern heritage as Amir. ',
      );
      s.softstair = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.mpic = 30;
      html(
        ' You decide to stay until the two girls pass you in the hallway, giving you a chance to greet them. <br>' +
          '<br><strong>You:</strong> <em>Hello girls, hope your day is fine (smile).</em><br><br>' +
          " The younger of the two, a skinny girl with long, black hair, smiles and says something to her friend. The words are almost incomprehensible as she can't keep herself from giggling: <br>" +
          "<br><em>Aisha! Maybe </em>that's",
      );
      el('em', {}, () => {
        text(' your future? ');
        if (s.masterage >= 30) {
          text('That old gu… (imperceptible mumblings) … bedtime stories? (laughter)');
        } else {
          text('A bit on the young (imperceptible mumblings) Looks like your dad is growing softer.');
        }
      });
      html(
        '<br><br><strong>Aisha:</strong> <em>' +
          "(Whisper) Oh, Farah, please, he looks like he's been in a fight with a wrool cat.</em><br><br>" +
          " The older girl, obviously called Aisha, speaks out in a more coherent tone when they're forced to stop as you're blocking the hallway: <br>" +
          '<br><em>' +
          "Yes? Are you my father's new servant? They don’t usually talk to us. You should learn your manners. We're very busy, so get out of our way.</em>" +
          '<br><br>',
      );
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      s.mpic = 31;
      html(
        ' <strong>You:</strong> <em>' +
          'Excuse me? I\'m not your servant. Wow. Your dad should rip off your pants and give your naked, little ass a good spanking. That\'s no way for a young woman to speak to a man of my caliber. "Adieu" as they say around here. </em>' +
          '<br><br><strong>Aisha:</strong> <em>' +
          "WHAT? Yeah, fuck you too! I'm gonna make sure you never set your foot on Emerald Island again, asshole!</em>",
      );
      s.aisex = 1;
      html('<br><br> You give the girl a cold stare before heading out on the streets again. ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      s.mpic = 31;
      html(
        ' <strong>You:</strong> <em>' +
          "Oh, sorry. I just wanted to… admire your beauty… Aisha, was it? My apologizes. I'll be leaving.</em>" +
          '<br><br><strong>Aisha:</strong> <em>' +
          'Yeah, you better. Maybe get yourself a shower. Your smell will be lingering in here for days.</em>',
      );
      s.aisex = 2;
      html(
        '<br><br>' +
          ' The two girls can barely hold their laughs as you give them another (fake) smile and head back out on the streets again. ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 16) {
    text(' ');
    t.int = true;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.masterint;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.mpic = 32;
      html(
        " You're observing an old, abandoned farmstead. It lies nestled at the top of a beautiful meadow with the old Travis Hill rising in the background. It's hard to believe this was a heavily populated residential area just 250 years ago.  <br>" +
          '<br>' +
          ' There are signs that a crew of squatters, or other freebooters, have recently used this location as their camp site. <br>' +
          '<br>',
      );
      if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>This fireplace is still warm. Must've been used less than 12 hours ago.</em><br><br>");
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html("<br><br> You're able to hear someone or something moving around inside the main building. ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.mpic = 33;
      html(
        ' Carefully, with your hand on your weapon, you head into the main building, where you immediately spot a young man in his 20s standing without any indication that he wants to remain undetected.  <br>' +
          '<br>' +
          " He's dressed in a tattered combat chestplate, carrying a 9mm pistol tucked inside a holster.   <br>" +
          '<br>' +
          " The moment you enter his temporary abode, the man spins around, looking at you with reddish eyes constantly moving from side to side, like he's seeing ghosts. <br>" +
          '<br><strong>Man:</strong> <em>' +
          "Who the fuck are you? I know who you are. I refuse! Do you hear? I'll fucking kill you! And I'll kill him!</em>" +
          ' ',
      );
      s.quest_ai = 4;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>What are you talking about?</em><br><br><strong>Man:</strong> <em>' +
          "No more! Tell him that. I want nothing of it! He's mad. Trying to… Ahh… Fuck. It's still in my head. He can hear me. They all can! They're planning something. With those beasts. It's gonna change everything. And you're obviously their lackey!</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.mpic = 34;
      html(
        ' <strong>You:</strong> <em>Ooo… kay… That s…</em><br><br>' +
          ' Suddenly, the man draws his pistol, points it at you and pulls the trigger! ',
      );
      s.amb = true;
      text(' ');
      s.pistolfire = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 17) {
    text(' ');
    s.mpic = 28;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.knock = true;
      html(
        ' You enter Tumbleweed Avenue again. This time, Amir is at you in a matter of seconds, nicely dressed as always, but with a rather stressed and exhausted expression on his face. <br>' +
          '<br><strong>Amir:</strong> <em>How did it go? Did our target have any last requests?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'Yeah, well. He\'s "taken care of". No worries. The swamp has him now. However, he did tell me a rather interesting story about… monsters and conspiracies. I guess he\'s been scoring too much "D" or something?</em>' +
          '<br><br> Amir smiles at you and responds: <br><br><em>' +
          "I don’t believe Savan was a drug-addict or anything but his… apparent lack of reality checkers was the cause of his dismissal. Savan was into other things as well but it would be unprofessional of me to tell you anything about that. Let's keep this simple. As we agreed upon, right? <br>" +
          "<br> Mission completed. That's all that matters. </em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "It went well. He's taken care of. He now belongs to the wetlands. Ah, no, he was just rambling like a madman about stuff that had no attachment to reality. Monsters and conspiracies. </em>" +
          '<br><br><strong>Amir:</strong> <em>' +
          "Yes, that sounds like Savan. His recent flight from reality was the cause of his dismissal and the unfortunate chain of events that eventually led to the conclusion of his life. I'm deeply sorry it had to turn out this way.<br>" +
          '<br>' +
          "Anyway, not much we can do about it now. The mission has been completed. That's what matters.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>Alright. Let me know if you have anything else!</em><br><br><strong>' +
          'Amir:</strong> <em>' +
          "I sure will. Keep your eyes open for another letter. I might have something for you soon. And here's the reward.</em>" +
          '<br><br><strong>5,000 dollars added to Inventory!</strong>',
      );
      audio('missiontake', 'volume', 0.8, 'play');
      s.cash += 5000;
      html('<br><br><br>');
      include('Journal');
      text(' ');
      s.quest_ai = 6;
      text(' ');
      s.amirdays = 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 18) {
    text(' ');
    t.nogo = true;
    text(' ');
    s.mpic = 35;
    text(' ');
    if (s.adpos === 0) {
      html(
        " You enter Stokke Hills' old court house, once a proud beacon of law and order in southern Ikaanos, now demoted to a squatters' hideout with an occasional innocent urchin spending the night. <br>" +
          '<br>' +
          " It's a deplorable sight. Broken pieces of glass cover the floors and the haal-wood paneling has started to decay after fighting the laws of nature for over a century. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.mpic = 36;
      html(
        ' Suddenly, while searching through the rooms adjacent to the main hall, three men step out from a small candle chamber, blocking your way.  <br>' +
          '<br><strong>Raider chief:</strong> ',
      );
      el('em', {}, () => {
        if (s.followers <= 0) {
          text("Oh, look boys. He's all alone. What a treat. Get him!");
        } else {
          html("Hey guys. Got your heads stuck in a chanugah hornets' nest? Guess so. <br><br>Get em, boys!");
        }
      });
      text(' ');
      s.quest_ai = 8;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 19) {
    text(' ');
    t.nogo = true;
    text(' ');
    s.mpic = 37;
    text(' ');
    if (s.adpos === 0) {
      text("You're standing in front of the richly-decorated door of the Hasan household. ");
    }
    text(' ');
    if (s.adpos === 1) {
      s.knock = true;
      text(' You give the door a good knock.');
      s.invdays = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text("You decide to give the door another knock. There's no answer. This house looks empty. ");
      s.adpos = 3;
      s.knock = true;
      html('<br><br><br>');
      include('Journal');
      text(' ');
      s.quest_ai = 9;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 20) {
    text(' ');
    t.nogo = true;
    text(' ');
    s.mpic = 38;
    text(' ');
    if (s.adpos === 0) {
      html(
        " As you're about to pass through your gatehouse, a uniformed man approaches you from the street, where he's obviously been waiting for some time. <br>" +
          '<br><strong>Unknown man:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text('. May I have a word?');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html('<strong>You:</strong> <em>Alright, what is it?</em><br><br><strong>Lt. Heyes:</strong> ');
      el('em', {}, () => {
        text("Name's Lieutenant Heyes, from Skyguard PD. ");
        if (s.quest_ellen >= 2) {
          text("We've met before, regarding Detective ");
          show(s.npc.av50.last, '$npc.av50.last');
          text('. Anyway.');
        }
        text(' I just have a few questions');
        if (s.courtlevel >= 4) {
          text(' - if The Senator doesn’t mind');
        }
        text('.');
      });
      html(
        "<br><br><strong>You:</strong> <em>Alright. Make it quick. I'm a busy man.</em><br><br><strong>" +
          'Lt. Heyes:</strong> <em>' +
          "Sure, this will only take a minute. Ehm, you've been seen around the premises of an Amir Hasan, over in Em-city. Would you care to elaborate on your relationship with that household? I'm just clearing some things up. You're not a suspect or anything.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'Yeah. Not much to tell, really. Our relationship is strictly professional. He hired me to take out a target. Savan Peltior. Not much of a threat, though, he was a disgruntled employee-turned-rambling madman. <br>' +
          '<br>' +
          " A couple of days later, I get called to Stokke Hills' court house by an A.H. Sent a fancy letter and everything. Nothing there, except a gang of raiders that… were pretty hostile. I went back to Amir for an explanation but he was gone. House's all deserted. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'Not much to tell, really. Our relationship is strictly professional. Amir hired me as a bounty hunter.  <br>' +
          '<br>' +
          " Rather recently, I get called to Stokke Hills' court house. Nothing there, except a gang of raiders who went on the offensive. I killed them and headed back to Amir for an explanation but he was gone. Probably on a vacation or something. </em>",
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.mpic = 39;
      html(' <strong>Lt. Heyes:</strong> ');
      el('em', {}, () => {
        html(
          " Alright. Hmm, you're a man of status so I'm gonna be honest with you. I'm very familiar with your feats and connections in Ikaanos. It's a rather impressive list.  <br>" +
            '<br>' +
            " As you may already know, Mr. Hasan is a scientist working for Onyx corp, an outcrop of House Teresto. The interesting part of Amir's story is that Teresto cut all ties a couple of months ago after it was revealed Mr. Hasan's research plans were... well, even too far-fetched for the Terestians.  <br>" +
            '<br>' +
            " I got an order from the high seats to investigate Amir a month back and I've discovered some rather troublesome details about him. He's an extremely intelligent man who's planning on using his \"discoveries\" in a political gamble that could drastically change the balance of power in Ikaanos. <br>" +
            '<br>' +
            " This is a very delicate matter, considering we're dealing with Spheremasters and the high nobility. These things go above the heads of the SGPD. We're grunts, really, who just do the mop-up after the Space Marines have been flown in. If you get what I mean.   <br>" +
            '<br>' +
            " The Lord Commander is very troubled in regards to Mr. Hasan, as you might understand. It's impossible to get a warrant for his arrest out, though, considering his status. I can't go into any further details, I'm afraid. Even if you've been innocently involved in this debacle.  <br>" +
            '<br>' +
            " The standard procedure when things like these land in our laps is to hire outside contractors. An unwritten rule that'll not make The Lord Commander's hands dirty.  <br>" +
            '<br>' +
            ' And… Ehm. Not only do you have a rep that would fit the bill – you also seem to have a personal beef with Amir.  <br>' +
            '<br>' +
            " If you're interested, I could send you the map coordinates for Mr. Hasan's location. He's believed to hold out in an old pre-severance research facility, off city. Actually deep inside the jungles of Celior. The mission would be pretty straight-forward – investigate the facility and locate Amir Hasan – or any information about his whereabouts. Arrest him, or take him out, and gather as much evidence as possible.  <br>" +
            "<br> There can't be any monetary transactions between SGPD and House ",
        );
        show(s.pcLastName, '$pcLastName');
        html(" – but we'll make it worth your while. You have my word.  <br><br> Sounds interesting? ");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        "<strong>You:</strong> <em>Count me in. I'll investigate this for the Lord Commander.</em><br><br>" +
          '<strong>Lt. Heyes:</strong> <em>' +
          'Wonderful. Here are the coordinates. The entrance is probably well-hidden. Our scouts have not moved close enough to study the premises.  <br>' +
          "<br> Ask for me at SGPD Headquarters when you're done. It's next to Hamilton Jail. Good luck! </em>" +
          '<br><br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_ai = 10;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>You:</strong> <em>' +
          "(Long sigh) I've actually had enough of all this. I'm a slave trainer by heart, not some police-grunt who enjoys jungle combat. I'm out.</em>" +
          '<br><br><strong>Lt. Heyes:</strong> <em>' +
          "Alright. You're a free man. I can't force you into doing anything. We'll have our eyes on you, however, considering your… history with Mr. Hasan. Good day.</em>" +
          '<br><br><br><center> <div class="blink_me"><strong>QUEST CANCELLED!<br>(In the name of God)</strong>' +
          '</div> </center>',
      );
      s.quest_ai = 99;
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 21) {
    text(' ');
    if (s.credit >= 10000) {
      html(
        " You pass through the gate leading to Ikaanos' Palace District without facing any issues from the guards. <br>" +
          '<br><strong>Gate captain:</strong> ',
      );
      el('em', {}, () => {
        text('Ah. ');
        show(s.mctitle, '$mctitle');
        text(', welcome. Enjoy your stay.');
      });
      text(' ');
      s.gatepalace = true;
      text(' ');
    } else {
      html(
        ' You contemplate on entering the jewel of Emerald City – The Palace District. Unfortunately, your standing in society is not high enough to allow you free passage. <br>' +
          '<br> You need at least <strong>10,000 Influence points</strong> to enter The Palace! ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 24) {
    text(' ');
    delete t.checkstats;
    text(' ');
    s.nodel = true;
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    if (s.action === 1) {
      text(' ');
      t.isincafe = true;
      text(' ');
      s.descroll = random(1, 3);
      text('        ');
      if (s.descroll === 1) {
        text('You decide to take ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' out for a coffee at one of the local cafés close to Redhaven Market. <br><br>' +
            ' Here, you enter a quaint little place called "The Red Couch" – famous for hosting the first shows performed by Leslie Winnipeg in 2484. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          'You decide to take your wife to one of the uptown cafés between Hamilton Square and Redhaven to get some alone time together. After passing the classic bohemian neighborhood, "The Red Village", which is permanently covered by a fog of incense and other exotic odors, you enter the "Cosmic Parlor" – an ancient establishment with roots dating back to the pre-severance days. <br>' +
            '<br>' +
            " The mix of medieval-esque and worn-New Age decorations fit nicely together with the smell of newly ground coffee beans, and you make your way to one of the secluded booths where you're served by a waitress. ",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          "You decide to take your wife out for a short stroll to Hamilton Square, where you hope she'll enjoy a coffee together with her husband. <br>" +
            '<br>' +
            ' You happen upon "Brasserie du Sud" – which is actually a Scandinavian establishment, despite the French sounding name. One could suspect a pigsty when thinking about the generally perceived roughness of the Scandi tribes; but this place is far from the usual hotspots down in Watery Eyes and Swedetown. In a fancy hall, decked with oil paintings and heavy tapestries, you place yourselves at a robust table with candles burning in a fascinating pre-severance light holder. ',
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      el('em', {}, () => {
        text(' ');
        if (t.npc.masterlove >= 60 && t.npc.scarefactor <= 1) {
          text(' ');
          if (t.ran === 1) {
            text('What a nice idea. This is just what we needed, honey.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Wow. Look at that painting over there. Must be worth a fortune. ');
            if (s.descroll === 1) {
              text("And… Yep. It's signed by Leslie.");
            }
          }
          text(' ');
          if (t.ran === 3) {
            if (s.descroll === 3) {
              text(
                "Hey look at that Viking lady, honey. She'll be serving us. Better keep our heads straight (laughter). ",
              );
            } else {
              text('So… This was a nice idea. Just what I needed to get my mind off other things.');
            }
          }
          text(' ');
          if (t.ran === 4) {
            text("I really appreciate this. Fantastic. Oh, look, there's Mrs. Tillingast. Keep your head down.");
          }
          text(' ');
          if (t.ran === 5) {
            text('So… I wonder what this will lead to? (Smile) Coffee first, though.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('We really need this. A chance to talk.');
          }
          text(' ');
          if (t.ran === 2) {
            text('I appreciate this. It will make things… better between us. ');
            if (t.masterlove <= 19 || t.scarefactor >= 4) {
              text('We sure need it…');
            }
          }
          text(' ');
          if (t.ran === 3) {
            if (t.scarefactor <= 3 && t.masterlove >= 25) {
              text('Nice initiative, husband (nervous smile). This will most certainly benefit us. I love coffee.');
            } else {
              if (t.willpower >= 10) {
                text(
                  "I appreciate the idea but don’t think I'll forget about how you've treated me just because you buy me a luxury coffee.",
                );
              } else {
                text('Oh. How… Nice of you. (fake smile)');
              }
            }
          }
          text(' ');
          if (t.ran === 4) {
            text(' ');
            if (t.scarefactor >= 2 && t.willpower >= 10) {
              text(
                "You hope this will make things better between us? You're using me. Just because I'm even more tied to you by… by being your wife. I don’t like it.",
              );
            } else {
              text('Oh… This is… Nice (fake smile).  Really nice.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            text(' ');
            if (t.scarefactor >= 2 && t.willpower >= 10) {
              text("I'm still upset, okay? Gonna take a lot more than a simple latte to get me back in good spirits.");
            } else {
              text('(Fake smile) How very nice this was, husband. Latte is good for the soul.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html("<br><br> Your wife's <strong>Happiness (+1)</strong> has increased!   ");
      t.npc.happiness += 1;
      text('   ');
      s.cash -= 50;
      text(' ');
      s.wcafe = 1;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text('  ');
    }
    text('   ');
    if (s.action === 2) {
      text(' ');
      t.isincafe = true;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.stampoints -= 1;
      text(' ');
      t.charm = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (t.npc.scarefactor >= 3) {
        s.chance -= 25;
      }
      html('   <strong>You:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('We have so much to look forward to, ');
          show(t.npc.girlname, '_npc.girlname');
          text('. We have such a great future ahead of us. Thank you. Thank you for everything.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "I really love you. And we have such a bright future ahead of us. I'll always look after you and I'll always protect you.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Oh look at you. So beautiful just sitting there. Absolutely gorgeous. But It's not just your good looks I like about you. It's your personality. Your wit!",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "It feels like I'm sitting here with a Goddess. You're absolutely fantastic. Thanks for becoming my wife!",
          );
        }
        text(' ');
        if (t.ran === 5) {
          show(t.npc.girlname, '_npc.girlname');
          text('… I love everything about you. Thanks for everything. I don’t think I could tell you too many times.');
        }
        text('   ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your words strike your wife right in her heart. <br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.masterlove >= 25 && t.scarefactor <= 2) {
            text(' ');
            if (t.ran === 1) {
              text('Oh… Thank you, honey. I agree. Everything looks bright.');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Oh… Haha. Thanks. That's nice to hear. Yeah, we wouldn’t want anything to happen to me now, would we? (smile)",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("Stop it. I'm blushing! Haha…");
            }
            text(' ');
            if (t.ran === 4) {
              text("No, stop that. I'm not a Goddess. You're crazy. But also funny. And nice.");
            }
            text(' ');
            if (t.ran === 5) {
              text("Honey. I always love hearing that from you. Thanks for everything you've done for me.");
            }
            text(' ');
          } else {
            text(' ');
            if (t.willpower >= 15) {
              text(' ');
              if (t.ran === 1) {
                text("You can be nice sometimes. I'd like to see more of that man.");
              }
              text(' ');
              if (t.ran === 2) {
                text("Haha… You're like a double-edged sword…");
              }
              text(' ');
              if (t.ran === 3) {
                text('Thank you. Can we just… Remain in this moment? No more fucked-up stuff, okay?');
              }
              text(' ');
              if (t.ran === 4) {
                text("I really appreciate when you're nice like this. I hope things can stay that way.");
              }
              text(' ');
              if (t.ran === 5) {
                text("Now this is the husband I like. Not the other side you've displayed lately…");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("Oh, you're so right. (fake smile) I. Love you!");
              }
              text(' ');
              if (t.ran === 2) {
                text('Oh, I should consider myself… lucky I guess (fake smile).');
              }
              text(' ');
              if (t.ran === 3) {
                text("Stop it, husband. You're way… too kind (fake smile).");
              }
              text(' ');
              if (t.ran === 4) {
                text("Oh, thank you. You're… wonderful too.");
              }
              text(' ');
              if (t.ran === 5) {
                text('Thank you husband. I love you (fake smile).');
              }
              text(' ');
            }
            text(' ');
          }
          text('   ');
        });
        html(
          "<br><br> Your wife's <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong>" +
            ' toward you have increased!   ',
        );
        t.npc.happiness += 1;
        t.npc.masterlove += 1;
        text('   ');
      }
      text('     ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> Your words are not received as you hoped they would be. <br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.willpower >= 10) {
            text(' ');
            if (t.ran === 1) {
              text('Sorry, what was that?');
            }
            text(' ');
            if (t.ran === 2) {
              text('I can look after myself. I hope you realize that.');
            }
            text(' ');
            if (t.ran === 3) {
              text('Ehm. Okay… Stop overdoing it. Haha…');
            }
            text(' ');
            if (t.ran === 4) {
              text('Goddess? Wow. You really want to get inside my pants don’t you (cocky smile)?');
            }
            text(' ');
            if (t.ran === 5) {
              text('Well, technically, you could. Haha…');
            }
            text(' ');
          } else {
            text(" Oh, Master… I mean, husband. You're the best (fake smile)! ");
          }
          text(' ');
        });
        text(' ');
      }
      text('     ');
      s.action2b = true;
      text(' ');
    }
    text('     ');
    if (s.action === 3) {
      text(' ');
      t.isincafe = true;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.stampoints -= 1;
      text('   ');
      t.int = true;
      text(' ');
      t.ran = random(1, 5);
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= t.npc.int;
      text(' ');
      if (t.npc.scarefactor >= 3) {
        s.chance -= 10;
      }
      text(' ');
      if (s.aca >= 80 || s.tech >= 80) {
        s.chance += 15;
      }
      text(' ');
      if (s.aca >= 90 && s.tech >= 90) {
        s.chance += 15;
      }
      text('   You try to have a long and deep conversation with ');
      show(t.girlname, '_girlname');
      html(
        ", hoping that it'll stimulate both your intellects to new heights, as well as improving your knowledge of each other. You round up the conversation by saying: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "And that's fascinating. Don’t you think? We're actually not alone out there. Someone is most certainly watching us.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "And that's why you shouldn’t listen to salesmen, vendors and market people. They're permanently damaged by their profession. ",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "So that's why the Esterhazy foundation was so successful. They started by coding games in SkyWrite. The rest is history.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text("Utterly legendary. You’d never know it was real if you didn't actually see it happen.");
        }
        text(' ');
        if (t.ran >= 5) {
          text(
            'That means that time is relative. And every step we take towards that outcome, would actually block time. Or am I wrong?',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your words affect the girl in a positive way. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.willpower >= 5) {
            text(' ');
            if (t.girlid >= 17) {
              text(' ');
              if (t.ran === 1) {
                text("Yeah, I know. It's really fascinating. Haha, I won't be able to sleep after this conversation.");
              }
              text(' ');
              if (t.ran === 2) {
                text('Oh I agree. Completely. I have to rethink my way of viewing humanity as a species.');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  'Wow. Yeah. One should perhaps think more in "code". I never imagined that our technological advancement could\'ve been sparked by something so simple.',
                );
              }
              text(' ');
              if (t.ran === 4) {
                text('Haha… Absolutely fantastic. Wow… This has really inspired me.');
              }
              text(' ');
              if (t.ran === 5) {
                text("No, you're absolutely right. ");
                if (t.int >= 40) {
                  text("That's a very relevant conclusion.");
                } else {
                  text("Haha. You're so smart, husband.");
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              t.cafesay = true;
              text(' ');
              include('SlaveSay');
              text(' ');
            }
            text('  ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("Wow. Sir! You're so fascinating.");
            }
            text(' ');
            if (t.ran === 2) {
              text("I agree 100%, husband. They're vermin.");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'Too much for this sla… Your wife to grasp, husband, but you sound so intelligent when you speak like that. (smile)',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text("Wow. I cannot believe what I just heard. You're so bright, husband (fake smile).");
            }
            text(' ');
            if (t.ran >= 5) {
              text("That's too advanced for me. Good thing I have Ikaanos' brightest man as my husband. ");
              if (s.masterint <= 59) {
                text('(fake smile)');
              }
            }
            text(' ');
          }
          text(' ');
          if (t.willpower >= 15 && t.masterlove <= 40) {
            text("But… don't forget we still have some stuff to… talk about if this is gonna work. Okay? ");
            if (t.scarefactor >= 2) {
              text("Especially after how you've used me.");
            }
          }
          text('   ');
        });
        text('   ');
        if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.ran <= 2 && t.npc.int <= 99, true, t.npc.int, 100)) {
          html("<br><br>Your wife's <strong>INTELLIGENCE (+1)</strong> has increased!");
          t.npc.int += 1;
        }
        text('   ');
        if (t.ran <= 2 && t.npc.masterlove <= 89) {
          html('<br><br>Her <strong>Affection (+1)</strong> toward you has also increased!');
          t.npc.masterlove += 1;
        }
        text(' ');
        if (t.ran === 1 && s.masterint <= t.npc.int) {
          html("<br><br>Your wife's great mind has increased your own <strong>INTELLIGENCE (+1)</strong> as well!");
          s.masterint += 1;
        }
        text('   ');
      }
      text('       ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> Your wife is unfortunately not on the talkative side today. ');
        if (t.npc.willpower <= 4) {
          text('She tries her best to be good company, however.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.willpower >= 5) {
            text(' ');
            if (t.ran === 1) {
              text('(Yawn) I don’t know. That sounds kinda… Spaced out.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Haha, I actually know several nice salesmen. And saleswomen. So I have to disagree.');
            }
            text(' ');
            if (t.ran === 3) {
              text("It’s in the past, history. And that's why it doesn’t matter anymore. Not here on Raana.");
            }
            text(' ');
            if (t.ran === 4) {
              text('(Yawn) Sorry. I’m feeling a bit off today.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Sorry, I lost you there. Too much noise in here.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('(Fake smile) Oh wow!');
            }
            text(' ');
            if (t.ran === 2) {
              text("(Yawn). Mmh… You're absolutely right, dear.");
            }
            text(' ');
            if (t.ran === 3) {
              text('(Yawn). So. Interesting! (Fake smile)');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Yawn). Oh… Yes. Wow. So interesting!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text('     ');
      s.action3b = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.mscaving === 25) {
    text(' ');
    delete t.checkstats;
    text(' ');
    s.nodel = true;
    text('  ');
    if (s.gagga !== true) {
      text(' ');
      t.ran = random(1, 3);
      text(' ');
      t.ran2 = random(1, 5);
      text(' ');
      if (s.restplace === 0) {
        text(' Which restaurant in Ikaanos do you want to visit with ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' tonight? <br><br>' +
            ' Dressing your wife properly will increase your chance at gaining Influence bonuses. ',
        );
      }
      text(' ');
      if (s.event === 0) {
        text(' ');
        if (s.restplace >= 1) {
          text(' ');
          s.wpic = 1;
          text(' ');
          t.noback = true;
          text(' ');
        }
        text(' ');
        if (s.restplace === 1) {
          text(' ');
          if (t.ran === 1) {
            html(
              "You order a horse drawn carriage and let it take you over the bridge to Emerald Island where it stops right outside The Golden Dragon restaurant. This is one of Ikaanos' finest establishments – which is clearly noticeable with its hand-painted windows, meticulously timber-framed upper floor and tribalist art. <br>" +
                '<br>' +
                " After entering, you're immediately catered by a lean, sandy-haired waiter who places you at a secluded table far away from the commotion around the scene in the middle of the great hall. ",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('You decide to walk together with ');
            show(t.npc.girlname, '_npc.girlname');
            html(
              ' over the bridge to Emerald Island and continue up along Red River, through the pleasant "viraxian boardwalks" that are frequently visited by Emerald Island\'s upper-class families. Far on the other side of Red river, one can see the sprawling Docks district, looking like a mire of old, sagging houses, partially engulfed by billowing smoke rising from chimneys and loading facilities.  <br>' +
                '<br>' +
                " Ten minutes later, you're greeted by a black-haired waiter at The Golden Dragon who places you in a secluded corner right next to the restaurant's entrance. <br>" +
                "<br> The beautiful scenery has improved your wife's <strong>Happiness (+2)</strong>",
            );
            if (s.weatherroll <= 4) {
              text(' - despite the pouring rain');
            }
            text('! ');
            t.npc.happiness += 2;
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text(' You take a horse carriage together with ');
            show(t.npc.girlname, '_npc.girlname');
            html(
              ', aiming for The Golden Dragon over on Emerald Island. You pass through a large crowd on Hamilton Square before entering the quieter streets of Crystal Hills and continue up to Eszra street where the driver bids you farewell. <br>' +
                '<br>' +
                " It takes less than five minutes before you're seated at a fancy table dressed in white cloth, crowned by candles that illuminate your wife's face in a dreamy shimmer. ",
            );
          }
          text(' ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          text(' ');
          s.cash -= 500;
          text(' ');
        }
        text(' ');
        if (s.restplace === 2) {
          text(' ');
          if (t.ran === 1) {
            html(
              "You decide to take your wife up north, toward Hamilton Square and its busy streets, where you end up outside Bianchi's famous restaurant. <br>" +
                '<br>' +
                " After waiting in line for ten minutes, you're greeted by dark-skinned waiter who provides a table for two very close to the bar. ",
            );
          }
          text(' ');
          if (t.ran === 2) {
            html(
              'The two of you take a stroll up north, past Hamilton square, and enter the prestigious establishment of Theodore Bianchi, where one of his waiters places you underneath an old oak tree in the outdoor seating area behind the great hall. <br>' +
                '<br>' +
                ' A dozen smaller lights hang from the tree above you, creating a cozy atmosphere that illuminates your beautiful wife in a way that makes others turn their heads to marvel at the girl and the lucky man who gets to sit with her. ',
            );
            s.treespec = true;
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "You and your wife head north, through Hamilton square, and manage to get a table at the popular Bianchi restaurant. This establishment usually forces its customers to wait in line outside before they're able to enter, as it's almost always crowded with middle-class people who don’t have access, or the money, to eat at Emerald Island's finer places.",
            );
          }
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
          s.cash -= 300;
          text(' ');
        }
        text(' ');
        if (s.restplace === 3) {
          text(' ');
          if (t.ran === 1) {
            html(
              "You take your wife over to Westside, walking past the marches of Marston Swamp, where you're able to hear distant thuds of assault rifles.  <br>" +
                '<br>' +
                " Ten minutes later, you're standing outside the quaint, medieval-esque restaurant called Melrose Bar, where you're able to get a nice table down in the basement, right next to a decorative gothic plate armor.  ",
            );
          }
          text(' ');
          if (t.ran === 2) {
            html(
              "You order a horse carriage that takes you and your wife west, toward Melrose Bar. Unfortunately, your romantic tour is abruptly interrupted by a horde of pestering urchins that throw small rocks at anything passing their corner. The horse driver manages to escape them by turning into one of the busier streets leading to the Assembly plant, leaving you without any physical injuries. You know who those kids are, however, and this is not the first time they've disturbed you. <br>" +
                '<br>' +
                " With your hearts still pounding from the incident, you're greeted by Mr. Timbral, one of the owner's many brothers, who personally sees that you get a table for two in a secluded alcove, next to a fancy Scandinavian painting depicting red cottages in a leafy rural setting. ",
            );
            if (s.stampoints >= 5) {
              html("<br><br> You've lost <strong>3 Stamina points</strong>! ");
              s.stampoints -= 3;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            html(
              'You decide to take your wife on stroll toward Westside to visit the quaint and unique establishment known as Melrose bar.  <br>' +
                '<br>' +
                ' Your walk takes you through the northern parts of Marston Swamps, where beggars and other outcasts, known as "The people of the Abyss", live in deplorable housing units, half-sunken into the water-infested slopes that was once an upper-class park during the pre-Severance era. <br>' +
                '<br>' +
                ' After finally reaching your destination, a dark-skinned waitress takes you to a special alcove known as the "reader\'s den", with walls covered in old books.  ',
            );
            if (t.npc.girlid === 1 && t.ran2 === 1) {
              html(
                '<br><br><strong>Lovisa:</strong> <em>' +
                  "Oh… Wow. I've been here before. With Mr. Robert. He especially asked for this alcove. I don’t remember why exactly…</em>" +
                  ' ',
              );
            }
            text(' ');
          }
          text(' ');
          addmins(12);
          text(' ');
          s.daycount += 2;
          text(' ');
          s.cash -= 100;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 1) {
        text(' ');
        s.wpic = 2;
        text(' ');
        s.break = true;
        text(' ');
        s.music = 3;
        text(' ');
        s.wrest = true;
        text(' ');
        if (s.restplace === 1) {
          text(' ');
          s.dfood = random(1, 7);
          text(
            " After waiting for almost an hour, you're served by a pair of waitresses who bring you four large plates crammed with food. Today's special is ",
          );
          if (s.dfood === 1) {
            text(
              '"The Voyage Underneath the Sea" – a delicious mix of steelblades, fawnfish, yellow shrimp and three other aquatic animals together with spicy sauces and domestic potatoes and broccoli crowned with garlic butter.',
            );
          }
          text(' ');
          if (s.dfood === 2) {
            text(
              '"The Age of Elvis" – consisting of over 20 hamburgers forming two small pyramids. They differ in size and seasoning and vary in composition from fully vegetarian to reptile avian. Five different types of French fries and ten colorful dips add further to the palette of deliciousness.',
            );
          }
          text(' ');
          if (s.dfood === 3) {
            text(
              "\"Esterhazy's Stews\" – the famous recipes from Earth's brainchild and tech-God are more pleasing to the taste buds than to the eye. A wide variety of vegetables and spices float around in four large kettles that take up a large portion of the table. There's also a basket of newly baked bread on the side.",
            );
          }
          text(' ');
          if (s.dfood === 4) {
            text(
              '"A Heaven of Hickory" – that transports the diner into an interesting world of grilled meat laced with unique spice mixes and seasoning. Ribs, fillet and chunks of pork float around in a haze of smoke that\'s further enhanced by the side dishes – French fries, potato salad, grilled leeks and fried chili cheese balls.',
            );
          }
          text(' ');
          if (s.dfood === 5) {
            text(
              '"The World of Raana" – an interesting mix of over 35 mini dishes that takes the table guests on a remarkable journey from New Eden, to the outposts of Gandaria, deep into the swamps of Westside and then back through the sophisticated districts of Crow\'s End and North Whitehaven. There\'s something for everyone.',
            );
          }
          text(' ');
          if (s.dfood === 6) {
            text(
              '"The Golden Dragon" – a sophisticated 19th century inspired dinner with grilled dragon eel, smoked salmon, leeks, lettuce and Hasselback potatoes. It feels like you\'re really dining in a restaurant from the late 1800s, as even the plates are guaranteed to be of genuine age, imported from Earth centuries ago when the gates were still open.',
            );
          }
          text(' ');
          if (s.dfood === 7) {
            text(
              '"Pizza Night" – consisting of an age-old bread-based delicacy that was very popular during the 21st century. Eight smaller dishes honor crusty pan pizzas, the Scandinavian "kebabpizzan" and Italian variants with lots of pepperoni and mozzarella cheese. Additional bread, five different sauces and bowls of spices make room for a lot of experimentation that\'ll leave every guest satisfied.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.restplace === 2) {
          text(
            " Bianchi's popularity stems from its rich buffets that cycle between three different themes. Today's table ",
          );
          if (t.ran === 1) {
            text(
              'offers a plethora of Thai delicatesses – sweet-baked salmon, fried shrimps, peanut sauce, curry-fried rice, beef and various vegetables. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'offers a cut through the North European kitchen – meatballs, sausages, various types of fish and three different sauces with varying degrees of intensity. The protein-rich table also offers potatoes, rye bags (became popular in the late 21st century) and fried onions.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "offers a mix of Middle-Eastern and African delicatesses. It's mostly Lebanese food, however, with a rich combination of small courses that you're able to dip in up to ten different sauces.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.restplace === 3) {
          text(
            ' Melrose Bar always offers their "Angevin plate" to customers and you\'re not able to choose food from a menu. The Angevine plate is a medieval-inspired table buffet adapted to the tongue of modern man – with a touch of local Raanic fauna. Chicken, beef, poultry, lamb and grouse mix with lizard tail meat, local fish and a large domestic animal resembling a 3-foot bat.  ',
          );
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.willpower >= 10) {
            text(' ');
            if (t.npc.masterlove <= 24 || t.npc.scarefactor >= 3) {
              text(' ');
              if (t.ran === 1) {
                text("Okay. Is this a way to say you're sorry?");
              }
              text(' ');
              if (t.ran === 2) {
                text('Wow. This is fancy. What are you up to, husband? (fake smile)');
              }
              text(' ');
              if (t.ran === 3) {
                text('(Long, awkward silence) Hmm… I guess food never hurts.');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("This was a great idea. Thanks, honey (smile). I'm starving. ");
              }
              text(' ');
              if (t.ran === 2) {
                text('Good thing I didn’t eat much for breakfast. This will be great. Thanks for taking me, husband.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Wow, look at all these people. ');
                if (s.arenascore >= 60) {
                  text(
                    "And they're looking at us. Haha. No wonder. I'm sitting here with a famous arena champion. (smile)",
                  );
                }
              }
              text(' ');
              t.ran = random(1, 3);
              text(' ');
              if (s.restplace === 1) {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "Oh. Look over there. It's Melissa Adler. One of the daughters of the high-Chancellor! Well, he has like 25 kids so I guess you're bound to run into them while you're at a place like this.",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text("So… 500 bucks. That's a lot of cash to spend on a simple girl like me. Haha.");
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "Oh look, they're lighting up all the candles. Nice. This restaurant is so sophisticated. Better than that Melrose Bar place. ",
                  );
                  if (t.npc.girlid === 1) {
                    text('Even if I do like medieval places.');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.restplace === 2) {
                text(' ');
                if (t.ran === 1) {
                  text("MMh… So much food. I think I'm gonna explode.");
                }
                text(' ');
                if (t.ran === 2) {
                  text(' ');
                  if (s.treespec === true) {
                    text(
                      'Oh, wow. By the way… This tree. I remember hearing about it. One of the first oaks planted here, by the second wave.',
                    );
                  } else {
                    text("Anyway… I'm gonna go high-protein today. I don’t want to upset my stomach.");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 3) {
                  if (s.treespec === true) {
                    text("And this is the best place of Bianchi's. Under the Italian oak. It's so beautiful. ");
                    if (s.weatherroll <= 4) {
                      text("Too bad it's raining.");
                    }
                  } else {
                    text('Anyway, be better hurry. Those plates are running out fast.');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.restplace === 3) {
                text(' ');
                if (t.ran === 1) {
                  text("MMh! Grouse! My favorite. Well, every girl's favorite. So delicious.");
                }
                text(' ');
                if (t.ran === 2) {
                  text('Leave as much fish as possible for me, please. You can have the beef if you want.');
                }
                text(' ');
                if (t.ran === 3) {
                  text("This is great. So much protein. Let's hope the wine is enough to swallow all this down.");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                "This is great, husband. I'm so glad you took me here. Now let's hope this sl… I'll not get too stuffed. Need to check my weight.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text("I am so, so, so thankful for this. You're the best husband in the world.");
            }
            text(' ');
            if (t.ran === 3) {
              text("You're so fantastic, husband. The best!");
            }
            text(' ');
            if (t.npc.scarefactor >= 3 || t.npc.masterlove <= 39) {
              text(' (Fake smile)');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        t.noback = true;
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        html(' You try to socialize with your wife, hoping to learn something interesting about her past. <br><br>');
        t.noback = true;
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        if (t.willpower >= 5) {
          text(' ');
          if (t.npc.masterlove <= 24 || t.npc.scarefactor >= 3) {
            html(
              ' <strong>You:</strong> <em>' +
                "Hey, I know it's been pretty stiff around us, but this is a great moment to break the ice. So… Please, tell me a good story about your life.</em>" +
                '<br><br>',
            );
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text("I don’t wanna talk with you, okay? We're not friends. But thanks for the food!");
              }
              text(' ');
              if (t.ran === 2) {
                text('Thanks for the food, but this isn’t gonna repair the damage done, okay?');
              }
              text(' ');
              if (t.ran === 3) {
                text('I don’t wanna get personal. I hope you understand why… But thank you for the food.');
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' ');
            t.resttalk = true;
            text(' ');
            include('SlaveSay');
            text(' ');
          }
          text(' ');
        } else {
          html(
            ' <strong>You:</strong> <em>' +
              "My beautiful, wonderful, and very obedient wife! Haha. It's so nice being here with you. You're so intriguing. Please, tell me a good story about yourself. </em>" +
              '<br><br>',
          );
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "Oh, there's nothing interesting to say about me. This is your night, okay, husband? Let me entertain you with laughs and witty jokes instead.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Oh, dear husband. I am not interesting. My old life doesn't matter anymore. I want to hear more about you.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('Oh, I am just boring, Mast… Husband. Please, tell me more about you instead.');
            }
            text(' ');
            if (t.npc.scarefactor >= 3 || t.npc.masterlove <= 39) {
              text('(Fake smile)');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text(' ');
        t.noback = true;
        html(' <strong>You:</strong> <em>Waiter! More wine here, please.</em><br><br><strong>Waiter:</strong>');
        el('em', {}, () => {
          text(' ');
          if (s.restplace === 1) {
            text("Of course, Sir. Here you go. House's finest!");
          }
          text(' ');
          if (s.restplace === 2) {
            text("Aye. I'll be right with you, Sir.");
          }
          text(' ');
          if (s.restplace === 3) {
            text('Alright. Let me check the cellar. Be right back, Sir.');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.restplace === 1) {
          text(
            "You're served an additional bottle of Golden Dragon standard, which belongs to the more expensive half of Ikaanos' house wines.",
          );
        }
        text(' ');
        if (s.restplace === 2) {
          text('You\'re served a carafe of "Italian" wine, that goes well together with tonight\'s buffet. ');
        }
        text(' ');
        if (s.restplace === 3) {
          text(
            "You're served an additional bottle of Melrose's house wine. It's dry, with a discrete taste, but sufficiently strong to guarantee a nice evening.",
          );
        }
        text(' ');
        s.tookwine = true;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        html(' You decide to end your dinner evening and head back home to Redhaven. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.willpower >= 10) {
            text(' ');
            if (t.npc.masterlove <= 24 || t.npc.scarefactor >= 3) {
              text(' ');
              if (t.ran === 1) {
                text('Well, I feel a bit better, but we still leagues to travel before things will get really good.');
              }
              text(' ');
              if (t.ran === 2) {
                text("I deserved this. So much. You're not getting a thank you.");
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  'I would\'ve given you a wholehearted "thank you" if I knew this would be the new norm. (fake smile) Alright, after you, husband.',
                );
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('Thank you so much for this, husband. It was lovely.');
              }
              text(' ');
              if (t.ran === 2) {
                text('I really enjoyed this. Thanks, husband.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Haha… I had so much fun. Thanks, husband. I really needed this');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("You're the best, Master! Thanks. I mean… husband, of course.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Thank you. You're the best man I know!");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'This was great. Perfect. Splendid. Awesome. Thank you, Maste… Husband. I had the greatest night of my life.',
              );
            }
            text(' ');
          }
          text(' ');
        });
        html("<br><br> Your wife's <strong>Happiness (+2)</strong> has increased! ");
        t.npc.happiness += 2;
        text(' ');
        if (t.npc.scarefactor >= 3) {
          html('<br><br> Her <strong>Anger (-1)</strong> has also decreased!');
          t.npc.scarefactor -= 1;
          text(' ');
        }
        text(' ');
        if (t.npc.wear === 'formal' || t.npc.wear === 'formal2' || t.npc.wear === 'eden') {
          html('<br><br>');
          if (s.restplace === 1) {
            t.inf = 4;
          }
          if (s.restplace === 2) {
            t.inf = 3;
          }
          if (s.restplace === 3) {
            t.inf = 1;
          }
          text(' Your ');
          el('strong', {}, () => {
            text('Influence (+');
            show(t.inf, '_inf');
            text(')');
          });
          text(' has increased! ');
          if (t.inf !== undefined) {
            s.credit += t.inf;
          }
          text(' ');
        }
        text(' ');
        delete s.restplace;
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text('  ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 26) {
    text(' ');
    t.nogo = true;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.mpic = 40;
      html(
        " You approach the St. Christoper Armitage building. This was once a place of rest and meditation for pilgrims, now it's used by impoverished members of the local Catholic community.  <br>" +
          '<br>' +
          " You spot an older man in his 60s watering some plants next to the entrance. From Rosita's description, it looks like Hernando, her father. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.mpic = 41;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("Mr. Ice? My name's ");
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". I'm a friend of Rositas. Excuse me for getting straight to the point here but she told me you were in some kind of trouble?",
        );
      });
      html(
        '<br><br><strong>Hernando:</strong> <em>' +
          '(Spanish accent) Who are you? You got news about my daughter? She has many acquaintances. And I have no business with them! Go away. Please.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "No. I'm a real friend. She told me to… to say that your little honeyeater sent me to you, Mr. Ice. </em>" +
          "<br><br> Hernando shines up with a smile on his face and responds after a moment's silence: <br><br>" +
          '<em>' +
          "Oh. My Rosita. My little Rosita. … I miss her so. I always cry when I see her at that place. She's doing it for her family. Oow… St. Mary is watching over her but… but. Aw. Never mind. So, a friend of hers. Greetings. Finally, here's a man that doesn't do depraved, unchristian things with my daughter.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "… So. You're having trouble? Rosita mentioned something about a crew that's extorting you?</em><br>" +
          '<br><strong>Hernando:</strong> ',
      );
      el('em', {}, () => {
        text('Y… yes. ');
        if (s.faction.ikaanos.control >= 90) {
          text('Despite the iron fist of the Skyguard and the recent purges of raiders');
        } else {
          text('You see');
        }
        text(
          ", there's a gang of hoodlums; goonies, idiots, calling themselves The Jaggernic Seniors. They dwell in this self-made fortress down in Stokke Hills. They demand much money, twenty golden dollars per week from families up here. It's awful. We're on our knees!",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Let me deal with them, Mr. Hernando. You've paid your last gold to them. I promise.</em><br><br>" +
          '<strong>Hernando:</strong> <em>' +
          "No, you don’t understand. They are goonies but they are strong. Their leader, Mr. Dolken, carries an automatic rifle that he took from a skyguard captain. The rest are hardened punks that know how to defend themselves. It's not an easy fight. Even for a man of caliber.</em>" +
          "<br><br><strong>You:</strong> <em>I'll approach this professionally. There's no need to worry.</em>" +
          '<br><br><strong>Hernando:</strong> <em>' +
          'Thank you for even considering it. But I demand nothing. I expect nothing. If you see my little honeyeater again, send her my love. Okay?</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>You:</strong> <em>Good day, Hernando. </em><br><br><strong>Hernando:</strong> ');
      el('em', {}, () => {
        text('May all the saints watch over you, ');
        show(s.mctitle, '$mctitle');
        text('.');
      });
      s.quest_rosita = 2;
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 27) {
    text(' ');
    t.nogo = true;
    text(' ');
    s.mpic = 42;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You enter a backyard alley filled with debris and half-finished projects. It looks like something straight out from a comic series. <br>' +
          '<br>' +
          " You don’t have time to fully take in the fascinating sight before a man in his early 20s appear from behind a curtain, brandishing a well-polished automatic rifle, as if it was a signet ring. He's followed by two other men, one holding a frightening sledgehammer in his hands. <br>" +
          '<br><strong>Leader:</strong> <em>' +
          "And who the hell are you? Stompin' in on another man's property like this. It's against the law.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('I am Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". You've heard of me? Hernando Ice in Marston Avenue is now under my protection. Stop harassing him. I'll wipe out this entire block if I hear you've even walked past his house from now on. Understood?",
        );
      });
      html('<br><br>');
      if (s.mcpower >= 35) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/35)!');
          });
        });
        html(
          "<br> The punks react strongly to your name. It's obvious that they've heard about you. <br><br>" +
            '<strong>Dolken:</strong> ',
        );
        el('em', {}, () => {
          text('Okay, Okay. I didn’t know he was that important, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". We only wanted to make business with him and the rest of his lot up there. Got some lovely daughters has he not? Anyway, we won't disappoint you. Message is clear.",
          );
        });
        html('<br><br>');
        include('Journal');
        text(' ');
        s.quest_rosita = 3;
        text(' ');
        s.gooniesremain = true;
        text(' ');
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/35)!');
          });
        });
        html(
          '<br> The punks seem oblivious to your name. <br><br><strong>Leader:</strong> <em>' +
            '(Laughter) Boys. This emkid here needs to be taught a lesson. Destroy him!</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.mpic = 46;
      html(
        ' The debris-ridden yard turns silent – with gun smoke floating around like a thick jungle mist. <br>' + '<br>',
      );
      include('Journal');
      text(' ');
      s.quest_rosita = 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.mpic = 46;
      html(
        ' You find some odd items lying around that might be interesting to investigate further. <br><br>' +
          '<strong> x2 Artifacts (Uncommon) added to Inventory!<br> Strange cipher added to <div class="green">' +
          'Library!</div><br> x45 units of Merchandise added to Inventory!<br> </strong> ',
      );
      s.missiontake = true;
      text(' ');
      s.swag += 45;
      text(' ');
      s.ownartifact2 += 2;
      text(' ');
      s.owntext2 = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 28) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You catch Rosita out in the main hall, where she's diligently scouring the grounds for new customers. She somehow sees that you bring news by the look in your eyes and pulls you into one of the private rooms behind the serving hall when you signal that you want to have a word with her.  <br>" +
          "<br><strong>Rosita:</strong> <em>What's with that smile? You met my father?</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "It's done. The Jaggernic Seniors will not trouble your family anymore. They're under my protection now.</em>" +
          '<br><br> Rosita throws herself around you, her arms locking you in a shivering, tight embrace.  <br>' +
          '<br><strong>Rosita:</strong> ',
      );
      el('em', {}, () => {
        html(
          "Oh, thank you, Mister. Thank you so very much! You've done a great deed and saved my family from a fate worse than mine. I am forever in your debt. <br>" +
            '<br>' +
            " There is nothing more I can do to repay you than what I'm already doing, offering my smile, my mouth, my body. (Laughter) The only way would be if I was transferred to your household through a buyout – as we joked about before. Understand me that I would gladly do so but I know such a steep sum is probably even too much for a man of your caliber. <br>" +
            '<br> Anyway, thank you. Thank you, dear ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(" <strong>You:</strong> <em>(wink) I'll see what I can do. Bye for now, little honeyeater.</em>");
      s.quest_rosita = 4;
      html('<br><br><br><br>');
      include('MissionComp');
      html("<br><br><center><strong>NEW TASK:</strong> Acquisition of Rosita Ice (Furry's Tavern)</center>");
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 29) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' <strong>You:</strong> <em>' +
          "I believe you hear this all the time but what would you be willing to accept for transferring Rosita Ice's slave contract to me?</em>" +
          '<br><br><strong>Furry:</strong> ',
      );
      el('em', {}, () => {
        text("Gettin' fond of the wares are we, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(
          "? Normally, I don’t allow customers to scabble over my goods but she's on the way out. Getting too old. I'd probably sell such a squat for 20k's but she's yours for a meager eight thousand dollars. Deal? ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.blockadd = 1;
      text(' ');
      t.outadd = 210;
      text(' ');
      t.call = 210;
      text(' ');
      include('IncludeSlave');
      text(' ');
      s.ownrosita = 1;
      text(' ');
      s.cash -= 8000;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 30) {
    text(' ');
    t.nogo = true;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.mpic = 43;
      html(
        " You're standing in Harbor Park, a 300-year-old oak-covered remnant from the pre-Severance era. It's eerily quiet in here <br>" +
          '<br> Three statues of old settler leaders dominate the center of the park. <br><br>' +
          " There's also a huge stone slab in the middle of the three moss-covered statues.   ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' Moving the stone slab would be an insurmountable task for one person. <br><br>');
      if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Are you serious? Why would we do that?</em><br><br>');
      }
      text(' ');
      t.strneed = 250;
      html(' <strong>Combined Strength requirement:</strong> 250. <br><br><strong>My Strength:</strong> ');
      show(s.masterstrength, '$masterstrength');
      t.strneed -= s.masterstrength;
      html('<br>');
      if (s.cslot1 >= 1 && s.cs1_str >= 1) {
        el('strong', {}, () => {
          show(s.cs1_name, '$cs1_name');
          text("'s Strength:");
        });
        text(' ');
        show(s.cs1_str, '$cs1_str');
        t.strneed -= s.cs1_str;
        html('<br>');
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_str >= 1) {
        el('strong', {}, () => {
          show(s.cs2_name, '$cs2_name');
          text("'s Strength:");
        });
        text(' ');
        show(s.cs2_str, '$cs2_str');
        t.strneed -= s.cs2_str;
        html('<br>');
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_str >= 1) {
        el('strong', {}, () => {
          show(s.cs3_name, '$cs3_name');
          text("'s Strength:");
        });
        text(' ');
        show(s.cs3_str, '$cs3_str');
        t.strneed -= s.cs3_str;
        html('<br>');
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_str >= 1) {
        el('strong', {}, () => {
          show(s.cs4_name, '$cs4_name');
          text("'s Strength:");
        });
        text(' ');
        show(s.cs4_str, '$cs4_str');
        t.strneed -= s.cs4_str;
        html('<br>');
      }
      text(' ');
      if (t.strneed <= 0) {
        html('<br><br><div class="green center">STRENGTH requirement reached!</div>');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.mpic = 44;
      text(
        " You're able to push the huge stone slab aside, revealing a set of unusually large stone stairs leading down into Ikaanos' underworld! ",
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.mpic = 45;
      html(
        " You're a bit disappointed when you realize that the stairs end in a small chamber – probably an old urn burial place used by The Great Ikaanians many centuries ago. <br>" +
          '<br>' +
          " There's a very interesting high-tech case on one of the tables down here, however, holding some kind of large contraption. <br>" +
          '<br>' +
          ' A 300-year-old and still burning nanite lamp provides enough light to illuminate most of the room.  ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong> x1 Cyber Cannon added to Inventory!<br> x50 W.E.G.A. cannisters added to Inventory!<br>' +
          '  </strong><br> You also find a strange note attached to the rifle case. ',
      );
      s.owntext2 = 3;
      s.owncyber += 1;
      s.awega += 50;
      s.take = 1;
      html('<br><br><div class="blink_me"><strong>New Town Hall Archive notation unlocked!</strong></div>');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        '<div class="padd70right padd70left written"> My dear son!<br>' +
          " If you're reading this, Haisho Akawana is either dead or has given you free passage to the tomb of his ancestors. I know that the cipher wouldn't be too much trouble for you, but it was paramount to leave out any chance that an outsider would find the whereabouts of this weapon.  <br>" +
          '<br>' +
          " You know what your task is now. Take the case to our contacts in Lake City. Let them study it so that they can harness its powers. There's a war coming. Maybe not tomorrow or next year, but very soon, and we need to make sure that the right people claim victory. <br>" +
          '<br> May good fortune smile upon you! <br><br> Dad. </div>',
      );
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 31) {
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.stampoints -= 3;
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    t.ran3 = random(1, 4);
    text(' ');
    t.name = s.hangname;
    text(' ');
    t.masterlove = s.hangerlove;
    text(' ');
    if (s.hanger <= 17) {
      text(' ');
      include('NewLoad');
      text(' ');
      if (t.npc.nightblock >= 2 && t.npc.analwear >= 30) {
        t.painplug = true;
      }
      text(' ');
      if (t.npc.wear === 'naked' || t.npc.wear === 'harness' || t.npc.wear === 'harness') {
        t.hum = true;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 0) {
      text('   ');
      if (s.hanger === 1) {
        text(' ');
        if (t.ran === 1) {
          text('You decide to bring ');
          show(t.girlname, '_girlname');
          html(
            ' into your living room, where the two of you indulge in a wide variety of history books, magazines and other types of literature you think could interest the girl. <br>' +
              '<br><strong>You:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text(
                "I overheard that you're a big fan of medieval history. This book here has some nice pictures. It's an old pre-Severance volume my brother bought of a Prometheus merchant.",
              );
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                "I want you to look at this tablet. It's an artifact from the 17th century. Priceless. Touch it. You can almost feel the centuries.",
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                "What do you think about this? A 500-page compendium with maps, pictures and texts detailing everything that happened from the fall of The Roman Empire up until the Thiry Years' War. It's one of the most popular post-Severance, old-Earth history books ever produced.",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('You decide you want to spend some time together with ');
          show(t.girlname, '_girlname');
          text(
            ' and prepare a collection of books and other types of literature inside your living room. The volumes range from medieval history to detailed compendiums about native Raanic flora.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('You decide to spend some time together with ');
          if (t.npc.age <= 20) {
            text('young');
          }
          text(' ');
          show(t.girlname, '_girlname');
          text(
            ' inside your living room, where the two of you indulge in everything from talks about the future to the history of old Earth.',
          );
        }
        html('<br><br>');
        if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
          text('  ');
          if (t.npc.willpower >= 5) {
            text(' Unfortunately, ');
            show(t.npc.girlname, '_npc.girlname');
            html(
              ' doesn’t seem too excited about the prospect of having to spend time together with you. Chugging through two hours of resentment is in fact both unpleasant and extremely exhausting. Your <strong>' +
                'Stamina points (-3)</strong> has decreased! ',
            );
            s.stampoints -= 3;
            text(' ');
            if (t.hum === true && t.npc.likesadist <= 39) {
              html('<br><br> The fact that ');
              show(t.girlname, '_girlname');
              text(' isn’t wearing any clothes adds further to her predicament. ');
            }
            html('<br><br>');
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('(Long pause) Thank you for… taking your time. May I go now?');
              }
              text(' ');
              if (t.ran === 2) {
                text('Thanks for taking your time entertaining me. I… appreciate it.');
              }
              text(' ');
              if (t.ran === 3) {
                text("I guess… This was interesting. Sorry if I can't focus. You probably know why. So… ");
                show(s.callname, '$callname');
                text('… Are we done? I have chores to do. ');
                if (t.painplug === true) {
                  text('Even if this butt plug is almost unbearable.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "Can I… borrow these books? I think I'll have a better time processing them if I'm alone. (Long pause) So… I guess we're done? Thank you for your time (fake smile).",
                );
              }
              text(' ');
            });
            html('<br><br> Your genuine attempt has nevertheless managed to increase ');
            if (t.npc.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' <strong>Affection (+1)</strong> toward you! ');
            s.masterlove += 1;
            text('  ');
          } else {
            text(' While ');
            show(t.npc.girlname, '_npc.girlname');
            text(' smiles at you and responds obediently whenever you have a question or make a comment, ');
            if (t.npc.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' devotion has a strong air of fakeness. ');
            if (t.hum === true) {
              text("The fact that she's not wearing any clothes makes the situation even more strained.");
            }
            html('<br><br>');
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Wow, ');
                show(s.callname, '$callname');
                text(". You're really smart. I… I love hanging out with you. ");
                if (t.painplug === true) {
                  text('A… And I love doing it with this huge butt plug in my ass.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                text('(Strained laughter) Oh, ');
                show(s.callname, '$callname');
                text(
                  ", you're so wise. Thanks for teaching me all this new stuff. I'm just a silly girl who knows nothing. ",
                );
                if (t.painplug === true && t.npc.willpower <= -10) {
                  text('(Long pause followed by a fake smile) I deserve having this butt plug up my ass. ');
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "I… really like spending time with you. I hope I've pleased you with my presence as well, even if I'm just a stupid girl.",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text('(Insincere laughter) Oh, I didn’t know that, ');
                show(s.callname, '$callname');
                text('. Thanks for teaching me.');
              }
              text(' ');
            });
            html('<br><br> Your genuine attempt has nevertheless managed to increase ');
            if (t.npc.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' <strong>Affection (+1)</strong> toward you! ');
            s.masterlove += 1;
            text(' ');
          }
          text('   ');
        } else {
          text(
            ' The girl participates wholeheartedly in your conversations, smiling and laughing at historical anecdotes, while also providing you with some new insights about her life. ',
          );
          if (t.hum === true && t.npc.likesadist <= 39) {
            text('There is, however, a rather strained and awkward air about your session, considering ');
            show(t.girlnames, '_girlnames');
            text(' lack of clothes.');
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "Oh. I really love this book. Know that French medieval history is where my heart is. (Long pause) I spent many nights playing old RPGs with Tori and a couple of other kids at Mr. Roberts' Mansion. We had this really long campaign where we built up an entire barony inside the Angevine Empire. Oh… Fun days… (sad smile) ",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                '(Laughter) Mr. Robert, my former Lord, had these mini-medieval fairs with us girls when we lived at his mansion. I remember how fun they were. We cooked, made camps, had sword fights… And in the evenings, he dressed us up in 13th century clothes and made us dance for him, with old medieval songs playing from an ENSYS unit. (Laughter) That was special times.',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "When I was 13, I read through the ENTIRE Encyclopedia Brittanica in just one summer. Can you believe that? Mr. Robert had this pre-Severance edition from 2015 or something. Really, really old and very valuable. Of course he never knew I borrowed those books. I would've been punished. Good thing I was a sneaky girl back then (laughter).",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "(Laughter) Did you know that there's a religious community in Bellemme that live according to \"the medieval ways\"? They're like that old American culture. Amish, I think they're called? Only they're even more strict and doesn’t allow anything, technologically or culturally that came after 1453? That's when the Ottomans conquered Constantinople by the way.",
              );
            }
            text(' ');
            if (t.npc.nightblock >= 2 && t.npc.analwear >= 30 && t.ran >= 2) {
              text('(Moans and shifts position)… This butt plug is really big… And painful… ');
              if (t.npc.likesadist >= 70) {
                text('(smile)');
              }
            }
            text(' ');
            if (t.hum === true && t.npc.likesadist >= 70) {
              html(
                '<br><br>' +
                  "… Sorry if I can't focus. Being exposed like this… it's really… turning me on (blushing face).",
              );
            }
            text(' ');
            if (t.hum === true && t.npc.likesadist <= 39 && t.npc.willpower >= 10) {
              html(
                '<br><br>' +
                  "(Long pause) So… I think I should go and put some clothes on. I'm feeling a bit cold. Thanks for spending time with me.",
              );
            }
            text(' ');
          });
          text(' ');
          if (s.aca + 10 < t.npc.aca && s.aca <= 99) {
            html('<br><br>');
            show(t.girlnames, '_girlnames');
            html(' impressive knowledge about history has increased your <strong>Academic skill (+1)</strong>!');
            s.aca += 1;
          }
          text(' ');
          if (t.npc.aca + 10 < s.aca && t.npc.aca <= 99) {
            html('<br><br>While ');
            show(t.girlnames, '_girlnames');
            html(
              ' knowledge about history is pretty impressive, your extensive insights into the past have actually increased her <strong>' +
                'Academic skill (+1)</strong>!',
            );
            s.av_aca += 1;
          }
          html('<br><br>');
          if (t.npc.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(' <strong>Happiness (+2)</strong> and <strong>Affection (+2)</strong> toward you have increased! ');
          s.masterlove += 2;
          text(' ');
          s.happiness += 2;
          text(' ');
        }
        text('  ');
      }
      text('   ');
      if (s.hanger === 2) {
        text(' ');
        t.nocuddle = true;
        text(' ');
        t.ran = random(1, 5);
        text(' ');
        t.ran4 = random(1, 12);
        text(' ');
        t.ran5 = either(100, 150, 250, 300, 100, 120);
        text(' ');
        t.ran2 = random(1, 6);
        text(' ');
        if (t.ran === 1) {
          text(
            'You decide to spend a couple of hours together with Rebecca and bring out two practice blades as you head toward the old oak.  ',
          );
          if (t.npc.willpower >= 15) {
            text(
              "She raises an eyebrow when she sees your choice but joins you without complaint, rolling her shoulders like she's been waiting for this.",
            );
          } else {
            text('She gives you a respectful bow before taking one of the blades from your hand.');
          }
          html(
            '<br><br>' +
              ' You start with slow drills, then increase the pace until the sound of clashing metal echoes across the courtyard. <br>' +
              '<br>' +
              ' The Celassi sun has drifted steadily across the sky by the time you finally lower your practice swords. With your arms aching, you and your ',
          );
          show(t.callit, '_callit');
          html(
            ' step back from one another and place yourselves on the grass around you, which is trampled from countless exchanges.  <br>' +
              '<br> The session is done for now and you rest for another 15 minutes or so ',
          );
          if (s.weatherroll <= 3) {
            text('underneath the old oak tree, trying to avoid the rain');
          } else {
            text('in the lingering warmth of the ');
            if (s.daycount >= 130) {
              text('afternoon');
            } else {
              text('day that has just started');
            }
          }
          html('. <br><br><strong>Rebecca:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower >= 15) {
              text(' ');
              if (t.npc.masterlove >= 30 && t.npc.scarefactor <= 2) {
                text(' ');
                if (t.ran2 === 1) {
                  text("You're good. (Smiles) But not good enough.");
                }
                text(' ');
                if (t.ran2 === 2) {
                  text("There's nothing like a swordfight… Nice…");
                }
                text(' ');
                if (t.ran2 === 3) {
                  text('I think I had you there, right, Commander?');
                }
                text(' ');
                if (t.ran2 === 4) {
                  text("(Panting) I… I hope I didn't hurt you too bad?");
                }
                text(' ');
                if (t.ran2 === 5) {
                  text('(Long pause) I feel I wanna party… Maybe throw one later today?');
                }
                text(' ');
                if (t.ran2 === 6) {
                  text("(Panting) I hope I didn't make you cry?");
                }
                text(' ');
              } else {
                text(" (Hateful glare) We should've fought with sharpened blades…  ");
              }
              text(' ');
            } else {
              text(' ');
              if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 4) {
                text('(Fake smile)');
              }
              text(' ');
              if (t.ran2 === 1) {
                text('You had me. Congratulations.');
              }
              text(' ');
              if (t.ran2 === 2) {
                text('Thank you for showing me your moves, Sir.');
              }
              text(' ');
              if (t.ran2 === 3) {
                text('Thank you, Sir.');
              }
              text(' ');
              if (t.ran2 === 4) {
                text("You're a really good swordsman, Sir.");
              }
              text(' ');
              if (t.ran2 === 5) {
                text('Thank you very much for teaching me, Sir.');
              }
              text(' ');
              if (t.ran2 === 6) {
                text("I hope I wasn't too bad, Sir.");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (t.ran2 <= 3 && s.melee < t.npc.melee + 5 && s.melee <= 129) {
            s.melee += 1;
            html('<br><br> Your <strong>Melee skill (+1)</strong> has increased! ');
          }
          text(' ');
          if (t.ran2 <= 3 && t.npc.melee < s.melee && t.npc.melee <= 129) {
            s.av_melee += 1;
            t.npc.melee += 1;
            html("<br><br> Rebecca's <strong>Melee skill (+1)</strong> has increased! ");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            ' You decide to spend a couple of hours with Rebecca focusing not on fancy trips to the local coffee house but on close combat, motioning her toward an open space beneath the oak. ',
          );
          if (t.npc.willpower >= 15) {
            text(
              'She cracks her knuckles in anticipation, clearly more than ready to meet you in a match of strength and speed.',
            );
          } else {
            text(
              "She gazes at you submissively, ready to be taken into whatever strenuous tour you've planned for her.",
            );
          }
          html(
            '<br><br>' +
              ' You initiate the first grapple, and she counters immediately, forcing you into a fast, rough exchange of holds and reversals. ',
          );
          if (t.npc.willpower <= 14) {
            text(
              "The former confident raider girl doesn't push herself to her limits, however, fearing that she might upset you if she managed to find a gap in your defenses.",
            );
          }
          html(
            '<br><br>' +
              ' After the hours have passed, both of you are panting heavily, with backs pressed against the old oak as the last of your energy ebbs away. You reach for a pair of beers that you saved for this moment and crack them open, sharing the quiet moment together as your breathing slowly steadies. <br>' +
              '<br><strong>Rebecca:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower >= 15) {
              text(' ');
              if (t.npc.masterlove >= 30 && t.npc.scarefactor <= 2) {
                text(' ');
                if (t.ran2 === 1) {
                  text(
                    "(Panting) Your arms are like that of a beryll monkey. You got reach. That's cheating. Oh, but thanks for the beer.",
                  );
                }
                text(' ');
                if (t.ran2 === 2) {
                  text('I almost had you there, Commander. (Sips beer and closes her eyes)');
                }
                text(' ');
                if (t.ran2 === 3) {
                  text('Wrestling and drinking. Two of my favorite sports.');
                }
                text(' ');
                if (t.ran2 === 4) {
                  text('(Panting) Ah, this is great… Just what I needed.');
                }
                text(' ');
                if (t.ran2 === 5) {
                  text(
                    "(Long pause) Two beers? I didn't know you were poor. Prove me wrong by throwing a kick-ass party tonight.",
                  );
                }
                text(' ');
                if (t.ran2 === 6) {
                  text(
                    "Nice. Smithwicks. My favorite. We never had these out in the raider camps. Just local beer – unless we'd scored a transport. Those were often too heavily guarded though.",
                  );
                }
                text(' ');
              } else {
                text(" (Hateful glare) Beer… You're getting nice all of a sudden?  ");
              }
              text(' ');
            } else {
              text(' ');
              if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 4) {
                text('(Fake smile)');
              }
              text(' ');
              if (t.ran2 === 1) {
                text('You had me. You are the Master of my body in so many ways.');
              }
              text(' ');
              if (t.ran2 === 2) {
                text('Nice. Beer. Thank you, Sir.');
              }
              text(' ');
              if (t.ran2 === 3) {
                text("You're the best. Thank you.");
              }
              text(' ');
              if (t.ran2 === 4) {
                text('Ah, this is great. And thanks for the wrestling match. You are a really strong guy.');
              }
              text(' ');
              if (t.ran2 === 5) {
                text("Thank you very much. I'm happy to be part of this great household.");
              }
              text(' ');
              if (t.ran2 === 6) {
                text('Wonderful, thank you.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (t.ran2 <= 2 && s.masterstamina <= 79) {
            s.masterstamina += 1;
            html('<br><br> Your <strong>STAMINA (+1)</strong> has increased! ');
          }
          text(' ');
          if (t.ran2 === 6 && s.maxstamina <= 79) {
            s.maxstamina += 1;
            t.npc.maxstamina += 1;
            html('<br><br> Rebeccas <strong>STAMINA (+1)</strong> has increased! ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran >= 3) {
          text(
            "  You tell Rebecca to follow you out into the courtyard, where you've planned for the two of you to spend some time together drinking beer and shooting with a practice crossbow. ",
          );
          if (t.npc.willpower >= 15) {
            html(
              ' She raises an eyebrow but smirks, clearly curious about what you have in mind. <br><br><strong>' +
                'Rebecca:</strong> ',
            );
            el('em', {}, () => {
              text(' ');
              if (t.ran2 === 1) {
                text("Beer? You couldn't find anything stronger?");
              }
              text(' ');
              if (t.ran2 === 2) {
                text("Nice. Caps off! Let's do this. ");
                if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 3) {
                  text('(Mutters) Asshole…');
                }
              }
              text(' ');
              if (t.ran2 === 3) {
                text("Shooting and drinking. I love the combination. I'm gonna destroy you.");
              }
              text(' ');
              if (t.ran2 === 4) {
                text('Shooting and drinking. (Laughs) What could go wrong? ');
                if (t.npc.likesadist >= 70 && t.npc.masterlove >= 50) {
                  text("If you lose, you'll go down on me, right?");
                }
              }
              text(' ');
              if (t.ran2 === 5) {
                text('Alright Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. Keep your kids inside. This can get ugly. ');
                if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 3) {
                  text("We all know you're an ugly guy, so…");
                }
              }
              text(' ');
              if (t.ran2 === 6) {
                text("Ah, wonderful. You read my mind. Let's keep this clean now, okay? ");
                if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 3) {
                  text("Don't pull that shit you usually do…");
                }
              }
              text(' ');
            });
            text(' ');
          } else {
            html(
              ' She nods submissively and places herself at your side, crossbow ready. <br><br><strong>' +
                'Rebecca:</strong> ',
            );
            el('em', {}, () => {
              text(' ');
              if (t.ran2 === 1) {
                text('I will prove myself to you, Master. ');
                if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 3) {
                  text('(Fake smile) ');
                }
                text('And thanks for the beer.');
              }
              text(' ');
              if (t.ran2 === 2) {
                text("Nice. Beer. I'll take one right away if it's okay.");
              }
              text(' ');
              if (t.ran2 === 3) {
                text('Shooting and drinking. (Nervous laughter) What could go wrong?');
              }
              text(' ');
              if (t.ran2 === 4) {
                if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 3) {
                  text('(Fake smile) ');
                }
                text('Ah, this is great. I could use some instructions on how to improve my aim.');
              }
              text(' ');
              if (t.ran2 === 5) {
                text("You take the first shot, Sir. Here's a beer. Let me uncap it for you.");
              }
              text(' ');
              if (t.ran2 === 6) {
                text('Go ahead and start, Sir. And allow me to serve you a beer.');
              }
              text(' ');
            });
            text(' ');
          }
          html(
            '<br><br>' +
              ' The old oak tree casts a long shadow over the stone courtyard, making the air feel cooler as you set up your makeshift targets. <br>' +
              "<br> Two hours later, you've downed a total of ",
          );
          show(t.ran4, '_ran4');
          text(' beers and fired over ');
          show(t.ran5, '_ran5');
          text(' bolts at the targets, the courtyard littered with spent arrows and empty bottles. ');
          s.chance = s.ranged;
          s.chance -= t.npc.ranged;
          s.chance += either(-40, -30, -50, 10, 14, 25, 25, 12, 60);
          html('<br><br>');
          if (s.chance >= 1) {
            el('div', { class: 'green' }, () => {
              text('COMPETITION WON (+');
              show(s.chance, '$chance');
              text(')!');
            });
            html('<br><br><strong>Rebecca:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.npc.willpower >= 15) {
                text(' ');
                if (t.ran2 === 1) {
                  text("(Long silence) I don't like to lose.");
                }
                text(' ');
                if (t.ran2 === 2) {
                  text('Hey, you made me drunk on purpose!');
                }
                text(' ');
                if (t.ran2 === 3) {
                  text("Looks like I was destroyed. Gah. You're heavier. Can take more beers. I'm fucking drunk.");
                }
                text(' ');
                if (t.ran2 === 4) {
                  text('Damn, I thought I had you. ');
                  if (t.npc.likesadist >= 70 && t.npc.masterlove >= 50) {
                    text('(Laughs) Guess I will be going down on you now.');
                  }
                }
                text(' ');
                if (t.ran2 === 5) {
                  text("Everyone's safe, except my confidence. Damn. You had me.");
                }
                text(' ');
                if (t.ran2 === 6) {
                  text(
                    "Fuck… You know I perform worse when it's not real, right? I'm a raider girl. We're better when it's live.",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran2 === 1) {
                  text('You won fair and square, Master. Congratulations. ');
                }
                text(' ');
                if (t.ran2 === 2) {
                  text('I am indeed blessed to have such a great marksman as my Master.');
                }
                text(' ');
                if (t.ran2 === 3) {
                  text('Good shooting, ');
                  show(s.callname, '$callname');
                  text('. Congratulations.');
                }
                text(' ');
                if (t.ran2 === 4) {
                  text('You did really well. I had no chance.');
                }
                text(' ');
                if (t.ran2 === 5) {
                  text('Well done, Master. Well done! ');
                  if (t.npc.willpower <= 0 && t.npc.likesadist >= 60) {
                    text('(Smiles) Let my body be your prize.');
                  }
                }
                text(' ');
                if (t.ran2 === 6) {
                  text('Wow. That was amazing. Congratulations, Master Marksman.');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'red' }, () => {
              text('COMPETITION LOST (');
              show(s.chance, '$chance');
              text(')!');
            });
            html('<br><br><strong>Rebecca:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.npc.willpower >= 15) {
                text(' ');
                if (t.ran2 === 1) {
                  text('YEAH! I got this!');
                }
                text(' ');
                if (t.ran2 === 2) {
                  text('You were trying to get me drunk. HA. I still beat you.');
                }
                text(' ');
                if (t.ran2 === 3) {
                  text("You can't beat this girl. ");
                  if (t.npc.masterlove <= 29 || t.npc.scarefactor >= 3) {
                    text('Asshole…');
                  }
                }
                text(' ');
                if (t.ran2 === 4) {
                  text('Damn! Yeah. Well, I knew I was the better fighter anyway. ');
                  if (t.npc.likesadist >= 70) {
                    text("So, you'll go down on me now, right?");
                  }
                }
                text(' ');
                if (t.ran2 === 5) {
                  text('FUCK YEAH! I got you, bastard.');
                }
                text(' ');
                if (t.ran2 === 6) {
                  text("That's the way it should be done. Bullseye! ");
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran2 === 1) {
                  text('I am sorry if I have offended you. I only meant to show you how good I am.');
                }
                text(' ');
                if (t.ran2 === 2) {
                  text(
                    "Oh. You were just unlucky. And all the beers. Probably had a major impact. You're better than me, I know it.",
                  );
                }
                text(' ');
                if (t.ran2 === 3) {
                  text("Sorry. We all know you're better than I. You were just unlucky.");
                }
                text(' ');
                if (t.ran2 === 4) {
                  text('Oh. I won? I was really lucky today, I guess.');
                }
                text(' ');
                if (t.ran2 === 5) {
                  text("Well done. Yeah, I think we must've confused the points. You were probably the winner.");
                }
                text(' ');
                if (t.ran2 === 6) {
                  text("I couldn't have done this without you, ");
                  show(s.callname, '$callname');
                  text(". You are the one who's shaped me into the marksman I am today.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.ran2 <= 3 && s.ranged <= 89) {
            html('<br><br> Your <strong>Ranged skill (+1)</strong> has increased! ');
            s.ranged += 1;
            text(' ');
          }
          text(' ');
          if (t.ran2 >= 4 && t.npc.ranged <= 89) {
            html("<br><br> Rebecca's <strong>Ranged skill (+1)</strong> has increased! ");
            t.npc.ranged += 1;
            text(' ');
            s.av_ranged += 1;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text('   ');
      if (s.hanger === 6) {
        text(' ');
        t.ran = random(1, 10);
        text(' ');
        t.nocuddle = true;
        text(' ');
        t.buystuff = true;
        text(' ');
        t.publicplace = true;
        text(' ');
        if (s.action11b !== true) {
          text(' ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          html(
            ' You decide to take Michelle to Amber Mall up at Hamilton Square, a roughly 15-minute walk away from your home in Redhaven.  <br>' +
              '<br>' +
              ' Amber Mall is a fashionable shopping center that still carries an air from the pre-Severance world, popular among emkids and upper-class socialites from the nearby Emerald City. Yet over the past century, Amber Mall has been steadily overtaken by local street vendors - bringing with them the familiar post-Severance grime and disarray that is almost everywhere in Ikaanos today. <br>' +
              '<br>',
          );
          if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
            text('  ');
            if (t.npc.willpower >= 5) {
              html(
                " Michelle seems distant. It's clear she's upset about something you've done. <br><br><strong>" +
                  'Michelle:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text("You really think bringing me here fixes anything? You don't even get why I'm angry, do you?");
                }
                text(' ');
                if (t.ran === 2) {
                  text('So this is your big idea - pretend nothing happened and take me shopping? Unbelievable.');
                }
                text(' ');
                if (t.ran === 3) {
                  text('You always do this. Distract yourself with pretty lights instead of facing the truth.');
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "Don't act like everything's fine now. You can't just walk me around the mall and expect me to forget.",
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text("I didn't come here to play happy couple, alright? ");
                }
                text(' ');
                if (t.ran === 6) {
                  text('You could\'ve at least said something on the way here. Like… "I\'m sorry"? ');
                }
                text(' ');
                if (t.ran === 7) {
                  text('(Angry stare) You think taking me here will fix everything?');
                }
                text(' ');
                if (t.ran === 8) {
                  text("Okay, this place is nice and everything, but it won't make me forget. Got it?");
                }
                text(' ');
                if (t.ran === 9) {
                  text("You know what? Nah… Forget it. Just forget it. Let's get this over with.");
                }
                text(' ');
                if (t.ran === 10) {
                  text("So, what's the plan here, Sir? Spank me in public?");
                }
                text(' ');
                if (t.hum === true && t.npc.likesadist <= 69) {
                  text("…And having me walk around like this? Shameful! I'm so embarrassed!");
                }
                text(' ');
              });
              text('  ');
            } else {
              html(
                " Michelle seems a bit uneasy but smiles appreciatively at you when you look at here. It's clear she's faking her gratitude, however. <br>" +
                  '<br>',
              );
              t.ran = random(1, 10);
              html('<strong>Michelle:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text('Well, I guess this was… nice of you, ');
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (t.ran === 2) {
                  text('(Fake smile) Thanks for bringing me here, ');
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "I suppose walking around the mall isn't the worst thing you could've done… I'm happy… you took me here.",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text('Thanks, I guess. Thank you very much.');
                }
                text(' ');
                if (t.ran === 5) {
                  text("I'll admit it's… kind of nice here. Thanks for taking me, ");
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (t.ran === 6) {
                  text("You're… the best, ");
                  show(s.callname, '$callname');
                  text('. What are your plans for me here? Maybe we could… buy something nice?');
                }
                text(' ');
                if (t.ran === 7) {
                  text("I guess this mall trip isn't a total disaster… thanks, I guess.");
                }
                text(' ');
                if (t.ran === 8) {
                  text('I really appreciate this, ');
                  show(s.callname, '$callname');
                  text(". (Fake smile) You're a very, very kind ");
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (t.ran === 9) {
                  text('Okay, this is… nice, actually. Thanks for taking me.');
                }
                text(' ');
                if (t.ran === 10) {
                  text('Well, I suppose this was thoughtful… in your own way.');
                }
                text(' ');
                if (t.hum === true && t.npc.likesadist <= 69) {
                  text(' I… I feel a bit embarrassed walking around like this, though.');
                }
                text(' ');
              });
              text(' ');
            }
            html(
              '<br><br> In some way, Michelle <em>does</em> actually appreciate this. Her <strong>' +
                'Happiness (+2)</strong> and <strong>Affection (+1)</strong> toward you have increased! ',
            );
            s.masterlove += 1;
            text(' ');
            s.happiness += 2;
            text('  ');
          } else {
            text(
              " Michelle really appreciates your initiative. You know that the girl's visited this place many times before and she spends a long time marveling at the various items displayed by the quaint boutiques on the upper floor. ",
            );
            if (t.hum === true && t.npc.likesadist <= 69) {
              text('She seems a bit embarrassed about having to walk around without proper clothes, however.');
            }
            t.clothes = either(
              'bikini',
              'strap-bikini',
              't-shirt',
              'top',
              'Eighties jacket',
              'psy-trance skirt',
              'shirt',
              'choker',
              'bracelet',
              'tiara',
              'lip-balm',
              'panty',
              'diadem',
              'ring',
              'revver top',
            );
            html('<br><br><strong>Michelle:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(' (Smiles) Thank you so much for bringing me here, ');
                show(s.callname, '$callname');
                text(', this is really thoughtful of you.');
              }
              text(' ');
              if (t.ran === 2) {
                text("I really appreciate this. It's nice to just spend time together like this.");
              }
              text(' ');
              if (t.ran === 3) {
                text("Wow, thanks! I wasn't expecting this, and it means a lot.");
              }
              text(' ');
              if (t.ran === 4) {
                text("I'm really glad you thought of this. Wow, look at that ");
                show(t.clothes, '_clothes');
                text('. Can we buy it? (Innocent, pleading eyes) Please? ');
                s.action10 = true;
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  "This is perfect, thank you. I'm really happy we're here together. You feel it? These halls. They're… almost magical.",
                );
              }
              text(' ');
              if (t.ran === 6) {
                text('I truly appreciate this, ');
                show(s.callname, '$callname');
                text('. Wow! Hey, look at that ');
                show(t.clothes, '_clothes');
                text(". Lucky girl who'll be wearing that tonight.");
              }
              text(' ');
              if (t.ran === 7) {
                text(
                  "Thanks, I love this. It's exactly what I needed today. So… (wink) How big is your purse? Can we buy something? ",
                );
                s.action10 = true;
              }
              text(' ');
              if (t.ran === 8) {
                text("I'm really grateful you brought me here. It's really nice walking around with you. ");
                if (s.masterage >= 45) {
                  text("(Laughs) People probably think you're my daughter.");
                }
              }
              text(' ');
              if (t.ran === 9) {
                text(
                  "This is amazing, thank you! Ooohh… Look at all these stuffs. They've restocked since I was here last time. ",
                );
              }
              text(' ');
              if (t.ran === 10) {
                text('I really appreciate you thinking of me. Spending time here together is wonderful.');
              }
              text(' ');
              if (t.hum === true) {
                text(' ');
                if (t.npc.likesadist <= 69) {
                  text(' ');
                  t.nogain = true;
                  text(" I don't really appreciate having to walk around like this, however. I feel embarrassed. ");
                } else {
                  text(' Mmmh… By the way, acting like your nude little plaything really turns me on (smiles). ');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (t.nogain === undefined) {
              html(
                "<br><br> Michelle's <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong>" +
                  ' toward you have increased! ',
              );
              s.happiness += 1;
              text(' ');
              s.masterlove += 1;
              text(' ');
            }
            text(' ');
          }
          text('  ');
        } else {
          text('  ');
          t.cashy = either(200, 400, 380, 375, 220, 195, 299, 295, 395);
          text(' ');
          if (s.action10 === true) {
            html(
              " <strong>You:</strong> <em>Of course. I'll buy you a gift. Choose whatever you want, Michelle.</em> ",
            );
          } else {
            html(' <strong>You:</strong> ');
            el('em', {}, () => {
              text(' ');
              t.ran2 = random(1, 4);
              text(' ');
              if (t.ran2 === 1) {
                text("Choose whatever you want from the stores. It's on me. You deserve it.");
              }
              text(' ');
              if (t.ran2 === 2) {
                text("Just let me know if there's something you like. I'll pay. (Wink) This time.");
              }
              text(' ');
              if (t.ran2 === 3) {
                text("You want anything? Choose freely, my dear. It's on me.");
              }
              text(' ');
              if (t.ran2 === 4) {
                text('You can buy whatever you want. Choose with your heart, dear.');
              }
              text(' ');
            });
            text(' ');
          }
          html('<br><br> You decide to let Michelle purchase something ');
          el('strong', {}, () => {
            text('(-$');
            show(t.cashy, '_cashy');
            text(')');
          });
          html(' from one of the stores. <br><br><strong>Michelle:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower >= 5 && (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3)) {
              text(' ');
              if (t.ran === 1) {
                text("Thanks, I guess… but don't think this makes up for what you did.");
              }
              text(' ');
              if (t.ran === 2) {
                text("Fine, thanks for letting me get it. I'm still not over that other thing though.");
              }
              text(' ');
              if (t.ran === 3) {
                text("Yeah, thanks… even if I'm still annoyed with you.");
              }
              text(' ');
              if (t.ran === 4) {
                text("I appreciate it, but don't get used to bribing me with shopping.");
              }
              text(' ');
              if (t.ran === 5) {
                text('Thanks. I suppose this makes me a little less mad… just a little.');
              }
              text(' ');
              if (t.ran === 6) {
                text('Alright, thanks… I guess…');
              }
              text(' ');
              if (t.ran === 7) {
                text("I'm grateful, I guess… but don’t think this cancels out what happened.");
              }
              text(' ');
              if (t.ran === 8) {
                text('Thanks… I… appreciate it.');
              }
              text(' ');
              if (t.ran === 9) {
                text('Okay, thanks. But you still owe me an apology.');
              }
              text(' ');
              if (t.ran === 10) {
                text("Thanks… but I'm not pretending everything’s fine just because I got what I wanted.");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("Thank you so much! This is exactly what I wanted, I'm so happy.");
              }
              text(' ');
              if (t.ran === 2) {
                text('I really appreciate this, it means a lot to me. Thank you.');
              }
              text(' ');
              if (t.ran === 3) {
                text("Wow, thank you! I'm really excited about this. Gonna try it when we get back home.");
              }
              text(' ');
              if (t.ran === 4) {
                text('I love it! Thanks for letting me get this, it makes me so happy.');
              }
              text(' ');
              if (t.ran === 5) {
                text('This is perfect! Thank you, I really appreciate it.');
              }
              text(' ');
              if (t.ran === 6) {
                text("I'm so glad you let me get this, it's really thoughtful of you. ");
                if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                  text('(Fake smile)');
                }
                text(' Thank you!');
              }
              text(' ');
              if (t.ran === 7) {
                if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                  text('(Fake smile)');
                }
                text(' Thanks! This is just what I needed, it makes me really happy.');
              }
              text(' ');
              if (t.ran === 8) {
                text('I really love this, thank you for letting me have it');
                if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                  text(' (fake smile)');
                }
                text('.');
              }
              text(' ');
              if (t.ran === 9) {
                if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                  text('(Fake smile)');
                }
                text(' Thank you! I really appreciate it.');
              }
              text(' ');
              if (t.ran === 10) {
                if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                  text('(Fake smile)');
                }
                text(' This is amazing! Thank you so much, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
          });
          html(
            "<br><br> Michelle's <strong>Happiness (+3)</strong> and <strong>Affection (+2)</strong>" +
              ' toward you have increased! ',
          );
          s.happiness += 3;
          text(' ');
          s.masterlove += 2;
          text(' ');
          if (t.cashy >= 1) {
            s.cash -= t.cashy;
          }
          text(' ');
          s.removebutt = true;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('   ');
    if (s.hanger <= 17) {
      text(' ');
      if (s.adpos !== 1 && s.adpos2 !== 1) {
        text('  ');
        if (t.hum === true && t.npc.likesadist >= 70) {
          html('<br><br><strong>(Exposed effect!)</strong> ');
          show(t.girlnames, '_girlnames');
          html(' <strong>Arousal (+2)</strong> has increased! ');
          s.arousal += 2;
          text(' ');
        }
        text(' ');
        if (t.hum === true && t.npc.likesadist <= 39) {
          html('<br><br>');
          t.humv = 2;
          if (t.publicplace === true) {
            t.humv = 8;
          }
          html('<strong>(Exposed effect!)</strong> ');
          show(t.girlnames, '_girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Humiliation (+');
            show(t.humv, '_humv');
            text(')');
          });
          text(' has increased! ');
          s.humiliation += t.humv;
          text(' ');
        }
        text(' ');
        if (t.hum === true && t.npc.traitshame >= 51 && t.ran === 2 && t.npc.masterlove >= 60) {
          html(
            '<br><br><strong>(Exposed effect!)</strong> Her <strong>Shamefast Trait Value (-1)</strong>' +
              ' has decreased! ',
          );
          t.npc.traitshame -= 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos === 1 && s.adpos2 === 1) {
        text(' ');
        include('DiceRolls');
        text(' ');
        t.charm = true;
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (t.npc.masterlove <= 0) {
          s.chance -= 25;
        }
        text(' ');
        if (t.npc.masterlove <= 9) {
          s.chance -= 25;
        }
        text(' ');
        if (t.npc.masterlove <= 19) {
          s.chance -= 25;
        }
        text(' ');
        if (t.npc.masterlove <= 39) {
          s.chance -= 25;
        }
        text(' ');
        if (t.npc.scarefactor >= 2) {
          s.chance -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 6) {
          s.chance -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 10) {
          s.chance -= 20;
        }
        text(' ');
        if (t.npc.masterlove >= 60) {
          s.chance += 5;
        }
        text(' ');
        if (t.npc.masterlove >= 75) {
          s.chance += 25;
        }
        text(' ');
        if (t.npc.masterlove >= 90) {
          s.chance += 25;
        }
        text(' ');
        if (t.npc.masterlove >= 110) {
          s.chance += 25;
        }
        text(' ');
        if (t.npc.respect >= 20) {
          s.chance += 10;
        }
        text(' ');
        t.ran = random(1, 4);
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        text(' You place yourself next to the girl and spend the next ten minutes cuddling, hugging and holding ');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' hand. <br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br>');
          show(t.npc.girlname, '_npc.girlname');
          text(' responds positively to your physical approach');
          if (t.npc.scarefactor >= 2 || t.npc.masterlove <= 29) {
            text(' - despite her current attitude toward you.');
          } else {
            text(', smiling back with an honest air of appreciation.');
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 4) {
              text(' ');
              if (t.ran === 1) {
                text('Oh, ');
                show(s.callname, '$callname');
                text(". You're so kind (smile).");
              }
              text(' ');
              if (t.ran === 2) {
                text("Why do you treat me like this? (smile) I'm very glad you like me.");
              }
              text(' ');
              if (t.ran === 3) {
                text('Ooh… ');
                show(s.callname, '$callname');
                text('… I love it when you treat me well.');
              }
              text(' ');
              if (t.ran === 4) {
                text('Just tell me if you want me to take me someplace else, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            } else if (t.npc.likesadist >= 70) {
              text(' ');
              if (t.ran === 1) {
                text(
                  "(Shivering voice) Oow… You're making me very, very horny. Touch me… Don’t be afraid. I want your hands everywhere, on me… inside me (smile).",
                );
              }
              text(' ');
              if (t.ran === 2) {
                text("(Smile) That's it. Touch me, ");
                show(s.callname, '$callname');
                text('. I love your body so much… And your hands. I want them inside me.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Mmmmh… I want you inside me, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ran === 4) {
                text('Ooh… ');
                show(s.callname, '$callname');
                text(". You're making this girl very, very aroused… ");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('(Smile) MMh… ');
              }
              text(' ');
              if (t.ran === 2) {
                text('Ooh… I like this side of you… (smile)');
              }
              text(' ');
              if (t.ran === 3) {
                text('(Hugs back with genuine arousal)');
              }
              text(' ');
              if (t.ran === 4) {
                text('Mmmh… Oh… Yes… ');
              }
              text(' ');
            }
            text(' ');
          });
          t.ar = 2;
          if (t.npc.masterlove >= 90) {
            t.ar += 1;
          }
          if (t.npc.likesadist >= 70) {
            t.ar += 1;
          }
          html('<br><br>');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Arousal (+');
            show(t.ar, '_ar');
            text(')');
          });
          html(' and <strong>Affection (+1)</strong> toward you have increased! ');
          if (t.npc.traitfrigid >= 50 && s.weatherroll <= 2) {
            html('<br><br>Her <strong>Frigid Trait Value (-1)</strong> has also decreased. ');
            t.npc.traitfrigid -= 1;
          }
          text(' ');
          s.arousal += t.ar;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br> You fail to arouse ');
          show(t.npc.girlname, '_npc.girlname');
          text(' with your physical approach');
          if (t.npc.willpower <= 4) {
            text(', even if her obviously fake response is appreciative.');
          } else if (t.npc.likesadist >= 70) {
            text(
              ', even if her strong appreciation of carnal pleasures shine throw her resenting feelings toward you.',
            );
          } else {
            text(' and she tries to keep her distance while you pat her head and press yourself against her body.');
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 4) {
              text(' ');
              if (t.ran === 1) {
                text('Oooh… I… I love you, ');
                show(s.callname, '$callname');
                text('… Please… Use my body… In any way you want…');
              }
              text(' ');
              if (t.ran === 2) {
                text("(Fake smile) Mmh… You're the Master of my body…");
              }
              text(' ');
              if (t.ran === 3) {
                text('(Fake smile) Let me spread my legs for you, ');
                show(s.callname, '$callname');
                text('. I want you to… to take me…');
              }
              text(' ');
              if (t.ran === 4) {
                text("(Fake smile) You're the… kindest person I know, ");
                show(s.callname, '$callname');
                text('. Thank you… F… For everything…');
              }
              text(' ');
            } else if (t.npc.likesadist >= 70) {
              text(' ');
              if (t.ran === 1) {
                text('MMh… Maybe I don’t like you that much right now but those hands… Wow…');
              }
              text(' ');
              if (t.ran === 2) {
                text('Mmmh… Please, stop it… I don’t want to get too turned on right now… ');
              }
              text(' ');
              if (t.ran === 3) {
                text('Fuck… What have you done to me…');
              }
              text(' ');
              if (t.ran === 4) {
                text("(Sigh) No… Stop it. You're turning me on… MMh…");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('Ehm… So… I think I have to go now… Are we done?');
              }
              text(' ');
              if (t.ran === 2) {
                text('Ooh… Not there. Please…');
              }
              text(' ');
              if (t.ran === 3) {
                text('(Awkward silence) ');
                if (t.npc.girlid === 2) {
                  text("No, not there. You know who you're dealing with, right?");
                }
              }
              text(' ');
              if (t.ran === 4) {
                text('Oow… Not there. (Long pause) Alright. Are we done? I have some stuff to do. ');
                if (t.npc.willpower >= 75) {
                  text('This is very inappropriate by the way…');
                }
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br> Her <strong>Arousal (-3)</strong> has decreased! ');
          s.arousal -= 3;
          text(' ');
          if (t.npc.scarefactor >= 2 || t.npc.afraid >= 4) {
            html('<br><br>Her <strong>Affection (-2)</strong> toward you has also decreased! ');
            s.masterlove -= 2;
          }
          text(' ');
        }
        text(' ');
        s.adpos2 = 2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.hanger === 18) {
      text(' ');
      if (t.ran === 1) {
        html(
          'You decide to spend some quality time together with the girl and decide take her out for a stroll in the city. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'The two of head down to the river, while talking about stuff that you hope might interest the estranged tribalist. ',
          );
          show(t.name, '_name');
          text(' is indeed a special kid that has insights and experiences few grown-ups can match.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'The two of you head to Redhaven Market where you walk around looking at all the salesmen, mercenaries and impoverished beggars. You marvel at the remnants of the shuttle in the middle of the square and eat some candied almonds before heading back.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'The two of you visit some shops and old acquaintances of yours, that you hope might add a taint of "citification" to ',
          );
          show(t.name, '_name');
          text(', who, despite her calm nature and many adventures, is still a bit estranged in Ikaanos. ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text('You decide to take ');
        show(t.name, '_name');
        html(
          " into your office where you've prepared some tea and good books that the two of you will rummage through. Hopefully, the old magazines of your brother, and maybe a book about herbs, might catch her interest and get her mind off darker things. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('Haha… You Tuwas are so odd. Look, what is this mother-woman wearing?');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Wow… Look at this dress. It must be painful for the woman wearing it.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Hey, Mister. This plant. It's dangerous. Why is the man in the picture ingesting it? We call it Nightmare's Tunnel. It will take you to bad places.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(' You decide to spend some quality time together with ');
        show(t.name, '_name');
        html(', hoping that your presence will add a touch of fatherly security to her troublesome life.  <br><br>');
        if (t.ran2 === 1) {
          text(
            'The two of you move around in your household like a duo of curious dogs – playing a boardgame in an alcove, wrestling inside the guest room, ',
          );
          if (s.avatars >= 1) {
            text('stealing nuts from ');
            show(s.girlnames, '$girlnames');
            text(' hidden cache');
          } else {
            text('eating some candied nuts from an old cache');
          }
          text(
            ', throwing darts out in the shed and lying in the grass outside in your yard talking about unimportant stuff.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text("The two of you decide to climb the walls and head for your mansion's roof, where you ");
          if (s.weatherroll <= 4) {
            text('place yourselves underneath a dormer that protects against the rain');
          } else {
            text('bask in the light of the ');
            if (s.daycount >= 170) {
              text('setting');
            } else {
              text('Raanic');
            }
            text(' sun');
          }
          text(
            ". It's a nice, calm moment that you use to discuss Laika's past and future, which she genuinely seems to appreciate. ",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text('The two of you alternate between the living room and your ');
          if (s.weatherroll <= 4) {
            text('rain-soaked');
          }
          text(
            ' yard, doing all sorts of activities – going through magazines, eating sweets, discussing her duties and throw small rocks into a bucket to train your aim.',
          );
        }
        text(' ');
      }
      html(
        "<br><br> Laika's <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>" +
          ' toward you have increased. ',
      );
      s.npc.av18.happiness += 2;
      text(' ');
      s.npc.av18.masterlove += 1;
      text(' ');
    }
    text('  ');
    if (s.hanger === 19) {
      text(' ');
      if (t.ran === 1) {
        text('You decide to spend some quality time together with ');
        show(t.name, '_name');
        html(
          '. And the young boy gets a full table together with his employer – you wrestle outside in your yard, throw darts in the shed, make some drawings inside your office and finish a large bowl of candied nuts in the living room. <br>' +
            "<br> All in all, it's a great day that you hope will leave a lasting effect of satisfaction. ",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You decide to take ');
        show(t.name, '_name');
        text(
          ' to the market, hoping that the commotion, interesting sights and candied nuts will add to his happiness. And Redhaven Market never disappoints. You experience the usual set of entertainment - fire performers, puppet theaters, zealots preaching their religions and frantic salesmen that hope their mix of showmanship and arguments will at least earn them a tip. ',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You take ');
        show(t.name, '_name');
        html(
          ' to your office and spend a couple of hours eating sweets, going through Ikaanian magazines and drawing "art" on the backside of your brother\'s old (and very non-uniform) economy papers.  <br>' +
            '<br>' +
            " It's a great moment that ends with a wrestling match and some combat tips you hope could improve the kid's ability to handle himself in a fight.  ",
        );
      }
      html(
        '<br><br> His <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av19.happiness += 2;
      text(' ');
      s.npc.av19.masterlove += 1;
      text(' ');
    }
    text('  ');
    if (s.hanger === 20) {
      text(' ');
      if (t.ran === 1) {
        text('You decide to spend some time together with ');
        show(t.name, '_name');
        html(
          ", hoping that it'll improve her well-being and make your friendship grow. <br><br>" +
            ' The two of you sit down in your living room and discuss a wide variety of stuff – ranging from anecdotes from her past to how she looks at her assignments in your household.  <br>' +
            "<br> It's a good couple of hours that've strengthened your bond somewhat. ",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You decide to take ');
        show(t.name, '_name');
        html(
          " out for a stroll in the city, hoping it'll improve your standing with her – as well as her general well-being. <br>" +
            '<br>' +
            " You head past Redhaven Market, up to the wide boulevards of Hamilton Square and down again through the northern (and more refined) parts of Westside Heights. During the two hours you're outside, the discussions range from Ikaanian architecture to jokes about the two of you getting married. ",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You relieve ');
        show(t.name, '_name');
        html(
          ' from her duties and take the woman out for a stroll in the city. The two of you end up at a nice café in the quaint artisan neighborhood between Redhaven and Hamilton Square, where you offer her to sit down while you order some luxury espressos.   <br>' +
            '<br>' +
            ' There, surrounded by a scent of incense, coffee and newly baked bread, you spend a couple of hours discussing all sorts of stuff; her past, your brother and your future plans for expanding the ',
        );
        show(s.pcLastName, '$pcLastName');
        text(' household. ');
      }
      html(
        '<br><br> Her <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av20.happiness += 2;
      text(' ');
      s.npc.av20.masterlove += 1;
      text(' ');
    }
    text('  ');
    if (s.hanger === 21) {
      text(' ');
      if (t.ran === 1) {
        html(
          'You decide to spend a couple of hours together with Armand, hoping that a special moment will strengthen your bond as well as his general well-being. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'Ten minutes later, the two of you have occupied the Office-Library, and you hand him a cigar and some strong spirits to make this occasion more memorable. ',
          );
          show(t.name, '_name');
          text(
            ' is a rather nice guy, and you discuss typical male stuff – female body types, the patriarchy, how The Second Republic is running stuff and that all is eventually going to shit, and that humanity will probably merge with the Beryll Monkey tribes in a not-too-distant future.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text('After handing ');
          show(t.name, '_name');
          text(
            ' a cigar and a cold ale, the two of you discuss a wide variety of subjects – The Second Republic, how to expand a household, economics and how the life of a Spheremaster must be boring up there in the crammed Mastersphere.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          show(t.name, '_name');
          text(
            ' knows that you\'re a rather influencial guy, but that doesn’t stop him from discussing deeper stuff that is of a more friendly nature – women, male "anatomical" problems and the current fucked-up state of Ikaanos. All in all, it\'s a fantastic moment that you hope will leave a lasting effect between the two of you.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' You call for ');
        show(t.name, '_name');
        html(
          ' and relieve your servant of all his duties, asking him to accompany you out on a long walk through the city. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'He agrees, of course, and the two of you spend over two hours traveling the alleys of Redhaven and Hamilton square; talking, laughing and stopping at a cheap café/diner place to refresh yourselves.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'After putting on a set of comfortable boots, the two of you head out south and walk along the city walls of Redhaven and Eastern Westside. You get to see several interesting sights while talking jovially about all sorts of stuff that guys talk about – the opposite sex, The Second Republic and the general decadence of Ikaanos.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text('And of course, a chance to get outside is nothing ');
          show(t.name, '_name');
          text(
            " says no to, and the two of you are soon about, strolling the cobbled streets of Redhaven, talking about all sorts of stuff. If you're not laughing about the stupidity of some Spheremasters, you discuss more important issues like the failing economy, the advent of a fusion-core depletion and the crawling chaos found in the jungles surrounding this last bastion of humanity.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        html(
          ' You call for your servant and relieve him of his duties for a couple of hours; in return asking him to accompany you outside. <br>' +
            '<br>' +
            ' The two of you head out to the nearby cafés between Redhaven and Hamilton square, where you spend a nice moment together, smoking cigars, reading magazines and drinking an unhealthy amount of café lattes.',
        );
      }
      html(
        '<br><br> His <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av21.happiness += 2;
      text(' ');
      s.npc.av21.masterlove += 1;
      text(' ');
    }
    text('  ');
    if (s.hanger === 22) {
      text(' ');
      if (t.ran === 1) {
        text(' You decide to take ');
        show(t.name, '_name');
        html(
          " out for a walk in the city, hoping it'll improve her mood and make the girl more affectionate toward her boss. <br>" +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            "The two of you end up at one of Hamilton Square's many cafés, where you order the standard Latte Macchiato recently made popular by one of Leslie Winnipeg's songs. It's a nice moment, almost like a dream, intensified by the mixed smell of Nagchampa incense and newly grounded coffee beans.",
          );
          s.cash -= 20;
          html('<br><br><strong>Enya:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "Ooh, I really love coffee. … Hey, look at that fat fucker over there. What's he doin' to that poor waitress! Squeezing her ass like that. Scumbag.",
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "I usually don’t go to this part of Ikaanos for a coffee. You should come to Crystal Bay, it's fucking great. That is if you can afford a $50 latte. (laughing)",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                'Oh man, what the fuck. This place is so crowded. Must be all this cheap latte. $10? You should see what they offer at Crystal Bay.',
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                '"The shrouded bean"? Haha, yeah, fitting name. I never heard of this place. Horrible advertising. Anyway, thanks for taking me.',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.ran2 === 2) {
          html(
            'The two of you spend a couple of hours exploring Redhaven Market and the surrounding area, buying sweets and laughing at people, merchants and other funny sights as you casually move through the masses of Ikaanos. <br>' +
              '<br><strong>Enya:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "Haha, look at that girl over there. Good bones. Tall. … And working as a fucking prostitute. She could easily become a good fighter. We girls have it in our blood. Defending the tribe. … We're quick. Deadly. Intelligent. Can take on most men. Fucking deplorable. ",
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text('(Laughter) you know ');
              show(s.pcLastName, '$pcLastName');
              text(
                ", I could easily point out at least half a dozen men here who've tried it with me. Yeah, I'm serious. Most men are scum. But they only try it once. Trust me.",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              html(
                "Hey, wanna know a funny thing? That big… space wreckage in the middle of Redhaven Market? I've actually been inside it. Some of the stuff in there still works. Blinking, screens analyzing stuff. Most of the language is archaic but the professors at Whitehaven probably know what's it all about. <br>" +
                  '<br>' +
                  " I had this client who wanted to get inside grabbing one of the fusion cores that the Moon Priests have declared sacred. They caught him. Not me, though. The thing's still in there.",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "A decent whiskey on the side and I'd be a happy little kitten. Haha. Maybe we should save that for tonight. Don’t know what might happen after we leave this place (suggestive laughter).",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          html(
            "The two of you end up taking an extended walk past Hamilton Square all the way up to the prosperous districts of Crow's End, where you explore forgotten alleyways covered in dungah moss and overgrown bramble bushes, while gazing dreamily into the lush courtyards of mansions and gold-crested townhouses.  <br>" +
              '<br><strong>Enya:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "I've always dreamed about living up here. It's better than Emerald Island. I mean, they're richer over there, but it's too crowded. Here, we could start up a dojo or something, and still have room for growing crops. ",
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Oh, look. It's that old theater. It was abandoned like… 50 years ago or something. Rumors say a cult used the basement for some odd shit. Now it's just a moss-covered pile of rubbish.",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "Oh, look, A Michale Graves' shrine. Odd seeing one up here. He's my patron Let me just… pay some tribute. Ten minutes okay?",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "Hey, I'm no sucker for history but this place makes me want to read at the Academy for the rest of my life. Look at all them gargoyles and fountains. The fancy decorations and saddle-roofs. Man… Haha, and look at the elderly couple over there, cutting the fucking grass on their lawn. Like there's nothing better to do. I'm gonna settle here when I'm old. ",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' You decide to take ');
        show(t.name, '_name');
        html(
          " out for a small adventure down to the borderlands between Westside and Redhaven, where there's always something interesting to do. <br>" +
            '<br>',
        );
        if (t.ran2 === 1) {
          html(
            'The two of you end up at one of the 24-hour-bars that grow like mushrooms around here – dingy places with impoverished clients that have to scrape their pockets clean for jots in order to buy a $1 carafe of beer or cheap wine.  <br>' +
              '<br> An electrified Mp7-enabled jukebox plays ',
          );
          if (t.ran3 === 1) {
            text('"Dig up her bones" by Misfits');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('"Lucid Dreams" by X-Tacie');
          }
          text(' ');
          if (t.ran3 === 3) {
            text('"Come join the Murder" by The White Buffalo');
          }
          text(' ');
          if (t.ran3 === 4) {
            text('"Latent distractions" – a rock ballad by Lezlie Winnipeg,');
          }
          html(' down in one of the corners. <br><br><strong>Enya:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text("Oh, love this song. That's my holy patron singing. Hottest guy I've ever seen.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("I'm gonna go grab another beer. It's on me. Well, technically it's your cash, but still…");
            }
            text(' ');
            if (t.ran3 === 3) {
              if (s.ranged >= 80 && t.masterlove >= 50) {
                text(
                  "Hey, tough guy. Those gold coins you took from them raiders? Those are for beer. Okay. I'll fetch four. Be right back. ",
                );
              } else {
                text(
                  "Look at this place. So sad. And so fucking genuine. Love it. Gonna go grab a beer. Just one, okay. It's on me.",
                );
              }
            }
            text(' ');
            if (t.ran3 === 4) {
              if (t.masterlove >= 70 && s.hascummed !== true) {
                text("Okay, honey. One beer. Then I'm really up for a nice fuck. Okay. In the guestroom. ");
                if (s.avatars >= 1) {
                  text('My moans are gonna make ');
                  show(s.girlname, '$girlname');
                  text(' so jealous. Haha!');
                }
              } else {
                text("Hey, they got a special on apple cider. One gallon for $2. It's on me. Be right back.");
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.ran2 === 2) {
          html(
            'The two of you go on an improvised scavenger hunt, which is part exploring old concrete buildings filled with pre-severance debris and burned furniture, and part a friendly stroll soaked with laughter, anecdotes and funny jokes. <br>' +
              '<br><strong>1 unit of Merchandise added to Inventory!</strong>',
          );
          s.swag += 1;
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text(' ');
          s.pic = 14;
          html(
            ' The two of you end up close to Marston Swamps, where a steep slope, covered in bushes and old trees, marks the end of civilized Ikaanos and the beginning of a 50 square mile urban wasteland known as Westside Slums. <br>' +
              '<br>' +
              " What follows is a two-hour trek through deserted concrete buildings, winding alleyways and areas that are so densely overgrown it's hard to believe you're actually still inside the Metro Area. <br>" +
              '<br><strong>Enya:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text(
                'Damn, all these homeless kids. Such a sad sight. I heard most of them gather around Marston Swamps. No Skyguard kidnapping them, and still relatively safe from raiders.',
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                'Do you hear that? A distant chanting… There are monks here somewhere. Sitting inside a hidden grove calling on their lost gods. Kinda scary. Haha.',
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "Marston Swamps and Westside Borderlands are really special. So alive. Look at all these camps, families cooking food over open fires. Poverty… Destitution. But also so much genuine, simple happiness. Haha, now I'm starting to get philosophical. Sorry.",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                'Look over there. That huge, tree-covered gorge with a path leading down into it. I know some guys that call it "Rape Valley". You can do almost anything down there. Nobody\'ll hear you. There\'s even a tribe calling it their turf.',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(' You decide to spend some quality time together with ');
        show(t.name, '_name');
        html(
          " inside your living room, where you've placed a bowl of nuts and a batch of refreshing beverages.  <br>" +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'The girl throws her tiny but unbelievably fit body down into the cushions and grabs a magazine that she gazes through for ten minutes before looking up at you, ready to be served by her generous employer. ',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'The girl welcomes your initiative by sinking a bottle in one, hungry gulp. You can almost observe how her unbelievably slim belly starts protruding as the beer makes its way down her gullet.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "The girl clearly shows that she'll use every second of her newly given free-time, while still being on your payroll. After tossing her boots away, and even shamelessly pulling down her pants, she sits half-naked in just her undies, staring at you, looking like a guest at the Theatrical House that's for the show to start.",
          );
        }
        html(
          '<br><br>' +
            " Roughly two hours then pass, and despite her fiery attitude, that seeps of contempt and a strange, half-sarcastic man-hate, the two of you seem to enjoy each other's company. You find that the girl is very fun to hang out with, probably thanks to her frankness and great social skills.  <br>" +
            '<br><strong>Enya:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text('Haha… You need to get more of this beer. What is it? Oh, Sundsvallic Ale. Fancy! ');
            if (t.masterlove <= 49) {
              text('Didn’t know my boss was a wannabe Spheremaster! ');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            text('This wasn’t too bad. You know how to throw a party. Haha!');
          }
          text(' ');
          if (t.ran3 === 3) {
            if (t.masterlove >= 70) {
              text(
                "Okay. So… Let's cut this crap, okay? I wanna fuck. I want you to take me. In one of the guestrooms.",
              );
            } else {
              text('MMh… This was great. The drinks were a big plus. I guess they made the party, haha!');
            }
          }
          text(' ');
          if (t.ran3 === 4) {
            text(
              "…and that's why you never should trust a Spheremaster. They've been thinking with their dicks for 250 years. Haha, and I guess some of them actually are 250 years old!",
            );
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br> Her <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av22.happiness += 2;
      text(' ');
      s.npc.av22.masterlove += 1;
      text(' ');
    }
    text('  ');
    if (s.hanger === 23) {
      text(' ');
      if (t.ran === 1) {
        text(' You decide to take ');
        show(t.name, '_name');
        html(
          ' out for a walk in the city, hoping that a brotherly mini-adventure will raise his Happiness and improve your friendship. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text('Your bad-ass duo ends up in the outskirts of Marston Swamps, after ');
          show(t.name, '_name');
          text(
            "'s initiative to head west, away from the roaring middle-class masses of Hamilton Square and Whitehaven. ",
          );
          if (t.masterlove <= 59) {
            text(
              'There\'s no question that your trip falls into the "quiet category", however, as your fellow soldier isn’t much for small talk.',
            );
          } else {
            text("It's a pleasant trip with several interesting sights and even some small talk, despite ");
            show(t.name, '_name');
            text("'s inclination toward inner contemplation and long moments of relaxed silence.");
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          el('em', {}, () => {
            text(' ');
            if (t.masterlove <= 59) {
              text(' (Muffled voice) ');
              if (t.ran3 === 1) {
                text("So, Sir. I guess that's it? Thank you.");
              }
              text(' ');
              if (t.ran3 === 2) {
                text('We should head back through the south gorge. Less raiders. That means less wasted ammunition.');
              }
              text(' ');
              if (t.ran3 === 3) {
                text(
                  "Alright, I think we should head back, Sir. If we continue west, I'm going to have to fetch my large ammo case. We'll be entering the Wastelands.",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text("Alright. Let's head back, shall we, Sir?");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran3 === 1) {
                text('Thanks, ');
                show(s.pcFirstName, '$pcFirstName');
                text('. This was great. That mansion of yours gets a bit… claustrophobic sometimes.');
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  "Hey, Sir, look at that wreckage over there. The one covered in brambles, half-sunken into the mire. It's an SWG-72. A classic gunship. The Old Republic shot down most of them during the dark ages. Pilot's guild wasn't very… conformable after The Severance. Too bad. We could've still had a fleet of spaceships today. ",
                );
              }
              text(' ');
              if (t.ran3 === 3) {
                text('Hey, ');
                show(s.pcFirstName, '$pcFirstName');
                text(
                  ". Look at those ditches over there. The deep ones. Those are made by the Mastersphere's ion cannons. At the Battle of Crystal Bridge. That was long before we were born. Those bastards bombarded Hamilton, Redhaven… Yeah, the entire fucking city.",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text(
                  "Maybe I've told you this before but my squad attacked a gang of cultists in this area. They occupied the buildings over there. That broken concrete tower over the treetops. … Guess it was five or six years ago. During The Border Wars. One hell of a fight. We must've bagged at least 40 men. And we lost only one guy.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(' The two of you head north, into Hamilton Square, ');
          if (t.masterlove <= 59) {
            text(
              "where your iron-clad soldier pulls a considerable amount of attention as he walks around Ikaanos' middle-class like there's a pending space invasion.",
            );
          } else {
            text(
              "where your friend's scarred face pulls some attention from all the upper middle-class people walking around pretending the raider threat is just a bedtime story.",
            );
          }
          html(
            '<br><br>' +
              " Your walk ends after a couple of hours, and you have time to enjoy an ice latte at one of the many open-air cafes that exists on the border to Crow's End. ",
          );
          if (t.masterlove <= 59) {
            text('Your helmet-wearing "friend" doesn’t touch his drink, however.');
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          el('em', {}, () => {
            text(' ');
            if (t.masterlove <= 59) {
              text(' ');
              if (t.ran3 === 1) {
                text('Caffeine blunts your head. Better avoid it.');
              }
              text(' ');
              if (t.ran3 === 2) {
                text('Sorry, boss, those drinks are too sweet for me. Kiddy stuff.');
              }
              text(' ');
              if (t.ran3 === 3) {
                text('We should be heading back, Sir. Thanks for the walk.');
              }
              text(' ');
              if (t.ran3 === 4) {
                text('I appreciate the walk but we should head back, Sir.');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran3 === 1) {
                text("Mmh… I love these. I'll go fetch us another. And it's on me.");
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  "Are you observing the Skyguard presence around here? They're everywhere. Look. At that guard tower. Inside the plaza. Four heavily-armed soldiers outside that bank entrance. Yeah. It's their gunpowder keeping the hoard of raiders away. But it's a thin line. … If Skyguard numbers would fall, this place will be overrun in under 24 hours. Good thing we got walls back home.",
                );
              }
              text(' ');
              if (t.ran3 === 3) {
                html(
                  "Have I told you about the gunships below Crystal Hill? I might've. Why I'm bringing it up is because we're able to see the hangar from here.  <br>" +
                    '<br>' +
                    " Look, about 1.5 miles to your east. Over at Emerald Island. That big dome? The old sports center. Look beneath it. That silvery… \"plaque\" that's 70 feet wide? You see it? That's the door leading into the hangar. There are two or three of them in there. In need of repairs, but completely intact. SWG-72's. With quad ion-cannons and a 10.66 caliber mini-gun. 2500 rounds per minute. Pretty ripping… Haha. ",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text(
                  "So, you've heard the rumors about that space cruiser? I bet you have. Everyone talks about it. USS Harbinger. 400 feet long. 16 repeating ion-blasters and two huge plasma cannons. You should see the state of it. Haha… That's all I can tell you, my friend. Cheers. I'll go fetch another coffee.",
                );
              }
              text(' ');
            }
            text(' ');
          });
        }
        text(' ');
        if (t.ran2 === 3) {
          html(
            ' The two of you make it to Redhaven Market and continue up along the old wooden boardwalks, which finally leads into the southern Docks District. Here, (at least) you marvel at many interesting sights – old ships, frantic monks, improvised mini-parades and the colorful mix of people that paints the "dock streets" in a uniqueness that no other place in Ikaanos can match. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          el('em', {}, () => {
            text(' ');
            if (t.masterlove <= 59) {
              text(' (Scrambled voice) ');
              if (t.ran3 === 1) {
                text('Alright, we should head back, Sir. But this was… refreshing. Thanks.');
              }
              text(' ');
              if (t.ran3 === 2) {
                text('Are we done here boss? I think we need to head back. I didn’t bring my large ammo box.');
              }
              text(' ');
              if (t.ran3 === 3) {
                text('Here, take some water. This place is taxing in many ways, Sir.');
              }
              text(' ');
              if (t.ran3 === 4) {
                text('Are we done? Don’t get me wrong, boss, I appreciate the patrol. Feels just like old times.');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran3 === 1) {
                html(
                  "Do you know there's a big missile cruiser that lies on the bottom of Red River? Right about over there, where it spills out into the Irendorian Sea. It's deep below. Maybe 200 meters. Built by The First Republic, before the Severance. Yeah.  <br>" +
                    '<br>' +
                    "  Apparently, it sank after an accident. Someone who was smoking in the wrong turbine chamber. At least that's the official story.",
                );
              }
              text(' ');
              if (t.ran3 === 2) {
                text('This was really refreshing, ');
                show(s.pcFirstName, '$pcFirstName');
                text(
                  '. Thanks for taking me. Sometimes, a soldier needs a breather from his own garden. If you know what I mean.',
                );
              }
              text(' ');
              if (t.ran3 === 3) {
                text(
                  "I appreciate the walk. Not only will it give us an update on the status of Ikaanos, it's also good for the mind. Thank you.",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text(
                  "Look at those Skyscrapers. That one over there. 60 stories. Tallest building in Ikaanos. Right here in Hamilton. I've been up at the penthouse once. Owned by a Spheremaster of course. ",
                );
              }
              text(' ');
            }
            text(' ');
          });
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        html(
          ' You decide to temporarily relieve your soldier from his duty by taking him to your living room for a nice talk and some good whiskey. <br>' +
            '<br>',
        );
        if (t.masterlove <= 59) {
          text('Unfortunately, ');
          show(t.name, '_name');
          text(' makes no intention of either drinking or removing his helmet.');
        } else {
          text(
            'Your friend seems to appreciate the gesture and even takes the initiative to pour you some of the Celior Blended into a glass.',
          );
        }
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            "A couple of hours pass, with several extended moments of silence that would be awkward if it wasn’t for your soldier's laid-back attitude. ",
          );
        }
        text(' ');
        if (t.ran2 >= 2) {
          text(
            'Two long hours then pass, feeling like a mix of silent meditation retreat and casual bar-drinking as the emerald whiskey starts affecting your senses.',
          );
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' ');
            if (t.ran3 === 1) {
              text(
                'The windows in this room are way too big, Sir. Just saying. They should be like a tight slit, one foot wide, to keep invaders out. ',
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                'Alright, I think I need to head back out. The streets outside are very busy, I should keep an eye on things.',
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              if (s.ownplasma >= 1) {
                text(
                  "That's an impressive plasma rifle you got there, Sir. It must be one of those super-charged models. I never used them while serving The Republic. Way too expensive. ",
                );
              } else {
                text("Alright. I need to head back out. Tell me if you're up for some combat practice later.");
              }
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I think I need to head back out. Thanks for this. Much appreciated, Sir.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text('This was great, ');
              show(s.pcFirstName, '$pcFirstName');
              text(". I almost fell asleep. Dangerous. Haha. Want some water? I'm gonna go grab a bottle.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Some people say Black Guards and Space Marines never party. Haha. You should've seen my squad when we were off-duty. Not that I was the wild one, as I'm… as I was ten years older than most of the other guys. They could drink for days. Sharing Prostitutes. We even had barrack-appointed slaves when we were stationed in Ikaanos. Not that I never used them. Poor girls. They had enough to take on anyway.",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                'A sophisticated gentleman should always appreciate a good whiskey. Now, I don’t know much about this one, but it sure was good. Thanks, brother.',
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              html(
                'Haalu… You want to hear my story? Not that I was there during the infamous Haalu incident everyone talks about. But I saw some shit over there that was… Mind-bending. During my patrols right after the Space Marines were lost. <br>' +
                  '<br>' +
                  " There are things on Raana that… Go against everything that's natural. Or what we perceive as natural. ",
              );
            }
            text(' ');
          }
          text(' ');
        });
      }
      text(' ');
      if (t.ran === 3) {
        text(' You decide to take your ');
        if (t.masterlove <= 59) {
          text('helmet-covered mercenary out to one of the local bars in Redhaven');
        } else {
          text('new friend out to one of the many bars found between Redhaven and Westside');
        }
        html(
          ', hoping that a brotherly drinking bout could improve your friendship and make him a little happier. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            ' The two of you end up at "The upper floor" in Melrose Bar, a tar-smelling great hall for the lower working classes of Ikaanos. ',
          );
          if (t.masterlove <= 59) {
            text(
              "Your soldier's appearance certainly puts a respectful damper on the otherwise jovial and border-line violent mood here, and you've probably gained some local respect from being seen with such an impressive warrior at your side. ",
            );
            s.credit += 2;
            html('<br><br> Your <strong>Influence (+2)</strong> has increased!');
          } else {
            text(
              "Your brother-in-arms finds you a strategic table in a corner where you're able to observe the entire area during your stay here.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'The two of you end up at "Lesser Hearts" – a dingy, yet pleasantly genuine drinking pit in the rough borderlands between Westside and Marston Swamps. ',
          );
          if (t.masterlove <= 59) {
            text(
              'Any raiders hovering over frothy ales are quick to exit the great hall as your high-tech mercenary enters the building, his helmet looking like something from a movie poster. ',
            );
          } else {
            text('Here, ');
            show(t.name, '_name');
            text(
              ' is quick to find you a suitable table in one of the corners, which he quickly fills with a surprisingly large pitcher of expensive ale. ',
            );
            t.ale = 1;
          }
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'The two of you end up at "The singing Dane", a traditional Skandi establishment that serves ale and other hard beverages to the lower middle classes of Westside and Marston Avenue. ',
          );
          if (t.masterlove <= 59) {
            text(
              'Your iron-clad warrior friend makes an impressive entry, but doesn’t feel completely alien among the other sword-wielding mercenaries that usually drop by this place.',
            );
          } else {
            text(
              'It feels good having your trusted solder friend at your side, especially as your party receives many suspicious looks as you enter the dimly-lit tavern.',
            );
          }
          text(' ');
        }
        s.cash -= 20;
        html('<br><br>');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' ');
            if (t.ran3 === 1) {
              text("I'm fine, Sir. I'll just enjoy the… Atmosphere. No drinks for me.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Go get your drinks, I'll sit here and keep an eye on the other guests. I have a bad feeling about this place.",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text("I have a bad feeling about this place, Sir. It's not a house for decent people like yourself.");
            }
            text(' ');
            if (t.ran3 === 4) {
              if (s.arenascore >= 60) {
                text(
                  "I don’t know if this is a good idea. Look. People recognize you. You're a famous arena fighter. Some here might hold grudges after losing their hard-earned cash. Just saying, Sir.",
                );
              } else {
                text(
                  "I'll just sit here and keep an eye out. Go ahead and do the talking, Sir. I'll happily… respond if you have any questions regarding combat tactics.",
                );
              }
            }
            text(' ');
          } else {
            text(' ');
            if (t.ale === 1) {
              text(' ');
              if (t.ran3 === 1) {
                text(
                  'Drink up, friend. This one is on me. I feel that our tactical efficiency would evolve better if we got a little wasted together, don’t you agree?',
                );
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  "Getting drunk is every soldier's right, don’t you agree? Haha. This one is on me, my friend. Make sure to drink up. ",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran3 === 1) {
                text(
                  "What's this? Look, they're playing Juggernaut over there. I must've done at least a thousand sets back at the barracks. Haha… And lost probably half a year's salary.",
                );
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  "I think I recognize at least half a dozen men here who are either wanted or wear tattoos that say they belong to a criminalized group. Haha. That's Ikaanos. A lot of people not agreeing. What can you do? Other than drinking ale together. Right?",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 3) {
              if (t.ran2 === 3) {
                text(
                  "Scandis know how to make their ale. (Laughs) That's probably the only good thing about this place. We better check our wallets and pockets after we're done here. Alright, I'll go for the first run.",
                );
              } else {
                text(
                  "Wow, this place brings back memories. Hey, don’t ask why. Okay. Please, don’t ask why. Haha! Alright, I'll go fetch the first pitcher. ",
                );
              }
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "This is just what I needed, brother. Thanks for the initiative. I know I'm still on your payroll so… the second round is on me. Enjoy!",
              );
            }
            text(' ');
          }
          text(' ');
        });
      }
      html(
        '<br><br> His <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av23.happiness += 2;
      text(' ');
      s.npc.av23.masterlove += 1;
      text('  ');
    }
    text('  ');
    if (s.hanger === 24) {
      text(' ');
      if (t.ran === 1) {
        text(' You take ');
        show(t.name, '_name');
        html(
          ' out for a walk in the city, hoping all the impressions might make him more familiar with Ikaanos and the bustling metropolis that governs him. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            "While you talk mostly about horse drawn plows, seedlings, grain and the widespread poverty among the bushpeople, it's a surprisingly pleasant adventure that makes you feel much more at ease. ",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "It's a nice little adventure that also bless you with a shower of mental regeneration, primarily owning to ",
          );
          show(t.name, '_name');
          html(
            "'s laid-back attitude and his funny anecdotes that you <em>think</em>" +
              ' are told sarcastically, at least most of the time.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            " The two of you end up in the southern part of Redhaven – an overgrown area of improvised farmlands and orchards protected by palisades haphazardly erected by zealot monks that reside further down south. It's a nice adventure that also provides you with some relaxation and laughs, as ",
          );
          show(t.name, '_name');
          text(' is entertaining on so many different levels. ');
          if (t.masterlove >= 20) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.name, '_name');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran3 === 1) {
                text(
                  "Ah, look at those damn-shin poultry cradles over there. Gotta know who built them cuz' the Moons will wanna have their names when the day of reckoning is here. So shameful to all that's sacred. Haha!",
                );
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  "Haha, you should've met my mother. She used to buildin' palisades and all those dikes and ditches. Was harder back then. Lots'a raiders terrorizin' us and lizards could com walkin' at night. It was thirty or so years ago now, before The Republic saved us with more soldiers. Those are good folks sittin' up in their Silvery towers. Too bad the ranchers are all but deamons, yeah.",
                );
              }
              text(' ');
              if (t.ran3 === 3) {
                text(
                  "You know em' monks are not to be trusted, right? Unless they are from the good Church. Moon Monks do good things but those Elder Cultists and em' Ryzanists… (spit). I care for them like I care for my shit I leave in the outhouse. Been throwing curses at us and thievery bastards they are too.",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text(
                  "What do you know about farming really, boss? This here lands are nothin' but a curse to all that's sacred and a foul way of usin' fertile earth. We got here good soil from the river banks and you people use em' for growing citruses and look, those crops over there are filled with dungah and other weeds. Ah, my poor head hurts like a pecker-bird's tryin' to hammer through it. Good Moons.",
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        html("<br><br> You've recovered <strong>Two Stamina Points</strong>! ");
        s.stampoints += 2;
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' You decide to spend some time inside your living room together with ');
        show(t.name, '_name');
        html(
          ', hoping that a nice, brotherly moment will strengthen your bond and make him even more loyal to your household. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'An entertaining couple of hours then pass, mostly dominated by your wordy friend who tells you about everything from the impressive ethanol-driven tractor owned by the Master Rancher to how you can grow domestic eels in a pond.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "Your bushfriend is a bit silent at first but soon throws a tirade of different stories that are both entertaining and sad. It's helped by a couple of ales that you've strategically placed on the table in front of you.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text('A six-pack of scandi ale and a couple of cigarettes are all it takes to throw ');
          show(t.name, '_name');
          text(
            ' into a relaxed state that quickly becomes a playground for his half-true but always entertaining stories. He tells you about everything from how rare glass windows are to the use of lizard bones when constructing the common hand drawn plough that bushpeople use to break the Raanic soil after a monsoon. ',
          );
          s.cash -= 20;
        }
        text(' ');
        if (t.masterlove >= 30) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "Yes, Sir! That's the truth I tell ya. Hard to believe me? Well, a lizard's tooth is filled with Moon forces and surely other of em' science powders that make a man younger and more forceful. I tell ya when I touch on of em' teeth from the white walkers, I get my Johnson all grown big. You should ask my wife; she can tell you it's true. ",
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Ya know Master Rancher, who's not my boss at all, I just pay him my taxes, he has forbidden me to grow tobacco unless I get a special license thingy. He wants $750 Raanic dollars per year! Have you heard such nonsense? And then he increases my taxes on top o' that. Nah, me and my cousins we grow tobacco down at the lake, in the woods. Got a patch there with good Emberkin Tobacco. Yessir. Tastes so good knowin' we robbed Master Rancher of it. Haha!",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              html(
                "You gotta be kiddin' me? People actually live a' plenty up there in that Sphere thing? I thought it was just The Chancellor, bless his name, that dwells in that ball. Looks so small.  <br>" +
                  '<br>' +
                  " They got stores, whorehouses and room for soldiers? Haha, Sir, you gotta take me there sometime if it's not too expensive. …. Oh, a ticket costs 15,000 silver coins? Well, that could feed my nine kids for a hundred years so no thanks, better keep those coins close at hand.",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "Never have time for ass-flattin' activities like this back at the farm. Go up at four-thirty, walkin', runnin', toilin' til at least eight or nine before falling into the hay. Then repeat. I feel like a freakin' Spheremaster sitting here with you boss. Payin' me for drinking beer and smoking cigarettoes. Haha! Cheers! ",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        html(
          ' You decide to take your bushman friend out to one of the many quaint bars that lie in the borderlands between Redhaven and Westside.  <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text('The two of you end up at "The singing Dane", whose Scandi owners seldom frown upon customers like ');
          show(t.name, '_name');
          text(', despite his unkempt hair and earthy smell.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'The two of you end up at "Lesser Hearts", where you sit down at a large wooden table that gives a feeling of being in an 11th century banquet hall – in contrast to the noise from the 25th century world that spills in through the open windows. ',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'The two of you end up at "Richard\'s Basement", an old Irish-inspired miniature pub that\'s fallen into a state of disrepair during the past twenty years. The booths are private and the beer is cheap, however.',
          );
        }
        s.drunk += 2;
        html(
          '<br><br>' +
            ' An interesting couple of hours pass, filled with funny anecdotes and interesting stories that range from how to store food to the funny world-views of bushpeople who even ',
        );
        show(t.name, '_name');
        text(' sees as primitive and uneducated.  ');
      }
      html(
        '<br><br> His <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av24.happiness += 2;
      text(' ');
      s.npc.av24.masterlove += 1;
      text(' ');
    }
    text('  ');
    if (s.hanger === 25) {
      text(' ');
      if (s.sexoffer === 2) {
        t.ran = 1;
        t.ran2 = 3;
      }
      text('  ');
      if (t.ran === 1) {
        text(' ');
        s.cash -= 50;
        text(' You decide to take out ');
        show(t.name, '_name');
        html(
          " on a bar tour in Ikaanos' lower districts – Redhaven-Westside, hoping that it'll improve your relationship and strengthen the bond of brotherhood. <br>" +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'The two of you end up at Melrose Bar, in "The Heights", where you indulge in a couple of hours of drinking and playing cards, while enjoying the company of lightly-dressed waitresses who serve you beer and other refreshments.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          html(
            'The two of you end up at The Singing Dane, a Skandi-owned establishment known for its free-spirited attitude toward drugs, intoxication and prostitution. It almost looks like a scene from an adult fantasy novel – blonde girls dressed in revealing garments, clinging to bearded swordsmen, while waitresses bring out frothing ale in over-filled tankards. <br>' +
              '<br>',
          );
          if (t.ran3 === 1) {
            text('The temptations eventually become too much for your fellow barsman, ');
            show(t.name, '_name');
            text(', who disappears into a secluded room together with  ');
            t.ran5 = random(1, 5);
            text(' ');
            if (t.ran5 === 1) {
              text("a teenage Skandi girl who looks like it's her first time servicing a man.");
            }
            text(' ');
            if (t.ran5 === 2) {
              text('a big-bosomed woman .');
            }
            text(' ');
            if (t.ran5 === 3) {
              text('a tall Skandi woman whose lips look more angelic than human.');
            }
            text(' ');
            if (t.ran5 === 4) {
              text('two cock-hungry girls.');
            }
            text(' ');
            if (t.ran5 === 5) {
              text("a slim Skandi woman whose legs look like they'll give him the ride of his life.");
            }
            text(' ');
          } else {
            text(
              'The atmosphere is delightful, however, and the two of you indulge in talks, ice-cold beer and several game of cards before calling it for the night. ',
            );
            t.ran5 = random(1, 5);
            html('<br><br>');
            el('strong', {}, () => {
              show(t.name, '_name');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran5 === 1) {
                text(
                  "Look at that girl over there. Leslie Saddoc. I've laid with her before. Many times. Her pussy feels like a mouth. Haha.",
                );
              }
              text(' ');
              if (t.ran5 === 2) {
                text('This was great, ');
                show(s.pcFirstName, '$pcFirstName');
                text(". Too bad I forgot my cash at home. I'll pay next time, okay?");
              }
              text(' ');
              if (t.ran5 === 3) {
                text('This ale is priceless. Soldiers out on the field could kill for a batch of these.');
              }
              text(' ');
              if (t.ran5 === 4) {
                if (t.masterlove >= 60) {
                  text(
                    "Ah, look over there. Marston Swamps. Like a miniature jungle inside Ikaanos. Like that park in the greatest of Earth's cities. Hide Park, or something? Don’t remember exactly. Marston's kinda calming, despite all its misery. The jungles are… like a part of my spirit. I can't put it into words exactly. Those feelings grew stronger after the Haalu incident for some reason. ",
                  );
                } else {
                  text('Wow, this was awesome. Thanks, boss. Too bad we didn’t score any whores. Haha.');
                }
              }
              text(' ');
              if (t.ran5 === 5) {
                text(
                  'Look. Is that an urchin horde down there? Must be 40 or 50 kids. Better hurry back home. Those gangs are deadly.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text(' ');
          if (s.sexoffer >= 1) {
            text(' ');
            s.mpic = 49;
            text(' You accept ');
            show(t.name, '_name');
            html(
              "'s offer with a smile on your face. <br><br>" +
                " What follows is a delightful hour of tight, juicy holes that welcome you with softness that'll leave a lasting mark for a couple of days. ",
            );
            t.ran5 = random(1, 5);
            html('<br><br><strong>Adele:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran5 === 1) {
                text("Mmmh… Oh guys, you're so big… You've stuffed me good.");
              }
              text(' ');
              if (t.ran5 === 2) {
                text('Mmh… ');
                show(s.mctitle, '$mctitle');
                text(". Your cum tastes so great. I hope I'll see, and taste you, again some time (smile).");
              }
              text(' ');
              if (t.ran5 === 3) {
                text('Oww… Guys… I feel so ravaged. Taken by two big, strong men… Mmh. Thank you.');
              }
              text(' ');
              if (t.ran5 === 4) {
                text('Thank you for fucking my pussy and my ass guys. I love when two men take me at the same time.');
              }
              text(' ');
              if (t.ran5 === 5) {
                text(
                  "Oow… Guys. I'm almost too small for you and your big manhoods. (Smiles) I'll feel this for weeks.",
                );
              }
              text(' ');
            });
            s.showpoints = true;
            html('<br><br> You have regained <strong>4 Stamina points!</strong> ');
            s.stampoints += 4;
            text(' ');
            s.cumbuild = 0;
            s.hascummed = true;
            text(' ');
            s.pic = 15;
            text(' ');
          } else {
            text(
              ' The two of you end up at Hamper\'s Tankards, a mercenary bar in the furthest part of Westside Heights. "The HT", as ',
            );
            show(t.name, '_name');
            text(
              " calls it, is a unique establishment with a post-apocalyptic atmosphere. You can't really tell if its intentional or just the natural way of things down here, closer to the West City Gate.   ",
            );
            t.ran5 = random(1, 5);
            text(' ');
            if (t.ran3 === 1 || t.masterlove <= 38) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ran5 === 1) {
                  text(
                    'I used to come here all the time. Great place. Ronny! Two beers! Not that ale shit. Real Buddies, okay!',
                  );
                }
                text(' ');
                if (t.ran5 === 2) {
                  text(
                    "Look, there's Adele. She's my favorite. My old sweetheart. Back when I was younger, I promised her that I'd take her away to a small farmstead somewhere. I was so in love… Now I know she's just a soulless cum-dumpster. Well… That's life.",
                  );
                }
                text(' ');
                if (t.ran5 === 3) {
                  text('Ronny! My man! Over here. Bring us two more tankards. ');
                }
                text(' ');
                if (t.ran5 === 4) {
                  text('Hey, Adele! Looking nice today.');
                }
                text(' ');
                if (t.ran5 === 5) {
                  text(
                    "This place is great, man. Very discrete. You can be anyone… Wanted for crimes, a prison breaker… There are no snitches in here. It's a true safe-haven. ",
                  );
                }
                text(' ');
              });
              text(' ');
            } else {
              html(
                '<br><br>' +
                  ' Your brother in arms is well-acquainted with this place and offers to pay for a threesome together with his favorite whore, Adele Chase.  ',
              );
              s.sexoffer = 1;
              html('<br><br>');
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ran5 === 1) {
                  text("She's so fucking tight, despite working here for almost four years.");
                }
                text(' ');
                if (t.ran5 === 2) {
                  text("I'm gonna be inside her ass all the time so you got her face to play with, okay?");
                }
                text(' ');
                if (t.ran5 === 3) {
                  text("That girl's ass is so tight you'll think your dick is gonna snap right off. Haha.");
                }
                text(' ');
                if (t.ran5 === 4) {
                  text("You won't believe how far down this girl can take a man's dick. Haha! ");
                  if (s.cock >= 3) {
                    text(
                      "And it's quite obvious you're of the larger kind down there. Give her throat a good try, okay?",
                    );
                  }
                }
                text(' ');
                if (t.ran5 === 5) {
                  text(
                    "This girl will give you the ride of your life, trust me. And it's all on me. We go way back, her and I.",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' ');
        show(t.name, '_name');
        html(
          ', who never says no to an activity that takes him outside the tediousness of combat and guard duty, comes up with his own suggestion – a small scavenger hunt. <br>' +
            '<br>',
        );
        t.ran5 = random(1, 5);
        t.ran1 = random(1, 3);
        if (t.ran2 === 1) {
          html(
            "After gearing up and putting on your pair of newly-oiled boots, the two of you head out and enter Marston Swamps through south Redhaven, below Furry's Tavern. You walk almost half a mile through a sparse forest covered in tents and smaller camps belonging to destitute city-dwellers who cannot afford housing accommodations. <br>" +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran5 === 1) {
              text(
                "There gotta be at least a thousand people around here. Deplorable. They make the whores at Furry's Tavern look like noblewomen.",
              );
            }
            text(' ');
            if (t.ran5 === 2) {
              text(
                "I thought we'd go through the old Henessey block and then scavenge the Deccan district. Could yield some gold if we're lucky!",
              );
            }
            text(' ');
            if (t.ran5 === 3) {
              text("Better watch it. We might lose more to pickpocketing urchins than that we'll find today.");
            }
            text(' ');
            if (t.ran5 >= 4) {
              text("The smell… It's so… unique. That's why I prefer the jungles over this.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.ran2 === 2) {
          html(
            "After taking your gear and loading up on ammo, the two of you head straight into Marston Swamps and continue through to the real Westside slums south of Marston Avenue. It's a water-infested wasteland full of deplorable sights, destitute families and traps set up for both beasts and possible slave-market material. <br>" +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran5 === 1) {
              text(
                "I wouldn't wanna be a lonely young girl in this neighborhood. She'd be lucky if she ended up at Watery Eye's slave market without having to go through \"a test week\" by her capturers. ",
              );
            }
            text(' ');
            if (t.ran5 === 2) {
              text(
                "Fuck. This place is more dangerous than Kanji Gardens. Well, let's head on. There're some buildings over there. Let's try em.",
              );
            }
            text(' ');
            if (t.ran5 === 3) {
              text(
                "Haha, it's easier to get lost in here than up at Kanji's. Oh well, let's continue through that passage. We have some interesting buildings up ahead.",
              );
            }
            text(' ');
            if (t.ran5 === 4) {
              text("Alright, let's continue through that passage over there. Looks promising.");
            }
            text(' ');
            if (t.ran5 === 5) {
              text("Let's explore those buildings over there. They seem desolated enough.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'You gear up and head out toward the water-infested alleys west of Redhaven, through Marston Swamps and further down through south Westside slums. Walking through these neighborhoods is an adventure of its own full of interesting sights, unique people and odd buildings and deep caverns that tickle your imagination.',
          );
        }
        html(
          '<br><br>' +
            ' After a couple of hours of searching and venturing through abandoned industrial buildings, you manage to find some stuff of value. ',
        );
        t.okraise = false;
        html('<br><br>');
        if (t.ran1 === 1) {
          html(
            ' <strong> 4 units of Merchandise added to Inventory.<br>' +
              ' 2 units of Gunpowder added to Inventory.<br> 1 Injector added to Inventory.<br> </strong> ',
          );
          s.swag += 4;
          s.gpow += 2;
          s.injectors += 1;
          text(' ');
        }
        text(' ');
        if (t.ran1 === 2) {
          html(
            ' <strong> 5 units of Merchandise added to Inventory.<br> 1 unit of Gunpowder added to Inventory.<br>' +
              ' 2 Injectors added to Inventory.<br> </strong> ',
          );
          s.swag += 5;
          s.gpow += 1;
          s.injectors += 2;
          text(' ');
        }
        text(' ');
        if (t.ran1 === 3) {
          html(
            ' <strong> 2 units of Merchandise added to Inventory.<br>' +
              ' 3 units of Gunpowder added to Inventory.<br> 1 Injector added to Inventory.<br> </strong> ',
          );
          s.swag += 2;
          s.gpow += 3;
          s.injectors += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(' You decide to invite ');
        show(t.name, '_name');
        text(
          " to your living room – where you spend a couple of hours with your hired man, hoping it'll increase his Affection toward his employer",
        );
        if (t.masterlove >= 60) {
          text(' - and newfound friend');
        }
        html('. <br><br>');
        if (t.ran2 === 1) {
          text(
            "The two of you indulge in rather casual conversations about everything from the qualities of a perfect woman to how a soldier should act if he's put under severe pressure. ",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text('The two of you discuss mostly things from your younger years ');
          if (s.masterage <= 24) {
            text('- even if neither of you are particularly old.');
          } else {
            text('- with subjects as "your first girl", "your first kill" and favorite use of tactics in a gunfight. ');
          }
          text(" It's a relatively nice moment that brings you at least somewhat closer together.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'You discuss some casual subjects but fail to reach any depth in your conversations. Fortunately, the six pack of ale and pack of smokes provided by you brings some joy to the occasion.',
          );
        }
        t.ran5 = random(1, 5);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran5 === 1) {
            text(
              "And that's why a charuck can be quite useful alive! Its manure is… almost worth its weight in gold. Almost the same power as an energy cell. Haha!",
            );
          }
          text(' ');
          if (t.ran5 === 2) {
            text("Wow. That's pathetic. And he's still your neighbor?");
          }
          text(' ');
          if (t.ran5 === 3) {
            text(
              'Haha… Mrs. Tillingast is quite a figure here in Redhaven. Bombastic ladies tend to put on a constant show for some reason.',
            );
          }
          text(' ');
          if (t.ran5 === 4) {
            text("Are you for real? Well, that's something new.");
          }
          text(' ');
          if (t.ran5 === 5) {
            text(
              "Yeah, I know, that's just how it is. Fighting raiders should be considered a sanctified action by the church. I mean, they're the real threat. Not the cultists. Let them worship their gods alone.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br> His <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av25.happiness += 2;
      text(' ');
      s.npc.av25.masterlove += 1;
      text(' ');
    }
    text(' ');
    if (s.hanger === 26) {
      text(' ');
      if (s.anselround === 2) {
        text(' ');
        t.ran = 3;
        text(' ');
      }
      text(' ');
      if (t.ran === 1) {
        html(
          ' After revealing your intentions to hang out, Ansel convinces you to follow him to "Chateau Ansel"; his permanently deployed tent in Redhaven Forest. The so-called forest is just a thicket of maybe 50 trees, but a popular camping place for those who\'re able to pay the daily $1 fee. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'After reaching his surprisingly large abode, Mr. Motte makes room for the two of you at a small table, where he places a couple of home-brewed ale bottles. The tent is larger than what one might think, with real furniture and warm carpets on the floor, looking almost like a small, cozy home.',
          );
        }
        text(' ');
        if (t.ran2 >= 2) {
          text(
            "After a short stroll through the lower middle-class neighborhood of Redhaven Plaza, the two of you reach Mr. Motte's large hut, standing proudly between a couple of old haal trees. Spots of mold and patches of semi-professional repairs cover the tent's outside. Its inside is in a surprisingly good condition, however, with real furniture and thick carpets that keep the moist and dirt away. ",
          );
        }
        html(
          '<br><br>' +
            " You spend a couple of hours in here, nourished by Ansel's homemade beer. It's shockingly strong, making it easy for the duo of old friends to talk about old times. <br>" +
            '<br><strong>Ansel:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              'Remember that time I had a fight with your older brother? Joseph? Yeah, Joseph. We might have talked about this but I still feel a bit… hurt by that ordeal. ',
            );
            if (s.masterage >= 46) {
              text('I mean, come on, I was 25 and he was like what, 45?');
            }
            html(
              " He had no business with me hitting on that low-class girl. Come on. He lived his sweet uppity life over there in his mansion. Couldn’t Ansel at least gotten a chance to claim somethin' from that Orphanage?<br>" +
                '<br>',
            );
            if (s.broway <= 19) {
              text(
                "He treated his slaves like fucking princesses. And I think he wanted to save all those young girls from getting their pussies owned by other men. But… But she would've been so looked-after. I would've been such a sweet guy to her. Trust me. ",
              );
              if (s.ownem === 1) {
                text("Haha… And now she's back. Crawling on all floors for you. Congratulations, brother!");
              }
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              text(
                "He was a conqueror. He saw his girls as goods that should be sold on the market after reaching \"ripeness\". Like a man invests in forests – build them, mold them, form them… Into something that'll bring he highest yield. Man, sure, she would've been forced to taste my cock if she lived here, but I would've been such a nice guy. ",
              );
              if (s.ownem === 1) {
                text(
                  "Now that girl lives with you. Take care of her, man. She's still really fucking cute. Man, those lips! If I had 2000 dollars, I would've bought her from you right away. Cheers! Have another beer.",
                );
              }
            }
            text(' ');
            if (s.broway >= 30) {
              text(
                "That would've saved that poor woman from the hell she went through over at your brother's. Hey, let me quote him. This is what he said once when I played cards with him and some other guys over at Furry's, years ago: \"A girl should live her life crawling around on all fours, her ass stretched out, striped with red lashes.\" I mean, okay, some daily pussy smacking is all fine, but how sick is that?",
              );
            }
            text(' ');
            if (s.broway === undefined) {
              html(
                '<br><br><strong>TIER2+ STUFF GOES HERE.</strong><br><div class="red"><strong>' +
                  "Brother's background is UNDEFINED!</strong></div>",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 2) {
            text(' Hey, your father, old Mr. ');
            show(s.pcLastName, '$pcLastName');
            html('? Such a great guy. I miss him. Truly.  <br><br>');
            if (s.masterage <= 25) {
              html(
                'I was like the <strong>sane</strong>' +
                  " bigger brother you should've had. You were around 15 when we started to hang out, right? I was 25, still with a nice set of hair. Haha! <br>" +
                  '<br>' +
                  "Your father trusted me with you. Probably felt good that you didn’t spend time with those wannabe emkids from Hamilton. Out messing around, like kids still do, throwing garbage bins around, waking up good folks trying to get their well-earned sleep. Haha, instead, we were over at Furry's, did Westside runs… Man, those were the days…",
              );
            }
            text(' ');
            if (s.masterage >= 26 && s.masterage <= 44) {
              html(
                "I was so close to your family back in the days. And Ansel here, he was decent prospector. I could handle livin' in a jungle camp for months, digging for gold. I had respect! Now I'm just a fucker squatting in a tent for $1 a day, when not livin' over at your place. <br>" +
                  '<br>' +
                  ' But you father was good to me, throughout the years. As you are now. … Thanks for taking me in, buddy. Cheers, and honor to the great house of ',
              );
              show(s.pcLastName, '$pcLastName');
              text('!');
            }
            text(' ');
            if (s.masterage >= 45) {
              text('I so looked up to the ');
              show(s.pcLastName, '$pcLastName');
              text("'s back in the days. You, your brother, and ");
              show(s.pcLastName, '$pcLastName');
              html(
                " senior. He was like the patriarch I've always yearned for in my life. And I remember how proud I was that you, a guy a decade older than I, took me under your wing. We had some good years together before splittin' up. <br>" +
                  "<br> Hey! Here's to a new decade of prosperity and adventure! Cheers, buddy!",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Hey, ');
            show(s.pcFirstName, '$pcFirstName');
            html(
              '! Remember when we did that adventure in Marston Swamps, close to Raikan? Fuck, we should go there again sometime. I think one of those gates is a hidden entry to the lost catacombs of Ikaanos. I wonder what we could find behind that door…  <br>' +
                '<br>' +
                " As an old prospector, it's my soul's yearning to break through closed holes and study what's inside. No matter what the cost. Haha! Cheers to holes!  ",
            );
          }
          text(' ');
          if (t.ran3 === 4) {
            html(
              'Did I tell you about my last prospector run? The one I did alone without my old gang? Well, not exactly alone. I travelled with Dobbs, also a gold-digger with a few runs under his belt. <br>' +
                '<br>' +
                " Anyway, the two of us headed down southwest, to the Kamundra region. Kamundra is like a tropical badland, with some shrubs and thickets of trees here and there, but mostly sun-scourged rocks and blasted plains where even a dedicated man would fail to make a livin' of the land. But it's full of gold and other valuable minerals. <br>" +
                '<br>' +
                " We found this promising place up in a hidden plateau where we dug and cleared the sand with water for about a month. Man, my head looked like a broken water melon – skin peeled off, all red from the sun. Didn’t help having a cape on, the rays burned right through. That's how bad it is out there. <br>" +
                '<br>' +
                "  Anyway, it didn’t take long before we knew we'd struck a lode. The soil was incredibly rich. Haha, you could even see the gold glitterin' in the sun. And you know that gold is naturally very rare on Raana, right? Most gold seen today come from scrapped circuit-boards and old jewelry brought from Earth. Imagine how wealthy one would be if he found a 100-pound lode out there, ready to be taken like a tight, flower-scented virgin. You'd actually be able to buy a dozen virgins for that money! <br>" +
                '<br>' +
                " But something wasn't right about that place. I had this strange feeling just after a few days. I rubbed it off – blamin' the sun and fatigue. Anyway, we had these dry winds that always howled during the nights. They do that down there. Our burros got shit-scared the moment they started and we couldn’t figure out why until after a couple of weeks. There was like this… Singing sound in the winds. Like a choir… Or… Like a group of people chanting something in an alien language. We could hear it grow stronger and stronger each night. <br>" +
                '<br>' +
                " It scared the shit out of us. I literally crapped my pants during the last night before we broke up and headed back north. We heard fucking… syllables in the wind. I'm not kidding. It was as if Raana was singing to us. <br>" +
                '<br>' +
                ' At least $500 of what I scored went to denaar, booze and whores – so I could heal my soul from what the winds took away from me.   ',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        html(
          ' You decide to take your old friend out for a bar crawl, hoping that the moment together will improve his Happiness and solidify your friendship even further. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'The two of you end up at The Singing Dane, a Scandi-owned establishment for the lower classes of Westside, Redhaven and what remains of Marston Avenue.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'The two of you end up at Melrose Bar in Westside, a medieval-inspired establishment that is as much a teleportation back to the 13th century as it is a session of intoxication and good talks.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "The two of you, warmed-up by a six pack of Ansel's homemade ale, a 9% gunpowder brew, head down to Pig's Corner, a pub in north Marston Avenue. This establishment lies in a picturesque medieval-looking neighborhood, on the very border to what is considered the uninhabitable Westside Wastelands. Here, framed by burned-down houses, the sound of distant gunshots and scanty whores that'll blow you for two dollars, Ansel looks right at home.",
          );
        }
        html(
          '<br><br>' +
            ' A couple of hours pass as you try to catch up on old times, talk about anecdotes and laugh at the misery of former acquaintances. <br>' +
            '<br><strong>Ansel:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              "What's the deal about your brother, by the way? If it's okay? You wanna talk about it? I did notice him at Redhaven Market before he went missing. Earlier in -89. Before I got robbed by that teenage whore in Marston Avenue and had my own troubles to worry about. Yeah. I was livin' a swell life back then. Gold from that prospector run. Whores blowing me at night… Mmh… Oh, yeah. Sorry. Your brother. He was changed. His face. It wasn’t… his. Like… the muscles, the tensions. I didn’t notice him at first because he looked so odd. And when I greeted him, he just looked at me like you look at a rabid wrool-cat. Wonder what got to him. … Maybe there's a thing called \"too much pussy\"? The great minds of Ikaanos should contemplate on that one.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            html(
              "So, you're messing around with Kymanto, are you? Like, you got real plans on workin' for them? I could tell you a thing or two about those dudes.  <br>" +
                '<br>' +
                " Sure, they go back, what, 300 years? Old as the streets in Whitehaven. But that doesn’t mean they're healthy to be around, right? Their soldiers are dwindling in numbers. They'll be eaten by other houses in a matter of years. I'm telling you the truth, man. Cyker's ready. Even Teresto. I also think House Bellemme's plannin' to take their ranches from Harrow Island and further up north. You'll be like a New Tokyo cow on his way to the slaughter house if you decide to stick with them.  <br>" +
                '<br>' +
                " Better make your own fortune. Build your own army. I'll happily be a part of that, by the way. If you should ever try makin' a name for yourself. ",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            html(
              'Did you hear what happened to George Fellon? That dude who tricked us so many times and even had those goons come looking for us? Haha, he didn’t pay Skyguard enough money to leave his operations alone. He even made some cocky remarks against one of their captains.  <br>' +
                '<br>' +
                ' That made him end up in a prison camp for ten years. And that young wife of his? She\'s out working the streets to pay her own upkeep. Man, dropping my load in her mouth felt so damn good. "Send my wishes to Mr. Fellon, I said". Haha! ',
            );
          }
          text(' ');
          if (t.ran3 === 4) {
            text(
              "What is not a laughing matter, however, is the fate of old Timmy. You know, the stallion? Man, he's lucky. He scored a job as an examinator over at Town Hall, for that Slave Agent that tested girls before selling them at the auction? He screwed tight holes for two years before they shut all that down.  Man… I've been asking over 40 times for a job at that place. I even said I could work for free!",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(' ');
        if (s.anselround === undefined) {
          text(' ');
          s.anselround = 1;
          text(' ');
          t.stopall = true;
          text(' ');
          t.nogo = true;
          text(' ');
          t.okraise = false;
          text(' ');
          s.anselpl = true;
          text(' ');
          if (s.agam === undefined) {
            s.agam = 35;
            s.npc.av26.gambling = 35;
          }
          html(
            " You decide to invite your old friend to the living room for a round of cards – a tradition the two of you've had for many years. <br>" +
              "<br><strong>Ansel's Gambling skill:</strong> ",
          );
          show(s.agam, '$agam');
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text("Are you sure? I made you cry last time. Alright. Let's do it.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("I'll go fetch some ale. Have your money ready. You'll part from it soon. ");
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Haha. Rad. I need to jolt my cash reserves. ');
            }
            text(' ');
            if (t.ran3 === 4) {
              text('Great initiative, brother! I need to treat myself with a luxury escort tonight.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.anselround === 2) {
          text(' ');
          t.ran55 = random(2, 25);
          text(' ');
          include('DiceRolls');
          text(' ');
          t.gambling = true;
          text(' ');
          s.chance = s.gambling;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          if (s.npc.av26.gambling >= 40) {
            s.chance -= 5;
          }
          text(' ');
          if (s.npc.av26.gambling >= 60) {
            s.chance -= 5;
          }
          text(' ');
          if (s.npc.av26.gambling >= 70) {
            s.chance -= 15;
          }
          text(' ');
          if (s.chance >= 1) {
            text(' ');
            t.okraise = false;
            text(' ');
            include('Success');
            html('<br><br>');
            if (t.ran2 === 1) {
              text(
                "Getting three aces in your first hand was all the physiological advantage you needed to break down Ansel's spirits. The rest of your session is just downhill, and you manage to bag the entire sum of money when you conclude tonight's game.",
              );
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                'You\'re even during the first hour but a "cheaty hand of cards", as Mr. Motte calls it, is all you need to bag the entire sum of money after you conclude today\'s session.',
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                "Ansel's bad luck really works against him. 2s, 4s and 5s seem to haunt your old friend's hands, in uneven numbers, giving him no option than to throw in his cards and concede defeat.",
              );
            }
            html('<br><br><strong>Ansel:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran3 === 1) {
                text('What the fuck man! The Moons are screwing with me. Again.');
              }
              text(' ');
              if (t.ran3 === 2) {
                text('This is not fucking fair, okay? Assholy-fucking-virgin-breaking-cocksuckers!');
              }
              text(' ');
              if (t.ran3 === 3) {
                text('Fuck. I need to go out on a pussy smacking-spree and let some steam off.');
              }
              text(' ');
              if (t.ran3 === 4) {
                show(s.pcFirstName, '$pcFirstName');
                text(
                  ", what the fuck? Hey, you can't seriously say you're a true winner after this, right? Ah, fuck it.",
                );
              }
              text(' ');
            });
            html('<br><br>');
            el('strong', {}, () => {
              show(t.ran55, '_ran55');
              text(' dollars added to Inventory!');
            });
            text(' ');
            s.cash += t.ran55;
            text(' ');
            if (s.skillroll <= 4 || s.skillroll === 69 || s.skillroll === 55) {
              html('<br><br> Your <strong>Gambling skill (+1)</strong> has increased! ');
              s.gambling += 1;
              text('  ');
            }
            text(' ');
            if (s.skillroll <= 10 && s.agam <= 99) {
              html("<br><br> Defeat is learning. Ansel's <strong>Gambling skill (+1)</strong> has increased! ");
              s.agam += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            include('Fail');
            html('<br><br>');
            if (t.ran2 === 1) {
              text(
                "You think Mr. Motte has another deck of cards somewhere up his sleeve, but he's too sad of a creature for you to take any disciplinary actions against it. In the end, it does make him the winner, however.",
              );
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                "Ansel plays his cards in a descent way, even if you'd say that back luck was the main culprit in your demise.",
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                'You don’t know how he does it, but Ansel scores yet again one of his famous royal straight flushes, which also gives him the prize money.',
              );
            }
            html('<br><br><strong>Ansel:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran3 === 1) {
                text('Yes! Fuck! Take that, sucker!');
              }
              text(' ');
              if (t.ran3 === 2) {
                text('Mmh… My juices will be flowing tonight. Down the gullet of a young girl. Haha! Yes!');
              }
              text(' ');
              if (t.ran3 === 3) {
                text('Haha! Yes. Thank you, Sir!');
              }
              text(' ');
              if (t.ran3 === 4) {
                text("Haha. Yes! That's Motte's Magic in action! ");
                if (s.ownlov === 1) {
                  text(
                    "Why not give me a taste of that Scandi girl while we're at it. As an extra bonus? Not? Haha, well, okay, that's more bad luck for you!",
                  );
                }
              }
              text(' ');
            });
            html('<br><br>');
            el('strong', {}, () => {
              show(t.ran55, '_ran55');
              text(' dollars removed from Inventory!');
            });
            text(' ');
            s.cash -= t.ran55;
            text(' ');
            if (s.skillroll === 69 && s.gambling <= 59) {
              html('<br><br> Defeat is learning. Your <strong>Gambling skill (+1)</strong> has increased! ');
              s.gambling += 1;
              text('  ');
            }
            text(' ');
            if (s.skillroll <= 40 && s.agam <= 99) {
              html("<br><br> Ansel's <strong>Gambling skill (+1)</strong> has increased! ");
              s.npc.av26.gambling += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          delete s.anselround;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.okraise !== false) {
        html(
          '<br><br> His <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
            ' toward you have increased. ',
        );
        s.npc.av26.happiness += 2;
        text(' ');
        s.npc.av26.masterlove += 1;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.hanger === 27) {
      text(' ');
      if (s.ayrpg === undefined) {
        s.ayrpg = 0;
      }
      text('  ');
      if (t.masterlove <= 59) {
        text(' ');
        if (t.ran >= 1) {
          html(
            " You decide to spend some time together with your hired warrior, who's unfortunately not very eager to share a couple of hours with his employer, despite his well-known social skills. <br>" +
              '<br>',
          );
          if (t.ran2 === 1) {
            text(
              'The two of you take a long walk around the neighborhood, even it if means you have to almost physically drag him out from your mansion. Adding to your struggle is an almost 30 minute long one-sided conversation before the scarred soldier finally opens up and starts talking.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            html(
              "After seating yourselves in the living room, you pull out a six-pack of beers, some cigars and an old whiskey bottle from your brother, hoping that Ayden appreciates class and will have an easier time opening up if he's intoxicated.<br>" +
                '<br>' +
                "Your presumptions were correct, even if it takes over 30 minutes before the stiffness finally fades from the middle-aged man. By the end of your session together, he's actually able to add something to the conversation: ",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'You take the currently unarmored soldier out for a caffeinated drink in one of the many coffee houses between Hamilton Square and Redhaven, where you order a pair of extra strong espressos, along with refreshments. ',
            );
            s.cash -= 50;
            text(
              'It takes over 30 minutes before your servant finally starts talking in sentences that are longer than three words.',
            );
          }
          t.ran4 = random(1, 5);
          html('<br><br><strong>Ayden:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran4 === 1) {
              if (s.crawlskill >= 1) {
                text(
                  'By the way. Thar poor girl you have crawling around offering her services to us soldiers… Is she really in on it? I mean, what decent woman would do that? I don’t like it, in either way. Just so you know, Sir. Women should be treated with respect.',
                );
              } else {
                text(
                  "Did you hear about that fight the other day? Five cultists able to do so much damage. Damn… I gotta tell you. The borderlands; that's where Ikanoos will be in fifty years. It's the true Wasteland. Strongholds, like medieval castles during the dark, pre-charlemange era, those are the only safe places. Running around alone in the wrong parts gives you a higher risk of death than the chance of actually making it through. Yeah. It's that dangerous. ",
                );
              }
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "The borderlands? I could tell you so many stories about them. They're the worst parts of Raana, but also the most… adventurous ones. There are so many forgotten townships out there – built by colonists before The Severance. Filled with riches and lost stories. It's like… a land from a fantasy roleplaying game. Now ruled by warlords who fuck, fight and pillage their way through their short and miserable lives.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              html(
                " This place. It's so overly-fancy. When you think of it. I mean, okay, I've spent 13-or-so years behind the walls now but I was born, raised and formed in the borderlands. … Ah. Have you seen that old Mad Max flick? From the 21st century? No? It's completely unknown today. Anyway. It looks just like that. Warlords, fortresses, gangs, evil cults… Rape and death everywhere.  <br>" +
                  "<br> Tales from the Borderlands. Haha Sounds like an RPG adventure. But it's the God-damn truth.",
              );
            }
            text(' ');
            if (t.ran4 === 4) {
              if (t.ran2 === 2) {
                text(
                  "Is that old book yours? In the shelf over there. … It's the Bible. Maybe it belonged to your brother? Anyway. It looks well-used. You got a Christian hiding in your household somewhere? ",
                );
              } else {
                text('Look at those Moonks over there. Yeah. I call them Moonks. Moon-monks. Pathetic.');
              }
              text(
                ' Christianity on the other hand. Now that\'s a sound religion. This Moon-worshipping craziness is… is like the very crystalized madness of Ikaanos. I mean, come on? Why? Because some "prophet" declared a lightning phenomenon on one of our moons A SIGN back in the dark ages? Just because all those dreams people said they had when a moon shifted its gravity? Ah, shit. Humanity is even worse now than we were back in the real dark ages. ',
              );
            }
            text(' ');
            if (t.ran4 === 5) {
              text(
                "Oh, you wanna know about my weapon? It's a supercharged Coilgun. One of the very few remaining. A genuine, unmodified TAC-620. Ehm, unmodified, except the factory-issued overcharge, of course. I guess ten or so still exist at the Mastersphere and a few down here. Takes three minutes to reload – so I have to count on that first lethal shot to bag my enemy. ",
              );
            }
            text(' ');
          });
          html(
            '<br><br><strong>' +
              "Increase Ayden's Affection to Amiable or higher to unlock his special interests!</strong> ",
          );
        }
        text(' ');
      } else {
        text('  ');
        s.mpic = 47;
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        if (s.ayrpg === undefined) {
          s.ayrpg = 0;
        }
        text(' ');
        s.ayrpg += 1;
        text(' ');
        if (s.ayrpg <= 4) {
          s.issidact = 0;
        }
        text(' ');
        t.players = 0;
        text(' ');
        if (s.npc.av26.state >= 1) {
          t.anselrpg = true;
          t.players += 1;
          t.rpgname1 = 'Ansel';
        }
        text(' ');
        if (s.npc.av21.state >= 1) {
          t.armandrpg = true;
          t.players += 1;
          t.rpgname2 = 'Armand';
        }
        text(' ');
        if (s.npc.av1.state >= 1) {
          t.lovrpg = true;
          t.players += 1;
          t.rpgname3 = 'Lovisa';
        }
        text(' ');
        if (s.ayrpg === 1) {
          html(
            '  After asking your friend if he wants to hang out, the scarred warrior gives you a sly smile and responds: <br>' +
              '<br>',
          );
          el('em', {}, () => {
            html(
              "Alright. I'm gonna let you in on a little secret. Doing twelve years at the Academy does provide you with opportunities to dabble in stuff that are… exotic, especially for a borderlander as I. One thing I fell in love with was… Roleplaying games. I usually play as a game master. Don’t like being a player. I want control! <br>" +
                '<br>' +
                ' Anyway. I especially fancy an old fantasy game that takes place in this really dynamic world, Erebos Altor. Now - you have no choice, Sir. The gates are open. Come with me. ',
            );
            if (t.players >= 1) {
              html(
                'Oh, by the way, I took the liberty of freeing up and inviting a couple of additional players.<br>' +
                  '<br>',
              );
              if (t.anselrpg === true) {
                html('<strong>Ansel has joined your session!</strong><br>');
              }
              text(' ');
              if (t.armandrpg === true) {
                html('<strong>Armand has joined your session!</strong><br>');
              }
              text(' ');
              if (t.lovrpg === true) {
                html('<strong>Lovisa has joined your session!</strong><br>');
              }
              text('  ');
            } else {
              html('<br>');
            }
            text('  ');
          });
          html(
            '<br>' +
              " You're mostly busy with rolling characters for your first session together. The choice of profession, focus and skillset are relatively free – Ayden's campaign starts off when a gang of travelling adventurers (you) arrive in the great city of Entica after being robbed by a band of orc bandits in the northern forests of Landoria. <br>" +
              '<br>',
          );
          if (t.armandrpg === true) {
            html(
              '<strong>Armand:</strong> <em>' +
                "Hmm… I guess I could try this. Oh, 4D6, keep 3. That's a toxic bell curve.</em><br><br>",
            );
          }
          text(' ');
          if (t.anselrpg === true) {
            html(
              '<strong>Ansel:</strong> <em>' +
                "Nice, Aidy. I'm always up for a session of RPGs. It's hard finding decent players at Redhaven market! Haha. Alright. Combat focus, anyone? I wanna be a merchant.</em>" +
                '<br><br>',
            );
            if (t.lovrpg === true) {
              html(
                '<strong>Lovisa:</strong> <em>' +
                  "I could go combat. A half-elf warrioress. I see there're no differences between sex when it comes to attributes. </em>" +
                  '<br><br>',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.lovrpg === true) {
              html(
                '<strong>Lovisa:</strong> <em>' +
                  'I think I wanna create a half-elf warrioress. Good with the bow and a shortsword.</em><br><br>',
              );
            }
            text(' ');
          }
          html(
            " After a long and theatrical session at an inn, plus a tedious supply run that empties your last gold reserves, an old man in a cloak presents himself and asks if you're interested in signing up as guardians for his caravan, who's transporting a religious item to a far-away monastery that lies in the mountains to the south. An easy, and relatively well-paid mission.  <br>" +
              '<br>' +
              ' Desperate for cash, you decide to take the job, agreeing on joining up with the old man at dawn the next day. <br>' +
              '<br>' +
              ' Ayden concludes his session after this scene, asking you to join him tomorrow, or whenever it suits you to have another gaming night. ',
          );
        }
        text(' ');
        if (s.ayrpg === 2) {
          text('  ');
          s.mpic = 48;
          text(' ');
          if (t.anselrpg === true) {
            html('<strong>Ansel has joined your session!</strong><br>');
          }
          text(' ');
          if (t.armandrpg === true) {
            html('<strong>Armand has joined your session!</strong><br>');
          }
          text(' ');
          if (t.lovrpg === true) {
            html('<strong>Lovisa has joined your session!</strong><br>');
          }
          text(' ');
          addhours(1);
          s.daycount += 10;
          text(' ');
          if (t.players >= 1) {
            html('<br>');
          }
          html(
            ' Ayden, who refuses to do anything other than continuing his RPG session when you ask if he wants to want to spend some time together, welcomes you back to the table with a bowl of sugary sweets, root beer and a big pitcher of spring water. <br>' +
              '<br>' +
              " After a short run-through, the adventure starts right away with you signing up as guards to the old man's caravan. The group of other NPCs consist of a hunter, a pair of twin soldiers, a girl named Lastriana, equipped with an impressive bow, and the cloaked caravan master you met the day before.  <br>" +
              '<br>' +
              " In a big carriage, drawn by two pairs of oxen, lies a strange stone statue, weighing well over 1500 pounds. It looks like a mix between a snake and a Viking-inspired deity, called Trocuspa by the old man, who also claims the statue's a warrior-God from the old days. <br>" +
              '<br>' +
              " A couple of hours of game-time later, you understand that something's not quite right with the group you're traveling with – strange dreams in the night, missing party members during the daytime and walking in on odd rituals held by the old man finally explode into a violent battle against the twin soldiers and your mysterious mission provider, who you're barely able to defeat. <br>" +
              '<br>' +
              ' After the even more mysterious girl Lastriana pleads for you to finish the mission and deliver the holy statue, a decimated group decides to continue up toward the mountain range, determined to earn the promised gold for brining the statue to safety.  <br>' +
              '<br><strong>Ayden:</strong> ',
          );
          el('em', {}, () => {
            text("That's it for tonight! Good roll with the dice there, ");
            show(s.pcFirstName, '$pcFirstName');
            text('.');
          });
          text(' ');
          if (t.lovrpg === true) {
            html(
              '<br><br><strong>Lovisa:</strong> <em>' +
                'But we all agree it was I who saved the group with my sword in the end, right?</em><br><br><strong>' +
                'Ayden:</strong> <em>' +
                '(Audible whisper) I only want your Master to feel good about himself, Lovisa. You rule!</em>',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.ayrpg === 3) {
          text('  ');
          addhours(1);
          s.daycount += 10;
          text(' ');
          if (t.anselrpg === true) {
            html('<strong>Ansel has joined your session!</strong><br>');
          }
          text(' ');
          if (t.armandrpg === true) {
            html('<strong>Armand has joined your session!</strong><br>');
          }
          text(' ');
          if (t.lovrpg === true) {
            html('<strong>Lovisa has joined your session!</strong><br>');
          }
          text(' ');
          if (t.players >= 1) {
            html('<br>');
          }
          html(
            " Ayden declares it's time for another RPG session when you make your intentions clear – and you have no other choice than to place yourself in the living room alcove and prepare to be pulled into your friend's fantasy world one more time. <br>" +
              '<br>' +
              ' This session follows the hardened group of guardians as they struggle to pull the statue through desolated mountain passes, dwindling roads and through hilly regions that throw a myriad of dangers against them. <br>' +
              '<br>' +
              " Ayden's narrative is exceptionally mesmerizing and you savor every second of the time you get to spend entwined by his brilliant mind. While the adventure itself is relatively basic so far, with pestering mountain orcs, narrow gorges filled with giant spiders and sword-fights that have obvious good and bad sides, it feels like you're actually <em>" +
              "in another world</em> while listening to Ayden's enthralling voice. <br><br>" +
              ' The session ends after the group reach a cave while trying to avoid a terrifying blizzard. ',
          );
          if (t.anselrpg === true) {
            html('<br><br><strong>Ansel:</strong> ');
            el('em', {}, () => {
              text(
                "Wow man, shit. I could go on all night. Do we really have to stop now? I'm gonna have nightmares about that cave if you don’t finish this! ",
              );
              if (t.lovrpg === true) {
                text('Unless Lovisa here wants to keep old Ansie company? What do you say, half-elf? ');
                t.anselhit = true;
              }
            });
            text(' ');
          }
          text(' ');
          if (t.lovrpg === true) {
            html('<br><br><strong>Lovisa:</strong> ');
            el('em', {}, () => {
              if (t.anselrpg === true) {
                text('Ehm… I don’t know… I have chores to do, so… Sorry.');
              } else {
                text("Wow. This is fantastic, Ayden. You're so good at telling stories!");
              }
            });
            text(' ');
          }
          text(' ');
          if (t.anselhit === true) {
            html(
              '<br><br><strong>Ayden:</strong> <em>' +
                "Leave the girl alone, Ansel. I'll boot you from my group if you try something that upsets her.</em>" +
                '<br><br><strong>Ansel:</strong> <em>' +
                "Alright. Just a joke. I can have three blond teenagers wrapped around my shaft in an hour if I head home to Redhaven market. I'm more than satisfied. Haha! A bad joke, sorry.</em>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.ayrpg === 4) {
          text(' ');
          if (t.anselrpg === true) {
            html('<strong>Ansel has joined your session!</strong><br>');
          }
          text(' ');
          if (t.armandrpg === true) {
            html('<strong>Armand has joined your session!</strong><br>');
          }
          text(' ');
          if (t.lovrpg === true) {
            html('<strong>Lovisa has joined your session!</strong><br>');
          }
          text(' ');
          if (t.players >= 1) {
            html('<br>');
          }
          html(
            "  With mugs of hot coffee and enough refreshments to last a month, Ayden's voice once again pulls you into the ancient world of Erebos Altor after the group gathers around his GM screen. <br>" +
              '<br>' +
              ' The terrible snowstorm from yesterday caused the cave entrance to collapse, forcing the adventurers to make a perilous journey through the icy interior of a forgotten dwarven mine – pulling the heavy stone statue with them. <br>' +
              '<br>' +
              ' After facing off against an ancient snow troll, venturing through an old sanctum from a lost race (that provides the party with a heap of gold) and passing several dangerous dwarven traps, the freezing remnants of adventurers finally reach the valley of South Erbula, home to the mysterious Trocuspa worshippers. <br>' +
              '<br>' +
              ' The turmoil doesn’t end there, however. It turns out that the stone statue is actually a sarcophagus, holding an ancient prophet that the monks aim to revive, using the unknowing party members as the required blood-sacrifice in the ritual.   <br>' +
              '<br>' +
              ' After many twists and turns, including an epic battle in the main temple, a few remaining adventurers can leave the burning monastery behind them and finally return back to civilization.  <br>' +
              '<br><strong>Ayden:</strong> <em>' +
              'Thank you for playing. This is the end of one of my first campaigns ever, "Tales from Berendia." Who knows? Maybe there\'ll be more one day.</em>' +
              ' ',
          );
          if (t.lovrpg === true) {
            html(
              '<br><br><strong>Lovisa:</strong> <em>' +
                "Wow, Ayden. This was… the best campaign I've ever played. Thank you so much!</em> ",
            );
            if (t.anselrpg === true) {
              html(
                '<br><br><strong>Ansel:</strong> <em>' +
                  "Yeah, you did good there, half-elf. Really good! Wanna go out and celebrate tonight? You and I? Furry's?</em>" +
                  "<br><br><strong>Lovisa:</strong> <em>Ehm. No, thank you. I'm feeling a bit tired.</em> ",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.lovrpg !== true && t.anselrpg === true) {
            html('<br><br><strong>Ansel:</strong> <em>Ayden. You rule. This was awesome. Thanks!</em> ');
          }
          html(
            '<br><br> Your <strong>Academics skill (+3)</strong> has increased!<br> Your <strong>' +
              'INTELLIGENCE (+1)</strong> has increased!  ',
          );
          s.aca += 3;
          s.masterint += 1;
          text(' ');
        }
        text(' ');
        if (s.ayrpg >= 5) {
          text(' ');
          s.ayrpg = 5;
          html(
            ' You declare you want to spend some time together with your good friend Ayden. <br><br><strong>' +
              'Ayden:</strong> <em>' +
              "Thanks, but I'm fine. Working on a new campaign that we might be able to play soon. This will have a much darker theme. I'll tell you when it's ready.</em>" +
              ' ',
          );
          t.okraise = false;
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text('  ');
    if (s.hanger === 28) {
      text(' ');
      if (t.ran === 1) {
        html(
          ' You proclaim to Adrienne that you want to hang out with her – hoping that spending some time together will strengthen your relationship. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'Being used to commandeering people from an early age, the girl almost forces you to take her to one of the many coffee shops in Hamilton Square, where she orders a large latte with an unusual caramel flavor, while also adding some refreshments to the plate.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          if (s.masterage >= 45) {
            text(
              'Roleplaying some odd "spoiled daughter out with her father" thing, Adrienne literally commands you to take her out for an expensive café tour that\'ll mean expensive lattes and odd refreshments – all put on your tab.',
            );
          } else {
            text(
              "Adrienne is very much up for it – especially since you'll be paying for today's activities, which includes a trip to a Hamilton Square coffee shop, as Redhaven's establishment isn't really up to her standards, as well as a stroll through the popular Amber Mall.",
            );
            t.amb = true;
          }
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "Adrienne nods eagerly, obviously desperate to get some time outside of the house she's currently calling her home. When it comes to the choice of activity, you have very little to say about the matter. The girl leads you north, into Hamilton Square, where you're more or less forced to buy her a light but relatively expensive dinner – along with a pricey café latte.",
          );
        }
        html(
          '<br><br>' +
            ' Adrienne isn’t the quiet type, though, and offers several discussions that give some insight about her character: <br>' +
            '<br>',
        );
        if (t.ran3 === 1) {
          if (t.duty === 1) {
            text(
              "I really think I deserve this. Never thought I'd live with an older guy who's whoring me out… (long silence). I mean… It's okay, I guess, as long as they keep providing me with tips. I can take a sore pussy as long as it means I'll get gold.",
            );
          } else {
            text('This feels so great. Just what a girl like I needed. ');
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          if (t.duty === 1) {
            text(
              'Oow, I really deserve this. My throat is a bit sore from all the… whoring (long, awkward silence). Haha, what a fall. The Keller Empire… And now this… swallowing cum and spreading my legs.',
            );
          } else {
            text('Now this is life. Even if I miss Em City. This place is so… dirty. And smelly. ');
            if (t.amb === true) {
              text('No inside the mall but I mean… Redhaven and Hammie.');
            }
          }
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.amb === true) {
            text(
              "Oh, look at that perv. The janitor over there? He's always staring at me when I'm here. Like he wants to eat me alive or something. Well, he better watch it! Amber is patrolled by a powerful vice squad that'll not let anything inappropriate slip. No Sir. I know this guy once who tried to have his way with a noble girl inside a clothing store. The police got him and he was shipped away to a work camp for six months! Haha. Served him righr.",
            );
          } else {
            text(
              "Mmh… I love this flavor. Oh, by the way. I'm sooo grateful you saved me from that awful place in the jungles. I hope you see that I'm grateful? I think we're even soon, though. Like, I'll do some stuff at your home and help making Michelle feel better. I'm thinking of maybe moving with her once I get the cash situation under control. I have like… five bucks or something at the moment. Maybe we could discuss a loan or… a big pre-paid salary or something if I continue working for you for a couple of months? Anyway, we'll solve that later.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 4) {
          text(' ');
          if (t.amb === true) {
            text(
              'Oh, did I tell you about that one time we threw a party on the roof of this mall? We climbed up through a hatch right before they closed and waited for like an hour so that pervy janitor would leave. Then we just played drums, guitars and drank beer all night until Skyguard came and pulled us down. "Roof partyin" – it\'s very, very popular at The Academy. If you\'re Rad, that is.',
            );
          } else {
            text(
              "Okay… So… I mean, it's not time yet or anything but… Maybe I could get some salary soon? That's pretty fair, right? I need money soon or I'll go crazy, haha. Just a head's up, okay? I'm still thankful for everything you've done but a girl's gotta live too (nervous laughter). ",
            );
          }
          text(' ');
        }
        html('<br><br><strong>150 dollars removed from Inventory!</strong> ');
        s.cash -= 150;
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' ');
        if (s.weatherroll >= 5) {
          text(
            'You decide to spend some time together with Adrienne outside in your yard, hoping that the good weather will enlighten her mood and bring the two of you even closer together.',
          );
        } else {
          text(
            'After cancelling your attempt to arrange a picknick outside in your yard together with Adrienne, the two of you meet up inside your living room instead, which has been prepared with various refreshments, a bottle of wine and some soda. A good choice, as the rain is increasing in strength outside.',
          );
        }
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            "There's also a chessboard close by, if your company should want to indulge in an intellectual battle against her savior.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "You've also prepared a Juggernaut boardgame, found in one of the old shelves in the living room. The board still carries the scratches from fierce battles that you and your brother fought decades ago.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'There\'s also some "sharper" ways of intoxication available if the girl should prefer going a bit deeper – dried mushrooms, enhanced pipe tobacco and rolled cigarettes laced with tryptamine oil.',
          );
        }
        html('<br><br><strong>Adrienne:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              "Ah, thanks, I really needed this. Life's not been kind to poor Adrienne. A princess fallen from grace – now at the mercy of one man, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text(". Haha, I sound like a dork, sorry. But it's the truth. Okay, I'm getting some of these… Mmmh! ");
            if (t.ran2 === 3) {
              text('Oh. These are cubensis? Originally grown on that fake planet Earth, right? Haha!');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            if (s.npc.av28.prostloc >= 1) {
              text('So… Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(
                ". Is this how you reward all your whores? I can really need it. Still not getting' used to the life on the streets. Even if I mostly say yes to female customers. Yeah. I'm surprised too. Petite Asians are popular here, so far from Raikan and all.",
              );
            } else {
              text(
                "Mmmh… This is so nice. Okay, ehm… what's your idea about Earth? If you want to get dorky and discuss pho… philosophical stuff? ",
              );
              if (t.ran2 === 3) {
                text('These mushrooms are starting to take effect, haha!');
              }
              text(
                " I mean, come on. I'm a bright girl. I see the truth. Earth doesn’t exist. It never has! I mean, that stupid story about the stargates… Haha… There's no aliens out there. It's just us, and Beryll Monkeys. We're all alone in the vastness of space. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 >= 3) {
            text(' ');
            if (s.npc.av28.prostloc >= 1) {
              text(
                "Moons… I'm so sore. I really, really need this. And my tongue hurts. I had this lady customer who held my face between her legs for almost an hour. I mean, come on… I'm not that bad.",
              );
            } else {
              text('Oh.. Cozy. ');
              if (s.masterage >= 45) {
                text("Too bad you could be my grandpa. Maybe we could've dated? Haha. Just kidding.");
              }
              text(
                " This is just what I needed. I don’t sleep very well at night. Lying awake. Thoughts won't give me a break. I picture all the time what could’ve happened if you didn’t show up and rescued me. I saw that guy's dick. It was… huge. ",
              );
              if (s.prefuck >= 1) {
                text('Michelle really did me a great favor there. Taking that thing in her pussy. Poor girl.');
              }
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        html(
          ' You decide to take the young girl out for a stroll in Redhaven, hoping that a walk will give you some time to talk and strengthen your relationship. <br>' +
            '<br>',
        );
        if (t.ran2 === 1) {
          text('The two of you head south while trying to avoid the worse slums that borders to Westside.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "The two of you decide to head toward the boardwalks – a classic and safe route that won't offer any unpleasant surprises except maybe a loud monk or a hungry wrool cat kitten.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'The two of you head north and preform a crescent thrust through the quaint neighborhoods between Redhaven and Hamilton square.',
          );
        }
        html('<br><br><strong>Adrienne:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text("Oooh… Fuck. I'm starting to feel this in my legs. And the dust. It's really dirty here. Yeew… ");
            if (s.prefuck >= 1) {
              text(
                "By the way, I spoke to Michelle an hour ago. She's doing well. Recovering somewhat from that monster who raped her. That girl really sacrificed herself for me. Isn't that romantic?",
              );
            } else {
              text('But… Ehm, thanks for taking me out. I really needed this.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 2) {
            if (s.npc.av28.prostloc >= 1) {
              text(
                "Oow… It feels good walking these streets without having to worry about dirty old men coming up from behind touching my ass. Yeah, I'm talking about when I'm on whore duty…",
              );
            } else {
              text(
                'Haha, look over there. What a sight. Those urchins. So tragic. I mean, why do they choose living in all that filth? I mean, come on. Everyone has a choice to make, right? Raana offers endless possibilities. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 >= 3) {
            text(' ');
            if (s.npc.av28.prostloc >= 1) {
              text(
                'Oh, shit. This way. Quick. That was Mr. Compton. He lives up the streets. He like to roleplay this disgusting step-daughter thing when he hires me. Just thinking about him makes me sick. ',
              );
              t.okraise = false;
            } else {
              text(
                "This place is so dirty. Hammie - way better, but not as good as Em City. I can't understand why you Redhavenites choose to live in all this filth. I mean, come on you can't even see the stones in the streets because of all this freaking dust. And those who pick up the manure? They need to make a hell of a better job. Those lazy bastards should take a trip to Emerald Island and see how we do stuff over there. ",
              );
              t.okraise = false;
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br> Her <strong>Happiness (+2)</strong> and <strong>Affection (+2)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av28.happiness += 2;
      text(' ');
      s.npc.av28.masterlove += 2;
      text(' ');
    }
    text(' ');
    if (s.hanger === 29) {
      text(
        "  You understand that Mr. Bekker isn't much for going to bars or taking long walks. When you declare that you want to spend some time with him, he  ",
      );
      if (t.ran === 1) {
        html(
          ' gestures toward a couple of chairs set up on the backside of a shed out in your yard. Here, he offers you a cigar before sharing some of his many anecdotes and stories – some half-true, others almost too impressive to be realistic. <br>' +
            '<br><strong>Mr. Doyle:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(' ');
            if (s.weatherroll <= 4) {
              text(
                "Look at those clouds, brother. Yeah. Grim. But I don’t mind sitting out here. The rain won't bother you if just tell it to leave you the fuck alone. Haha.",
              );
            } else {
              text(
                "Look at that sky. So endless. Wonder what's out there? Probably full of aliens. Haha. Maybe they want to come here but are too afraid to land because some of us are so fucking badass.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "MMmh… Sittin' out here like this, smoking a cigar. That's life, man. You don't need a fancy castle and twenty virgin pussies waiting for you. Nah. You just need this. Yourself. ",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Ah. Yeah. Just what I needed. I've been standing up all day. This place here reminds me so much about my shed up at Crow's End. Not your house, it's way bigger than mine. Can't say I live like a king up there, even if it's in a kingly neighborhood. I actually inherited that old place from my mother, who got it from her mother, my grandmother. She lived to be over 135 years old. Born on Earth. Yes, Sir. That's true. And I've met her. An Earthian. ",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        html(
          ' suggests that the two of you head to your living room. There, he breaks open a case of cigars before starting his rambling about anecdotes and other tales from his younger days.  <br>' +
            '<br><strong>Mr. Doyle:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            html(
              'Mmmh… Have two, Sir. I got a special supplier for these. I almost get them for free you know.  <br>' +
                '<br>' +
                " Man, these houses here in Redhaven, especially on Miller street where you live. Thoroughly built. It's pre-Severance at its best! You know, Redhaven used to be much worse than what it is today. I remember when I was a runner boy, about 50 years ago. This whole neighborhood was a mess. Started getting okay around the time when your father moved here. Yeah, the new republic and Skyguard did some good after all. They moved the crime zone back a mile or two into Westside slums instead. ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('This pre-Severance house is in such a great condition, ');
            show(s.pcFirstName, '$pcFirstName');
            html(
              '. Yeah. I remember about… 50 years ago when I used to travel through here as a kid. This here house was special. Back then, stories said an old recluse used to live here. And that was even before my mother was in her childbearing years. Anyway, The Copper King, I believe he was called. A real oddball. One time, me and a couple of friends made it in here, to the yard, searching for "the king\'s" lost treasure. <br>' +
                '<br>' +
                " Turns out the house wasn’t as abandoned as we thought it was. We got chased away by this ferocious wrool cat that lived among the trees growing here. Yeah. Haha… 50 years ago, this property housed a small forest. I guess that old oak outside is all that's left.  <br>" +
                '<br>' +
                ' Anyway, the wrool cat eventually got killed I guess, or fled to the real forest. Then a local magnate purchased your house, lived here for a couple of years… Then came your father. Rest is known history, I guess. ',
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            html(
              "Did I tell ya about The Copper King, who used to live here? In this very building of yours! A really odd story. I know these neighborhoods from back when I was a kid. We used to do adventures here, when Redhaven was like Marston Avenue. A pretty dangerous place. In the olden days. Lot's a palisades and raider holdouts around here.  <br>" +
                '<br>' +
                " Now Redhaven is more like Hamilton Square. Haha. Yeah. I see teenage daughters out alone drinking them café lattes in coffee shops. Sitting there, smiling, like the world's all fine. Let me tell ya, 50 years ago, that scarless teenager would've been enslaved in under a minute if she'd be walking around alone dressed in them Amber Mall mini-skirts. Ah. The world is so different now. <br>" +
                '<br>' +
                ' Oh, where was I. Yeah. The Copper King. Stories say he perished about eighty years ago or something. Old as the streets he walked upon. Apparently, he was born Earth but moved to Raana at an early age. He made all these strange contraptions and machines to send messages to "The Ones below" or whatever he called them. Sounds like the late stages of denaar addiction to me. <br>' +
                '<br>' +
                " Anyway, it was rumored that he kept a treasure somewhere at this property. He was dubbed a king after all. I guess your father would've found somethin' if there were any truth to it, or maybe scavvies took his stuff during them 30 or 40 years this place was abandoned.   ",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          ' suggests that the two of you head up on the walls, to one of the lookouts, where he prepares a pair of chairs. After sitting down and lighting a fat Prometheus cigar, your ',
        );
        if (t.masterlove <= 49) {
          text('soldier');
        } else {
          text('friend');
        }
        html(' starts telling you about his many adventures and anecdotes. <br><br><strong>Mr. Doyle:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(' ');
            if (s.weatherroll <= 4) {
              text("Are you crying about the rain? Don’t do that. It won't affect you if you're badass enough. Haha.");
            } else {
              text(
                "Ahh… Clear skies. Beautiful. Smog's not so bad in Redhaven. You're a lucky guy livin' in a fine place like this.",
              );
            }
            html(
              '<br><br>' +
                " Anyway. Oh, did I tell you about that time when I lived with a lassie here in these neighborhoods. It was further south, past Furry's. Or Michael's taproom as it was called back then. Things started getting better around here. Still had some trouble with raiders but the Skyguard had a permanent fortress at Redhaven Market and patrolled all the way to Marston Swamps, even at night. <br>" +
                '<br>' +
                " The girl I stayed with was five years older than I, but man… What a hottie. And what a wrix! No kids so that's probably why she had so much energy to spare. Haha. She was actually the daughter of Michael Trembor, one of the brothers who owned Redhaven Tavern before Furry came. That fucking bastard tricked them. Drove them out. Nasty story that happened a long time ago but I remember every freakin' detail.    <br>" +
                '<br>' +
                " Nothin' we should be speaking about now on a pleasant occasion as this. Here, have another cigar.  ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            if (s.weatherroll <= 4) {
              text(
                "Ahh, yeah. Nothing's better than some cold rain washing away the sins from your body. Hey? Haha. You should get a hat like me. Come, let's sit underneath the outcrop here.",
              );
            } else {
              text('Look at the view, ');
              show(s.pcFirstName, '$pcFirstName');
              text(
                ". Redhaven sure is beautiful when it's not raining. The rooftops… All glowing red from them old tiles.",
              );
            }
            html(
              '<br><br>' +
                " Look how big Ikaanos is. And beautiful, in its own way. It's so different from New Tokyo and Lake City. I've been to both places several times. New Tokyo with its impressive sky scrapers, despite the relatively small number of people livin' there – maybe a 100k or something. <br>" +
                '<br>' +
                " Lake City is beautiful, especially after they built that new wall some years ago. The city looks like one of them knightly medieval places, with towering temples and that fancy university. But it's almost too tidy in a way, even if the northern parts are pretty wild. The city's growing fast, closin' in on Ikaanos. <br>" +
                "<br> But there's no place like home. Cheers to that! ",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            html(
              ' Oh yeah, this will be just fine. Man! Look at that view. <br><br>' +
                "You see that house over there with the blue chimney? Yeah, that old apartment building. An old friend of mine, Lars Holmqvist, used to live there. He was the funniest, craziest dude I've ever known. Maybe I've told you about him? <br>" +
                '<br>' +
                " We went on a few adventures together, back in the olden days; especially down south, along the Celior coastline. There are some odd rock formations down there a' way and Lars was convinced they belonged to an old alien ruin or somethin'. To tell you the truth, he was fucking obsessed about them. I tagged along for the sport of it, listened to his stories when we camped at night, protected him from raiders and lizards and other humb-shit. Even if an old friend is half-mad, you don't leave him alone. Got it? You stay. Friendship is a commitment. Just as strong as the commitment you have toward your youngen's. <br>" +
                '<br>' +
                " Anyway, one time when we were down there, doing the usual diggin' and explorin', Lars broke through a large… lid, or something. Made out of this strange porous limestone that I've never seen before. … Down below, there was this huge tunnel. Dunno if it's natural but it was covered with bones, like they had been washed down there by large waves comin' from the sea. We saw some strange shit as we headed further inside. Carvings on the walls – obviously made by an intelligent creature. Maybe Beryll monkeys, I was not scholar enough to make a professional estimation. <br>" +
                '<br>' +
                " I'm so mad I didn’t save em' maps we had. Couldn't find that place again today even with a thousand men. It's like a maze of forests, rocks and cliffs. Would be so interestin' to visit that old place now that one's more attentive, if you know what I mean? <br>" +
                '<br>' +
                ' And old Holmqvist? Dead since two decades ago. They found him in an alley, stabbed in the back. What a fate, hey. Only 45 years old.  ',
            );
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br> His <strong>Happiness (+2)</strong> and <strong>Affection (+2)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av29.happiness += 2;
      text(' ');
      s.npc.av29.masterlove += 2;
      text('  ');
    }
    text(' ');
    if (s.hanger === 30) {
      text(' ');
      s.npc.av30.traitatt -= 1;
      text(' ');
      if (t.ran === 1) {
        html(
          ' The moment you declare your intention to hang out with Bud Walton, your friend takes command by saying: <br>' +
            '<br><strong>Bud:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              "Yo! Bro! I was wonderin' when you were gonna ask. I insist, let's head to my crib, over at House Walton Casa. I won't take no for an answer.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              'Hey, my man, wanna get some quality time with the Budmeister? Well, sure thingy. But I have one demand, we hang out over at my place. In "mah casa". Okay? Let\'s go!',
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              "The shit is ON dude. Over at my place. Let's go. I won't take no for an answer. You wanna hang out with the Bud? You follow the Budmeister's rules.",
            );
          }
          text(' ');
          if (t.ran3 === 4) {
            text(
              "Oh, I wondered when you'd ask. Let's head over to my place. It's more Rad than this old mansion of yours. Don't bring drinks. Everything's on House Walton. At least my home-made wine. Uncle's having his period or something. ",
            );
          }
          text(' ');
        });
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            "Whether you like it or not, Bud practically forces you over to his place, which lies just a five-minute walk down along Rocco Street, in the basement of Walton's Weapon Store. You enter through a side-passage, not wanting to disturb Mr. Walton's customers – or, for that matter, Mr. Walton himself. ",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "You have no other option than to follow Bud over to his home underneath Walton's Gunstore, which you barely escape entering through thanks to a backside-door. ",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            "There's obviously no other option than to follow Bud over to his place, which likes underneath Walton's three-story weapon's shop in the center of Redhaven. It only takes a quick walk down Rocco Street before the two of you are able to enter the basement through a side-entrance.",
          );
        }
        html(
          '<br><br>' +
            " Bud's abode is nothing impressive at all – it's one out of six large storage rooms underneath his uncle's establishment, with the bed pressed up against a thin concrete wall separating this room from another chamber holding over 500 pounds of black powder and 100,000 rounds of ammunition.   <br>" +
            '<br><strong>Bud:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              'Okay, welcome to my place, yo. This is pre-severance stuff. The Great Ikaanians used this to store wine back in the good days. Yeah. This here place above us was a great pleasure house before everything "went to shit" as the academics call it. Not a pleasure house for hoes, though, unfortunately. Haha!',
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "Sit, Sir. … Here's my wine. And here's extra sugar if it's too rancid. It got a good punch to it, though. Oh, and here's a pack of Westside-made cigarettes, on the house. No filters. We're not 12-year-old girls, right?",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            if (s.ownlov === 1) {
              text(
                "Here we are. The castle of Bud. Nice, hey? Only thing missin' now is that cute Skandi girl you have running around all tipsy at your place. Damn, her little ass is beggin' for the Budrod, or, ",
              );
              show(s.pcLastName, '$pcLastName');
              text(
                "'s Rod. If you don’t wanna share her. But remember we're brothers, okay? Fellow Redhavenites and all that.",
              );
            } else {
              text(
                'Welcome to Club Bud, my man. This place is open for all dudes that have won the favor of the Bud. That is, me. And you surely are high up on the VIP list, ',
              );
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(" Okay, let's get this party started! Booze comin'! Or, at least home-made wine!");
          }
          text(' ');
          if (t.ran3 === 4) {
            text(
              "So, now you're in the main artery of the Redhaven club world, my man! Yeah, happens I turn on the old Mp6 player and shoot out some good tunes. With lots of girls around. Trixie, ",
            );
            action('Daniella', () => {
              s.tutorial = 216;
              popup('QuestTexts');
            });
            text(
              " and her crew. Yeah. This here room's seen some really messed up cool shit, dude. Okay. Let the party begin! ",
            );
          }
          text(' ');
        });
        html('<br><br>');
        s.drunk += 4;
        text(
          " Two hours pass relatively quickly as Bud goes on about everything from how he'll soon take over Walton's Weaponstore to whether the booze tastes better in Dockgrave or here at Furry's. His wine and, thankfully, fresh Scandinavian ale, make the moment relatively pleasant, even if you don’t want to admit it.  ",
        );
      }
      text(' ');
      if (t.ran >= 2) {
        html(
          ' You summon Bud to your living room where you intend to spend some time together, just the two of you. He doesn’t try to hide his enthusiasm when the prospect of real "bro-time" comes up as a suggestion. <br>' +
            '<br><strong>Bud:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              'Bro, for sho? Haha. Of course, my man. You want to spend some time with quality peps, I understand completely. Can get a bid dickety dark around here if you know what I mean? ',
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "Of course, yo. Let's. I'll go grab some ales from your pantry girl's pussy. Haha. Kidding. You just sit down and wait for the Budmester. ",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Well, of course, The Bud Man is always ready to score some action with his homie ');
            show(s.pcFirstName, '$pcFirstName');
            text('. Let me just get these shoes off.');
          }
          text(' ');
          if (t.ran3 === 4) {
            text(
              "Of course, I'm always here for you, man. You just gotta ask. What is it? Feelin' lonely? You're with Bud now. Let's grab a few beers and chill.",
            );
          }
          text(' ');
          if (s.npc.av26.state >= 1 && s.npc.av26.health >= 1) {
            text("Oh, dude, I'm gonna invite Ansel. Saw him around just a sec ago.");
            t.ansi = true;
          }
          text(' ');
        });
        html('<br><br>');
        if (t.ran2 >= 1) {
          if (t.ansi === true) {
            text(
              'A moment later, the group of men, or "The Dudes", as Bud calls the trio of himself, Ansel and you, place yourselves casually in your ',
            );
            if (s.liveroom === 1) {
              text('deplorable');
            }
            text(' living room with ales, cigars and snacks easily available at a nearby table.');
          } else {
            text('A moment later, you and Bud have placed yourselves comfortably in your ');
            if (s.liveroom === 1) {
              text('grime-infested');
            }
            text(' couch, with ales, snacks and cigarettes easily available at a nearby table.');
          }
        }
        html('<br><br>');
        if (t.ansi === true) {
          html(' <strong>Bud:</strong>');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "Ah, this is sweet, dudes. Nothing better than spending time with Redhaven's finest. Yeah, that's true man, we are. Me, heir to the Walton Empire, you, Mr. ",
              );
              show(s.pcLastName, '$pcLastName');
              text(
                ", heir to the heart of Redhaven, and Joe's old business, and you Ansie, with Redhaven Market at your filthy fingertips. Haha. ",
              );
              if (s.crawlskill >= 1) {
                text('Ooh… HELLO. Here comes that sweet floor crawler. Entertainment at its best.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "My dudes. All gathered at the same table. Aww… What's better than this, hey? Anyway. Now that I'm waiting to inherit the sprawling empire of House Walton, I'm thinkin' on taking the raider's path. Sounds so adventurous. Livin' off the land… In a different way than peasants. ",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "You dudes, what's better than this, hey? All we need now is some sweet pussy, a wet mouth and a tiny, tiny hit of denaar. Then we could walk around all night in Hammie just feeling the glow of this great city's night life. Yeah. A flow's comin'! We outta take it.",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text("Dudes, you rule man, I dunno what I'd done without you. This place here, ");
              show(s.pcFirstName, '$pcFirstName');
              text("'s place, it's like the coolest place in Redhaven, and we are IN IT! Woho. Let the party begin! ");
              if (s.crawlskill >= 1) {
                text("Oh, lookie who's coming here. You got that floor crawler appointed still, dude? NICE.");
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br><strong>Ansel:</strong>');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              if (s.crawlskill >= 1) {
                text("Oh, man. Yeah. Too bad her titties look so big when she's down on all fours.");
              }
              text(
                " Haha, what? Fuck. You're like a kid, Bud, but that's what I like about you. Always positive. When you're my age, a decade or so from now, things will look much worse. I promise you. There's absolutely nothing to look forward to. You and me, we're losers, but this here's the real man. Cheers to Mr. ",
              );
              show(s.pcLastName, '$pcLastName');
              text('!');
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Bud, you're so stupid I outta smack that head of yours a thousand times. Raiders are no good. Lousy assholes that deserve to die. Don’t take that thing in your mouth again, you hear? Anyway. Yeah, about the thing with empires…",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "What the hell are you jabbering about you dimwit? You ever touch that denaar, son, I'll slap your face so hard you'll run all the way back to your mama in Lake City, understood? It's not good. I've been in the cloud many times and it's a bitch to get out. Anyway, yeah, some pussy would be nice. And some old-school cocaine or amphetamine. Much kinder than that denaar shit.",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              if (s.crawlskill >= 1) {
                text('Mmmh… I like her. She knows how to lick balls.');
              }
              text(' Anyway, yeah. This place is great. Love it too. Thanks for arranging this, ');
              show(s.pcFirstName, '$pcFirstName');
              text('. …. And, Bud, I like you too. Cheers! ');
            }
            text(' ');
          });
          text(' ');
        } else {
          html(' <strong>Bud:</strong>');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "Man, this is so sweet. We should go fix some better booze for tonight cuz I reckon it won't end in here, am I right? Ehh? Am I right, my man? The Budmeister want's the whole package.",
              );
              if (s.crawlskill >= 1) {
                text(
                  " Oh. The Floor crawler's here. It's probably better if we just stay here. Oh, yeah. That's it. Take it deep, girl.",
                );
              }
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                'Ah, man, this is so sweet. Spending time together with the A-Man of North Redhaven. My man and bro, ',
              );
              show(s.pcFirstName, '$pcFirstName');
              text(". I'll open a beer for you. Hold on.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "Sweet yikers, man. Okay, here's a beer for you. And let me light this cigarette. Just gonna suck it warm for ya, hold on. There you go ",
              );
              show(s.pcFirstName, '$pcFirstName');
              text('. Enjoy. The Budmeister is at your service tonight, bro.');
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "Man, I feel all jiddery. My legs wanna stand up and dance, maybe catch a night club in Hammie or in Em City if you can fix the passage. Let's grab this here beers first, though. ",
              );
              if (s.crawlskill >= 1) {
                text(
                  "Oh. The. Moons. IS that floor crawler gonna service us? Oh, she is… Mmmh… Yeah… I think we can skip that club, dude. It'll be all fine in here.",
                );
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.okraise !== false) {
        html(
          "<br><br> Bud's <strong>Happiness (+2)</strong> and <strong>Affection (+2)</strong>" +
            ' toward you have increased. ',
        );
        s.npc.av30.happiness += 2;
        text(' ');
        s.npc.av30.masterlove += 2;
        text(' ');
      }
      text(' ');
      if (t.ansi === true) {
        html("<br><br> Ansel's <strong>Happiness (+1)</strong> has also increased. ");
        s.npc.av26.happiness += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.hanger === 31) {
      text(' ');
      if (t.ran === 1) {
        text(' You declare your wish to spend some time together with ');
        show(t.name, '_name');
        html(
          ', who becomes very enthusiastic when he realizes one of his "heroes" wants to focus on just him. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              "Oh, Yikes, Mister, are you gonna spend some play time with me? Simple Hogder? That'll be really fun.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Are you for real, Mister? Oh boy, this will be fun.');
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Wow, sweet fiddler! This will be so awesome.');
          }
          text(' ');
          if (t.ran3 === 4) {
            text('Rad, Mister. Rad. Let me just go get my wooden sandals. ');
            if (s.hwife >= 1 && s.w_kind >= 40) {
              text('Wifey ');
              show(s.w_girlname, '$w_girlname');
              text(' made them for me.');
            }
          }
          text(' ');
        });
        html('<br><br>');
        if (t.ran2 === 1) {
          text(
            'Two hours then pass, ranging in activities from throwing a rubber ball against the wall outside in your yard to a contest on who can build the highest tower with old bricks and stones.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text('For the next hour, the two of you occupy yourselves with ');
          show(t.name, '_name');
          text(
            "'s favorite occupation, a game of marbles. He brings out an old bag with roughly a hundred glass spheres and instructs you on the rules before the duel starts at a secluded location in your household. You stand very little chance against your opponent – who's been playing this game on a daily bases for at least 30 years.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'For the next hour, the two of you indulge in a local Marston Game called "knocking down the fort". Using 30 old bricks, one player builds a miniature fortress that the second player gets three shots at with a brick of the exact same size as the other 30. The player who manages to knock down the most "horzies" (bricks that falls horizontally flat on the ground) wins the game.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran >= 2) {
        text(' The moment you declare your intention to spend time together with ');
        show(t.name, '_name');
        html(
          ", your servant bolts away like he's been hit by lightning, returning all ready and dressed in his gear just 30 seconds later.  <br>" +
            '<br>',
        );
        if (t.ran2 === 1) {
          text(
            'For the next hour, the two of you walk down through the rough streets of south Redhaven until you hit the boardwalks, where ',
          );
          show(t.name, '_name');
          text(
            ' occupies himself with looking at candy wagons, throwing rocks into Red River and marvel at the big merchant boats either departing to or returning from Prometheus Lake.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text('The two of you immediately head down toward the boardwalks and Red River, ');
          show(t.name, '_name');
          text(
            "'s favorite place, where he can look at boats, fantasize about the great towers fo Emerald City and, if you're really, really lucky, spot a distant shuttle going up to The Mastersphere.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'The two of you make your way down to the boardwalks, where you spend an hour walking casually along Red River, giving ',
          );
          show(t.name, '_name');
          text(' a chance to look at boats, throw rocks into the river and study the exotic vibe of The South Docks.');
        }
        html(
          " It's a pleasant experience, at least for your friend, who gets some valuable time away from his normal chores. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text(
              "Wow-ah. This was great, Mister. Look at that boatsie over there. It's a reverse-engineered New Glen-Class freighter. Oh, it's so mighty. Like a dragon swimming in the water. ",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "Wow. Sir. Look over there. It's a Langley-class fusion-powered freighter. Only got like two of em' left here in Ikky. The boatsmaster who comes by dad's tavern to sleep with that nice lady who's dancer, he says them Langley ships are the artna… artery… between Lake City and Ikaanos.",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text('Oh I love this city so much, Mister. ');
            if (s.npc.av26.state >= 1) {
              text(
                "Oh, a question. I was jabbering with Ansie not long ago. He said that Ikaanos, this city of hours, is actually called Ik-Anus. Is that true? He said I should start sayin' Ik-anus instead so I'll not be making a fool outta myself.",
              );
            } else {
              text(
                "Is… Is it true what they say? That our old city, Earth, is just a made-up story? Many people coming in at dad's tavern say so. Especially them dressed in robes.",
              );
            }
          }
          text(' ');
          if (t.ran3 === 4) {
            text(
              "Thank you for taking me this far from home, Sir. I mean, just for pleasure's sake. I love looking at the ",
            );
            action('two towers', () => {
              s.tutorial = 217;
              popup('QuestTexts');
            });
            text('  over there at Em city, dreaming my head away. ');
            if (s.npc.av30.state >= 1) {
              text(
                "By the way, Mister, I've talked to Bud. Did you know he actually owns them towers? I'm telling you the truth! He says it's the pleasure palace of The Walton Empire and that he'll invite me some day. I'm so lookin' forward to it!",
              );
            }
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br> His <strong>Happiness (+3)</strong> and <strong>Affection (+3)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av31.happiness += 3;
      text(' ');
      s.npc.av31.masterlove += 3;
      text(' ');
    }
    text(' ');
    if (s.hanger === 32) {
      text(' ');
      if (t.ran2 === 1) {
        html(
          'You decide you want to spend some time together with your servant, Aiko, and suggest that the two of you head out on a walk in the city. <br>' +
            '<br>' +
            "While traversing the bustling neighborhood of Redhaven, you overhear some interesting anecdotes from Aiko's life: ",
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        html(
          'You decide to spend some time together with Aiko, suggesting that the two of you head out on a short walk down to the boardwalks. <br>' +
            '<br>' +
            'There, while looking at boats leaving and entering Ikaanos bustling markets, your servant spills some interesting information about her past: ',
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        html(
          'You summon Aiko to the courtyard, where you suggest that you should spend some time together to strengthen your bond. She agrees, and the two of you immediately walk over to one of the many cafes between Redhaven and Hamilton Square. <br>' +
            '<br>' +
            'There, while enjoying two hot caffe lattes in a remote alcove, Aiko adds another layer of sophistication to your session by telling you some interesting information about her past:',
        );
      }
      html('<br><br><strong>Aiko:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          html(
            'I had a dog once. When I was in my 14th year. That dog was so special. My dad rescued him as a stray and he became endlessly devoted to us in return for our kindness. <br>' +
              '<br>' +
              "But besides guarding my bedside every night and chasing away hungry urchins, he was also an explorer. Almost like a scavenger. He could find the most valuable items – like as if he knew the difference between durasteel and ordinary steel. The way that dog threw himself out into the world, curious about every new alley he could get a chance to explore with his nose. It… Inspired me in a very deep way. That creature was so wise and such a big part of our family. I'd say he was almost like a brother to me. No. Not almost. He was a brother, until he died of old age, seven years after we took him in.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          html(
            'Let me tell you a little bit more about my father. I lived with him in Harajuku, or… Marston Avenue as Ikaanians up north call it. He has his dojo there, where he teaches the arts of combat. The power of the fist and the strength of the Katana. <br>' +
              '<br>' +
              'He is a dangerous man to his adversaries. He holds on to the old traditions, which, unfortunately, means that his children must live as burakumin, or outcasts, before they are fit enough to be part of the family as adults. But his traditions also make him into the great man he is today – a pillar of power and devoted to all things that are good in the world.<br>' +
              '<br>' +
              " Maybe it is strange that his daughter is saying that – as his traditions mean I've been sexually abused, chased and almost killed during my time as burakumin. But it is <strong>" +
              'the way</strong>' +
              '. A higher meaning governs us all and I devote myself to anything that the higher powers throw at me.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          html(
            "What is most important in life? It's a very interesting discussion. My father taught me that lesson in early age. I… I cannot describe it good in the Ikaanos language. My father is a very traditional man and always spoke old-Japanese when educating me. <br>" +
              '<br>' +
              ' He called it Shinko Kenshin. It means that a young boy or girl must learn to devote themselves to the entertainment of the creation. We are all part of Uchū – the great universe, looking back at itself. The universe formed us living beings to experience its own creation, if you understand what I mean. The universe cannot enjoy itself unless it disconnects and forgets about what it truly is. All our egos are just illusion. We are all one. Humans and animals are just a million eyes looking back at our own body. <br>' +
              '<br>' +
              ' So our biggest purpose is to make the universe happy by hard work, devotion and the pleasure of others. Create good experience in ourselves and especially in other humans and animals. That way, the creation will stay healthy, to the benefit of all life. ',
          );
        }
        text(' ');
      });
      html(
        '<br><br>' +
          " There's no question that the young woman has appreciated your initiative and she's remarkably satisfied after you've returned home and continue with your duties. <br>" +
          '<br> Her <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av32.happiness += 2;
      text(' ');
      s.npc.av32.masterlove += 1;
      text(' ');
    }
    text(' ');
    if (s.hanger === 33) {
      text(' ');
      if (s.dexevent === undefined) {
        s.dexevent = 0;
      }
      text(' ');
      if (s.dexevent === 0) {
        html(
          ' You approach Dexter and ask him if he wishes to join you for a stroll around Hamilton Square and up to Whitehaven. He agrees with a confident smile, obviously looking forward to temporarily get away from the confinements of your castle.   <br>' +
            '<br>' +
            ' After chatting about politics and what’s currently happening on the Mastersphere you stumble upon a bookstore. Dexter looks through the window at the collection of books, clearly searching for something to pique his interest, and you ask him if he’s an avid reader. He pulls an old book from his pocket and says it is his favorite. On the front cover you see a small sailing ship and a large sea creature that looks like a giant fawn; it’s blue but bigger than a dragon. <br>' +
            '<br><em>“This is from Earth, can you believe that?”</em> He says. <em>' +
            '“I acquired it from my old job on the Mastersphere, it was a gift from a wealthy client, I must have read it over a dozen times. ‘The Whale’ it’s called, that’s what that creature is on the front, they used to swim in the oceans on Earth, maybe still do. It’s not really about the whale itself, mind you, it’s more about obsession and not being able to give up on a lost cause. I can certainly relate, but that’s a story for another time. In the book the captain of the boat, ‘Ahab’ is hunting the whale, but the closer he gets to catching it, the more of himself he has to sacrifice, guess he just didn’t know when to quit.” </em>' +
            '<br><br><em>' +
            '“Then I guess you wake up some day as a thirty-odd-something ex-P.I., wondering where it all went wrong. No point dwelling on the past though, ready to move out?”</em>' +
            '<br><br>' +
            ' You both head back and he quickly changes the topic of conversation to more recent events. <br><br>' +
            " Dexter's surprisingly deep <em>well of knowledge</em> has both surprised and inspired you! <br><br>" +
            ' Your <strong>Academics skill (+1)</strong> has increased! ',
        );
        s.issidact = 0;
        text(' ');
        s.aca += 1;
        text(' ');
      }
      text(' ');
      if (s.dexevent === 1) {
        html(
          ' You find Dexter cleaning his boots in the yard and ask him if he’d like to take a walk with you, which he happily agrees to.  <br>' +
            '<br>' +
            ' You both chat for a while about current events and the latest news from around the city. After moving through the desolated area of Brimer Street, you eventually stumble upon the once-great Marston Avenue, where Dexter lived before joining your crew. <em>' +
            '“Oh hey boss, mind if we take a quick detour, I used to have a wee shooting range set up around here, just want to see if it’s still there?”.</em>' +
            '  You both walk through a couple of small, winding alleyways before coming across a long, thin space, surrounded by walls; a few targets have been crudely painted onto a crumbling wall about 50 yards away. <br>' +
            '<br> Dexter pulls out his trusty revolver and turns to you, <em>' +
            '“Ah, Old Bertha, I’ll never get rid of this gun, she was a gift from my former Sergeant, McBridge, I remember the day he retired, ‘take good care of this gun’ he said, ‘saved my life on more than one occasion’”</em>' +
            ', he chuckles to himself, seemingly reminiscing. <em>“Seems like I can say the same now.</em><br>' +
            '<br> He continues talking while taking aim down the range, <em>' +
            '“you know, people think that firing a revolver is just like firing a pistol, well, that’s an easy way to lose a thumb, first you need to understand your stance, "isosceles", weaver, I tend to mix it up when I’m shooting then how you hold your hand, thumbs wrapped or over-hand, tucked or stacked, they all make a difference to how you shoot”.</em>' +
            '<br><br>' +
            ' Dexter continues explaining shooting techniques for a while and you and him enjoy the time together, despite the make-shift atmosphere, after some time you head back to the house <br>' +
            '<br> Your <strong>Ranged combat skill (+1)</strong> has increased! ',
        );
        s.ranged += 1;
        text(' ');
        s.issidact = 0;
        text(' ');
      }
      text(' ');
      if (s.dexevent === 2) {
        html(
          ' You decide to meet up with Dexter who looks to be doing some stretches in the yard. As you approach him, however, he seems to be in a great deal of pain.  <br>' +
            '<br> “Hey Dexter, you okay?” you ask. <br><br>' +
            '  He looks up and winces one more time before standing up straight, “yeah, just nicked my leg in training the other day, it’s getting better”. <br>' +
            '<br> You look at him quizzically “they have stims for that sort of thing you know”.  <br><br>' +
            ' Dexter’s face suddenly takes a more serious, somber tone and says “stims? I’ll take my chances, thanks, I’d only use one if it was life and death”, Dexter pauses for a minute studying your reaction, “you don’t think that a simple injection that promises to use nanobots to cure almost any injury, in mere minutes, is promising too much?”.  <br>' +
            '<br> You shrug a little “guess I never really thought about it before”. <br><br>' +
            ' You and Dexter start walking around the yard, talking about it, “they used to call it ‘stim decay’, at first it would only show in maybe 1% of the population” Dexter says, “it seems to affect you worse the older you get, see, these stims were originally only meant to cover urgent injuries among the first settlers, until more ships from Earth would ferry over the tools and equipment for a proper medical infrastructure, hospitals and the like, well, of course the Severance happened and put an end to those plans”.  <br>' +
            '<br>' +
            ' You nod along and Dexter keeps talking, “they claim to have fixed most of the issues with stims but I still don’t trust them, stim decay would see your organs slowly shut down one by one, for no apparent reasons. Seems some of the nanobots stick around in your body after they repair the tissue and although they go dormant, they can cause ... complications", Dexter looks at you for a while seemingly still studying your face. “Hmmmmm” he seems to be having an internal debate with himself, “follow me”. <br>' +
            '<br>' +
            ' Dexter leads you down into the cellar below the old sheds, it’s mostly abandoned with just some old furniture and stuff belonging to your brother. Dexter asks you to turn off any electronics you have on you and speaks in a hushed voice “hey, you’ve been good to me and I don’t know how much longer I’ll have left, so I’m going to tell you a secret that not many people know”. Dexter keeps looking around as if checking for eavesdroppers, “want to know why I left the Mastersphere? The real reason? Remember I told you about my old Sargeant, McBride, great detective he was, good to me too, always looked out for me like a big brother, taught me so much” you nod and he keeps talking quietly “well, he found out something unbelievable, and they … made him disappear for it.  <br>' +
            '<br>' +
            ' We were working this case, I didn’t know this at the time, but he never mentioned me by name in any of his reports, probably saved my damn life. I didn’t know much of what he was working on, I had been just finding my feet, working some simple cases on the Mastersphere, the last few weeks though, he seemed so distant, constantly muttering to himself and looked like he was wandering around in a daze, I don’t know if they did something to him, or if the weight of the discovery was just too much to handle.” Dexter again looks around, very wary of his surroundings, it’s so quiet now you could almost hear a pin drop, he continues “he left me his notebook, wrote me a note at the end that I should commit it all to memory then immediately destroy it, which I did, it wasn’t easy, I keep thinking I may have missed some other detail or clue, but what I did find out is just incredible”. <br>' +
            '<br>' +
            ' Dexter takes a long breath before continuing. You can tell he’s never shared this story with anyone, “have you ever wondered why Raana is like it is? Slavery, wars, rebellions, constant anarchy? It wasn’t like that on Earth, of course the Severance was tough on everyone, but it wasn’t like we had constant contact with Earth even before then, sure ships came through with more supplies and settlers, but we all knew we would mostly be on our own and were prepared for that.” Dexter keeps talking while checking around the room one last time, “it’s that ship, the Mastersphere … the ship itself, that’s what’s causing all of this” he says, “since the first mission was a failure they fitted the Mastersphere with an A.I., not a very complete one like they’d almost achieved on Earth, this one would have to perform all its calculations with only the hardware they could put on the ship, but it would be smart enough to be able to ensure the mission was a success”. “Anyway, it’s primary mission was to keep the crew of the ship alive, then with secondary objectives which were completed when the colony was founded, but the Severance, it caused the A.I. to revert to its primary programming, just to keep the crew alive.”  <br>' +
            '<br>' +
            ' Dexter’s voice is now barely a whisper, “How do the Spheremasters live so long? 300 years, some of them, alive since the Severance? According to trustworthy sources! People on Earth didn’t live past 150, how would we have the medical tech to reach 300? … It’s harvesting us!”  <br>' +
            '<br>' +
            " Dexter’s face is now pale and his voice quivering, “it’s constantly scanning the planet for matches, it can prolong the life of the original crew by replacing some organs with cybernetics, which its already done to everyone at this point, but things like your heart, lungs, it can only get those via transplants. The slaves, the wars, even that Bianchi rebellion, all a carefully crafted system to ensure a constant supply of new donors. That’s why all the slaves go through such rigorous medical scans when they're sold to the Spheremasters, and why so many people just seem to ‘disappear’, think about it”.  <br>" +
            '<br>' +
            ' Dexter takes a long sigh, as if a weight had been lifted off his shoulders, “obviously I’ve never told anyone this before, if I’d gone to my superiors I would have just ended up gone too, but that’s the Moon-honest truth, that’s what McBride found out was happening, obviously some of the original crew have died, but no one knows what the A.I. would do if they all did, it might just shut down, but if that happened the Mastersphere might crash on the planet, in the wrong place it could wipe out even this whole city. Of course, the weapons on board the ship are enough to wipe out all life on Raana … so here we are. Basically, we’re all slaves, even the Spheremasters, at this point they’ve lost all feeling and don’t even really know what it’s like to be alive, just hollow husks walking about with nothing left to live for, but unable to finally die, and the rest of us down here, living in a system of meticulously crafted chaos, the illusion of free-will reinforced by the constant lawlessness.”  <br>' +
            '<br>' +
            ' Dexter stares off into the distance for a few moments before looking back at you and, with a forced smile and shrugging he says “of course, on the other hand … McBride might have just been crazy all along”, the tone of his voice is more normal but you can tell this act is well-rehearsed. “Better get back to my stretches”, he says in a creepily cheerful manner and heads up the stairs whistling to himself, leaving you to your thoughts. <br>' +
            '<br> Your <strong>Science skill (+1)</strong> has increased! ',
        );
        s.tech += 1;
        text(' ');
        s.issidact = 0;
        text(' ');
      }
      text(' ');
      if (s.dexevent >= 3) {
        html(
          ' You decide to spend some time together with your friend Dexter. Unfortunately, the man seems <em>' +
            "closed in</em> and distant – despite the rather spiritual events you've shared before. <br><br>" +
            ' You understand that Dexter is a complicated man and that his troubled past is probably too deep to assess right now.  ',
        );
        t.okraise = false;
        text(' ');
      }
      text(' ');
      if (t.okraise !== false) {
        html(
          '<br><br> His <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong>' +
            ' toward you have increased. ',
        );
        s.npc.av33.happiness += 3;
        text(' ');
        s.npc.av33.masterlove += 1;
        text(' ');
      }
      text(' ');
      s.dexevent += 1;
      text(' ');
    }
    text(' ');
    if (s.hanger === 34) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You decide to spend some time together with your servant, Felix Donnerschlag, whom you find outside in your yard, smoking a cigarette while idling underneath the old oak tree. He looks a bit annoyed by your presence, almost as if you've disturbed a sacred meditation session.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You track down your servant, Felix, hoping that he'd share your willingness to spend some time together. It would be to your tactical advantage to know each other better, after all. You find him inside the guardkeeper's house, where he's polishing his weapon such care that it looks like he's meditating. ",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "You decide to spend some time together with your servant, Felix, whom you find, after some searching, in the guard keeper's shed ",
        );
        if (s.avatars >= 1 && s.busy === 0 && s.bondage === 0 && s.avatarunc !== true && s.happiness >= 10) {
          text("where he's talking jovially with ");
          show(s.girlname, '$girlname');
          text(
            " about something uninteresting. As a fellow male, it's clear that his intentions are physical and not to form lasting bonds of friendship with the ",
          );
          if (s.age <= 19) {
            text('young');
          }
          text(' girl. ');
          t.stop = true;
          text(' He looks up at you with irritation when you disturb his courting – which also provides ');
          show(s.girlname, '$girlname');
          text(' with a chance to bolt out from the building, leaving the two of you alone. ');
        }
        text(' ');
        if (
          s.avatars >= 2 &&
          s.avIn_busy === 0 &&
          s.avIn_bondage === 0 &&
          s.avIn_avatarunc !== true &&
          s.avIn_happiness >= 10 &&
          t.stop !== true
        ) {
          text(" where he's talking with ");
          show(s.avIn_girlname, '$avIn_girlname');
          text(' about something uninteresting. The way Felix is holding his arms and blocking ');
          show(s.avIn_girlnames, '$avIn_girlnames');
          text(' way out make it clear that his intentions are to get inside the ');
          if (s.avIn_age <= 19) {
            text('young');
          }
          text(" girl's pants - not to form lasting bonds of friendship.");
          t.stop = true;
          text(' You effectively put an end to his courtship, however, as ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' bolts out from the building, leaving the two of you alone. ');
        }
        text(' ');
        if (t.stop !== true) {
          text(
            " where he's currently polishing his armor. It looks almost like meditation - and you notice a frown of irritation as you disturb him in his holy chores. ",
          );
        }
        html('<br><br><strong>Felix:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('Scheiße! What is it you want?');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('(A very fake smile) Oh, mein Herr. What do you want?');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Ach! Ehm. So, how can I be of… service, mein Herr?');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      if (t.masterlove <= 59) {
        text(
          'Felix accepts your suggestion, reluctantly, and it takes over 30 minutes before his narcissism finally melts away the irritation he felt earlier.',
        );
      } else {
        text(
          'The fact that the two of you already know each other well lightens the rigid mood after a couple of minutes and Felix starts talking about his life in his usual, dominant way.',
        );
      }
      html(
        '<br><br>' +
          ' When the two of you have seated yourselves inside "Crane\'s Coffee House" in north Redhaven – which Felix insists on as your main destination, he\'s blabbing as he usually does about his life, various events and politics, in a confident German accent: <br>' +
          '<br><strong>Felix:</strong>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          html(
            'Ahh. I love this Kaffee mit Milch. They have some fancy world for it that I never can remember.<br>' +
              '<br>' +
              "But what good is that? To remember names of coffee? Soon, we will have other things to worry about. There's a war coming. Not New Eden attacking Ikaanos. No. They are peaceful. They just want to farm their fertile lands and fuck their consenting wives. Haha. <br>" +
              '<br>' +
              " The Northern Provinces. Yeah. That's where the show will start. The Prometheus Alliance. Almost half a million people live up there. A hundred thousand grown men that could transform into Soldaten. The trade war has already begun if you look closely and listen to the workers down at the docks. There will be a major military conflict about resources. Lake City and New Tokyo cannot feed themselves. The earth is okay for small farming but not like the ranches down south. And not at all like the abundant fish in the Irendorian Sea. Ikaanos knows this and is currently bleeding Prometheus with heavy tolls and over-priced goods. <br>" +
              '<br>' +
              ' Lake City is already building a Kriegsmarine – formidable ships with strong metal plating and haubitz artillery they took from the Space Marines after The Border Wars. I saw six ships when I was up there a year ago. They could lay Ikaanos to waste.  <br>' +
              '<br>' +
              ' Haha, the Spheremasters need to get that fabled Space Corvette operational if they want to stand a chance. Or repair their old ion cannons!   ',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          html(
            "Mmh… One more of these, waitress! So… When I was in The Border Wars, I have to tell you I fought as many rebels as I did Davidians. Yes. The rebels have grown immensely these past decades. It's not surprising. 99% of them are runaway slaves. The other 1% are like Aria Bianchi – good, honest people that see the errors of the Spheremasters. And the horny man. Haha! <br>" +
              '<br>' +
              ' Anyway, I think there are at least 20,000 of them out there. Living in remote valleys, hunting charucks and fishing the streaming rivers, waiting for the call to attack Ikaanos again. Waiting for their fabled leader. It could have been Aria Bianchi. But she failed. The uprising was smothered in its infancy and we never had a real rebellion. Attacking The Mastersphere first was a stupid tactical choice. ',
          );
          if (s.ownaria === 1) {
            text('I hope you tell her that when you work on her down in your dungeon. Haha!');
          }
          html(
            '<br><br>' +
              ' So now we sit here. There\'s a German expression. "Sitting on a gunpowder barrel." Just waiting for it to explode. The Great War is coming. Just watch and see. You\'ll experience it in your lifetime. Unless one of your slaves runs a Dolch through your throat. Haha. ',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          html("Mmh… More Milch, bitte! Yes, and bring another coffee to my companion. It's on me. <br><br> So… ");
          show(s.pcFirstName, '$pcFirstName');
          html(
            ". I hope you've strengthened your defenses. Something is happening very soon. Give it five more years. Tops. The Prometheus alliance, that is Lake City and New Tokyo, are not pleased with how Ikaanos sucks them dry with their prices of grain and other Lebensmittel. I tell you, it's a recipe for disaster. My people call it eine Katastrophe vorprogrammiert. It expresses the situation better. <br>" +
              '<br>' +
              " But don’t cry. A war is an opportunity for people like us. There will be a victor. And it is very important to stand on the victor's side when things start to calm down. Big mansions, lands and heaps of gold. <br>" +
              '<br>' +
              ' It could be the rebels – which means a world without slavery. Total equality and harmony. Female leaders even! You\'ll have to court your girls into blowing your dick, or keep a dungeon somewhere in the wilderness. Haha! Or… It could be Prometheus. Kinda like how Ikaanos are right now but with other culture. More… Japanese and European. Or we could see Spheremasters dominating all Ikaanos – and even beyond, including New Eden. That would mean cheaper slaves, massive depravity. The term "Might makes power" explains that pretty good. <br>' +
              '<br>' +
              ' In either way, we… freebooters must adapt to whatever situation comes up. And be ready to clear our past.   ',
          );
        }
        text(' ');
      });
      html(
        '<br><br> His <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av34.happiness += 1;
      text(' ');
      s.npc.av34.masterlove += 1;
      text('  ');
    }
    text('  ');
    if (s.hanger === 36) {
      text(' ');
      s.pic = 3;
      text(' ');
      t.ranny = random(1, 3);
      text(' ');
      if (t.ran === 1) {
        html(
          ' You decide to spend some quality time together with your daughter.  <br><br>' +
            ' After some brief planning in your living room  ',
        );
        if (t.age <= 14) {
          text(' ');
          if (t.ran2 === 1) {
            text(
              'the two of you head down to the boardwalks next to Redhaven Market, where you lend some fishing gear from an old associate of yours. After two hours of laughing, talking, while fishing casually, you bag a total of ',
            );
            show(t.ranny, '_ranny');
            text(' food rations and return home. ');
            s.foodstuff += t.ranny;
          }
          text(' ');
          if (t.ran2 === 2) {
            html(
              "you take the young girl our for a stroll in the city – keeping yourselves to more civilized areas as raider hunting is not on the table today. The two of you walk through Hamilton Square and marvel at the towering skyscrapers before doing the Whitehaven-Docks turn that's more picturesque but considerably less dull.  <br>" +
                "<br> It's a two hour walk that leaves both of you feeling refreshed and energized. ",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'the two of you head out to southern Hamilton square and place yourselves at a table in one of the many coffee houses located here. You talk, laugh, eat sweets and drink an unhealthy amount of coffee before finally returning home.',
            );
            s.cash -= 30;
          }
          html('<br><br>');
          t.ran3 = random(1, 6);
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text('This was a great trip daddy. Thanks for taking me! ');
              if (t.likesadist >= 40) {
                text(
                  'I mean, taking me out on a trip (strange smile). Okay, gotta go play some games in the living room now. Bye!',
                );
              }
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "This was great fun! Did you see the look on that guy's face when he understood who you were? Haha!",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "Gosh. I'm so exhausted right now. Thanks for taking me out. And thanks for chasing away those scary ",
              );
              linkReplace(
                'dampers',
                () => {
                  html(' dampers <b>(Another word for denaar addicts – used mostly by the younger generation.)</b>');
                },
                true,
              );
              text(' I think… I think they wanted to eat me alive or something.');
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "Did you hear what Mrs. Tillingast made Daniella do the other day? Climb onto the roof and pull away all the dungah moss! I mean, it's a fucking jungle up there. Oh, sorry… I must watch my mouth better. Mommy's on me all the time.",
              );
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Dad? Why is mother called ');
              show(s.w_girlname, '$w_girlname');
              text("? That's such a nice name.");
            }
            text(' ');
            if (t.ran3 === 6) {
              if (s.broway >= 30) {
                text(
                  "Dad. Daniella, one of my friends, told me that my uncle, your brother, Joseph, that he was a cruel man who… well… Did things to his servants. Is that true? I guess some things are better to just forget. That's what mother says.",
                );
              } else {
                text('This was the best day ever. Thanks dad!');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        } else {
          text('  ');
          t.ran6 = random(-3, 5);
          text(' ');
          if (t.ran2 === 1) {
            text(' ');
            s.pic = 4;
            html(
              " the two of you take your knives, belts and lighter sidearms and head out to the Westside slums' borderlands through Marston Swamps. It's a simple scavenger hunt, meant more as a leisure walk than a real adventure. <br>" +
                '<br>',
            );
            if (t.ran6 >= 1) {
              text('But you actually do find some valuable ');
              el('strong', {}, () => {
                text('Merchandise (+');
                show(t.ran6, '_ran6');
                text(')');
              });
              text(" that you'll be able to sell at the market! ");
              s.swag += t.ran6;
            } else {
              text('Unfortunately, you fail to find anything of value, except the joy of spending time together.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "you decide, without your wife's approval, to take your daughter out on a treasure hunt in the deep swamps between Marston Avenue and Redhaven. It's a relatively safe area compared to Kasey's Park, unless possessed by a bandit scourge, and the two of you spend some hours searching through desolates houses and deep gorges that was once cellars in the pre-severance era. ",
            );
            s.pic = 4;
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            if (s.npc.av36.age >= 17) {
              s.pic = 12;
              html(
                "the two of you head over to a local bath house and spend a couple of hours splashing around in the warm waters. You laugh, swim, relax and talk about all sorts of interesting stuff with your daughter, who's grown into a mature young woman that's captivating in so many ways. <br>" +
                  '<br>',
              );
              t.bathi = true;
              t.nosay = true;
              t.ran6 = random(1, 6);
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ran6 === 1) {
                  if (s.npc.av36.likesadist >= 50 && s.npc.av36.age >= 18) {
                    text(
                      "Dad. How long would a girl my age survive if someone tied me up? Completely naked, no lights… Just tight ropes and left alone… Under a master's mercy. … Eh. Sorry. Stupid question. Just need to know if something happens.",
                    );
                  } else {
                    text('Thanks dad, this was great. Watch out! Here it comes! (splashing motion)');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran6 === 2) {
                  if (s.npc.av36.likesadist >= 60 && s.cock >= 3 && s.npc.av36.age >= 18) {
                    text(
                      "Dad. I just gotta say. You're really, really impressive. Down there, between your legs. (Blush) all girls here are probably watching you.",
                    );
                  } else {
                    text(
                      " Look at that fat kid over there. It's Lamber Tillingast. He thinks he owns this place. You should see him when I'm here alone, or with my girlfriends. He's such a creep.",
                    );
                  }
                }
                text(' ');
                if (t.ran6 === 3) {
                  if (s.credit >= 7000) {
                    text(
                      "(Whisper) Wow. Did you see how everyone turned silent when we got here? You're famous dad. Everyone knows who you are.",
                    );
                  } else {
                    text(
                      "I visit this place sometimes with my girlfriends. At daylight. It's a pigsty after nightfall. Lots of gold walkers and other creeps.",
                    );
                  }
                }
                text(' ');
                if (t.ran6 === 4) {
                  text('I don’t actually know what I wanna do with my life. Maybe become an adventurer. Like you. ');
                  if (s.aca >= 80) {
                    text("Or a scholar. That's also something I've picked up from my dear father. (smile)");
                  }
                  text(
                    ' I do know that I don’t wanna get married and locked away in some damp stone building in Crystal Heights.',
                  );
                }
                text(' ');
                if (t.ran6 === 5) {
                  if (s.npc.av36.likesadist >= 40) {
                    text(
                      "When mother dies, Moon's forbid, or if you divorce… Who will you remarry? Me? (smile) Haha. Just… Kidding.",
                    );
                  } else {
                    text('This was perfect. Just what I needed.');
                  }
                }
                text(' ');
                if (t.ran6 === 6) {
                  if (s.npc.av36.likesadist >= 40 && s.npc.av36.age <= 16 && s.npc.av36.age >= 14 && s.owndildo >= 1) {
                    text(
                      "Ehm, dad. This is a strange question in a place like this but… I'm asking for a friend. Is it okay if… ehm, Talia borrowed one of those… squash-shaped instruments of yours? I've seen them in the basement. The big one is really unique so she'd like to study it. I could pick it up right away when we return home. Okay? ",
                    );
                  } else {
                    text(
                      'Do you know that this was once a hospital? Redhaven Medical Facility? Yeah. Rosita told me. One of my girlfriends. This pool was obviously something they used for storing chemicals. Aww! My skin burns! Haha. Just kidding.',
                    );
                  }
                }
                text(' ');
              });
              text(' ');
            } else {
              text(
                'you head out to a local coffee house in Hamilton Square and order lattes and some sweat biscuits. You spend a couple of fantastic hours together, laughing and talking cheerfully about all sorts of stuff. ',
              );
            }
            s.cash -= 50;
          }
          text(' ');
          if (t.nosay !== true) {
            html('<br><br>');
            t.ran3 = random(1, 6);
            el('strong', {}, () => {
              show(t.name, '_name');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran2 <= 2) {
                text(' ');
                if (t.ran3 === 1) {
                  text(
                    'Wow! Did you see that guy? Fucking addict. Just came rushing against us. Good thing daddy was here, haha.',
                  );
                }
                text(' ');
                if (t.ran3 === 2) {
                  text("I'm gonna keep this stone here as a memory of this day. Thanks for taking me!");
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("It's so sad. All this land. Useless. Flooded. It's turned into a jungle. Too bad it smells.");
                }
                text(' ');
                if (t.ran3 === 4) {
                  text(
                    "I'm never gonna get the image of those orphans out of my head. I gave them some food but man… It's so sad. They'll not survive the next monsoon. ",
                  );
                  s.foodstuff -= 2;
                }
                text(' ');
                if (t.ran3 === 5) {
                  if (s.broway >= 30) {
                    text(
                      'Walking here reminds me of a letter I\'ve read in the office. Written by my dear uncle. How he used to punish his slaves with something he called "the swamp gauntlet". Nasty stuff. Haha. We\'re a strange family.',
                    );
                  } else {
                    text(
                      'We should head deeper into that old fortress one day. The concrete thing. It looks dangerous, but could guard some interesting secrets.',
                    );
                  }
                }
                text(' ');
                if (t.ran3 === 6) {
                  text('Dad. ');
                  if (t.age <= 16) {
                    text(
                      "Do you consider me an adult? I mean, I'm following you out on stuff and all. So, I guess I'm ready?",
                    );
                  } else {
                    text('Growing up with you has been wonderful. I just feel I needed to say that.');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran3 === 1) {
                  text(' ');
                  if (s.broway >= 30) {
                    text(
                      "This coffee was great. Hey… I wanted to ask you something. What's the deal about my uncle? I've heard some strange stories about him. Anyway, probably best to not bother about them.",
                    );
                  } else {
                    text("I'm so speeded right now. I could run a marathon! Haha.");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran3 === 2) {
                  text("Mmh… Feels so nice sitting here. I understand I'm really fortunate to be your daughter. ");
                  if (s.cash >= 50000) {
                    text("You're filthy rich, and you're somewhat of a name here in Redhaven at least.");
                  }
                  text(' Thanks for everything, dad.');
                }
                text(' ');
                if (t.ran3 === 3) {
                  if (s.broway >= 30 && t.likesadist >= 40) {
                    text(
                      "I know the deal about your brother. How he… treated his women. With his belt. But… Some women appreciate that (long silence). Ah, yeah. Sorry, feels strange talking about sex and stuff with you but… Mmh… You know. It's pretty common in Ikaanos.",
                    );
                  } else {
                    text("It feels like a storm's coming. Maybe we should head back?");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran3 === 4) {
                  text('A girl can never get too many lattes. This was great, thanks dad.');
                }
                text(' ');
                if (t.ran3 === 5) {
                  text("Wow. I'm stuffed. And speeded! You'll pay the tab this time, dad? (smile)");
                }
                text(' ');
                if (t.ran3 === 6) {
                  text("I love coming here. It's great. Thanks for taking me.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' You decide to dedicate sometime together with your daughter, ');
        show(t.name, '_name');
        text(', who you ');
        t.ran2 = random(1, 5);
        text(' ');
        if (t.age <= 14) {
          text(' ');
          if (t.ran2 === 1) {
            text(
              "take out to Redhaven market, Abbot Roo's general store and then back home to your living room for some talks, games and a round of wrestling. It turns out to be a rather hurried and intense couple of hours, but kids usually prefer quantity over quality. ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "take on a stroll to Redhaven market and the bustling Boardwalk, where you buy some sweets, look at monks holding sermons and marvel at the old space shuttle that's still standing in the center of the market. You spend the last hour in your living room, talking about casual stuff while drinking water and eating the last candied nuts that you acquired on your adventure.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "pull into your living room for an intense couple of hours of reading, talking and going through your family's history. It's very educational, but the most important thing is that the girl gets to spend some quality time together with her father.",
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            s.cash -= 60;
            text(
              "take out on a modest shopping tour to Amber Mall, Redhaven Market and a local bookstore. It's a fantastic couple of hours – causing your daughter to look like she's on speed during the entire trip. ",
            );
            s.pic = 13;
          }
          text(' ');
          if (t.ran2 === 5) {
            s.pic = 13;
            text(
              "decide to take on a trip through Hamilton Square, where you study people, large buildings, small bookstores and other places of interest. You get to spend a fantastic couple of hours with your daughter and she's noticeably excited when you return home.",
            );
          }
          html('<br><br>');
          t.ran3 = random(1, 6);
          el('strong', {}, () => {
            show(t.name, '_name');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 <= 2 || t.ran2 >= 4) {
              text(' ');
              if (t.ran2 <= 2) {
                text(' ');
                if (t.ran3 === 1) {
                  text("Wow. I'm gonna turn in early today. Thanks dad! I'm so wasted. ");
                  if (t.likesadist >= 40) {
                    text("I love you! Too bad we're not married (smile).");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran3 === 2) {
                  text('This was great. And did you see that ');
                  linkReplace(
                    'wondler?',
                    () => {
                      html(
                        ' wondler? <b>(Another word for street musician – used primarily by the younger generation.)</b>',
                      );
                    },
                    true,
                  );
                  text(' He was so good. And cute.');
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Thanks dad, this was great. I can't feel my feet. Haha. ");
                  if (t.likesadist >= 40) {
                    text("I feel as exhausted as a floor crawler at Furry's. Whatever that is!");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran3 === 4) {
                  text('Did you see that monk? What are they up to? Everything is so ');
                  linkReplace(
                    'caz',
                    () => {
                      html(
                        ' caz <b>' +
                          '(A word primarily used by the younger generation to describe something that\'s "crazy" or "weird".)</b>',
                      );
                    },
                    true,
                  );
                  text(' when it comes to those robe walkers.');
                }
                text(' ');
                if (t.ran3 === 5) {
                  text("You're the best dad. Thanks for taking me out! ");
                  if (t.likesadist >= 40) {
                    text('This felt almost like a date. (smile)');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran3 === 6) {
                  text('This was great. Thanks dad!');
                }
                text(' ');
              } else {
                text(' ');
                if (t.likesadist <= 19) {
                  text(' ');
                  if (t.ran3 === 1) {
                    text('Dad… I love you!');
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text('This was the best day of my life. Thanks dad!');
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text("This was so, so, so fun. Thanks! Let's do it again soon!");
                  }
                  text(' ');
                  if (t.ran3 === 4) {
                    text("I love you dad. You're the best!");
                  }
                  text(' ');
                  if (t.ran3 >= 5) {
                    text('Oh dad, this was the best day ever. Thanks!');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran3 === 1) {
                    if (s.weatherroll >= 6) {
                      text(
                        'Dad? When can I start wearing those nice adult clothes you sometimes dress your slaves in?',
                      );
                    } else {
                      text(
                        "This was so nice. Too bad you're my father… Otherwise we could marry when I'm older. (smile)",
                      );
                    }
                  }
                  text(' ');
                  if (t.ran3 === 2) {
                    text(
                      "I've heard about this very special place up in Whitehaven. Devi's Devices or something? Can we go there one day? Just have a look? ",
                    );
                  }
                  text(' ');
                  if (t.ran3 === 3) {
                    text(
                      "I've read a lot about witch cults lately. They're so cool. There's one underneath Whitehaven Academy. I want to join one when I'm older.",
                    );
                  }
                  text(' ');
                  if (t.ran3 === 4) {
                    text(
                      "When I'm older, I'm gonna join a witch cult. Especially if I study at Whitehaven Academy. They're so cool. I love how they dress. In like… Nothing. Haha.",
                    );
                  }
                  text(' ');
                  if (t.ran3 >= 5) {
                    text(
                      "Dad. Do you… Could you to take me to the slave house one day? I just want to look around. A quick look. Not that I want you to sell me. Haha. Unless I've been really, really bad of course (blushing smile).",
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran3 === 1) {
                text("Oh, so that's why they do it like that. I always wondered.");
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  "Yeah, or neighbors are so… odd… Especially the Tillingasts and the Rodericks. Mr. Roderick always stares at me. In a strange way. I don't like it.",
                );
              }
              text(' ');
              if (t.ran3 === 3) {
                text(
                  "That's so awful. Can we get a world war here too on Raana? I hope not. I mean, we don't have the American nation or the Russian Empire anymore. So we should be safe.",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text("That's so interesting. I never knew you could do it like that!");
              }
              text(' ');
              if (t.ran3 === 5) {
                text("Wow, dad. That's incredible. We're so lucky here in Ikaanos.");
              }
              text(' ');
              if (t.ran3 === 6) {
                text(
                  "Oh, that's why we can't live in the mountains. Hey dad. Is it true that they sell girls to Beryll Monkeys? I mean, it sounds really strange. What do they want humans for?",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        } else {
          text('  ');
          t.ran6 = random(-5, 5);
          text(' ');
          if (t.ran2 === 1) {
            text(' ');
            s.pic = 4;
            html(
              "take out on a real scavenger hunt in the borderlands to Westside slums. It's a relatively calm couple of hours, that include nice talks, sneaking past two hungry-looking wrool cats and searching through an abandoned building from the pre-severance era.  <br>" +
                '<br>',
            );
            if (t.ran6 >= 1) {
              text("You're also in luck! Some small amounts of ");
              el('strong', {}, () => {
                text('Merchandise (+');
                show(t.ran6, '_ran6');
                text(')');
              });
              text(' added to Inventory! ');
              s.swag += t.ran6;
              text('  ');
              if (s.npc.av36.survival <= 39) {
                html("<br><br>Your daughter's <strong>Survival skill (+1)</strong> has increased!");
                s.npc.av36.survival += 1;
              }
              text('  ');
            } else {
              text(
                'Unfortunately, you fail to find anything interesting today, but you get to spend some great quality time together.',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "take to your living room, where you read through some books and magazines while drinking a hot cup of tea brewed with leaves from New Tokyo's gardens. It's a fantastic couple of hours that pass way too quickly.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "decide to spend some time with in your living room, acting both as a good father but also as a teacher to the girl who's now become a young woman.  ",
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            s.pic = 13;
            text(
              'take out for a stroll in the city, primarily to the bustling streets of Hamilton Square and the quaint little shops located between Redhaven and Square Street. You spend a fantastic couple of hours together before retiring to the living room for some lemonade and ale. ',
            );
            s.cash -= 50;
          }
          text(' ');
          if (t.ran2 === 5) {
            s.pic = 13;
            text(
              " take out on a walk past Hamilton Square and into Crow's End's southern parts, where skyscrapers, crumbling from neglect, compete over space with old wooden houses that still stand as a proud reminder of the first years of settlement on Raana. Here, you spend a couple of hours going through small boutiques, stop for a coffee and viewing various sites of interest. ",
            );
            s.cash -= 50;
          }
          text(' ');
          if (t.ran2 >= 4) {
            html('<br><br>');
            t.ran3 = random(1, 6);
            el('strong', {}, () => {
              show(t.name, '_name');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.npc.av36.likesadist <= 19) {
                text(' ');
                if (t.ran3 === 1) {
                  text(
                    "What's the deal with those monks preaching in every corner? Really… Oh! A friend of mine said that the Ryzaans are plotting to overthrow the Mastersphere. Maybe they're seeking followers for their army?",
                  );
                }
                text(' ');
                if (t.ran3 === 2) {
                  text('Oh, dad… This was great. Thanks.');
                }
                text(' ');
                if (t.ran3 === 3) {
                  text("Thanks for this bracelet dad. Although it's a bit kiddy-like. Haha.");
                }
                text(' ');
                if (t.ran3 === 4) {
                  text('Wow, this was great. I need to get out.');
                }
                text(' ');
                if (t.ran3 >= 5) {
                  if (s.ownenter === true) {
                    text(
                      "(Yawn) Gosh. I'm really tired. I'm gonna go fire up the ENSYS and play some games. Catch you later.",
                    );
                  } else {
                    text(
                      "I'm gonna go lay down for a bit. I'm heading over to Sarah later tonight so I need to catch my breath.",
                    );
                  }
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran3 === 1) {
                  text(
                    "Dad… How many times have you been to Devious Tools? Could you take me there one day? Haha. Just wanna see the place but I guess I'd get shackled if I walked over there myself.",
                  );
                }
                text(' ');
                if (t.ran3 === 2) {
                  text('I think a lot people on the streets thought that I was your slave. Haha... A strange feeling.');
                }
                text(' ');
                if (t.ran3 === 3) {
                  text(
                    "Dad. Do you think… I'll be someone's slave one day? How big are the odds? Considering I'm free now and all.",
                  );
                }
                text(' ');
                if (t.ran3 === 4) {
                  text(
                    "Oh, dad. Did I tell you about my friend Malice? She… Entered slavery voluntarily just a couple of months ago. It's obviously a thing some young girls do to get another perspective on life. Hmm… (thoughtful look)",
                  );
                }
                text(' ');
                if (t.ran3 >= 5) {
                  text(
                    "Oh, did I tell you about this thing I heard? Most girls who are slaves are actually happier than girls who are free. Despite what they have to offer their master. It's probably something about living a carefree life. Not have to worry about food, cash and stuff.",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text('You decide to spend some quality time together with your ');
        if (t.age <= 14) {
          text('young');
        }
        html(
          ' daughter inside the living room. <br><br>' +
            " The two of you kill a couple of hours discussing all sorts of stuff and you take your time listening to everything that's important in her life – even if most of the things she says are rather trivial. ",
        );
        if (t.age <= 14) {
          text(
            'Occasionally, you try to inject some good sense, knowledge or important guidance in your conversation – in an attempt to be a good father and an inspiring teacher.',
          );
        }
        html('<br><br>');
        t.ran3 = random(1, 6);
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.npc.av36.age <= 14) {
            text(' ');
            if (t.ran3 === 1) {
              text('Thanks, dad! This was fun. We should play some games later?');
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "And that's why having Mrs. Tillingast as a grandmother is… Ghastly. Haha. You see? (Laughter) Daniella has told me so much about them. It's insane!",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "And I so wanna be like Leslie Winnipeg when I'm older. She's so… cute and handsome. And so popular. Like… She has people screaming her name when she's out shopping. It's insane!",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text(' ');
              if (s.npc.av18.state >= 1) {
                text(
                  "And… Did you know that Laika has actually killed people before she got here? Only to defend herself. She told me! But don't tell her I said it. Okay. Please, dad. Promise.",
                );
              } else {
                text(
                  "And dad… I want you to teach me how to shoot better. When I'm all grown up I wanna follow you out on real adventures. And I know it's okay with mom.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 5) {
              text(
                " Oww… Thanks dad. I'm stuffed. No more nuts for me. This was great. You wanna wrestle? Outside? I need to practice my fighting skills.",
              );
            }
            text(' ');
            if (t.ran3 === 6) {
              text("No way! You're telling me the truth now, dad? Wow. Haha. I didn’t know that.");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text('And this is how I chased that wrool cat away. Haha! Sent him flying over the roofs.');
            }
            text(' ');
            if (t.ran3 === 2) {
              text('And this is how you cut the head off a charuck! At least if we should listen to Bud! (laughter)');
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "We really shout go out hunting soon. It's the right weather. And I don't mind a little sweat and grime. Please dad, take me with you.",
              );
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "I do prefer swords, even if ranged weapons are more efficient. I guess I'm too much in love with all those arena posters that are all over the city. Haha.",
              );
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Thanks dad. I think we needed this. I gotta go help mom with this thing. Catch you later.');
            }
            text(' ');
            if (t.ran3 === 6) {
              text('Alright, this was great. Thanks!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br> Her <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong>' +
          ' toward you have increased. ',
      );
      s.npc.av36.happiness += 2;
      text(' ');
      s.npc.av36.masterlove += 1;
      text(' ');
      if (t.bathi === true) {
        html(
          '<br><br> Her <strong>Stress (-2)</strong> and <strong>Stamina points (+5)</strong>' +
            ' have also been modified! ',
        );
        if (s.npc.av36.stress >= 2) {
          s.npc.av36.stress -= 2;
        }
        s.npc.av36.tempstamina += 5;
        s.npc.av36.hygiene += 20;
        html('<br><br> You have regained <strong>5 Stamina points!</strong>. ');
        s.stampoints += 5;
        text(' ');
        s.masterfilth += 20;
        text(' ');
      }
      text(' ');
    }
    text('   ');
  }
  text(' ');
  if (s.mscaving === 35) {
    text(' ');
    if (s.action === 0) {
      text(
        ' You step into the Redhaven magistrate office – a small town hall structure decorated in the classic neo-Victorian style that was so popular just before ',
      );
      action('The Severance', () => {
        s.history = 2;
        popup('History');
      });
      text('. ');
      if (s.quest_reds === 0) {
        text(
          'The place looks pretty crammed – with furniture, art and boxes stuffed with merchandise standing in every corner.',
        );
      }
      html(
        '<br><br>' +
          " A single, tired-looking militiaman in his late 50s guards the entrance. The magistrate, Redhaven's chief of police, should be somewhere around here. ",
      );
      s.action = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text('  ');
      if (s.quest_reds >= 2) {
        html(
          ' You declare that you wish to speak with the magistrate again who greets you in the main hall after five minutes. <br>' +
            '<br><strong>Mr. Earnshaw:</strong> ',
        );
        el('em', {}, () => {
          text('Ah, yes, ');
          show(s.mctitle, '$mctitle');
          text('. How can I help you?');
        });
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
      }
      text(' ');
      if (s.quest_reds === 1) {
        html(
          ' You declare that you wish to speak with the magistrate again, who greets you in the main hall after ten minutes. <br>' +
            '<br><strong>Mr. Earnshaw:</strong> ',
        );
        el('em', {}, () => {
          text('Yes? How can I help you, ');
          if (s.mcpower <= 39) {
            text('citizen');
          } else {
            text('My Lord');
          }
          text('?');
        });
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        text(' ');
      }
      text('  ');
      if (s.quest_reds === 0) {
        text(' ');
        t.magpic = 1;
        html(
          ' You ask the guard for the magistrate who emerges from one of the corridors after a couple of minutes. <br>' +
            '<br>' +
            ' Redhaven\'s appointed "court master", Lucas Earnshaw, is a well-respected man known for his strong opinions and Moon-aligned religious zeal. <br>' +
            '<br>',
        );
        if (s.mcpower >= 3) {
          html(' <strong>Mr. Earnshaw:</strong> ');
          el('em', {}, () => {
            text('Oh, ');
            show(s.mctitle, '$mctitle');
            text(
              ". How very nice to see you. I hope everything is going well at your new house. It's a, (laughter) project, to say the least. ",
            );
            if (s.faction.ikaanos.control <= 4) {
              text(
                'As well as this city. (sigh) A burning empire. Our militia had to fight off a gang of raiders the other day.',
              );
            }
          });
          text(' ');
        } else {
          text(' ');
          t.oppi = s.pcLastName + 'son';
          html(' <strong>Mr. Earnshaw:</strong> ');
          el('em', {}, () => {
            text('Yes? What is it? Mr… ');
            show(t.oppi, '_oppi');
            text(
              ', right? You inherited that house up in North Redhaven recently. I handed you the contract myself. How can I help you?',
            );
          });
          html('<br><br><strong>You:</strong> ');
          el('em', {}, () => {
            text("Oh, it's Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. Ah, yes. Everything is going well');
            if (s.faction.ikaanos.control <= 4) {
              text(' - despite the hardships our great city is suffering');
            }
            text('.');
          });
          text(' ');
        }
        text('  ');
        s.quest_reds = 1;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.adpos === 2) {
      text(' ');
      t.magpic = 2;
      html(
        ' <strong>You:</strong> <em>' +
          'As you may know, I am a freelancer that specializes in all sorts of business ventures. If you need any help… Any help at all, I\'m available. My family\'s been in the "problem-solving" market for a very long time. </em>' +
          '<br><br>',
      );
      if (s.mcpower >= 3) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/3)!');
          });
        });
        html(
          '<br> The magistrate looks at you silently for a couple of seconds before responding: <br><br><em>' +
            'Ah, yes. I am very well familiar with you and your family.  <br><br>' +
            ' And to answer your question. The fact is… that our dear major has been giving us a rather hard time lately so your influence might actually come to use. Oh, and by "us" I mean you and I, and everyone else living in Redhaven. We are a community. A community that cares about its citizens. <br>' +
            '<br>' +
            'Our militia consists of six, yes, you heard right, only six Skyguard officers. Two of them are approaching retirement and the captain of the guards is more interested in young prostitutes than doing his service for the community. <br>' +
            '<br>' +
            ' This means raiders are roaming free in the hills while other "opportunists" inside Redhaven are taking advantage of the situation. While city law prohibits us from recruiting mercenaries, it would be within the boundaries of my jurisdiction to temporarily hire outside contractors to deal with specific "problems". The major won\'t help. Reinforcements are needed elsewhere. <br>' +
            '<br>' +
            ' Anyway, the first problem would be the most obvious one. You probably smelled it when you came down here. The smog. … It comes from Richard Thomson, known around here as "Scrapper Tom". He lives just across the square. Despite our concern and firm orders to stop, Mr. Thomson continues to feed his fires with cables, old plastics and other scrap that poisons our community. If a man of your status could talk to him, in an informal manner, maybe he\'d be convinced to end his environmental crimes. <br>' +
            '<br>' +
            " While this mission is strictly off the books, I don't want you to kill or hurt him. He's a scumbag but he pays us thousands of dollars in taxes every year. So. Anyway. I'll have a sizeable reward for you when you return. Good luck! </em>" +
            "<br><br><strong>You:</strong> <em>Sure. I'm on it! I'll go easy on him.</em><br><br><br>",
        );
        t.questname = 'Scrapper Tom (Redhaven Adventures, Chapter I)';
        include('QuestStart');
        text(' ');
        s.quest_reds = 3;
        text(' ');
        s.adpos = 3;
        text(' ');
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/3)!');
          });
        });
        html(
          '<br><strong>Mr. Earnshaw:</strong> <em>' +
            "Thank you but we have professional soldiers and accountants that provide us with all the help we need. I'd advice that you take care of your civilian business and let the authorities handle any administrative or military problems that might arise in or around Redhaven. <br>" +
            '<br> Anything else I can help you with?  </em><br><br><strong>You:</strong> <em>' +
            'No, I guess that was all.</em> ',
        );
      }
      html('<br><br>');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " <strong>You:</strong> <em>Mr. Thomson will not pollute Redhaven anymore. I've convinced him.</em>" +
          '<br><br><strong>Mr. Earnshaw:</strong> ',
      );
      el('em', {}, () => {
        text('Fantastic. Thank you, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ", for your help in this dire matter. Here's your reward. I might have something more for you at a later stage. Come back and check with me again in a couple of days.",
        );
      });
      t.reward = 750;
      s.quest_reds = 6;
      html('<br><br><br>');
      include('MissionComp');
      html('<br><center><strong>Standing (Redhaven):</strong> <div class="green">+5.</div></center>');
      s.adpos = 0;
      s.faction.red.standing += 5;
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 36) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You give the entrance doors to Mr. Thomson's home a good knock. Unfortunately, it stays unanswered even after a third attempt at making yourself heard. <br>" +
          '<br> The smell of burnt rubber hangs like a mist over the streets outside. ',
      );
      s.knock = true;
      text(' ');
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>It's good we don't have this idiot as our neighbor.</em>");
      }
      html(
        '<br><br>' +
          " There's a passageway into the yard just a couple of yards to the left – probably used for carting scavenged materials. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You step into Mr. Thomson's yard which looks like a grave field with smoldering mounds of plastic, metal and charcoal.    <br>" +
          '<br>' +
          ' Three men, one older and two younger ones, probably in their early 20s, are standing around one of the burning heaps of garbage, laughing and talking cheerfully. <br>' +
          '<br><strong>Young man (1):</strong> <em>' +
          'Yeah, she spreads her legs for two silver dollars and you can fuck her for hours if you want to. That denaar is a blessing in many ways!</em>' +
          '<br><br><strong>Old man:</strong> <em>Damn, I wish my pecker was as str…</em><br><br>' +
          ' The group of men suddenly notice your presence and turn around, looking irritated at the intruder.<br>' +
          '<br><strong>Old man:</strong> <em>And who the fuck are you? Here to sell?</em> ',
      );
      t.magpic = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      t.magpic = 2;
      text(' ');
      if (s.mcpower >= 40) {
        html(' <strong>Young man (2):</strong> ');
        el('em', {}, () => {
          text("(Whisper) Dad, that's ");
          show(s.mctitle, '$mctitle');
          text(". The warlord from up north. What the hell's he doin' here?");
        });
        html('<br><br><strong>Old man:</strong> ');
        el('em', {}, () => {
          text('Oh. ');
          show(s.mctitle, '$mctitle');
          text(". I… Didn't recognize you. What can I do you for?");
        });
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text("The boy's right. I'm ");
          show(s.mctitle, '$mctitle');
          text(", and I'm not here to add more scrap to your piles. Not now anyways.");
        });
        html("<br><br><strong>Old man:</strong> <em>Oh, then why did you trespass? What's your business?</em> ");
      } else {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text("Mr. Thomson, I presume? I'm Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(". I own a swath of land in north Redhaven. I'm not here to sell, not now anyways.");
        });
        html(
          '<br><br> The old man snarls and responds:  <br><br><em>' +
            "Okay, then what's your fucking business here? Can't you see were busy workin'?</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      t.magpic = 2;
      text(' ');
      include('DiceRolls');
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      if (s.mcpower >= 1) {
        s.chance += s.mcpower;
      }
      text(' ');
      if (s.followers >= 3) {
        s.chance += 20;
      }
      text(' ');
      if (t.aydenhere === true) {
        s.chance += 40;
      }
      text(' ');
      if (t.felixhere === true) {
        s.chance += 30;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 40;
      html(
        ' <strong>You:</strong> <em>' +
          "My business? Well, that's actually why I'm here. I am a businessman, a man that cares a lot about Redhaven as a whole, since this is… well, our home. Unfortunately, the thing you're doing here, burning rubber and all sorts of toxic waste is not tolerable. I am asking you, as one businessman to another, to cease with this. You can head up to the hills and burn your stuff in the forest instead.</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> Your authority is powerful enough to completely dominate the master scavenger.<br><br>' +
            '<strong>Mr. Thomson:</strong> ',
        );
        if (s.mcpower >= 40) {
          html(
            '<em>' +
              "Oh. My Lord. I never meant to… I never intended to affect anyone. It's a mistake. We'll absolutely stop burning scrap here. It was a bad idea.</em>" +
              '<br><br>' +
              ' Mr. Thomson turns to the sot-scarred youngster standing next to him and slaps him across the face. The boy curls into a fetal position, whining from pain.<br>' +
              '<br><strong>Mr. Thomson:</strong> ',
          );
          el('em', {}, () => {
            text('Fucking idiot! Look what you did. You angered a powerful man like Mr. ');
            show(s.pcLastName, '$pcLastName');
            html('. <br><br> Sorry again, Sir. Will never happen again.');
          });
        } else {
          html(
            '<em>' +
              "I… I never thought people would notice. Of course, this was my son's idea. I'll never burn scrap in the yard again. We can move up the hills and do our stuff there instead. Sorry, Sir, my son's mentally handicapped so he doesn’t always think straight.</em>",
          );
        }
        html(
          '<br><br> The old man takes a deep breath and continues:<br><br><em>' +
            'You seem like person who can handle himself and everyone around him pretty well. How would you say about merging our businesses? <br>' +
            '<br>' +
            " If, ehm… you'd clear the area around Piker's Pond from raiders and vagrants, we could come to a very lucrative agreement. I'll be using that place to burn my scrap and in return, I could send you a daily amount of goods. What do you say? That shouldn’t be any problem for a man like you.</em>" +
            '<br><br>',
        );
        s.scrapdeal = 0;
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> Unfortunately, your words are not successful in affecting Mr. Thomson. <br><br><strong>' +
            'Mr. Thomson:</strong> <em>' +
            "Well, that sounds all good, and I'd very much like to do that but you see, the forests are filled with raider scum so I can't, even if I wanted to. Did the magistrate send you? You're his lap dog? He never stops surprising me. <br>" +
            '<br>' +
            " Tell you what. We'd love to use the forests for our industry but it's all infested with raiders and vagrants. If you'd help us clear the area around Piker's Pond, I'll stop burning my scrap down here. I might even send so you some Merch as a thank you. Up to you, doggy (laughter)!</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      t.magpic = 2;
      text(' ');
      include('DiceRolls');
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      if (s.mcpower >= 1) {
        s.chance += s.mcpower;
      }
      text(' ');
      if (s.mcpower < 10) {
        s.chance -= 50;
      } else {
        s.chance += 20;
      }
      text(' ');
      if (s.followers >= 3) {
        s.chance += 20;
      }
      text(' ');
      if (t.aydenhere === true) {
        s.chance += 40;
      }
      text(' ');
      if (t.felixhere === true) {
        s.chance += 30;
      }
      text(' ');
      s.chance -= s.skillroll;
      html(' Threaten <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br><strong>Mr. Thomson:</strong> ');
        el('em', {}, () => {
          if (s.mcpower >= 40) {
          } else {
          }
        });
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br><strong>Mr. Thomson:</strong> ');
        el('em', {}, () => {
          if (s.mcpower >= 40) {
          } else {
          }
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      t.magpic = 2;
      html(
        " <strong>You:</strong> <em>I'll see what I can do. I won't promise anything.</em><br><br><strong>" +
          "Mr. Thomson:</strong> <em>O… of course, Sir. Just a thought. I'd make it worth your while.</em>",
      );
      s.quest_reds = 5;
      s.scrapplace = 1;
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_reds = 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      t.magpic = 2;
      text(' ');
      s.scrapplace = 1;
      text(' ');
      s.quest_reds = 4;
      html(
        "  <strong>You:</strong> <em>Alright. I'll see what I can do.</em><br><br><strong>" +
          'Mr. Thomson:</strong> <em>' +
          "I'll make it worth your while. I promise. One businessman to another (smile). You see, we <strong>" +
          "don't</strong>" +
          ' want to use Redhaven square as our place of industry, but the current state of Ikaanos leaves us with little choice.</em>' +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_reds = 4;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 37) {
    text(' ');
    if (s.scrapplace === 1) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      html(
        " Piker's Pond lies in the southern parts of Marston Swamps – a 400-acre forest-covered wetland that cuts through Ikaanos like a green wound. <br>" +
          '<br> You reach the location after a brisk 15-minute walk. <br><br>' +
          ' Unfortunately, this area is currently occupied by a band of hostile vagrants.   ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          ' <em>' +
            "I've heard this place was the backyard of a large mansion that stood here before The Severance.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.state === 0) {
        link('Cheat', 'MScaving', () => {
          s.scrapplace = 2;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.scrapplace === 2) {
      text(
        ' You have defeated the vagrants, allowing Mr. Thomson to move up his scrapping here instead of doing it down in South Redhaven. ',
      );
      if (s.quest_reds === 4) {
        s.quest_reds = 5;
        s.freds = true;
        html('<br><br>');
        include('Journal');
        text(' ');
      }
      text(' ');
      if (s.scrapdeal === 0) {
        t.notleave = true;
        html(
          '<br>' +
            ' In accordance to what has been agreed, Mr. Thomson is willing to offer you either a $5/day retainer revenue or a daily delivery of two units of Merchandise.<br>' +
            '<br><br>',
        );
        el('div', { class: 'row ulvendor' }, () => {
          link('$5 retainer', 'MScaving', () => {
            s.scrapdeal = 1;
            s.complete = true;
          });
          text(' ');
          link('Merchandise', 'MScaving', () => {
            s.scrapdeal = 2;
            s.complete = true;
          });
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 38) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You walk into the 100-acre grove of trees and ruins that run like a green wound between Westside and Marston Swamps. <br>' +
          '<br>' +
          " It's a pretty quiet place at the moment; otherwise, this area is often the first choice for squatters and vagrants when setting up camp during non-monsoon seasons. <br>" +
          '<br>' +
          ' Adora takes you into a remote part of the grove, a small crevasse overgrown with thorns and dungah moss. <br>' +
          '<br><strong>Adora:</strong> <em>' +
          "The box is beneath all that debris. Seems like nobody's been here since I hid it. </em> ",
      );
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        ' It\'s a surprisingly tedious task to remove all the plates of steel, plastic and rotten branches. Adora must\'ve really been "convinced" when hiding all this stuff. <br>' +
          '<br>' +
          " After roughly ten minutes of digging, you gasp in surprise when you uncover a very familiar box that you've seen hundreds of times in your brother's room. It measures roughly 3x3 feet and is made of thick Westside stainless steel. <br>" +
          '<br><strong>Adora:</strong> <em>There it is!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You empty the box's contents. <br><br><strong> x52 WEGA cannisters added to Inventory!<br>" +
          "  x12 units of Gold added to Inventory!<br>  Brother's note added to Library!<br> </strong><br><br>" +
          '<strong>Adora:</strong> <em>Alright, Master. Maybe we should go? I think I heard something.</em> ',
      );
      s.awega += 52;
      text(' ');
      s.gold += 12;
      text(' ');
      s.take = true;
      text(' ');
      s.quest_adora = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 39) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You decide to approach the ship's captain after disembarking from the shuttle. You find Lt. Milou Skye standing together with a gunner in one of the compartment tubes leading into the lower deck's crew quarters. <br>" +
          '<br><strong>Lt. Skye:</strong> <em>Yeah? Had a good flight, Sir?</em>   ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.quest_skye === 1) {
        html(
          ' <strong>You:</strong> <em>Indeed I had. You did it again. Thank you.</em><br><br><strong>' +
            'Lt. Skye:</strong> <em>' +
            'As I said. It takes a special kind of girl to ride this old beast (smile).</em> ',
        );
      }
      text(' ');
      if (s.quest_skye === undefined) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text("Indeed I had. Allow me to introduce myself. I'm ");
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
          if (s.courtlevel >= 4) {
            text(' - Senator of Ikaanos');
          }
          text('. You flew that bird like a Spheremaster gives orders. Very impressive!');
        });
        html('<br><br><strong>Lt. Skye:</strong> ');
        el('em', {}, () => {
          text(
            '(Laughter) Too bad a shuttle that old bites back ten times worse than an angry Spheremaster - if you mistreat it. Takes a special kind of girl. … So, how can I help you',
          );
          if (s.courtlevel >= 4) {
            text(', Senator');
          }
          text('?');
        });
        text(' ');
        s.quest_skye = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.charm = true;
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 25;
      text(' ');
      if (s.masterage >= 40) {
        s.chance -= 15;
      }
      text(' ');
      if (s.masterage >= 60) {
        s.chance -= 15;
      }
      text(' ');
      if (s.credit >= 50000) {
        s.chance += 15;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "You're free later? Wanna grab a drink? I imagine you got stories to tell.</em><br><br>",
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " It's either your good looks or your well-placed words that strike a chord in Lt. Skye. She looks at you with an interested smile and responds: <br>" +
            '<br><strong>Lt. Skye:</strong> <em>' +
            "Alright. … If you pay? I'm always up at the Rec Rooms after running the bird so you'll find me there. Catch you later, Raanian (wink).</em>" +
            '<br><br><br><div class="blink_me"> <center><strong>New POI added (Deck II, Section 2)!</strong>' +
            '</center> </div>',
        );
        s.quest_skye = 2;
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> Lt. Skye looks mildly interested.  <br><br><strong>Lt. Skye:</strong> ');
        el('em', {}, () => {
          text(
            "Look. I'm the junior CAG on this ship so I'm a busy lady. Maybe another day (fake smile). Take care, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('.');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 40) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      t.ran = random(1, 5);
      text(' ');
      t.ran2 = random(1, 5);
      text(" You find Lt. Skye in the main bar, where she's currently ");
      if (t.ran === 1) {
        text('drinking an old and very expensive-looking whiskey.');
      }
      text(' ');
      if (t.ran === 2) {
        text('playing cards with some crew members. She quickly finishes her game and joins you up at the bar.');
      }
      text(' ');
      if (t.ran === 3) {
        text('staring into an empty glass of whiskey.');
      }
      text(' ');
      if (t.ran === 4) {
        text('talking to one of the maids.');
      }
      text(' ');
      if (t.ran === 5) {
        text('throwing some darts over at the east wall.');
      }
      html('<br><br><strong>Lt. Skye:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          show(s.pcFirstName, '$pcFirstName');
          text('. Over here! Come.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text("Yo! What's up?");
        }
        text(' ');
        if (t.ran2 === 3) {
          text('You made it. Wanna grab another round?');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Hey ');
          show(s.pcFirstName, '$pcFirstName');
          text('. Just the man I was thinking about.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text("Oh, fuck. It's you! (smile) Let's grab another round.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.ranc = random(50, 250);
      text(' ');
      if (s.skye_disp === undefined) {
        s.skye_disp = 0;
      }
      text(' ');
      s.skye_disp += 1;
      html(
        ' You spend some quality time together with Lt. Skye, drinking, socializing and sharing stories about your adventures on (and beyond) Raana. <br>' +
          '<br>',
      );
      if (s.skye_disp <= 5) {
        html(' She also tells you a rather interesting anecdote: <br><br>');
      }
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.skye_disp === 1) {
          html(
            "Who am I? Well, as you've offered me this fine whiskey, I'm willing to spill some information that I don’t usually give away to strangers (ironic smile). Name's Lt. Skye, as you might know already. I'm a junior CAG – I organize the flight schedules for everyone when the real CAG, Captain Eearl Brooker, is too drunk. Which is pretty often (laughter). The drinking up here on Seneca is pretty severe but you gotta learn to control it. Not much else to do, really, between shifts.  <br>" +
              '<br> Anyway. We have ',
          );
          show(s.remspace, '$remspace');
          html(
            " fine cargo shuttles and about half-a-dozen fighters. Those fighters are used to protect The Maste… I mean, U.S.S. Seneca from space debris and to occasionally make a sweep down on the surface. I don’t wanna brag but I have to say that I probably belong to the top dogs – I can blast a small rock 1,000 K's away with a fighter and land a fat shuttle on top of an old Haaltree. <br>" +
              "<br> Just so you know that you're actually fraternizing with the real nobility. Bottoms up! ",
          );
        }
        text(' ');
        if (s.skye_disp === 2) {
          html(
            "I guess you've heard the rumors about that old space destroyer underneath Emerald Island? The corvette? I've seen it, and actually been on it. It's in a dire need of a renovation. Can't fly it at the moment but wouldn't be too hard to get the old bird up in the skies again. <br>" +
              '<br>' +
              " It was heavily damaged after a run to the Cellasi Stargate some 20 or 30 years ago. Something… Happened. … What? No, that's classified.  <br>" +
              '<br>' +
              " Okay, one more round then I'm off for bed. Gotta run a shipment of prostitutes from Em City tomorrow. Someone's having fun this Weekend. ",
          );
        }
        text(' ');
        if (s.skye_disp === 3) {
          html(
            'A missing brother you say? Sad to hear that. … I had a sister. An older sister. We both joined the Skyguard back in -79. I was like, 15 or so, and she was 18. We were part of the militia at first but my incredible speed and knack for science stuff brought me up to The Sphere when I was around 18. I joined the starfighter division in -83 and been with it ever since. <br>' +
              "<br> We're a dying race, though. USS Seneca has maybe 20 pilots left. That's it.  <br><br>" +
              ' Oh, and my name? Lt. Skye from the Skyguard? Lt. Skye who flies in "the sky"? That\'s actually pure coincidence. I would be a fucking dork if I\'d change my name to "Skye" (laughter). Father and my grandfather were carpenters. Burgas and Wilhelm Skye. They had nothing to do with either Skyguard or USS Seneca. ',
          );
        }
        text(' ');
        if (s.skye_disp === 4) {
          html(
            ' Long-range sensors? Raanic maps? <br><br>' +
              " Yeah, you'd imagine 60 years of pre-Severance splendor would've been enough time to map every little creek and explore all the cave systems on Raana. <br>" +
              '<br>' +
              ' Fact is, most of Irendoria and almost the entire continent of Gandaria are completely unexplored, except for the topographic readings done by The Sphere. Those readings themselves are over 200 years old and not very updated. <br>' +
              '<br>' +
              ' The reason that most of Raana remains undiscovered, at least the things dwelling underneath the treetops, is a combination of lacking resources and the nightmare-inducing dangers that occupy the jungles – especially on our neighboring continent.  <br>' +
              '<br>' +
              " Who knows what lies out there. Riches, other intelligent beings… Maybe even lost tribes or advanced societies of humans. (Long pause) The other side of Raana might even be home to a similar civilization like ours. We haven't done a sub-atmospheric sweep in over seven decades. Can't muster the required resources for such an adventure. <br>" +
              '<br> Your <strong>Science skill (+1)</strong> has increased! ',
          );
          s.tech += 1;
          text(' ');
        }
        text(' ');
        if (s.skye_disp === 5) {
          html(
            " The Celassi Stargate incident? Eh, okay. What the hell. We're friends by now and I trust you won't spill this to anyone. <br>" +
              '<br>' +
              '  Ever since House Teresto removed the last Alien Cylinders that were part of… of some form of gigantic control panel at the base of the Cellasi quantum nexus, the gate has paradoxically started to come back to life. But not in a good way.  <br>' +
              '<br>' +
              " Again, I haven’t seen this myself but I've heard it from trustworthy first-hand sources. Maybe 30 years ago or so, there were reports about energy fluctuations coming from the gate, just a month before House Teresto's last expedition. <br>" +
              '<br>' +
              " This was a big thing. I wasn’t alive, but I've heard the old crewwies talk about it. A lot of scientists around here thought that the gate was up and running again and that we were all going back home. <br>" +
              '<br>' +
              " The Chancellor immediately ordered a large expedition, with the biggest ship we could muster. The crew launched and flew in max 0.01 sub-light speed. Reached the gate a week later. (Long pause. Lt. Skye empties her glass of whiskey). It was active, no doubt about it. They even took pictures. I've seen copies, since the originals were unfortunately lost.  <br>" +
              '<br>' +
              ' Instead of the usual sparkling membrane of an active traveler\'s void, there was this… I don’t know what to call it… This "black mass" that was trying to push through the gate, if you know what I mean. It looked like a fat tendril, darker than night. It was as if it absorbed the light around itself. <br>' +
              '<br>' +
              ' The mass eventually lashed out against the ship and damaged its starboard engine. The expedition retreated immediately and made it back to Ear… to Raana, about a month later, with dire news. News that was buried and forgotten. We didn’t wanna lose the last hope of going home, right? Or know that there was this sprawling, dark entity out there ready to devour our souls? The question is – what was it? Maybe those cylinders were holding back something? Maybe the gate actually works but was shut down as a "security" measure? Eh… Just thoughts from a drunk, 25-year-old girl who knows nothing (laughter).  <br>' +
              '<br>' +
              " Again, I haven’t seen any REAL proof of all this. I've just watched pixilated images and heard stories from mumbling veterans here at the bar. It could be all made up, I dunno. <br>" +
              "<br> Let's pretend it is, okay! We're going home to Earth one day! Cheers! <br><br> Your <strong>" +
              'Occult skill (+2)</strong> has increased! ',
          );
          s.occult += 2;
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.ranc, '_ranc');
        text(' dollars has been removed from your Inventory!');
      });
      html('<br><br>');
      s.cash -= t.ranc;
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "So… Milou, now that we know each other pretty well, I have a question for you. As I might've told you, I'm running a rather impressive household down on the surface and I'm looking for people of your… character. You'd fit in nicely. <br>" +
          '<br>' +
          ' What would it take to leave this "sphere" and come down to the real world and work as my mercenary? Pay\'s good. Food\'s delicious. And you got all the entertainment you need just a step away. </em>' +
          '<br><br> Lt. Skye gives you a wry smile and responds surprisingly fast: <br><br><em>' +
          'Are you asking me, one of the top space pilot fighters of USS Seneca to quit her job and start working as your glorified door mat ?</em>' +
          '<br><br> Lt. Skye chuckles and takes another gulp of whiskey before continuing:   <br><br>' +
          " Alright. I'll tell you what. I'm here for the money. I happen to have expensive hobbies. If you can top what they're payin' here, I'm ready to take a long leave of absence. To be honest, I'm getting pretty fed up with walking around in the same halls being half-drunk every fucking day. Show some dollars and we'll talk (smile).",
      );
      el('em', {}, () => {
        html(
          '<br><br><center><div class="blink_me"><strong>' +
            'New roaming NPC location added (S2 - Deck II)!</strong></div></center>',
        );
        s.quest_skye = 3;
        include('Skye');
        text(' ');
      });
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 41) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints -= 3;
      }
      html(
        ' After walking for over an hour through the dense undergrowth of East Darkmere, your crew reach a large creek that throws itself into a small canyon. <br>' +
          '<br><strong>Lt. Skye:</strong> <em>' +
          "It should be around here somewhere. You smell it? The smoke? Let's push on. We need to pass that ridge over there.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " After crawling through a thick patch of jungle bushes, you're suddenly overwhelmed by the grand view of a steep ravine, cut into existence by the wild creek you reached earlier. <br>" +
          '<br>' +
          ' This canyon acts as a natural border between Darkmere and the realm of The Mad Preacher – and also as a perfect hideaway for raiders and wanted criminals. <br>' +
          '<br><strong>Lt. Skye:</strong> <em>' +
          "Look. That's his camp. He's still living here, like a cockroach, just as when I scouted this place nine months ago. I'm ready, Captain. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " Your crew hurry back into the protected canopy surrounding Ryker's Canyon, where you're able to catch your breath. <br>" +
          '<br><strong>Lt. Skye:</strong> ',
      );
      el('em', {}, () => {
        text('Thanks, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". This means the world to me. Smashing the skull of that asshole. I can finally move on now. I'm staying true to my words, by the way. We have a deal!",
        );
      });
      html(
        '<br><br><div class="blink_me"><strong>New salary (Milou Skye):</strong> $200/day.</div><br>' +
          " Lt. Skye's <strong>Affection (+10)</strong> toward you has increased! ",
      );
      s.npc.av40.salary = 200;
      text(' ');
      s.npc.av40.masterlove += 10;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 42) {
    text(' ');
    t.ariapic = 0;
    text(' ');
    t.willpower = s.npc.av11.willpower;
    text(' ');
    t.likesadist = s.npc.av11.likesadist;
    text(' ');
    t.masterlove = s.npc.av11.masterlove;
    text(' ');
    t.oralxp = s.npc.av11.oralxp;
    text(' ');
    if (t.willpower <= 5) {
      t.ariapic = 1;
    }
    text(' ');
    if (t.willpower <= 0 && t.likesadist >= 80) {
      t.ariapic = 2;
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        " You call upon Mr. Derwin and the Kymanto slave handler to discuss Aria's current state of submissiveness. <br>" +
          '<br>',
      );
      if (t.willpower >= 60) {
        html(
          ' Aria frowns and gives the two men a cocky stare when they enter the room. <br><br>' +
            ' Mr. Derwin throws a disappointed look at Aria and says: ',
        );
        t.ariapic = 0;
        text(' ');
      } else if (t.willpower >= 30) {
        text(
          " Aria gives the two men a confident stare, despite the mental breakdown she's been subjected to while living in your household. ",
        );
      } else if (t.willpower >= 5) {
        text(
          ' Aria is starting to get more manageable but still radiates her insubordinate nature when the two men enters the room. ',
        );
      } else if (t.willpower >= 1) {
        text(
          " Aria is not far from falling into the role of an obedient slave but there is still a rebellious spirit inside her and it's obviously noticed by the two men as they enter the room. ",
        );
      } else {
        text(
          "  Aria nods and looks down on the ground when Mr. Derwin positions himself in front of her. She doesn't flinch when the middle-aged man pats her ass and gropes her private parts – doing a quick but thorough inspection. ",
        );
      }
      html('<br><br><strong>Mr. Derwin:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.willpower >= 60) {
          text(' No, ');
          show(s.mctitle, '$mctitle');
          text(
            ". This girl is far away from where we want her. Return when she's willing to bow down to her new masters.  ",
          );
        } else if (t.willpower >= 30) {
          text(' You still have a lot of work to do here, ');
          show(s.pcLastName, '$pcLastName');
          text('. She still looks like a wrool cat ready to slit my throat open with her claws. ');
        } else if (t.willpower >= 5) {
          text(" I like what I see but it's still not enough, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(
            ". I want you to make her fully compliant before we send her off to the Spheremasters. Trust me, you'll notice when she's ready. ",
          );
        } else if (t.willpower >= 1) {
          text(" You're really close, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(
            '. But I want to you smother the last light of "rebellion" in her eyes, okay? She\'s very close to the tipping point. I can see it. ',
          );
        } else {
          text('  Good job, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Her mind is just where we want her. Ready to serve her new lords.  ');
        }
        text(' ');
        if (t.willpower <= 0) {
          text(' ');
          if (t.likesadist >= 80) {
            text(
              " She also reeks of the corruption required to devote herself willingly to The Spheremasters. I believe she's ready. Just tell us when you want to sign her over back to us and receive your reward. ",
            );
            t.ariaready = true;
            text(' ');
          } else {
            text(
              '  Her spirit is not corrupted enough, however. I think you need to train her sexual willingness a bit more. Miss Bianchi will be serving several dozens of Spheremasters per day for many, many years – it requires a genuine "taste" for that if she is to survive longer than two months. ',
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.likesadist >= 80) {
            text(
              " I can see a hunger in her eyes, however, that'll make her willing to serve other men sexually for many years to come. That's good. That's very good. Continue working on pushing down her mental strength a little more and I believe she'll be ready soon. ",
            );
          } else {
            text(
              "  She also seems to lack the willingness to service the men she'll be bound to for many, many years. Remember that Miss Bianchi's new role is to repay her debt to The Sphere through decades of hard, sexual labor. That requires devotion. ",
            );
          }
          text(' ');
        }
        text(' ');
      });
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft"> <div class="left padd80left"> <strong>Maximum WILLPOWER:</strong> 0.<br>' +
              ' <strong>Minimum Corruption:</strong> 80.<br> <strong>Recommended Oral skill:</strong> 100.<br>' +
              ' </div> </div>',
          );
          el('div', { class: 'vendorleft' }, () => {
            el('div', { class: 'left padd80left' }, () => {
              html('<strong>Current WILLPOWER:</strong> ');
              if (t.willpower <= 0) {
                el('div', { class: 'green' }, () => {
                  show(t.willpower, '_willpower');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(t.willpower, '_willpower');
                });
              }
              html('<br><strong>Current Corruption:</strong> ');
              if (t.likesadist >= 80) {
                el('div', { class: 'green' }, () => {
                  show(t.likesadist, '_likesadist');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(t.likesadist, '_likesadist');
                });
              }
              html('<br><strong>Current Oral skill:</strong> ');
              if (t.oralxp >= 100) {
                el('div', { class: 'green' }, () => {
                  show(t.oralxp, '_oralxp');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(t.oralxp, '_oralxp');
                });
              }
            });
          });
        });
      });
    }
    text('  ');
    if (s.adpos === 1) {
      text(' ');
      t.ariapic = 5;
      text(' ');
      if (t.masterlove >= 75) {
        html(
          "Aria, who's grown very fond of her Master, looks at you in despair – it's obvious she wants to continue serving you instead of a group of fat, middle-aged Spheremasters. <br>" +
            '<br><strong>Aria:</strong> <em>' +
            "I'll try harder, Master. Please. Don't… Don’t make me leave Redhaven. Don’t make me leave… you!</em>" +
            ' ',
        );
      } else {
        text(
          "Aria seems indifferent to the prospect of getting sold off as a Spheremasters' fuck-toy, obviously ready to take on her new duties wholeheartedly.",
        );
      }
      html(
        '<br><br><strong>Mr. Derwin:</strong> <em>' +
          "Joaar, prepare Miss Bianchi for Mr. Kiduro. Take her panties off and get her into the Hakusan harness. Now!... Oh, and my dear Master Slaver, I'm afraid Mr. Kiduro is a bit occupied at the moment but he'll send his personal thanks at a later date. Also see this payment as a token of his appreciation.  </em>",
      );
      t.price = 125000;
      if (s.npc.av11.traitperv >= 100) {
        t.price += 25000;
      }
      if (s.npc.av11.traitnymfo >= 100) {
        t.price += 25000;
      }
      if (s.npc.av11.traitsub >= 100) {
        t.price += 25000;
      }
      if (s.npc.av11.oralxp >= 100) {
        t.price += 15000;
      }
      if (s.npc.av11.pussyxp >= 100) {
        t.price += 15000;
      }
      if (s.npc.av11.likesadist >= 100) {
        t.price += 15000;
      }
      el('div', { class: 'storybottom center ulsmall' }, () => {
        html('<br><strong>Reward:</strong> $');
        print(setup.formatNumber(t.price));
        html('.<br><strong>Standing (Republic):</strong> +15.<br><strong>Standing (Kymanto):</strong> +25.<br>');
      });
    }
    text(' ');
    if (s.adpos === 4) {
      t.ariapic = 5;
      html(
        '<br><center> <strong>ARIA BIANCHI HAS LEFT YOUR HOUSEHOLD!</strong> </center>' +
          '<div class="padd40left"> <br><br><br> <li><strong>Power value (Kymanto):</strong>' +
          ' <div class="green">+250.</div></li> <li><strong>Power value (Ikaanos):</strong> <div class="green">' +
          '+200.</div></li> <li><strong>Power value (Rebels):</strong> <div class="red">-300.</div></li> </div>' +
          '<br><div class="blink_me"><center><strong>NEW INTERACTION UNLOCKED!<br>' +
          '(Redhaven &gt; Palace Envoy)</strong></center></div><br><center><strong>Requirements</strong> <br>' +
          'Reach 25,000+ Influence, wait seven days, then leave your household at noon.</center>',
      );
      s.faction.kymanto.power += 250;
      s.faction.ikaanos.power += 200;
      s.faction.rebel.power -= 300;
      s.faction.rebel.leader = 'Lt. Forbes';
      t.selling = true;
      s.quest_aria = 99;
      t.npc = s.npc.av11;
      t.clearslot = t.npc.actnpc;
      t.clearslot += 1;
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 43) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " While trotting the gravel road of Imogen's Barrow, you're suddenly jumped by a group of heavily-armed youths who seem to have been preparing an ambush. <br>" +
          '<br><strong>Ezra:</strong> <em>This is for The Swallow. Death to The Sphere and their lackeys!</em> ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 44) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.faction.rebel.men <= 100) {
        s.faction.rebel.men = 750;
      }
      text(' ');
      s.faction.rebel.state = 1;
      text(' You summon Aria into your office and close the door behind her. ');
      if (s.weatherroll <= 4) {
        text(
          'The rain outside is hitting the windows with surprising force, throwing an ominous shadow over your small congregation.',
        );
      }
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text('Alright, ');
        if (s.npc.av11.status === 10) {
          text('my dear wife');
        } else {
          text('Aria');
        }
        text(
          ", I think I'm ready to help you and your friends. I hope you understand that I'm taking a huge risk here. If we get caught, you'll be the lucky one – facing a couple of cum-soaked decades in a dungeon. I, on the other hand, will meet a grisly death at the hands of the republic executioner. ",
        );
        if (s.npc.av11.status === 10) {
          text("And I wouldn't like either of those outcomes – for my wife's sake!");
        }
      });
      html(
        '<br><br>' +
          " Your words ignite a spark of hope in Aria's eyes, who tries to hide a grin of success when she responds: <br>" +
          '<br>',
      );
      if (s.npc.av11.willpower >= 15) {
        text(' ');
        el('em', {}, () => {
          text('Of course, I understand');
          if (s.npc.av11.status === 10) {
            text(' husband');
          }
          text(
            ', and I would never reveal your name in any way. To anyone. You\'ll only be known as "the friendly manor lord" among my people. And your risk will be worth it. I promise. Not only monetary but also as an eternal echo in Ikaanos\' history books.',
          );
        });
        text(' ');
      } else {
        html(
          ' <em>' +
            "I… I understand Master. I would never reveal your name in any way, I promise. If something would happen, I'll take full responsibility and you can do whatever you want with me. The reward for you, Master, is well worth the risk, however. You'll become a true powerhouse of Ikaanos that rivals The Great Houses.</em>" +
            ' ',
        );
      }
      html(
        '<br><br><strong>You:</strong> <em>That sounds great. Okay, tell me what you need.</em><br><br>' +
          " Aria, who's now become quite familiar in your household, pulls out one of your brother's old maps and rolls it open across the office table. <br>" +
          '<br>' +
          'Despite her young age, Miss Bianchi looks like a general while leaning over the chart, eying the intricate patterns of roads, rivers and townships. <br>' +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        html(
          "My people are strong in spirit, still believing in the calling to bring justice and equality to the masses of Ikaanos. Sadly, we lack the muscle. We don't have weapons or enough manpower to accomplish anything that leaves a lasting impression.  <br>" +
            '<br>' +
            ' Our first goal should be to strengthen our ranks. We need at least two battalions, equaling roughly 1,800 fighters. Right now, we have ',
        );
        show(s.faction.rebel.men, '$faction.rebel.men');
        html(
          ', according to my latest intel. <br><br>' +
            " Arming those men and women is another vital task, demanding several shipments of guns and ammo. I'll give you the location of one of our contacts in Sewo's Bend. Adding money and weapons to him will increase our power and influence. I must be present for your first meeting with this guy, of course.  <br>" +
            '<br> That is our main priority for now. Call it phase one.  <br><br>' +
            " I'll tell you when we're ready for phase two. ",
        );
        if (s.npc.av11.willpower <= 14) {
          text('Sorry for sounding so bossy, Master. I don’t mean any disrespect.');
        }
        text(' ');
      });
      html('<br><br>');
      include('Journal');
      html(
        '<br><br><strong>TASKS ADDED:</strong><br><li>Unlock rebel faction interaction location.</li><li>' +
          'Reach 2,500+ Power Value (Rebels). </li><li>Reach 1,800+ Fighters (Rebels). </li>',
      );
      s.quest_aria = 9;
      html('<br><br>');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " <strong>You:</strong> <em>You'll be staying here, of course, with me, as we agreed?</em><br><br>" +
          '<strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.willpower >= 15) {
          text(
            " Ehm, yeah, I know I said that and I intend to honor my words. Releasing me would however speed up the process of strengthening our army. It's up to you, though. We'll make it look like I escaped. You won't get into any trouble other than talks about having a lax security detail. ",
          );
          if (s.npc.av11.status === 10 && s.npc.av11.masterlove >= 80) {
            text(
              'And even if you release me, I still consider you my husband. Things will get back to normal when this is over. I promise.',
            );
          }
          text(' ');
        } else {
          text(
            " Of course, Sir, I am your servant. Releasing me would however speed things up a bit. I can instruct your… our army and prepare it by boosting morale and train them properly. It's your decision. ",
          );
          if (s.npc.av11.status === 10) {
            text('I will return as your obedient wife once this is all over, I promise.');
          }
          text(' ');
        }
        text(' ');
      });
      html(
        '<br><br> Releasing Aria (NPC Menu&gt;Actions&gt;Dismiss) <strong>' +
          "after unlocking Rambler's Cliff</strong> will automatically add <strong>" +
          'Power Value (+3/day)</strong> and <strong>Fighters (+2/day)</strong>' +
          " to the Rebel Faction. You can fetch her at any time in Sewo's Bend (Roaming NPC Location).  <br>" +
          "<br> Note that staging Aria's escape costs <strong>1,500 Influence points</strong>! ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> <em>What is phase two, exactly?</em><br><br><strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.willpower >= 15) {
          text(
            " That is when we set things in motion. I'm gonna need your help with that too. And a sacrifice. Again, think of the rewards, ",
          );
          if (s.npc.av11.masterlove >= 75) {
            text('honey');
          } else {
            text('my friend');
          }
          text(
            "! I'll get back to you about that when we have enough men and firepower. It's better you don't know too many details. ",
          );
        } else {
          text(
            " Oh, that is when things are set in motion, Master. We'll need a ship, a trustworthy space pilot and a welcoming hangar bay up at The Mastersphere. I would probably need your help with that too. Let's discuss it when we have enough firepower. When we're ready.  ",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 45) {
    text(' ');
    if (s.adpos === 0) {
      text(
        " Rambler's cliff is a derelict frontier's' outpost, clinging to a moss-covered outcrop overlooking a water-infested valley that reaches all the way down to The Red River. There's also a group of fisherman's huts close to the water. ",
      );
      if (s.quest_aria >= 9 && s.quest_aria <= 70) {
        html(
          '<br><br>' +
            ' Aria has pointed out one of the wooden houses that belongs to a group of rebel-aligned fighters. ',
        );
        if (s.quest_aria === 9) {
          text('You can unlock the Rebel Faction if you have Aria assigned as a follower.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.missiontake = true;
      html(
        ' You enter a modest, 1.5-story cottage and immediately spot two younger men busy with stacking supplies on a shelf. <br>' +
          '<br> The men spin around and look at you with suspicious eyes before Aria breaks out: <br><br><em>' +
          "Ezra! It's me! What the hell are you doing here, so close to the front lines? How's the Icarus Squad? Why aren’t you at Omega Point?</em>" +
          '<br><br>' +
          ' The shorter of the two, who you remember from the prison break in Corazon, takes a step forward and gives Aria a quick embrace before responding: <br>' +
          '<br><em>' +
          "I'm really happy to see you, Captain. … Moons, I've been keeping myself busy. Everything's going, ehm, relatively well I suppose. … (Suspicious silence). Icarus has been informally disbanded now that our ranks are so thin. Omega Point is still fortified though and we have a working base in the catacombs underneath the radio tower. No need to worry. Anyway… what's the plan?</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text(', here ');
        if (s.npc.av11.willpower <= 14) {
          text(' - my Master');
        } else {
          text(' - a friend of ours');
        }
        text(
          ", has agreed to help us with supplies. I believe we're ready for phase one. Getting the ship back above water.",
        );
      });
      html('<br><br> Ezra gives you a long, scrutinized look and responds: <br><br>');
      el('em', {}, () => {
        text("That's… good to hear. Ehm, ");
        if (s.chance >= 1) {
          text(
            '(whispering) you think we can trust this guy? I mean, we all know about his past. His dealings with Kymanto.',
          );
        } else {
          el('div', { class: 'red' }, () => {
            text('Failed Listen Roll (Dice: ');
            show(s.skillroll, '$skillroll');
            text(', Result: ');
            show(s.chance, '$chance');
            text(')!');
          });
          text(' (Incoherent whispers)');
        }
      });
      html('<br><br><strong>Aria:</strong> ');
      el('em', {}, () => {
        text("I see no reason why we can't. Anyway. It's decided. … ");
        show(s.pcFirstName, '$pcFirstName');
        text(
          ", known as \"the friendly manor lord\", will drop by supplies, cash and weaponry here at Rambler's Cliff. It's your task to bring those supplies back to Omega Point. When we have enough, we'll move our forces forward. That's all the details I'll share for now.",
        );
      });
      html(
        '<br><br><strong>Ezra:</strong> <em>' +
          "At your service, Captain (strange smile). I believe it would be wise to have a direct line of communication somehow. We can't use the old radios but… maybe I can come by the city sometimes and check how things are. That sounds good?</em>" +
          '<br><br><strong>Aria:</strong> <em>' +
          "No. We can't risk that. We work like independent cells. Remember? I'll send word when phase two begins.</em>" +
          '<br><br><strong>Ezra:</strong> ',
      );
      el('em', {}, () => {
        text("Got it (fake smile). And you're sure you're safe with this ");
        if (s.masterage >= 40) {
          text('old');
        }
        text(' guy here?');
      });
      html('<br><br><strong>Aria:</strong> ');
      el('em', {}, () => {
        if (s.npc.av11.willpower <= 14) {
          text('I actually feel very safe with Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. He is taking care of me.');
        } else {
          text('Stop it. I can take care of myself. ');
        }
        text(
          " You know your orders. And I don't want you here, Ezra. You're too close to the city. Get back to Omega Point ASAP.",
        );
      });
      html('<br><br><strong>Journal updated!</strong> ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 46) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You ask Aria to meet you in the office, making sure the door is securely locked before speaking: <br>' +
          '<br><em>' +
          'Okay, Aria. Or should I call you "The Swallow"? (grin). You\'ve hinted we\'re ready for phase two. Give me the details. We have to move fast.</em>' +
          '<br><br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.willpower >= 15) {
          text(' ');
          if (s.npc.av11.likesadist >= 50) {
            text(
              '(Laughter) Yeah, you can call me whatever you want, Sir. At least we both know I can swallow (wink).',
            );
          } else {
            text('Yes. That is correct. We have to start preparations. ');
            if (s.npc.av11.likesadist <= 39 && s.npc.av11.willpower >= 15) {
              text('And please spare me the sexual undertones. Got it?');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (s.npc.av11.likesadist >= 50) {
            text(
              "That is a fitting name, Master. Because we all know I'm good at doing both things (submissive wink).",
            );
          } else {
            text('I am your humble servant. You can call me whatever you want, Master.');
          }
          text(' ');
        }
        html(
          '<br><br>' +
            " Okay. So. Phase two. I'll get right to the point. We need to secure three things and we <strong>" +
            'need</strong>' +
            " your help doing that. The Freedom Alliance have already set themselves in motion. I've sent out several teams of scouts that'll secure entry points to the city once we're ready to launch an attack against The Palace and The Mastersphere. <br>" +
            '<br>' +
            " Yes. We're going all the way. With proper numbers this time. My first assault failed because we were only a couple of dozens of soldiers. Securing The Palace and our own ship give us enough grounds to launch a proper assault. <br>" +
            '<br>' +
            " And about that ship. We need a spacecraft that can carry at least two platoons to The Mastersphere. A simple shuttle won't do it.  <br>" +
            '<br>' +
            " We have to secure the ICS Zephyr. Maybe you've heard of it? Underneath The Palace lies an old space corvette that was once used as an expedition ship between Raana, Raana-2 and the derelict stargate. It hasn't launched in decades but it's still functional enough to take an army up to The Mastersphere. All thanks to the magical, everlasting Durasteel. The Freedom Alliance have an engineer contact inside the bunker who's updated us about the state of ICS Zephyr and secured enough fuel to take us to USS Seneca. <br>" +
            '<br>' +
            " The launch codes required to fly this ship is hidden in a bunker underneath The Palace district. Our engineer contact doesn't have direct access to this bunker but he's given me a rather good map that shows the vault holding the launch codes. He also provided me with a code for the LARGE access door, \"Door 33\", inside the bunker. The code is 1-9-8-6. Write that down. It should be updated. He doesn't have the code for the palace access door, however, so you need to hack it or figure it out somehow. DO NOT ENTER the gardens without carrying a decent <strong>" +
            'hand-held computer.</strong> I think you can buy those at The General Store in Redhaven. <br><br>' +
            ' A person with enough influence, like yourself',
        );
        if (s.npc.av11.willpower >= 15) {
        } else {
          text(', Master');
        }
        html(
          ", needs to sneak into the bunker through an access tunnel and grab those codes. They have to be taken without anyone noticing. If you're caught, or if you have to shoot your way out of there, everything is lost. They'll know something's up and move, or even destroy, the stuff we need to start up ICS Zephyr.  <br>" +
            '<br>' +
            " The tunnel is inside The Republic Palace, at the end of the hidden gardens. You'll see it on the map here. Sneak through the palace out into the gardens and find your way to the door from there. <br>" +
            '<br>   We also need a pilot. ',
        );
        if (s.quest_skye >= 3) {
          text(
            "I believe she's already among us. Lt. Milou Skye. I'll let her fill in all the details but you should go talk to her. Try to convince the Lieutenant that supporting us would be in everyone's best interest.",
          );
        } else {
          text(
            'I happen to know a, ehm, "contact" that fits the bill perfectly. Lt. Milou Skye. She\'s a shuttle operator, taking various scumbags between The Mastersphere and Raana. Talk to her, befriend her and make her part of our household. We really need her on our side to accomplish this.',
          );
        }
        html(
          '<br><br>' +
            " In order to let our captain fly our newly acquired vessel into the hangar bay of the USS Seneca, we need to hack the hangar terminal by synching it with the launch codes of the ICS Zephyr. I have the location of that terminal. I'll draw you a second map that you can memorize.  <br>" +
            '<br>' +
            " You can do these missions in any order but you'll need the launch codes before hacking the terminal. And take your time. There's no imminent hurry even if we should start our attack within a couple of months' time.  ",
        );
      });
      text(' ');
      if (s.quest_aria2 === undefined) {
        if (s.effect === true) {
          text(' ');
          audio('missiontake', 'volume', 0.8, 'play');
          text(' ');
        }
        html(
          '<br><br><strong>TASK ADDED:</strong> Secure ICS Zephyr launch codes.<br><strong>TASK ADDED:</strong>' +
            ' Befriend Lt. Milou Skye (Affection Amiable+).<br><strong>TASK ADDED:</strong>' +
            " Hack The Mastersphere's hangar terminal.<br><br><br><center><strong>JOURNAL UPDATED!</strong>" +
            '</center><br><br>',
        );
        s.quest_aria2 = 0;
        s.quest_aria3 = 0;
        s.quest_aria4 = 0;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 47) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You decide to bring Lt. Skye to your office and ask her about joining Aria's rebellion. Again. <br>" +
          '<br><strong>You:</strong> <em>Welcome, Lieutenant.</em><br><br>' +
          ' Milou looks a bit confused, especially after you lock the door behind her. <br><br><strong>' +
          'Milou:</strong> <em>' +
          "What's this? You're gonna give me a spanking or something? Have I been a bad girl?</em><br><br>" +
          '<strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av40.likesadist >= 40) {
          text("(Laughter) We both know you'd like that but sorry, no, not this time.");
        } else {
          text("Nah. I like it when you're a bad girl. I'd never punish you for that (smile).");
        }
        html(
          "  Anyway. I'll get right to the point. There's a storm coming and I'm offering you a place onboard the ark that'll pass through it. Right now, a legion of rebels is gathering outside the city, ready to strike against the despots of The Mastersphere, paving the way for a new and prosperous age on Raana. <br>" +
            '<br>' +
            " Not only am I offering you a chance to be on the right side, you could also become a part of Ikaanos' new history. There's a ship, a space corvette, underneath the… ",
        );
      });
      html('<br><br> Lt. Skye interrupts you with a loud chuckle and says: <br><br>');
      el('em', {}, () => {
        html(
          "Yeah. The ICS Zephyr. And you want me to fly the rebels up to USS Seneca in it? (Laughter) Is that why you've taken me out for dinners and invited me for all those parties? I've been a pawn in your political schemes?  <br>" +
            '<br>' +
            " Well, you fooled me. I thought you were just like all the other horny, money-grabbing warlords down here. I'm impressed. I'll do it, for the sake of Ikaanos. ",
        );
        if (s.npc.av40.willpower >= 10) {
          text('Under one condition.');
          s.skyecash = 1000;
        } else {
          text(' ');
          t.skyleave = true;
          text(" And because you're my Master.");
        }
        text('  ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Sure, whatever you want.</em><br><br><strong>Milou:</strong> <em>' +
          "After we're done, I really wanna feel like I'm an immortal, historical figure. I want to bathe in luxury. Give me a salary of $1,000 per day, and I'll act like a heroic space pilot from a science fiction movie all the way up until Aria is crowned Chancellor. </em>",
      );
      t.skyleave = true;
      html(
        '<br><br><strong>You:</strong> <em>That could… probably be arranged.</em><br><br><strong>' +
          "Milou:</strong> <em>Great. And you're gonna be really sorry if you're not true to your words.</em> ",
      );
    }
    text(' ');
    if (t.skyleave === true) {
      html('<br><br>');
      if (s.effect === true) {
        text(' ');
        audio('complete', 'volume', 0.8, 'play');
        text(' ');
      }
      html('<div class="blink_me green">TASK COMPLETED!</div>');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 48) {
    text(' ');
    if (s.ariasus === undefined) {
      s.ariasus = 0;
    }
    text(' ');
    include('DiceRolls');
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.crew >= 1) {
        text('After saying goodbye to your follower');
        if (s.crew >= 2) {
          text('s');
        }
        text(', as this is a one-man mission, you');
      } else {
        text('You');
      }
      html(
        ' sneak past a large aquarium holding a myriad of exotic fish and enter a corridor that leads out into the great palace gardens. <br>' +
          '<br>' +
          " Unfortunately, these corridors are constantly patrolled by two pistol-armed guards, who're currently coming up toward your direction. Visitors with low Palace Rating or insufficient Influence are not supposed to be in the north wing. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 40;
      text(' ');
      if (s.palcred >= 1000) {
        s.chance += 20;
      }
      text(' ');
      if (s.palcred >= 2000) {
        s.chance += 20;
      }
      text(' ');
      if (s.credit >= 100000) {
        s.chance += 20;
      }
      text(' ');
      if (s.credit >= 250000) {
        s.chance += 20;
      }
      text(' ');
      t.mani = true;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>You:</strong> <em>' +
            'Hey, guys. Hot day, isn’t it? Tell Commander Molker I said hi.</em><br><br>' +
            " The two guards are taken by surprise and you're able to seize command with your calm, but still dominating, aura. <br>" +
            '<br><strong>Guard:</strong> <em>Ehm, will do, Sir. Will do.</em><br><br>' +
            " You're able to continue without arousing any suspicion.  ",
        );
      } else {
        text(' ');
        include('Fail');
        html(
          "<br><br> You're unsuccessful in your attempt to persuade the guards. <br><br><strong>You:</strong>" +
            ' <em>' +
            'Oh. Hello. I was just… passing through. Got some… things to attend to. With this portable computer here.</em>' +
            '<br><br><strong>Guard:</strong> ',
        );
        el('em', {}, () => {
          text('What? Why? This place is off-limits. ');
          if (s.credit >= 100000) {
            text('I know who you are, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(" but that's not enough. This time.");
          }
          text(' Return the way you came.');
        });
        html('<br><br> Your <strong>Influence (-500)</strong> has decreased! ');
        s.credit -= 500;
        text(' ');
        t.le = true;
        text(' ');
        if (s.credit <= 99999) {
          html('<br><br><strong>Suspicious activity effect (+1)!</strong> ');
          s.ariasus += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 20;
      text(' ');
      if (s.crew >= 3) {
        s.chance -= 20;
      }
      html(' You sneak into a narrow alcove and try to hide while the guards pass. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " The guards fail to notice you hiding in the shadows. You're able to continue through the corridor. <br>" +
            '<br> Your <strong>Stealth skill (+2)</strong> has increased! ',
        );
        s.masterstealth += 2;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' One of the guards notice you as you hug one of the brick pillars. He looks at you with a suspicious gaze: <br>' +
            '<br><strong>Guard:</strong> <em>Excuse me? What are you doing here?</em><br><br><strong>' +
            'You:</strong> <em>' +
            "Oh, ehm, I was just… trotting around. Thought I saw something. I'll be on my way, outside.</em><br>" +
            '<br> Your <strong>Influence (-500)</strong> has decreased! ',
        );
        s.credit -= 500;
        t.le = true;
        html('<br><br><strong>Suspicious activity effect (+2)!</strong> ');
        s.ariasus += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        html(
          ' You enter the great palace gardens – home to a myriad of exotic plants, trees and bushes, circling one large and several smaller water-filled ponds. <br>' +
            '<br> You also spot a strange-looking statue in a stone alcove a few yards away.  ',
        );
      }
      text(' ');
      if (s.adpos2 >= 1) {
        text(' ');
        if (s.adpos2 === 1) {
          text(' ');
          addmins(6);
          text(' ');
          s.daycount += 1;
          html(
            " It's indeed strange-looking, unlike anything you've seen before, cradled like a valuable artifact in a secluded area of the gardens. The statue measures about 4 feet in height, making it impossible to carry unless you have a cart. <br>" +
              '<br> Odd writings cover large areas of the statue, especially on an old plaque on its backside. <br>' +
              '<br>',
          );
          if (s.quest_bro >= 15 || s.occult >= 10) {
            text(
              " The writings, or whatever you should call it, look oddly familiar somehow, even if there's no human language that that resemble them. ",
            );
            if (s.quest_bro >= 15) {
              text("Isn't these the same type of hieroglyphs that Stacey McClung recently translated?");
            }
            text(
              "You could give the statue a more thorough look if you're willing to risk increasing the palace guard's suspicion levels.  ",
            );
          } else {
            text(" You're unable to deduce what they mean. ");
          }
          text(' ');
        }
        text(' ');
        if (s.adpos2 === 2) {
          text(' ');
          addmins(12);
          text(' ');
          s.daycount += 2;
          html(
            ' You decide to spend some time studying and copying the texts for later use. <br><br> Your <strong>' +
              'Occult (+1)</strong> skill has increased! ',
          );
          s.occult += 1;
          text(' ');
          s.chance = s.masterstealth;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          t.stealth = true;
          text(' ');
          if (s.chance <= 0) {
            html('<br><br>');
            include('Fail');
            html(
              '<br><br>' +
                ' Your skulking behavior has negatively affected the mission. You should tread more carefully! <br>' +
                '<br><strong>Suspicious activity effect (+1)!</strong> ',
            );
            s.ariasus += 1;
            text(' ');
          }
          s.take = 1;
          html('<br><br><strong>Palace hieroglyphs added to Inventory!</strong> ');
          s.quest_rpal = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 4) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          " You leave the statue behind and make your way through the lush gardens of the inner palace. It's eerily quiet here, except for an occasional splashing sound coming from one of the Hakusan-inspired fish ponds. <br>" +
            '<br>' +
            " Suddenly, the silence is broken by the laughter of a young woman who's sitting in a patio section together with what appears to be a female acquaintance. There's also a male valet or guard standing close by. ",
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 60;
        text(' ');
        if (s.palcred >= 1000) {
          s.chance += 20;
        }
        text(' ');
        if (s.palcred >= 2000) {
          s.chance += 20;
        }
        text(' ');
        if (s.credit >= 100000) {
          s.chance += 20;
        }
        text(' ');
        if (s.credit >= 250000) {
          s.chance += 20;
        }
        html(
          " You're able to catch strains of what the two women are talking about as you make your way through the dense groves of exotic bushes and flowers. <br>" +
            '<br><strong>African woman:</strong> <em>' +
            "You won't be disappointed, Miss Adler, I'll arrange everything with my husband and make sure the boat is r…</em>" +
            '<br><br>' +
            " The African woman is interrupted by the male valet as he takes a series of quick steps and places himself next to the Caucasian girl. It's obvious that the guard, or whatever he is, has spotted you. The Caucasian girl greets you with an irritated smile as you walk forward: <br>" +
            "<br><em>We ordered wine. I don't see a bottle in your hands.</em><br><br><strong>" +
            'Male valet:</strong> <em>' +
            'Miss Adler, this man is not a servant of the palace (suspicious stare).</em><br><br><strong>' +
            'Miss Adler:</strong> ',
        );
        el('em', {}, () => {
          if (s.credit >= 100000) {
            text('I think I know you. ');
            show(s.mctitle, '$mctitle');
            text(', right? Your deeds have not gone unheard of inside these walls.');
          } else {
            text('Then who the hell are you? Stepping right into a business meeting like this.');
          }
        });
        html('<br><br>');
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.credit >= 100000) {
            text(
              "I'm happy to hear that, Miss Adler (smile). I'm just on a quick errand and thought it would be polite to greet one of the gilded ones while passing through. I hope I didn’t interrupt anything?",
            );
          } else {
            text("I'm Mr. ");
            show(s.pcLastName, '$pcLastName');
            html(
              ". I'm here on an errand. I just thought it would be extremely impolitely not to greet one of the <strong>" +
                'gilded ones</strong>' +
                ' while passing through. My apologies. I hope I didn’t interrupt anything important.',
            );
          }
          text(' ');
        });
        t.charm = true;
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' Your good manners seem to have impressed Miss Adler, who responds back after standing up: <br><br>' +
              '<strong>Miss Adler:</strong> ',
          );
          el('em', {}, () => {
            text("Oh, nothing that can't be done later, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text(
              ". I'm taking care of some of my father's business. Rebuilding connections with the tribali… I mean Davidians in the north (smile). I was about to go for a warm bath anyway. I hope your errands, and your stay here will be pleasant.",
            );
          });
          html("<br><br> Arizona Adler's <strong>Affection (+2)</strong> toward you has increased! ");
          s.arizaff = 2;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              ' Miss Adler is not impressed by your blunt manners and responds back with an irritated glare: <br>' +
              '<br><em>' +
              "Actually, you did. I have a very important business meeting here. And we really need that wine so you've made me twice as disappointed.</em>" +
              '<br><br><strong>Male valet:</strong> <em>' +
              "Come here, Sir, let me escort you back to the public forum. I believe you've gotten yourself lost somehow. </em>" +
              '<br><br> Your <strong>Influence (-500)</strong> has decreased! ',
          );
          s.credit -= 500;
          html('<br><br><strong>Suspicious activity effect (+1)!</strong> ');
          s.ariasus += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 5) {
      html(
        " After navigating through a thick landscape of trees with the help of Aria's map, you reach a small tunnel leading up to a bunker-like security door that feels very misplaced next to the lush and medieval-inspired setting of the republic gardens. <br>" +
          "<br> There's a hidden security panel in one of the thick lattices. ",
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text('  ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 2 && s.string2 === 2 && s.string3 === 9 && s.string4 === 0) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(
        " You enter a massive concrete tunnel that burrows its way into the walls surrounding The Palace district. It's pre-Severance – no doubt about it, illuminated by century-old nanite-lamps and branded by the Akron-affiliated corporations that built these walls back in the 2230s. ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        " You continue walking through the old corridor. While it's burrowing like a sewer tunnel, the outline is built in a rectangular fashion, spiraling downward toward an unknown depth. <br>" +
          "<br> After a couple of minutes, you pass a lonely steel door that doesn't seem locked.  ",
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        " You're standing inside a surprisingly large office room with X-LED screens, computer interphases and two ancient server modules. It's hard to see if it's still in use. <br>" +
          '<br> There are some interesting circuit-boards and other high-tech stuff lying on a nearby bench. ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints += 1;
      }
      html(
        ' You decide to take the equipment. <br><br><strong> x12 C-boards added to Inventory!<br>' +
          ' x5 Combat Tendstims added to Inventory!<br> x1 Handheld computer (I) added to Inventory! </strong> ',
      );
      s.cboards += 12;
      text(' ');
      s.ownstima += 5;
      text(' ');
      s.ownhandcomp1 += 1;
      text(' ');
      s.take = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        ' You continue through the tunnel, which takes another steep decent through a stairwell that abruptly ends – blocking any further access with a massive security gate brandishing a key panel on the left side. The numbered "33" sign above tells you this really must be the access door that leads into the hangar. <br>' +
          '<br> Its greyish hue also tells you that this is a <em>solid</em>' +
          ' DuraSteel door. Not even a 23rd century tank would be able to open this portal. ',
      );
    }
    text(' ');
    if (s.adpos === 12) {
      text(' ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 1 && s.string2 === 9 && s.string3 === 8 && s.string4 === 6) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 13) {
      html(
        " You step through the old security door and enter an unimaginably large underground chamber with a size that's hard to grasp – even for an experienced man like yourself. <br>" +
          '<br>' +
          " What's even more mind-bending is the huge vessel that dominates its center – a starship, measuring at least 300 feet, illuminated by bright nanite-lamps, looking surprisingly intact. This must be the fabled ICS Zephyr. <br>" +
          '<br>' +
          " There's a metal bridge leading over to some form of control room just ten yards to your left. The engineer's map has been very exact so far. <br>" +
          '<br>' +
          " You spot at least three persons, either engineers, guards or workers, walking around on the platform below, dwarfed by the massive spacecraft they're obviously here to service. ",
      );
      s.music = 20;
      text(' ');
      s.break = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 14) {
      text(' ');
      if (s.adpos3 !== 1 && s.adpos2 !== 1) {
        text(
          ' You make your way over a metal bridge and enter the hangar control room that should, according to your engineer contact, hold the launch codes for ICS Zephyr. ',
        );
        if (s.tech <= 39) {
          html(
            '<br><br>' +
              ' Unfortunately, your Science skill is too low to make a hasty extraction. This is going to take some time. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1 && s.action11b !== true) {
        html('<strong>x88 Energy cells added to Inventory!</strong> ');
        s.aenergy += 88;
        s.action11b = true;
        t.noco = true;
        s.take = 1;
      }
      text(' ');
      if (s.adpos2 === 1 && t.noco !== true) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        html(
          ' <strong>Launch codes extracted (D-5659-ALPHA-SWG-45-5611)!</strong><br><br><strong>' +
            'Journal updated!</strong> ',
        );
        if (s.tech <= 39) {
          text(' ');
          addmins(18);
          s.daycount += 3;
          html("<br><br> You've lost <strong>5 Stamina Points!</strong>");
          s.stampoints -= 5;
          html('<br><br><strong>Suspicious activity effect (+1)!</strong> ');
          s.ariasus += 1;
          text(' ');
        }
        text(' ');
        s.quest_aria2 = 2;
        text(' ');
        s.goodhack = true;
        text(' ');
        t.comshow = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 15) {
      text(' ');
    }
    text(' ');
    if (s.adpos === 16) {
      text(' ');
      if (s.adpos3 === 0) {
        html(
          " You've returned through the desolate tunnel and make your way through the gardens back to the corridor that leads out from the closed section of the palace. <br>" +
            '<br> Suddenly, you spot one of the male valets. You have to hide! ',
        );
        if (s.weatherroll <= 3) {
          html('<br><br><strong>Bad weather bonus added (Stealth: +15)!</strong> ');
        }
        text(' ');
      } else {
        text(' ');
        t.stealth = true;
        text(' ');
        s.chance = s.masterstealth;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 5;
        text(' ');
        if (s.weatherroll <= 3) {
          s.chance += 15;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' You find a perfect hiding spot behind a large plant. The valet passes without noticing the intruder. ',
          );
          t.stgood = true;
          html('<br><br> Your <strong>Stealth skill (+1)</strong> has increased! ');
          s.masterstealth += 1;
          text(' ');
          s.adpos = 18;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You make a half-hearted attempt at hiding but the valet spots the intruder and corners you in one of the sitting alcoves close to the door you've just exited. <br>" +
              '<br><strong>You:</strong> ',
          );
          el('em', {}, () => {
            text('Can I help you, Sir? ');
            if (s.palcred < 1000 && s.credit <= 99999) {
              text("You're not allowed to be here.");
            }
          });
          text('  ');
          s.action10 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 17) {
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 30;
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        if (s.credit >= 100000) {
          s.chance += 40;
        }
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text("I'm looking for Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(
            ". My brother. He was supposed to deliver a package to a… Mr. Smith a couple of weeks ago but he went missing so I'm just trying to tie any loose ends to this mystery.",
          );
        });
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(' ');
        if (s.tech >= 100 || s.aca >= 100) {
          s.chance += 40;
        }
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(
            "Oh, beg your pardon, Sir. I'm here for the seminar but I've gotten lost. Obviously from being way too fascinated of these fine gardens (chuckle). I'm Professor ",
          );
          show(s.pcLastName, '$pcLastName');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        text(' ');
        if (s.mctraitparty >= 50) {
          s.chance += 20;
        } else {
          s.chance -= 20;
        }
        html(" <strong>You:</strong> <em>Ehh. Dude, why the offy face? I'm here for the party. Where is it?</em> ");
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your words seem to have convinced the man, who responds: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.adpos2 === 1) {
            text(' ');
            if (s.credit >= 100000) {
              text('Ah. ');
              show(s.mctitle, '$mctitle');
              text(
                ". Of Redhaven? That does ring a bell. No, unfortunately, there's no man with that name here. You can ask out in the public forums if you haven’t done that already.",
              );
            } else {
              text(
                "Ehm, no, there's no man with that name here, Sir. At least not to my knowledge. Ask in the public forums.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.adpos2 === 2) {
            text(
              "Seminar? It's not for another three days, Professor. You've mistaken the date. Return on Thursday instead.",
            );
          }
          text(' ');
          if (s.adpos2 === 3) {
            text(
              "Party? What party? Oh, the Trencella feast? It's tomorrow, my Lord. You'll have to return in roughly 24 hours. ",
            );
          }
          text(' ');
        });
        html(
          "<br><br><strong>You:</strong> <em>Alright, thanks! I'll do that. Good day, Sir.</em><br><br>" +
            " You're able to continue without raising any suspicion.  ",
        );
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' Your words are not enough to convince the guard who responds with a suspicious tone in his voice: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.adpos2 === 1) {
            text(
              'Brother? What on Raana would your brother do here, in the gardens? Leave this property right now, Sir.',
            );
          }
          text(' ');
          if (s.adpos2 === 2) {
            text(
              "Seminar? Hmm, that's not in another three days. A man of your status should know that. I have to ask you to leave, Sir, immediately. ",
            );
          }
          text(' ');
          if (s.adpos2 === 3) {
            text("Ha. Get out of this building immediately, it's off-limits for rats like you.");
          }
          text(' ');
        });
        html(
          "<br><br><strong>You:</strong> <em>Yeah, yeah, never mind. I'll go.</em><br><br><strong>" +
            "Suspicious activity effect (+1)!</strong><br><br> You've lost <strong>1,000 Influence</strong>! ",
        );
        s.credit -= 1000;
        text(' ');
        s.ariasus += 1;
        text(' ');
      }
      text(' ');
      s.adpos = 18;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 49) {
    text(' ');
    if (s.ariasus === undefined) {
      s.ariasus = 0;
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        " You've reached the end of Deck II, a heavily-guarded section with access to an ion cannon battery and the hangar controls.  <br>" +
          '<br>' +
          " The hangar control room is located just a few yards away, according to Aria's map, but the diligent eyes of two veteran soldiers would immediately thwart any attempts at breaking in unless you were one of USS Seneca's master engineers. <br>" +
          '<br> You need to distract the guards somehow. ',
      );
      if (t.skyehere === true) {
        html("<br><br><strong>Lt. Milou:</strong> <em>That's Petrelli and Reingard. Let me talk to them.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text('  ');
      include('DiceRolls');
      text(' ');
      if (s.adpos2 === 1) {
        text('  ');
        t.mani = true;
        text(' ');
        s.chance = s.manipulate;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 40;
        text(' ');
        t.ran = random(1, 3);
        html(
          " You approach the two veteran soldiers guarding the upper deck's airlift tunnel.  <br><br><strong>" +
            'You:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "Oh. I'm so glad I found you. There's a guy further down the corridor, he's looking very agitated, carrying a rifle. Heading toward the rec rooms!",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Soldiers! Finally. There's a brawl going down in the Rec rooms, and there are no guards present. You need to hurry. Lord (mumbling syllables) some-son is one of them!",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Ehm. Guys. There's smoke further down the corridor. I think something important's burning. You better hurry! I'm just a guest. I dunno the security details around here.",
            );
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br> Your words are convincing enough to affect the two soldiers. <br><br><strong>' +
              "Guard 1:</strong> <em>Crap. Okay, thanks, citizen. We'll go check it out.</em><br><br>" +
              ' The guards leave this section unattended and you can move toward the door without risk getting shot. ',
          );
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              ' The guards are very doubtful about your alarming words. One of them sends out a message through an ancient, high-tech intercom, and gets a response in return that makes them even more suspicious. <br>' +
              '<br><strong>Guard 1:</strong> <em>' +
              "Have you been drinking? What's your name? Get outta here. This place is off-limits.</em><br><br>" +
              '<strong>Suspicious activity effect (+1)!</strong> ',
          );
          s.ariasus += 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 2) {
        text('  ');
        t.tech = true;
        text(' ');
        s.chance = s.tech;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 40;
        html(
          " You move away from the view of the two guards and start manipulating a control panel, hoping it'll make a sound or start acting weird enough for the soldiers to be distracted. <br>" +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' Suddenly, after crossing a few cables and activating a circuit board, a booming, electronic alarm goes off across the deck – signaling that The Mastersphere is under attack. <br>' +
              '<br>' +
              ' You hide in a large alcove as the two guards run down the corridor, leaving the access door unattended. ',
          );
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You're unable to manipulate the control panel and have to hastily put down your gear when a science worker passes by, looking at you with a suspicious glare. <br>" +
              '<br><strong>Suspicious activity effect (+1)!</strong> ',
          );
          s.ariasus += 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 3) {
        text('  ');
        t.stealth = true;
        text(' ');
        s.chance = s.masterstealth;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 10;
        html(
          ' You move into one of the alcoves further down the corridor, while hiding in the shadows, and use a bullet casing and some plastic materials to start a fire behind one of the removable panels. <br>' +
            '<br><strong>1 unit of Merchandise removed from Inventory!</strong>',
        );
        s.swag -= 1;
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' You succeed in your endeavor, causing a blazing fire to erupt while moving away, out of sight, like a pureblooded rogue. The toxic, yellowish smoke quickly fills the alcove, making the guards to move hastily towards the direction of the fire. <br>' +
              '<br> You can now access the hangar control door without arousing attention from any nearby guards. ',
          );
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You're unable to get the fire going and have to terminate your attempt when one of the many high-ranking servants passing through this corridor sees you. <br>" +
              '<br><strong>Suspicious activity effect (+1)!</strong> ',
          );
          s.ariasus += 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 4) {
        text(' ');
        s.chance = 99;
        text(' ');
        t.event = true;
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " While you're hiding in a nearby alcove, Lt. Milou approaches the two guards with a confident smile on her face. You're able to overhear some of their conversation: <br>" +
            '<br><strong>Guard 1:</strong> <em>' +
            'Lieutenant. What are you doing back here? I thought you were a full-time dirt licker now? (laughter)</em>' +
            '<br><br><strong>Lt. Skye:</strong> <em>' +
            "Ensign. I'm officially still in active service. I can have you brigged for saying that.</em><br><br>" +
            ' The trio break out in laughter, again, and Lt. Milou positions herself in a way that forces the guards to move their line of sight away from the door.  <br>' +
            '<br> This offers you a perfect opportunity to advance toward the door. <br><br><strong>' +
            'Lt. Skye:</strong> <em>So, I heard Johanssen is back from med bay?</em> ',
        );
      }
      text('  ');
    }
    text('  ');
    if (s.adpos === 4) {
      text(" You're standing in front of a locked security door. ");
      if (t._budhere === true) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>Wow, dude. What's in here? Looks like the door to my crib. Haha!</em> ");
      }
      text(' ');
      if (t.genmerc !== undefined && t.budhere === true && t.genmerc !== 'Bud') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>(Whisper) Shut up, stupid!</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 5 && s.string2 === 5 && s.string3 === 4 && s.string4 === 4) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.metalstair = true;
      html(
        ' You enter the hangar control room of USS Seneca, which hits you with a wave of awe, even if your expectations were exceptionally high. The room is crammed with X-LED screens, high-end computers and nanite crystals used for accessing encrypted data. <br>' +
          '<br> The cleanliness and lack of <em>wear</em>' +
          " are also impressive factors as the room's magical aura wraps its tendrils of science fiction around you. <br>" +
          '<br>',
      );
      if (t.budhere === true) {
        html(' <strong>Bud:</strong> <em>DUDE. I wish my crib DID look like this.</em> ');
      } else if (t.lovhere === true) {
        html(' <strong>Lovisa:</strong> <em>Great Gods. This is… This is… marvelous.</em> ');
      } else if (t.rebhere === true) {
        html(" <strong>Rebecca:</strong> <em>I almost feel bad for raidin' this place. What a room.</em> ");
      } else if (t.aikohere === true) {
        html(' <strong>Aiko:</strong> <em>Sensei. This is "Habaru" – the belly of the beast. Walk carefully.</em> ');
      } else if (t.aydenhere === true) {
        html(' <strong>Ayden:</strong> <em>We got the USS Seneca at our fingertips.</em> ');
      } else if (t.spacehere === true) {
        html(
          ' <strong>Space Marine:</strong> <em>' +
            "Better press the right keys, Sir. We don't wanna get ourselves vented.</em> ",
        );
      } else {
        text(' ');
        if (t.genmerc !== undefined && t.genmerc !== 'Milou') {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>Fascinating. I'm impressed it's still working after so many centuries.</em> ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      s.goodhack = true;
      text(' ');
      for (t.tech of values(s.npc)) {
        text(' ');
        if (t.tech.state >= 1 && t.tech.health >= 5 && t.tech.traittech >= 51 && t.tech.dayblock === 999) {
          text(' ');
          t.techhere = true;
          text(' ');
        }
        text(' ');
      }
      html(' <strong>Remote access for (D-5659-ALPHA-SWG-45-5611) added!</strong> ');
      if (s.tech <= 79) {
        html('<br><br><strong>Insufficient Science skill (80+)!</strong> ');
        if (t.techhere !== true) {
          html(
            '<br><br>' +
              "You're successful but leave a digital trace that'll eventually be noticed by one of the technicians.",
          );
        }
        html('<br><br>');
        if (t.techhere === true) {
          text(
            ' At least one of your Followers has the Techie trait, however, making the data injection clean enough to avoid any suspicion.  ',
          );
        } else {
          html(' <strong>Suspicious activity effect (+1)!</strong> ');
          s.ariasus += 1;
          text(' ');
        }
        text(' ');
      }
      html('<br><br><strong>Task completed!</strong> ');
      s.quest_aria4 = 2;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 50) {
    text(' ');
    if (s.npc.av40.state === 1 && s.npc.av40.bondage <= 0) {
      t.skyehere = true;
    }
    text(' ');
    if (s.adpos === 0) {
      text(
        " You summon Aria into your office once again and tell her that you've completed all the things she tasked you to do. ",
      );
      if (t.skyehere === true) {
        text("You've also called on Lt. Skye as she's currently a part of your household. ");
      }
      html(
        '<br><br><em>' +
          "…codes installed and space pilot secured. So, let me know when you're ready to start phase three.</em>" +
          '<br><br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text("What you've done will echo in eternity. Thank you, ");
        if (s.npc.av11.status === 10) {
          text(
            'husband. I never knew I\'d be marrying the guy who bought me from that auction house so many months ago. And that the same guy would be the very key to completing my "spiritual mission". The Gods must be real. Right? (chuckle).',
          );
        } else {
          show(s.pcLastName, '$pcLastName');
          text('.');
        }
        html("<br><br> Anyway. While you've been away, I've had a meeting with Esra and the other captains of  ");
        if (s.npc.av11.willpower <= 14) {
          text(' your army, Sir. ');
        } else {
          text(' my army. I mean, of the rebel army.  ');
        }
        html(
          '<br><br>' +
            " They're ready to strike, five heavily-armed freedom squads. Their mission is to draw the attention away from The Palace, which means that we, yes, you and I, can launch an attack on Emerald City itself. It shouldn’t be more than one hundred space marines protecting the island – with an enough-powerful group, I know we can take them, and take the palace grounds. <br>" +
            '<br>' +
            " After killing or capturing the major, we'll secure ICS Zephyr and launch an immediate attack on USS Seneca, after two of the freedom squads have boarded our new starship. Our vessel should be able to access the hangar doors, enabling us to dock and move into The Mastersphere without any physical obstacles. <br>" +
            '<br>' +
            " We'll then be fighting The Black Guard on USS Seneca, moving our way toward the Upper Decks. There, we must kill the current Chancellor. Mordecai cannot live. Understood? I'll see to that myself. ",
        );
      });
      text(' ');
      if (t.skyehere === true) {
        html(
          '<br><br><strong>Lt. Skye:</strong> <em>' +
            'Kill the Chancellor? I thought you wanted him as your personal slave? Aria, you disappoint me.</em>' +
            '<br><br><strong>Aria:</strong> ',
        );
        el('em', {}, () => {
          if (s.npc.av11.willpower <= 14) {
            text('No. A slave cannot own slaves.');
          } else {
            text('A new chapter. A new beginning (wink).');
          }
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " <strong>You:</strong> <em>I'm ready! Let's do this!</em><br><br><strong>Aria:</strong> <em>" +
          "You've truly become a part of The Freedom Alliance (smile). Okay, your next task will be to gather a strong-enough group that'll accompany us; they must be highly affectionate and ready to sacrifice themselves.  <br>" +
          '<br>' +
          " When you're ready, and have equipped everyone, plus after packing a fucking large batch of ammo, stims and med kits, take us to Hamilton Square. I'll dispatch three runners when we leave Redhaven. They'll tell the freedom squads to start their attack. Once Em City has been emptied of the mobile Space Marines, we'll head over the bridge and launch an attack against the palace gates. <br>" +
          '<br>' +
          " Once we've secured the palace grounds, Lt. Skye joins us and spools up the ICS Zephyr. She can be part of our combat group but it's not necessary if you wanna pick other fighters. <br>" +
          "<br> Alright. Let's do this! </em> ",
      );
      if (t.skyehere === true) {
        html(
          '<br><br><strong>Lt. Skye:</strong> <em>' +
            "Man, I wish I had your devotion, guys (chuckle). I'll make myself ready. Don't include me unless you want to, I can skulk the grounds at The Arena in the meantime. </em>" +
            ' ',
        );
      }
      html(
        '<br><br><em><strong>' +
          'NOTE! Aria must be a part of your Follower group and all other Followers must have Affection Loving+ before launching the attack! <br>' +
          '<br> Lt. Milou Skye MUST ALSO be unassigned from all jobs and bonded states. </strong></em><br><br>' +
          '<br>',
      );
      s.missionstart = true;
      html('<div class="blink_me"> <strong>Journal updated!</strong> </div>');
      s.quest_aria = 13;
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " <strong>You:</strong> <em>What if I don't want to, or can, join the final assault?</em><br><br>" +
          '<strong>Aria:</strong> <em>' +
          "Ehm, well, I know I can't demand that, of course. I'll call on the Icarus squad. They can help me.</em>" +
          '<br><br><strong><em>' +
          "NOTE! The assault against Emerald City requires a full squad with decent combat builds, DuraPlate armor and at least three coilguns. If you choose not to participate, this quest ends and Aria's attack is resolved through a political event chain. You can still interact with Aria afterward, <strong>" +
          "if</strong> she's not killed during the assault.</em></strong> ",
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('This fight is not for me. ');
        if (s.ranged <= 69) {
          text("I'm not a warrior. Sorry, but I decline.");
        } else {
          text(
            "I like being in the background, not leading troops in the front lines. I'm sorry but I have to decline.",
          );
        }
      });
      html(
        '<br><br><strong>Aria:</strong> <em>' +
          "Alright, it's a shame but I understand and respect that. Dismiss me from your household and I'll start the attack with the Icarus Squad. You and I will talk again once I've taken the palace and secured USS Seneca. May all the Gods be with us.</em>" +
          ' ',
      );
      if (t.skyehere === true) {
        html('<br><br><strong>Lt. Skye:</strong> ');
        el('em', {}, () => {
          text("Bummer. I'll still join, of course. ");
          show(s.pcLastName, '$pcLastName');
          text(" promised me a reward and that's something I intend to cash in.");
        });
        text(' ');
      }
      html('<br><br><br>');
      include('MissionComp');
      text(' ');
      s.quest_aria = 77;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 51) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You inquire about purchasing Valerie Borsow from Mr. Furry. After inviting you to his backstage office, the tavern keeper gives you a wide smile and says: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text(' Everything has its price. You know that, ');
        show(s.mctitle, '$mctitle');
        if (s.credit <= 200) {
          text(", even if you're a punk unworthy of even having this conversation with someone like me. Anyway");
        }
        html(
          ". Miss Borsow here is a great eye-catcher and a fine customer honeypot. Okay, she's not the brightest girl around but she has the soul of a true starlet. <br>" +
            '<br>' +
            " I can find and train a new piece of ass for $15,000. That's my price. Miss Borsow isn't getting any younger so I might as well upgrade my stage base. I've been thinking about that lately. BUT this deal also comes with one condition. If you dismiss her or wanna get rid o' her, Valerie returns to me, for free. Deal? ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " <strong>You:</strong> <em>Deal. Here's the gold, Mr. Furry.</em><br><br>" +
          ' Mr. Furry summons Valerie Borsow into his chambers and takes one good look at her before saying: <br>' +
          '<br><strong>Furry:</strong> ',
      );
      el('em', {}, () => {
        text("Nice doin' business with you, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(
          ". Valerie here's ready in five minutes. You can pick her up at the tavern dorms any time. She'll be continuing her work for me until you wanna complete the transfer. There's absolutely no rush (grin).",
        );
      });
      html(
        '<br><br> Mr. Furry then turns toward Valerie and says: <br><br><em>' +
          " Meet your new Master, Valerie. I know this comes abruptly but it's strictly business. I, ehm, received an offer I couldn’t refuse. Nothing personal, doll.</em>" +
          '<br><br> The girl looks at you with a forced smile and says: <br><br><em>' +
          "Greetings, Master. (long pause) Let me just get my things and I'll be ready.</em><br><br>" +
          " You're stunned by her exceptional voice – it's beautiful, almost drone-like, with undertones that could easily capture the entire grand opera in Emerald City.  <br>" +
          '<br><br><div class="blink_me"> <center> <strong>NEW ROAMING NPC LOCATION!<br>' +
          " (Furry's Tavern) </strong> </center> </div>",
      );
      s.quest_valerie = 3;
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 52) {
    html(' <strong>You:</strong> ');
    el('em', {}, () => {
      text('Let me take a look at those tattoos, Valerie. ');
      if (s.npc.av41.wear !== 'naked') {
        text('Undress. I need you to be completely naked so I don’t miss anything.');
      } else {
        text('Just spin around and stretch those arms up so I can see everything.');
      }
    });
    html(
      '<br><br><strong>Valerie:</strong> <em>' +
        "It's those odd writings on the left side of my back. I dunno what they mean.</em> ",
    );
    if (s.quest_valerie === 4) {
      html('<br><br><br><div class="blink_me"><center><strong>Journal updated!</strong></center></div>');
      s.quest_valerie = 5;
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 53) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in front of an old sanctuary, shunned by locals that believe disturbing it will rouse the anger of the old gods. <br>" +
          '<br>' +
          ' This landmark has been here for centuries, believed by Academists to be an early Second Wave mausoleum – raised by an obscure group of spiritualists who later disappeared. <br>' +
          '<br> There are some Latin-English writings on top of the narrow passageway:  <br><br>' +
          '<div class="written center">' +
          'The betrayal of a leader, cursing our righteous path, shall with forgiveness be absolved.</div>',
      );
      if (s.quest_valerie === 6) {
        html(
          '<br><br><strong>Valerie:</strong> <em>' +
            "Ah. I remember now. We used to pray at this place – Lord Vuccari said it belonged to his spiritual grandmaster and that he's residing in here, behind the door, waiting until the right time to come back. Vuccari was usually drunk or high on mushrooms when talking about Grandmaster Aaltor, but I recollect some stories about him. Nothing that makes any sense, though. <br>" +
            "<br> There's supposed to be a secret lever somewhere. I know Lord Vuccari's been inside. </em> ",
        );
        s.borsowprowler = 1;
        text(' ');
        s.quest_valerie = 7;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.int = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      if (s.weatherroll <= 2 || s.weatherroll >= 8) {
        s.chance -= 30;
      }
      text(' ');
      s.chance -= 20;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' You search for a way to open the stone door standing in the way between you and the mysteries inside. <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' Ah! You find something, with a little help from Miss Borsow; a rust-covered lever behind a thick patch of dungah moss.  <br>' +
            '<br><strong>Journal updated!</strong> ',
        );
        s.quest_valerie = 8;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br> You fail to find anything after a thorough 5-minute search. ');
        s.stampoints -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.manhole = true;
      html(
        ' The stone door, actually made from reinforced black-colored concrete, swings open with a light push, revealing a small chamber with no other visible exists or corridors. <br>' +
          '<br>' +
          " There's a sarcophagus in one of the corners and a ritualistic Venna shrine with a stone square covered in writings. The shrine is guarded by a Hinduist deity of unknown origin.  ",
      );
      if (t.anselhere === true) {
        html(
          '<br><br><strong>Ansel:</strong> <em>' +
            'If we throw the coffin out, this would’ve made for a nice HQ. Better than that fucking tent.</em>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 === 0) {
        text(' You take a quick look around in the damp tomb. ');
        if (s.quest_valerie === 8) {
          html(
            '<br><br>' +
              ' It doesn’t take long before you spot four ceramic vases containing a large number of golden ingots. ',
          );
          if (t.budhere === true) {
            html('<br><br><strong>Bud:</strong> <em>Wow. Early payday, bro?</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.borsowmush === undefined) {
          html(
            '<br><br>' +
              "There's also a cluster of Felani fungus growing on the ceiling inside the tomb. These psychedelic mushrooms, native to Raana, can fetch a good price at the market.",
          );
        } else {
          html(
            '<br><br>' +
              "There's a growing Felani fungi cluster in here that needs a couple of more days before it can produce harvestable fruit.",
          );
        }
        text(' ');
        if (s.borsowprowler === 1) {
          html(
            '<br><br>' +
              " There's also strange thumping sound coming from somewhere – probably outside the actual tomb.  ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        s.take = 2;
        html(' <strong>105 units of Gold added to Inventory!</strong> ');
        if (t.budhere === true) {
          html("<br><br><strong>Bud:</strong> <em>Looks like The Budman's partyin' tonight, baby!</em>");
        }
        html('<br><br><strong>Valerie:</strong> ');
        el('em', {}, () => {
          html(
            "I remember these. Lord Vuccari showed us a couple of them, sayin' they were brought here from another planet. A planet called Earth. They're sacred, bound to the awakening of his Grandmaster and their tribe. <br>" +
              "<br> I guess it's ours… Yours now. Congratulations (",
          );
          if (s.npc.av41.masterlove <= 74) {
            text('fake ');
          }
          text('smile).  ');
        });
        s.gold += 105;
        s.quest_valerie = 9;
        html('<br><br><br>');
        include('MissionComp');
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
        t.ran = random(6, 10);
        text(' ');
        el('strong', {}, () => {
          show(t.ran, '_ran');
          text(' Felani Fungus added to Inventory!');
        });
        text(' ');
        s.ownfelani += t.ran;
        text(' ');
        s.take = 1;
        text(' ');
      }
      text(' ');
      s.adpos2 = 0;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(
        " The moment you push open the unhinged lid of the sarcophagus, you're jumped by a feral abomination that seems to have dwelled within the enclosed grave! ",
      );
      if (s.effect === true) {
        text(' ');
        audio('ghouldie', 'volume', 1.7, 'play');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' The abomination lies dead in front of you. <br><br><strong>Valerie:</strong> <em>' +
          'Th… That must be Lord Aaltor. Gods. What did we worship? I hope this thing didn’t corrupt me!</em> ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 54) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After proclaiming that you're ready to strike against The Palace, Aria sends off a messenger to the outskirts-positioned rebel army that's standing ready to swarm the walls of Ikaanos. <br>" +
          '<br>' +
          " You position yourself and your crew in the Crystal Height's district, hidden away in one of its many alleyways, observing the palace gates at a distance. <br>" +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        if (s.npc.av11.willpower >= 15) {
          text(
            'So close, yet so far away. We have a mighty task ahead of us, comrades. Some of you might not make it all the way. But the Gods reward those who are brave.',
          );
        } else {
          text('Alright, Master, everything is going according to plan. Now, we just wait. Thank you for joining me.');
        }
      });
      text(' ');
      if (t.aydenhere === true) {
        html('<br><br><strong>Ayden:</strong> <em>Mighty skies. I don’t know why I agreed to this.</em> ');
      }
      text(' ');
      if (t.aydenhere === true && t.skyehere === true) {
        html(
          '<br><br><strong>Lt. Skye:</strong> <em>' +
            "I'm here for the fun, Mr. Rhoades. I believe the same goes for you.</em> ",
        );
      }
      text(' ');
      if (t.aydenhere === true && t.budhere === true) {
        html("<br><br><strong>Bud:</strong> <em>I'm here for the action! And for my bro!</em> ");
      }
      text(' ');
      if (t.aydenhere === true) {
        html('<br><br><strong>Ayden:</strong> <em>Mighty skies. I don’t know why I agreed to this.</em> ');
      }
      text('  ');
      addmins(30);
      s.daycount += 5;
      html(
        "<br><br><center> <strong>NOTE! <br> There's no going back once you've started the assault.  <br>" +
          ' Losing a combat encounter means game over!</strong> </center>',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.crawler = true;
      html(
        " The wait is long, but not in vain. After roughly thirty minutes, radio signals from the Skyguard outposts have obviously reached the headquarters inside the palace, as several companies of armor-clad Space Marines head out through the walls, fronted by two crawlers, or AC-42 APCs; armored, fusion-powered combat vehicles dating from the post-WW3 era. The AC-42 tanks are the spine of The Second Republic's military power, considered more or less impossible to take out without heavy armor piercing weaponry. <br>" +
          '<br>' +
          ' The tanks, followed by at least 150 Space Marines, make it through the narrow streets of The Palace, out into Crystal Heights and disappear between the Angevine streets to the north. <br>' +
          '<br><strong>Aria:</strong> <em>(Whisper) Just a few more minutes now.</em>  ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You wait for the last squadron of space marines to be dispatched as reinforcements against the rebel attack in Kasey's Park. After a group of at least 50 heavily armed soldiers pass through, the gate leading into the palace is closed shut and reinforced with two extra guards. <br>" +
          '<br>' +
          ' One soldier has also mounted the Border War-era automatic cannon guarding The Palace from mechanized armor attacks. <br>' +
          '<br>' +
          ' Aria stares down toward one of her urchin sentinels during the whole time, before the young boy finally gives the signal. <br>' +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text("Okay. The Space Marines have reached Marston Avenue. It's time, ");
        show(s.pcFirstName, '$pcFirstName');
        text('. We must attack now!');
      });
      text('  ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " After taking out the sentries, you're able to open the gate through a lever inside a semi-hidden hatch. <br>" +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        html(
          "(Heavy breathing) Alright, let's clear the streets and wait for the sentry squads to reach us. They should be here in less than 15. <br>" +
            '<br>',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(", make sure everyone's healed up first.");
      });
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.ariasus >= 1) {
        s.palen1 = 1;
        text(' ');
        s.inpalen1 = 1;
        text(' ');
      }
      text(' ');
      if (s.ariasus >= 2) {
        s.palen2 = 1;
        s.inpalen2 = 1;
        text(' ');
      }
      text(' ');
      s.palen3 = 1;
      text(' ');
      s.palen5 = 1;
      text(' ');
      if (s.ariasus >= 4) {
        s.inpalen3 = 1;
      }
      text(' ');
      s.inpalen4 = 1;
      text(' ');
      s.inpalen5 = 1;
      text(' ');
      s.inpalen6 = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.ariasayeth1 = 1;
      text(' ');
      s.ariasayeth2 = 1;
      text(' ');
      s.ariasayeth3 = 1;
      text(' ');
      s.ariasayeth4 = 1;
      text(' ');
      s.ariasayeth5 = 1;
      text(' ');
      s.plunderpal = 0;
      html(
        " You've cleared the palace district from all major threats. The only real obstacle that remains is the towering Palace building, housing the mayor's office and possibly more armed adversaries.  <br>" +
          '<br>' +
          " Looking down toward the gates, you're able to observe how a rebel scout team, consisting of four armor-clad fighters carrying automatic rifles, enter the palace district and begin to secure one of the gate towers. <br>" +
          '<br><strong>Control (Second Republic):</strong><div class="red">-50.</div><br><strong>' +
          'Power Value (Second Republic):</strong><div class="red">-5,000.</div><br>',
      );
      s.faction.ikaanos.control -= 50;
      s.faction.ikaanos.power -= 5000;
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        if (s.ariasayeth1 >= 1) {
          html(
            ' You have neutralized what you hope was the last of the republic guards.  <br><br>' +
              ' The wave of accomplishment that hits you cannot be explained with words – you now have the entire palace at your feet, available either for plunder, inspection or just respectful wonder. <br>' +
              '<br>' +
              " At least ten other rebel fighters have entered the building by now, in addition to your troop, and you can either continue exploring the castle or call on Aria at any time when you're ready to proceed with the main mission.   <br>" +
              '<br>',
          );
        }
        html(
          ' <strong>Note!</strong>' +
            " Plundering the palace might decrease The Third Republic's Power Value and diminish future Prosperity bonuses. ",
        );
        t.ariapics = 1;
        text(' ');
        if (s.ariasayeth1 === 1 || s.state === 0) {
          html('<br><br><strong>Aria:</strong> ');
          el('em', {}, () => {
            text("That's A LOT of expensive carpets. ");
            if (s.npc.av11.status === 10 && s.npc.av11.masterlove >= 75) {
              text(
                "Maybe something for our home, dear husband? Or… whatever home we'll end up in after we're done here.",
              );
            }
          });
          text(' ');
          delete s.ariasayeth1;
          text(' ');
          delete s.comesfromcity;
          text(' ');
          delete s.pollapp;
          text(' ');
          delete s.slavecalc;
          text(' ');
          delete s.takeslot;
          text(' ');
          delete s.takeslaves;
          text(' ');
          s.capnamefemale = [];
          text(' ');
          s.capnamemale = [];
          text(' ');
          s.capmaleid = [];
          text(' ');
          s.capfemaleid = [];
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 1) {
        text(' ');
        if (s.adpos3 === 0) {
          text(' ');
          t.ariapics = 3;
          text(" The Honorary Red Guards' Hall dominates the bottom floor – a ");
          if (s.measure === 1) {
            text('20,000 square feet');
          } else {
            text('2,000 square meter');
          }
          html(
            ' room, decorated with golden chandeliers, statues and the seat of The Red Captain, a title currently held by Mordecai Adler himself.   <br>' +
              '<br>' +
              ' This floor also consists of a large library with some interesting books, several guest chambers containing more valuables and a large but mostly empty dining hall. ',
          );
          if (s.ariasayeth2 === 1 || s.state === 0) {
            html(
              '<br><br>' +
                ' While you and Aria inspect the grand hall, another team of rebels enter The Palace, reinforcing the current occupant force. <br>' +
                '<br><strong>Aria:</strong> ',
            );
            el('em', {}, () => {
              if (s.npc.av11.willpower >= 15) {
                text('What a project. And all for the glory of the Chancellor himself. Makes me sick.');
              } else {
                text(
                  "Take whatever you want from here. We're dissolving The Red Guard the moment USS Seneca is under our control.",
                );
              }
            });
            text(' ');
            delete s.ariasayeth2;
            text(' ');
          }
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
        }
        text(' ');
        if (s.adpos3 === 1) {
          text(' ');
          s.take = 1;
          text(' ');
          t.ariapics = 4;
          html(
            ' You take a closer look at the library, a respectable room containing at least 10,000 unique titles. There are also some macabre items on the shelves – human skulls with engraved names, obviously belonging to executed enemies of Mordecai and Mayor Lancour, as well as preserved organs from unknown victims. <br>' +
              '<br><strong>"Sundering Minds" added to Library (skill books)!</strong><br><strong>' +
              '"The Mare" added to Library (skill books)!</strong><br>',
          );
          s.manibook5 = 1;
          s.bondbook5 = 1;
          html('<br>');
          show(t.genmerc, '_genmerc');
          html(' inspects the skulls while you page through a valuable book.<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Weran Holmes? Tarenc Fulghast? I remember these names. And their gruesome executions.</em> ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
        }
        text(' ');
        if (s.adpos3 === 2) {
          text(' ');
          t.goldtake = random(200, 350);
          text(' ');
          t.arttake = random(10, 35);
          text(' ');
          t.cashtake = random(50000, 80000);
          text(' ');
          if (s.ariasus >= 1) {
            t.goldtake -= 10;
            t.arttake -= 2;
            t.cashtake -= 10000;
            text(' ');
          }
          text(' ');
          if (s.ariasus >= 2) {
            t.goldtake -= 20;
            t.arttake -= 3;
            t.cashtake -= 10000;
            text(' ');
          }
          text(' ');
          if (s.ariasus >= 3) {
            t.goldtake -= 25;
            t.arttake -= 3;
            text(' ');
            t.cashtake -= 10000;
            text(' ');
          }
          text(' ');
          t.sarttake = t.arttake;
          text(' ');
          t.sarttake *= 10;
          text(' ');
          s.plunderpal += 1;
          text(' ');
          t.ariapics = 5;
          html(' You spend an hour plundering the bottom floors of The Palace. <br><br>');
          el('strong', {}, () => {
            html(
              ' x_arttake Rare Artifacts added to Inventory!<br>' +
                ' x_sarttake Common Artifacts added to Inventory!<br> x2 Plasma Rifles added to Inventory!<br>' +
                ' x_goldtake units of Gold added to Inventory!<br>  $',
            );
            print(setup.formatNumber(t.cashtake));
            html(' dollars added to Inventory!<br>');
          });
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>That statue must be made of solid gold.</em> ');
          s.take = 1;
          text(' ');
          if (t.arttake >= 1) {
            s.ownartifact3 += t.arttake;
          }
          text(' ');
          if (t.sarttake >= 1) {
            s.ownartifact += t.sarttake;
          }
          text(' ');
          if (t.goldtake >= 1) {
            s.gold += t.goldtake;
          }
          text(' ');
          if (t.cashtake >= 1) {
            s.cash += t.cashtake;
          }
          text(' ');
          s.ownplasma += 2;
          text(' ');
          s.missiontake = true;
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.adpos3 === 9) {
          text(' ');
          t.ariapics = 6;
          html(
            " You marvel at The Red Captain's Seat – a gold-covered throne that symbols the oppression of Ikaanos' lower classes.  <br>" +
              '<br>' +
              " The feeling of accomplishment after understanding that you've played a crucial part in destroying the yoke of tyranny has increased your <strong>" +
              'WILLPOWER (+2)</strong>! ',
          );
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
          if (t.budhere === true) {
            html('<br><br><strong>Bud:</strong> ');
            el('em', {}, () => {
              text(
                "Yo! Look at me, bro. I'm Chancellor Bud. You can call me Bud Chanz. Wow. This was a real bro thing to do, ",
              );
              show(s.pcFirstName, '$pcFirstName');
              text('. Taking me on this adventure.');
            });
            text(' ');
            if (t.anselhere === true) {
              html(
                '<br><br><strong>Ansel:</strong> <em>' +
                  "Imagine getting a blowjob sitting on that chair. You'll feel like a true fucking king.</em> ",
              );
            }
            html("<br><br><strong>Bud's Attention whore trait has been removed!</strong> ");
            s.npc.av30.traitatt = 0;
            text(' ');
            t.ariapic = 66;
            text(' ');
          }
          text(' ');
          s.masterwill += 2;
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 2) {
        text(' ');
        if (s.adpos3 === 0) {
          text(' ');
          s.softstair = true;
          text(' ');
          t.ariapics = 7;
          text(
            " The uppers floors are partially occupied by the two-story Honorary Red Guard's Hall, but still sport an impressive display of luxury. You're able to find three guest chambers, a cigar room, an artifact room and ",
          );
          if (s.ownarizona === undefined) {
            text("sealed-off apartment that you're unable to reach");
          } else {
            text('a fancy apartment');
          }
          html(".  <br><br> All lights have been smothered. It's eerily dark up here. ");
          if (s.ariasayeth3 === 1) {
            html(
              '<br><br><strong>Aria:</strong> <em>' +
                "The mayor's probably holding up in that apartment. The door's locked… We have to open it. Capturing the mayor will definitely end the Mastersphere's rule in Ikaanos city. Not that I need him – he's a justifiable kill, like anyone else in The Palace. Except Mordecai. Although I don’t believe he's here.</em>" +
                ' ',
            );
            if (t.aydenhere === true) {
              html('<br><br><strong>Ayden:</strong> <em>Maybe wait for more reinforcements, Sir?</em> ');
            }
            text(' ');
            delete s.ariasayeth3;
            text(' ');
          }
          text(' ');
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
        }
        text(' ');
        if (s.adpos3 === 3) {
          text(' ');
          t.goldtake = random(200, 350);
          text(' ');
          t.arttake = random(20, 25);
          text(' ');
          if (s.ariasus >= 1) {
            t.goldtake -= 10;
            t.arttake -= 2;
          }
          text(' ');
          if (s.ariasus >= 2) {
            t.goldtake -= 20;
            t.arttake -= 3;
          }
          text(' ');
          if (s.ariasus >= 3) {
            t.goldtake -= 25;
            t.arttake -= 3;
          }
          text(' ');
          t.sarttake = t.arttake;
          text(' ');
          t.sarttake *= 10;
          text(' ');
          s.plunderpal += 1;
          text(' ');
          t.ariapics = 9;
          html(
            ' You spend an hour plundering the upper floors of The Palace. <br><br><strong>' +
              ' x_arttake Rare Artifacts added to Inventory!<br> x_goldtake units of Gold added to Inventory!<br>' +
              "  x5 Expensive necklaces added to Inventory!<br> x25 Doctor's kits added to Inventory!<br>" +
              ' x122 Stimpacks added to Inventory!<br> </strong> ',
          );
          s.take = 1;
          text(' ');
          if (t.arttake >= 1) {
            s.ownartifact3 += t.arttake;
          }
          text(' ');
          s.ownnecklace3 += 5;
          text(' ');
          if (t.goldtake >= 1) {
            s.gold += t.goldtake;
          }
          text(' ');
          s.owndoctor += 25;
          text(' ');
          s.ownstimb += 122;
          text(' ');
          s.missiontake = true;
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 3) {
        text(' ');
        t.ariapics = 13;
        text(' ');
        if (s.adpos3 === 0) {
          html(
            " You spend almost 30 minutes investigating the outer parts of the palace, which also enables you to see the satisfying pillars of smoke coming from upper Westside and Kasey's Park, where you know the rebels have entered Ikaanos. <br>" +
              '<br>' +
              ' Aria also follows you outside, while dispatching two of the newly arrived rebel troops to the hangar entrance you hacked your way into earlier. <br>' +
              '<br><strong>Aria:</strong> <em>' +
              'Do not leave your posts, okay? Icarus will clear the tunnels once they reach The Palace. Capture any civilians that come through that door, understood?</em>' +
              '<br><br><strong>Rebel soldier:</strong> <em>Yes, Swallow!</em> ',
          );
          addmins(18);
          s.daycount += 3;
          html(
            '<br><br>' +
              ' The garden is home to a wide variety of heavy artifacts that would require ox-driven carts to procure. There are however several interesting herbs and smaller decorations that could benefit your household in various ways.  ',
          );
        }
        text(' ');
        if (s.adpos3 === 4) {
          text(' ');
          s.take = 1;
          html(' <strong> x35 Felani Fungus added to Inventory!<br>  x2 Gold added to Inventory!<br>  </strong> ');
          s.ownfelani += 35;
          text(' ');
          s.gold += 2;
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.adpos === 6) {
      text(' ');
      if (s.adpos3 === 0) {
        text(' ');
        t.ariapics = 12;
        html(
          ' Now that you <em>definitely</em>' +
            " have the law on your side, aided by a group of strong-bodied rebels, there's no problem forcing your way through the door. <br>" +
            '<br>' +
            " While investigating the apartment's entrance, you're able to hear upset voices coming from inside! ",
        );
        if (s.masterint >= 80) {
          html('<br><br>');
          s.chance = 80;
          t.listen = true;
          include('Success');
          html(
            '<br><br><em>' +
              "(Mumbling) Miss, place yourself behind me, I'll hold off these rebel scum until reinforcements arrive!</em>" +
              '<br><br><strong>Female voice:</strong> <em>' +
              "I think I'll be the one holding them off, mayor. Step aside!</em><br><br><strong>Aria:</strong> <em>" +
              'I know that voice. </em> ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1) {
        text(' ');
        s.crash = true;
        text(' ');
        t.ariapics = 10;
        html(
          ' You break through the door and storm into a dimly light room filled with artifacts, music instruments and other collectibles.  <br>' +
            '<br>' +
            " Your nanite lamps also illuminate a familiar face – mayor Philip Lancour himself, flanked by a young woman who's also familiar, dressed as she's about to go out on a long adventure. <br>" +
            '<br> There are also two other Skyguard Marines in here, armed with coilguns.  <br><br><strong>' +
            "The Mayor:</strong> <em>Barbarians! I'm the Mayor of Ikaanos City. Lay down your weapons now! … <br>" +
            '<br>' +
            "Miss… Miss Bianchi? I knew it. What are you doing? You'll be known as the destroyer of mankind for this. You're Lucifer, in his female shape. </em>" +
            "<br><br><strong>Aria:</strong> <em>Oh, shut your mouth, Philip. You're done!</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      t.ariapics = 11;
      html(
        " <strong>You:</strong> <em>Surrender or die, maybe I'll be k…</em><br><br><strong>" +
          'Miss Adler:</strong> <em>Fuck this!</em><br><br>' +
          ' The young woman standing next to Mayor Philip interrupts your persuasion attempt by opening fire!  ',
      );
      if (s.effect === true) {
        text(' ');
        audio('autofire', 'play');
        text(' ');
      }
      text(' ');
      s.action8b = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' You survey the room around you, concluding that there are no additional threats left. <br><br>' +
          '<strong>Aria:</strong> <em>Wow! What a rush. Fuck. That fight made me sweaty.</em><br><br>' +
          " A group of rebel fighters storm the apartment just seconds after you've secured it, reporting that the entire upper floors have been successfully taken. <br>" +
          '<br><strong>Rebel fighter:</strong> <em>' +
          'We captured two armed valets and killed a space marine that was hiding in a tower. This building is ours!</em>' +
          '<br><br><strong>Aria:</strong> <em>' +
          "Good work, Andersson. Make sure the squad leaders report back to me once they've entered The Palace District, okay?</em>" +
          '<br><br><strong>Rebel fighter:</strong> <em>Affirmative!</em><br><br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text("Is the mayor still alive? You're free to keep any captives, ");
        show(s.pcFirstName, '$pcFirstName');
        text('. I don’t care. They have no place in the new republic of Ikaanos. Do with them as you want. ');
      });
      text(' ');
      if (t.budhere === true) {
        html('<br><br><strong>Bud:</strong> <em>Bro what the fuck? Are you urinating over there?</em> ');
      }
      html('<br><br><strong>Control (Second Republic):</strong><div class="red">-10.</div><br>');
      s.faction.ikaanos.control -= 10;
      t.ariapics = 14;
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      delete s.palloot1;
      text(' ');
      delete s.palloot2;
      text(' ');
      delete s.palloot3;
      text(' ');
      delete s.palloot4;
      text(' ');
      delete s.palloot5;
      html(
        " <strong>You:</strong> <em>I think we're done here, Aria. What do you want us to do next?</em><br>" +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Tend to your wounds but let's not wait for too long. We need to proceed to USS Seneca as soon as our freedom fighters have reached Hamilton Square. The hangar has been secured by now. ",
        );
        if (t.skyehere === true) {
          text('Lt. Skye, are you ready to fly our bird out in space?');
        } else {
          text(
            "I'll call for Lt. Skye. She should be close by. I reckon it'll take at least twelve hours before we can even start up the engines, however.",
          );
        }
      });
      text(' ');
      if (t.skyehere === true) {
        html('<br><br><strong>Lt. Skye:</strong> ');
        el('em', {}, () => {
          text(
            "I'm all ready, Sir. I reckon the old cob should take about ten hours to spool up. And then another five hours to get ready to actually lift off. That's enough time for ",
          );
          show(s.pcFirstName, '$pcFirstName');
          text(' to get his juices back.');
        });
        text(' ');
      }
      html('<br><br>');
      if (t.skyehere === true) {
        html("<strong>Aria:</strong> <em>Alright. Let's go back to Redhaven to resupply and get some rest. </em>");
      } else {
        html("<em> Let's go back to Redhaven to resupply and get some rest.</em>");
      }
      el('em', {}, () => {
        html('<br><br><div class="blink_me"> <strong>Journal updated!</strong> </div>');
        t.ariapics = 2;
        s.quest_aria = 17;
      });
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 55) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " <strong>You:</strong> <em>Let's hear it, mayor.</em><br><br><strong>Philip:</strong> <em>" +
          "Alright. … I know when I've lost. I'm an old man. I've seen the tide of power shift before. If you promise to treat me well, I'll contribute to this… budding Great House of yours, in any way I can. A fair salary, a pardon and a good position are all I ask for.</em>" +
          '<br><br><strong>' +
          "Agreeing to Mr. Lancour's terms will immediately remove his Deadly Enemy trait and neutralize his Affection toward you.</strong>" +
          '<br><br><strong>New status (Philip Lancour):</strong> Servant.<br><strong>' +
          'New salary (Philip Lancour):</strong> $120/day.<br>',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'Deal. I could use a statesman of your caliber around here. I have no personal grudges against you so I hope we can come to terms.</em>' +
          '<br><br><strong>Philip:</strong> <em>' +
          "Excellent, Sir. Same goes for me. I'm happy to be of service.</em><br><br>",
      );
      s.missiontake = true;
      html(
        '<div class="green"> <strong>New status (Philip Lancour):</strong> Servant.<br> <strong>' +
          'New salary (Philip Lancour):</strong> $120/day.<br> </div>',
      );
      s.lancfirst = 2;
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "You're my slave and I'll put you to work. Don't think you can bargain with me, old man. </em><br>" +
          '<br><strong>Philip:</strong> <em>(Laughter) Alright. He who lives shall see.</em> ',
      );
      s.lancfirst = 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 56) {
    text(' ');
    include('DiceRolls');
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You summon Arizona to your office but are more or less forced to pull her into the room. She looks at you defiantly and says:  <br>' +
          "<br><strong>Arizona:</strong> <em>You'll never have any power over me, scumbag.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text('  ');
      t.charm = true;
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      html(
        ' <strong>You:</strong> <em>' +
          "Let's be friends, okay? There's a new world order in Ikaanos. Nothing we can do about it. If you play along nicely, I'll guarantee you'll live a pleasant, carefree life; not as a slave, but as the woman you were before The Swallow stormed The Republic Palace. I promise!</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> Your calming words seem to affect Arizona. <br><br><strong>Arizona:</strong> <em>' +
            "I'm still not inclined to trust you. Time will tell, I guess. (long pause) Do you have a room for me somewhere? I really need to rest after this… ordeal I've been through.</em>" +
            "<br><br> Arizona's <strong>Anger (-5)</strong> and <strong>Affection (+5)</strong>" +
            ' toward you have been modified! ',
        );
        s.arizonafirst = 2;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> Your calming words fail to affect Arizona. <br><br><strong>Arizona:</strong> <em>' +
            "Nice words, asshole. All you want from me is a glorified fuck. I think we both know I'm right.</em> ",
        );
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 2) {
      text('  ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 20;
      html(
        ' <strong>You:</strong> <em>' +
          "You're a slave. Accept that and your life will be much easier. Trust me, and I believe you know this, I can make your life a living hell. Choose your actions wisely from now on.</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> Your words deeply affect Arizona. <br><br><strong>Arizona:</strong> <em>' +
            "(Long pause) Okay. Message received. </em><br><br> Arizona's <strong>WILLPOWER (-5)</strong>" +
            ' has decreased! ',
        );
        s.arizonafirst = 3;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> Your words fail to affect Arizona. <br><br><strong>Arizona:</strong> <em>' +
            '(Laughter) I will defiantly choose my actions wisely. There are many "actions" I intend to execute in the near future. Trust me on that one.</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 3) {
      text('  ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 50;
      html(
        ' <strong>You:</strong> <em>' +
          "Arizona Adler, the former imperial princess; now a glorified fuck-toy that'll crawl around on her Master's floor, begging to get rammed by his big cock.<br>" +
          '<br>' +
          " I have a lot of work to do with you – and trust me, you're going to learn to enjoy the ride.</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> Your words seem to affect Arizona. <br><br><strong>Arizona:</strong> <em>' +
            "(Long pause) Y… you… bastard…</em><br><br> Arizona's <strong>WILLPOWER (-5)</strong> and <strong>" +
            'Corruption (+5)</strong> have been modified! ',
        );
        s.arizonafirst = 4;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> Your words fail to affect Arizona. <br><br><strong>Arizona:</strong> <em>' +
            "(Laughter) Fucking asshole. If that dick of yours get anywhere near my body, I'll rip it off, trust me.</em>" +
            "<br><br> Arizona's <strong>Affection (-5)</strong> and <strong>Anger (+5)</strong>" +
            ' have been modified! ',
        );
        s.arizonafirst = 5;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.mscaving === 57) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      delete s.rebpro;
      text(' ');
      s.metalstair = true;
      html(
        ' You and your crew make it down to the familiar hangar of ICS Zephyr, which has been secured by a dozen heavily-armed rebel fighters.  <br>' +
          '<br>',
      );
      if (t.skyehere === true) {
        html(
          'Lt. Skye has been at your side through the whole ordeal but looks surprisingly fresh, eyeing the beast before you with marvel and eagerness. <br>' +
            '<br><strong>Lt. Skye:</strong> <em>' +
            "Alright, baby. We're ready to fly. I just need to take in this beauty first. Wow. What a piece of… tech. Haha! Spooling her up won't take long. She's in a better shape than I thought.</em>" +
            '  ',
        );
      } else {
        html(
          ' Lt. Skye has also made her way down the hangar and greets you like a valet out on the steel platform. <br>' +
            '<br><strong>Lt. Skye:</strong> ',
        );
        el('em', {}, () => {
          text(
            "Welcome, comrades. This beast is ready in a few minutes. I've secured some refreshments inside if you want to catch your breath for a moment. And no, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(", I'm not talking about naked girls this time, okay?");
        });
        text(' ');
      }
      html(
        '<br><br><strong>Aria:</strong> <em>' +
          "We have to move fast, now when we have the initiative. We got the serpent's body in our grip. All we have to do is to cut off its head. Fights are still raging down in Westside. Capturing The Mastersphere would cause the Space Marines to surrender.</em>" +
          '<br><br><strong>Lt. Skye:</strong> <em>' +
          "Alright, alright. You know best. You've actually done this before (grin). </em> ",
      );
      if (s.adpos2 === 0) {
        html(' XXX <br><br> XX ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' XXX ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.goodhack = true;
      html(
        ' The innards of ICS Zephyr leave a bit to be desired. The hallways and cargo rooms are in disrepair, with cut cables, looted panels and other missing parts. <br>' +
          '<br> Fortunately, the bridge is in pristine condition, except for a faint smell of ozone. <br><br>' +
          ' The moment you enter the control room, a dozen X-LED panels light up, almost shocking you with their sharp, iridescent glow.  ',
      );
      if (t.budhere === true) {
        html("<br><br><strong>Bud:</strong> <em>Yo, bro. YO. What the deuce. We're so awesome right now.</em> ");
      }
      html('<br><br><strong>Lt. Skye:</strong> ');
      el('em', {}, () => {
        if (t.budhere === true) {
          text('(Muttering) Who brought this dork onboard? Anyway. ');
        }
        html(
          "Here's where the captain works her magic. Mr. Andersson and Miss Teager have been assigned to the engine room. They're old grease monkeys so I hope they know what they're doing. Besides from them, ICS Zephyr is a bit understaffed.  <br>" +
            '<br> Why don’t you take second command, ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(
          "? Even if you screw up, it'll be a good lesson. And you'll be able to say you've piloted a space corvette… if you don't screw up, that is. But if you're a pansy, I'll get someone with enough guts to do it.",
        );
      });
      html(
        '<br><br><strong><em>' +
          'You can boost the ICS Zephyr docking attempt with your Science skill and Techie trait by assuming 2nd command. Having a Science skill of 50+ is highly recommended.</em>' +
          '</strong> ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' You decide to assume second command of ICS Zephyr.  <br><br> Your <strong>Science skill</strong>' +
          ' will now aid Lt. Skye when boarding USS Seneca and unleashing the combat-ready rebel army.  ',
      );
      s.comzep = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.zeph = true;
      html(
        " After a battalion of rebel fighters have occupied the main cargo hold, Lt. Skye spools up ICS Zephyr's engines, which starts to roar with a powerful vibration that plants itself over the entire palace island. <br>" +
          '<br>' +
          ' After giving the signal to a rebel-turned-engineer up in the control room, the great hangar doors open with a worrying squeak, finally exposing the Raanic atmosphere to the 800-feet starship that hopefully has enough fuel to take you up into orbit. <br>' +
          '<br>' +
          " You wonder what the people of Ikaanos think when seeing ICS Zephyr almost blackening the sky above them – an enormous star vessel that hasn't been observed for at least a generation. <br>" +
          '<br><strong>Lt. Skye:</strong> <em> Alright. Anti-grav engines online.<br><br>' +
          ' Fusion core at 90%. Enough to take this bird off-planet. <br><br>' +
          " You see the dot up there? That's our goal. The almighty USS Seneca. The Mastersphere. We should reach it in about six hours. You can relax in the meantime. Got some top grade palace whiskey in the rec rooms if you wanna grab a drink.</em>" +
          ' ',
      );
      if (s.npc.av11.masterlove >= 75) {
        html('<br><br><strong>Aria:</strong> ');
        el('em', {}, () => {
          text('(Whisper) Hey. ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            '. Ehm. You… wanna go somewhere? I think we both could use a good fuck right now. Before the final battle. What do you say?',
          );
        });
        text(' ');
        t.ariagood = true;
        text(' ');
      }
      html("<br><br> There's nothing left to do now other than waiting for docking with USS Seneca");
      if (t.ariagood === true) {
        text(" - unless you accept Aria's offer");
      }
      text('. ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " <strong>You:</strong> <em>(Whisper) You know I love to conquer things, right? Let's do it.</em><br>" +
          '<br>' +
          " You and Aria move out discretely, first her, then you, hoping that the whiskey drinking Lt. Skye won't notice anything. The rest of your crew is in one of the req rooms, three sections away and you decide to perform the act in one of the many desolated corridors circling the Med Bay area. <br>" +
          '<br><strong>Aria:</strong> <em>' +
          "Let's just savor this moment, okay? Whatever happens up there… we still got to taste the juices of freedom. The juices of power (smile). We're in the history books now, my love.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " You find a batch of starship energy cells covered by a thick blanket. After hastily removing the girl's clothes, you lift Aria up into position against them and squeeze her naked, warm body for a couple of minutes before pushing your manhood deep into her womb. <br>" +
          '<br>' +
          " It's a very special moment, moving your bodies in unison with the vibrating hull of ICS Zephyr, which adds an additional level of exotic pleasure.  <br>" +
          '<br>' +
          " After pounding The Swallow for over ten minutes, you're finally able to hear, and feel, the girl's orgasm as your cock is clenched frantically by her tight pussy lips. <br>" +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text('FUUUCK! Oh yeah… I… I wanna… I wanna take your load in my mouth. ');
        if (s.npc.av11.willpower >= 15) {
          text('Don’t ask me why. Just stuff me full of it.');
        } else {
          text('Like the good little slut I am.');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        " After another minute of fucking Aria's tight pussy, you drop the girl to the floor, pull her chin up and clench her head while pumping her mouth full of jism.  <br>" +
          '<br> She takes it diligently, while looking at you with innocent eyes, gulping it all down. ',
      );
      s.npc.av11.semenswallowed += 6;
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' The two of you remain silent for a minute, leaning against the wool-covered energy cells. Aria eventually breaks the silence by saying: <br>' +
          '<br><em>' +
          "That was… special. Thanks, honey. … Anyway, I can't be sitting here like a naked sex slave getting shipped to the Mastersphere (chuckle). Let's head back to the control deck. I'm gonna need a couple of hours of sleep after this.</em>" +
          ' ',
      );
      s.action13b = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        " You slump down in one of the chairs after returning to the control deck, looking at the growing dot ahead of you, just a couple of hours away from one of Ikaanos' most important historical events. <br>" +
          '<br>',
      );
      if (s.action14b !== true) {
        html(' <strong>Lt. Skye:</strong> ');
        el('em', {}, () => {
          text(
            "(Slurred voice) This whiskey is 80 years old. But it feels like getting rammed by 80 guys when dir.. .drinking it. It's sharp as fuck. Tas.. Taste it, ",
          );
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        });
        html('<br><br>');
        s.action14b = true;
      }
      text(' ');
      if (s.npc.av11.masterlove >= 75 && s.action13b !== true) {
        html(' <strong>Aria:</strong> <em>(Whisper) What do you say about that offer?</em>');
        t.ariagood = true;
        html('<br><br>');
      }
      text(" There's nothing left to do now other than waiting for docking with USS Seneca");
      if (t.ariagood === true) {
        text(', unless you want to join the "one-billion-feet" club together with Aria');
      }
      text('. ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      if (s.adpos3 === 0) {
        html(
          " You decide to go check on Ezra, the only other party member except Aria and your team that's not locked up in the cargo hold. <br>" +
            '<br>' +
            ' Ezra is the commander of Icarus Squad, which is one out of eight other units currently waiting to assault USS Seneca. <br>' +
            '<br>' +
            " You find the bewildered youth in one of the corridors leading up to the rec rooms. There's a faint smell of alcohol coming from the commander.  <br>" +
            '<br><strong>Ezra:</strong> <em>' +
            "Oh, it's the benevolent Master. All hail our savior! Kneel before him!</em><br><br><strong>" +
            "You:</strong> <em>What do you mean? You don't have to be THAT grateful!</em><br><br>" +
            " Ezra's eyes suddenly turn black: <br><br><em>" +
            "I know what you're up to, asshole. All your money and your weapons. They're just an excuse to get inside Aria's pants, and take her legacy while doing it. Fuck the girl and keep the keys to the palace. Oh, yeah, she's very fond of you, talking like you're some… angel or something. But don’t think people aren't noticing your schemes.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos3 === 1) {
        html(
          ' You smile at the small man, towering above him like the angelic statue he accuses you to be. <br>' +
            '<br><strong>You:</strong> <em>' +
            "Let's just all be friends. Okay? We're in this together. Yeah, I like Aria. And I'm gonna continue doing that. You'll just have to deal with it. And don’t think I don’t want anything in return for this? You're really not… skilled in the arts of politics. I've been risking my life, my wealth and my household for Aria's sake. OF COURSE I have a scheme. But Aria knows all about it so you don’t have to worry.</em>" +
            '<br><br>' +
            ' Ezra makes a hurt, smacking sound and turns toward the rec rooms, saying just before leaving the corridor: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text("We'll fight. Together. For Aria's sake. But I'll never become your friend. GOT IT? ");
          if (t.arizonahere === true) {
            text("And what the fuck dude? Why did you bring Mordecai's daughter? Another fucktoy you're gonna pacify?");
          }
        });
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "What the fuck's your problem? YOU are a problem. I usually vent problems out into space so shut that ugly mouth of yours and stay in line, soldier.</em>" +
            '<br><br>' +
            ' Ezra seems a bit dazed by your aggressive approach but still has enough composure to answer: <br>' +
            '<br><em>' +
            "I'll get in line, asshat. (long pause) And remember it's gonna be a very tight fight out there. Le… let's hope both of us stay outta the way for any stray bullets. Okay?</em>" +
            '<br><br><strong>Grudge (Ezra) added to active effects!</strong> ',
        );
        s.disp_ezra = -50;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 58) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " It's been a very loud night. Not only did you wake up to a massive explosion – the distant sounds of smattering automatic rifles have been like listening to the nightly crickets in the outskirts. <br>" +
          '<br>' +
          ' The moment you wake up, right after grabbing a cup of extra strong coffee, Aria greets you in the office. <br>' +
          '<br><strong>Aria:</strong> <em>' +
          "It's been an eventful night. The USS Seneca has bombarded our outposts. You probably heard it. Their cannons and missiles obviously work – which of course is a catastrophic blow to our cause. And a cause to move swiftly. We cannot fight that thing from down here. <br>" +
          "<br> Anyway. You wanna know how it went in Kasey's Park? </em>   ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.fact = 1;
      text(' ');
      t.fact2 = 1;
      text(' ');
      t.rebfact = 1;
      text(' ');
      t.rebfact2 = 1;
      text(' ');
      if (s.faction.ikaanos.power >= 10000) {
        t.fact += 1;
      }
      text(' ');
      if (s.faction.ikaanos.power >= 20000) {
        t.fact += 1;
      }
      text(' ');
      if (s.faction.ikaanos.power >= 25000) {
        t.fact += 2;
      }
      text(' ');
      if (s.faction.ikaanos.power >= 30000) {
        t.fact += 2;
      }
      text(' ');
      if (s.faction.ikaanos.men >= 8000) {
        t.fact2 += 1;
      }
      text(' ');
      if (s.faction.ikaanos.men >= 10000) {
        t.fact2 += 2;
      }
      text(' ');
      if (s.faction.ikaanos.men >= 12000) {
        t.fact2 += 2;
      }
      text(' ');
      if (s.faction.ikaanos.men >= 15000) {
        t.fact2 += 2;
      }
      text(' ');
      if (s.faction.ikaanos.men >= 17000) {
        t.fact2 += 1;
      }
      text(' ');
      if (s.faction.rebel.power >= 1500) {
        t.rebfact += 1;
      }
      text(' ');
      if (s.faction.rebel.power >= 2500) {
        t.rebfact += 1;
      }
      text(' ');
      if (s.faction.rebel.power >= 3000) {
        t.rebfact += 1;
      }
      text(' ');
      if (s.faction.rebel.men >= 1500) {
        t.rebfact2 += 1;
      }
      text(' ');
      if (s.faction.rebel.men >= 2600) {
        t.rebfact2 += 1;
      }
      text(' ');
      if (s.faction.rebel.men >= 3000) {
        t.rebfact2 += 1;
      }
      text(' ');
      if (s.faction.rebel.men >= 3500) {
        t.rebfact2 += 1;
      }
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.adpos2 === 1) {
          text('Eh. Yeah? Are you stupid? Give me all the details.');
        } else {
          text('Of course. Give me the details.');
        }
      });
      html('<br><br><strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.adpos2 === 1) {
          text('You didn’t sleep great either?');
          s.npc.av11.masterlove -= 2;
        } else {
        }
        text(" Alright, here's what happened. ");
      });
      html('<br><br>');
      el('li', {}, () => {
        html('<strong>Power (Ikaanos):</strong> ');
        print(setup.formatNumber(s.faction.ikaanos.power));
        text(' (factor: x_fact).');
      });
      el('li', {}, () => {
        html('<strong>Soldiers (Ikaanos):</strong> ');
        print(setup.formatNumber(s.faction.ikaanos.men));
        text(' (factor: x_fact2). ');
      });
      el('li', {}, () => {
        html('<strong>Power (Rebels):</strong> ');
        print(setup.formatNumber(s.faction.rebel.power));
        text('. ');
      });
      el('li', {}, () => {
        html('<strong>Soldiers (Rebels):</strong> ');
        print(setup.formatNumber(s.faction.rebel.men));
        text('. ');
      });
      html('<br>');
      t.b1 = 100;
      t.b1 *= t.fact2;
      if (t.fact >= 2) {
        t.b1 += 20;
      }
      if (t.fact >= 3) {
        t.b1 += 20;
      }
      if (t.fact >= 4) {
        t.b1 += 40;
      }
      t.b2 = 500;
      t.b2 *= t.rebfact2;
      if (t.rebfact >= 2) {
        t.b2 += 200;
      }
      if (t.rebfact >= 3) {
        t.b2 += 200;
      }
      if (t.rebfact >= 4) {
        t.b2 += 400;
      }
      html("<strong>THE BATTLE OF KASEY'S PARK</strong><br>");
      el('li', {}, () => {
        html('<strong>Soldiers (Ikaanos):</strong>');
        el('div', { class: 'red' }, () => {
          text('-');
          print(setup.formatNumber(t.b2));
        });
        text('.');
      });
      html('<li><strong>Power (Ikaanos):</strong> <div class="red">-1,000</div>.</li>');
      el('li', {}, () => {
        html('<strong>Soldiers (Rebels):</strong>');
        el('div', { class: 'red' }, () => {
          text('-');
          show(t.b1, '_b1');
        });
        text('.');
      });
      s.faction.ikaanos.power -= 1000;
      s.faction.ikaanos.men -= t.b2;
      s.faction.rebel.men -= t.b1;
      html('<br>');
      t.b1 -= 40;
      t.b2 -= either(50, 40, 30, 20, 80);
      html('<strong>THE BATTLE OF UPPER WESTSIDE</strong><br>');
      el('li', {}, () => {
        html('<strong>Soldiers (Ikaanos):</strong>');
        el('div', { class: 'red' }, () => {
          text('-');
          print(setup.formatNumber(t.b2));
        });
        text('.');
      });
      html('<li><strong>Power (Ikaanos):</strong> <div class="red">-1,500</div>.</li>');
      el('li', {}, () => {
        html('<strong>Soldiers (Rebels):</strong>');
        el('div', { class: 'red' }, () => {
          text('-');
          show(t.b1, '_b1');
        });
        text('.');
      });
      html('<li><strong>Power (Rebels):</strong> <div class="green">+1,800</div>.</li>');
      s.faction.ikaanos.power -= 1500;
      s.faction.ikaanos.men -= t.b2;
      s.faction.rebel.men -= t.b1;
      s.faction.rebel.power += 1800;
      html('<br>');
      t.b1 -= 20;
      t.b2 -= 400;
      html('<strong>THE BATTLE OF HAMILTON</strong><br>');
      el('li', {}, () => {
        html('<strong>Soldiers (Ikaanos):</strong>');
        el('div', { class: 'red' }, () => {
          text('-');
          print(setup.formatNumber(t.b2));
        });
        text('.');
      });
      html('<li><strong>Power (Ikaanos):</strong> <div class="red">-500</div>.</li>');
      el('li', {}, () => {
        html('<strong>Soldiers (Rebels):</strong>');
        el('div', { class: 'red' }, () => {
          text('-');
          show(t.b1, '_b1');
        });
        text('.');
      });
      html('<li><strong>Power (Rebels):</strong> <div class="green">+1,500</div>.</li>');
      s.faction.ikaanos.power -= 500;
      s.faction.ikaanos.men -= t.b2;
      s.faction.rebel.men -= t.b1;
      s.faction.rebel.power += 1500;
      html('<br>');
      t.new = 250;
      t.new -= s.faction.ikaanos.control;
      t.new -= s.faction.ikaanos.lib;
      t.new *= 10;
      if (t.new < 10) {
        t.new = 10;
      }
      html('<strong>OTHER EFFECTS:</strong>');
      el('li', {}, () => {
        html('<strong>New recruits (Rebels):</strong>');
        el('div', { class: 'green' }, () => {
          text('+');
          print(setup.formatNumber(t.new));
          text('.');
        });
      });
      html(
        '<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-10.</div></li><li><strong>' +
          'Control (Ikaanos):</strong> <div class="red">-30.</div></li>',
      );
      s.faction.ikaanos.prosp -= 15;
      s.faction.ikaanos.control -= 30;
      if (t.new >= 1) {
        s.faction.rebel.men += t.new;
      }
      html(
        '<br><br><strong>CONCLUSION</strong><br><div class="green">VICTORY (Rebels)</div><br><br><strong>' +
          'UPDATED STATISTICS</strong><br>',
      );
      el('li', {}, () => {
        html('<strong>Power (Ikaanos):</strong> ');
        print(setup.formatNumber(s.faction.ikaanos.power));
      });
      el('li', {}, () => {
        html('<strong>Soldiers (Ikaanos):</strong> ');
        print(setup.formatNumber(s.faction.ikaanos.men));
      });
      el('li', {}, () => {
        html('<strong>Power (Rebels):</strong> ');
        print(setup.formatNumber(s.faction.rebel.power));
        text('. ');
      });
      el('li', {}, () => {
        html('<strong>Soldiers (Rebels):</strong> ');
        print(setup.formatNumber(s.faction.rebel.men));
        text('. ');
      });
      html(
        '<br><strong>Aria:</strong> <em>' +
          "We've scored some hard-earned victories. Two fortresses have joined our cause and we're deep into Upper Westside. There's a temporary HQ over there but our forces will move on and take all of Hamilton square in a matter of days. We must attack USS Seneca as soon as possible, however.</em>" +
          ' ',
      );
      if (s.adpos2 === 1) {
        html("<br><br>Aria's <strong>Affection (-2)</strong> toward you has decreased!");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 60) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        s.metalstair = true;
        html(
          " You begin walking up a metal stairway, just as a group of four other rebels emerge from the corridor behind you. It's Ezra Waylen and three of his most trusted Icarus fighters. <br>" +
            '<br><strong>Ezra:</strong> <em>Aria! Over here!</em><br><br><strong>Aria:</strong> <em>Report!</em>' +
            '<br><br><strong>Ezra:</strong> <em>' +
            "We've taken the engine room. After heavy losses. Most of Dorchester are either killed or wounded. Dorothea and Akron are still fighting a group of Space Marines down in the lower decks. Our lines are thinning.</em>" +
            '<br><br><strong>Aria:</strong> <em>' +
            "Alright, join us. We're moving up to take command of the bridge.</em><br><br>",
        );
        if (s.disp_ezra <= -30) {
          text('Ezra glares at you before taking position right behind Aria.');
        } else {
          text('Ezra gives you a silent nod and takes position right behind your crew.');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(' In order to savor this historical moment, you decide to pull Aria toward you and kiss her. <br><br>');
        if (s.npc.av11.masterlove >= 75) {
          html(
            ' She returns your kiss with the same, genuine passion. <br><br><strong>Aria:</strong> <em>' +
              "It's time, baby! We're actually here. Right below the neck of the serpent.</em><br><br>",
          );
          if (s.disp_ezra <= -30) {
            html(
              'Ezra looks furiously at the scene in front of him. His <strong>Grudge (+20)</strong>' +
                ' factor has increased!',
            );
            s.disp_ezra -= 20;
            text(' ');
          } else {
            text(
              "Ezra gives both of you an irritated glare but remains silent. It's however obvious that he doesn’t like what he sees.",
            );
          }
          text(' ');
        } else if (s.npc.av11.willpower <= 14) {
          text(
            " Aria obediently responds to your kiss by opening her mouth. She's far away from having the same passion as you, however. ",
          );
        } else {
          html(
            ' Aria pushes you away after you give her a kiss on the cheek. <br><br><strong>Aria:</strong> <em>' +
              'Not now, okay? We gotta hurry!</em> ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' After reaching the top of the stairs, your way forward is blocked by a massive security door. <br>' +
          '<br><strong>Ezra:</strong> <em>' +
          "Hmm. We can either blast our way through this door or try to hack it. If Mr. Science here's skilled enough. Blasting the door might damage The Mastersphere's hull, however.</em>" +
          '<br><br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text("I'll let you decide, ");
        if (s.npc.av11.willpower >= 15) {
          show(s.pcFirstName, '$pcFirstName');
        } else {
          show(s.npc.av11.callname, '$npc.av11.callname');
        }
        text('. I think you know best.');
      });
      html('<br><br>');
      el('strong', {}, () => {
        if (t.genmerc !== undefined) {
          show(t.genmerc, '_genmerc');
          text(':');
        } else {
          show(t.gengirl, '_gengirl');
          text(':');
        }
      });
      text(' ');
      el('em', {}, () => {
        text('Yeah. Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(' here\'s got a lot of "opening experience".');
      });
      text(' ');
      if (t.budhere === true) {
        html(
          '<br><br><strong>Bud:</strong> <em>' +
            "(Laughter) Yeah, that's my bro. He's been in the opening-biz for decades.</em>",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text('  ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 2 && s.string2 === 3 && s.string3 === 1 && s.string4 === 1) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 3) {
      text(
        ' Using C6x explosives, propelled by a dura-thermite core, the rebels are able to blast a hole through the heavy-duty door. ',
      );
      if (s.masterhealth >= 12) {
        html(
          '<br><br>Despite taking cover, the surprisingly strong blast has left you wounded <strong>' +
            'Health (-10)</strong>!',
        );
        s.masterhealth -= 10;
      }
      html('<br><br><li><strong>Mastersphere hull integrity:</strong> -25.</li>');
      s.spherehp -= 25;
      s.explo3 = true;
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You enter the command deck of USS Seneca, a rectangular compartment divided into two main rooms – the bridge and the science deck. <br>' +
          '<br><strong>Aria:</strong> <em>Look how clean it is here.</em> ',
      );
      if (t.budhere === true) {
        html('<br><br><strong>Bud:</strong> ');
        el('em', {}, () => {
          text('Please, ');
          show(s.pcFirstName, '$pcFirstName');
          text('. Can I have this as my new crib? The Budsphere (laughter).');
        });
        text(' ');
      }
      html(
        '<br><br>' +
          ' Suddenly, your party of nine become aware of another group of people, just on the other side of one of the durasteel sections. <br>' +
          '<br><strong>Ezra:</strong> <em>Icarus – after me. Left side!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " There, cowering like a mouse trapped by a cat, stands His Eminence, the Chancellor of Ikaanos. He's flanked by a pair of towering HULC-clad soldiers. There are at least five other armored men standing ready in an adjacent hallway, ready to protect their chancellor. <br>" +
          '<br><strong>Mordecai Adler:</strong> <em>' +
          "You guys just woke me up. And I was having a very pleasant dream. (long pause) So… you're back, Miss Bianchi. I was looking forward to add you to my collection. Perhaps not in this manner but I believe it's still not too late.  <br>" +
          '<br> Oh! And you brought a little army with you.</em><br><br>' +
          ' Mordecai eyes you and your crew, as well as the four rebel fighters that recently joined your group. ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>Aria:</strong> <em>' +
          "Your reign of terror is over, Mordecai. Surrender and I'll promise to drop you and the rest of your family off on another continent. … You can't fight us. The Freedom Alliance has taken over Ikaanos. And it was surprisingly easy! You're so full of yourself that you've put your guard down. <br>" +
          '<br>' +
          "The Ikaanian people have cried for liberty and democracy for generations. It's their time now. The forces of the universe have helped us pave the way for a new era. Where you do not belong.</em>" +
          '<br><br><strong>Mordecai:</strong> <em>' +
          "Ah. We have a young poet among us! Beautiful. (Pause) Too bad nothing of that'll ever happen. If you kill me, you'll have to deal with an impossible task. And that cute, gullible little head of yours will be eaten alive by The Great Houses in a matter of weeks. You fool.</em>" +
          '<br><br> Aria looks at her crewmembers and says with a confident voice: <br><br><em>' +
          "He's mine! … Freedom fighters! Attack!</em><br><br>" +
          " Mordecai laughs like a madman and raises his hands against Aria, looking like he's about to enter combat with his bare fists. <br>" +
          '<br>' +
          ' Your allies, the rebel group lead by Ezra Waylen, takes on another group of guards in an adjacent corridor. <br>' +
          '<br><strong>Note!</strong>' +
          ' Allowing Aria to strike the final blow against Mordecai will earn her the Warrior of Ikaanos trait! ',
      );
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 61) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " The smoke from the firefight is hastily taken care of by USS Seneca's ventilation system, allowing you to survey the area around you. <br>" +
          '<br>' +
          " Mordecai's charred remains lie motionless between the command central and the captain's seat, looking like he's fallen while steering The Mastersphere. <br>" +
          '<br> Aria removes her upper armor and begins tending to her wounds while saying: <br><br><em>' +
          "I can't believe it's over. Ouch! At least this part of our quest. We still have work to do down on the surface. At least I do.</em>" +
          '<br><br>' +
          ' Ezra, who was wounded during his combat encounter, moves over to where the two of you are standing and says: <br>' +
          '<br><em>' +
          "And don’t believe what he said, Swallow. Those Great Houses will bow at our feet now that we have the USS Seneca's firepower.</em>" +
          '<br><br><strong>Aria:</strong> <em>' +
          "I hope so, Feather. I hope so. Anyway. Can't linger here. Let's survey the upper decks. Now!</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        html(
          ' You begin searching the many rooms adjacent to the command bridge. What you see is unreal. Closest description would be a luxury apartment, formed from old communication rooms, laboratories and observation decks.  <br>' +
            "<br><strong>Ezra:</strong> <em>Look at this floor. It's… it's alive.</em> ",
        );
        if (t.budhere === true) {
          html('<br><br><strong>Bud:</strong> <em>Deffo our new party room. Yeah, bro!</em> ');
        }
        html(
          '<br><br>' +
            ' It takes roughly an hour to search through everything – in the meantime, Aria receives the calming news that USS Seneca is completely under rebel control. Lt. Skye has arrived at the bridge, together with a crew of ship-engineers, ready to take command. A large group of Space Marines have also surrendered down at the lower decks, neutralizing any remaining pockets of hostiles. <br>' +
            '<br>' +
            ' Another group of rebels is also on board a shuttle heading towards The Mastersphere, ready to reinforce your ranks.  <br>' +
            '<br>' +
            ' You\'re able to find an unfathomable stash of cash reserves, gold, tech and ammunition up here. There are also a pair of innocent-looking girls in an adjacent bedchamber, obviously belonging to the well-known "Collection" of Mordecai Adler.  <br>' +
            '<br><strong>Aria:</strong> ',
        );
        el('em', {}, () => {
          text('Wow. The Treasury of USS Sencea. Okay, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ", I know you've earned all this for helping us but… what we have here would provide a great start to our new republic. ",
          );
          if (s.npc.av11.willpower <= 14) {
            text('I ask you humbly');
          } else {
            text('I implore you');
          }
          html(
            ' to leave it untouched. Doing so would mean everything for our young nation. <br><br>' +
              ' You can have the girls, of course. ',
          );
        });
        html(
          '<br><br><strong>USS SENECA (UPPER DECKS) LOOT:</strong><br><li>$1,252,000</li><li>' +
            '2,310 units of Gold</li><li>5 New Eden dresses</li><li>24 WEGA cannisters</li><li>Cyber Cannon</li>' +
            '<li>2 Plasma Rifles</li><li>1,412 Energy Cells</li><li>5,266 rounds of 7.62 ammo</li><li>' +
            '26 Rare Artifacts</li>',
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "My house has truly bled for this endeavor. I feel it's our right to take all this.</em><br><br>" +
            '<strong>Aria:</strong> ',
        );
        el('em', {}, () => {
          text('(Long pause) ');
          if (s.npc.av11.willpower >= 15) {
            text("Sure, whatever you say. Take it. We'll manage.");
          } else {
            text("Of course, Master. Sorry for even asking you to not take what's rightfully yours.");
          }
        });
        html(
          '<br><br><strong> $1,252,000 added to Inventory!<br> 2,310 units of Gold added to Inventory!<br>' +
            ' 5 New Eden dresses added to Inventory!<br> 24 WEGA cannisters added to Inventory!<br>' +
            ' Cyber Cannon added to Inventory!<br> 2 Plasma Rifles added to Inventory!<br>' +
            ' 1,412 Energy Cells added to Inventory!<br> 5,266 rounds of 7.62 ammo added to Inventory!<br>' +
            ' 26 Rare Artifacts added to Inventory!<br> </strong> ',
        );
        s.cash += 1252000;
        text(' ');
        s.gold += 2310;
        text(' ');
        s.owneden += 5;
        text(' ');
        s.awega += 24;
        text(' ');
        s.owncyber += 1;
        text(' ');
        s.ownplasma += 2;
        text(' ');
        s.aenergy += 1412;
        text(' ');
        s.a556 += 5266;
        text(' ');
        s.ownartifact3 += 26;
        text(' ');
        s.take = 1;
        text(' ');
        s.ariareploot = 100;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "Okay. Here's how we'll do it. I'll keep roughly half of this, all the weaponry and ammo, letting you hold on to most of the gold, okay? Sounds fair?</em>" +
            '<br><br><strong>Aria:</strong> <em>' +
            'I can accept that deal (smile). Go ahead. And don’t forget the girls. They probably have some interesting stories to tell.</em>' +
            '<br><br><strong> $500,000 added to Inventory!<br> 24 WEGA cannisters added to Inventory!<br>' +
            ' Cyber Cannon added to Inventory!<br> 2 Plasma Rifles added to Inventory!<br>' +
            ' 1,412 Energy Cells added to Inventory!<br> 5,266 rounds of 7.62 ammo added to Inventory!<br>' +
            ' 13 Rare Artifacts added to Inventory!<br> </strong> ',
        );
        s.cash += 500000;
        text(' ');
        s.awega += 24;
        text(' ');
        s.owncyber += 1;
        text(' ');
        s.ownplasma += 2;
        text(' ');
        s.aenergy += 1412;
        text(' ');
        s.a556 += 5266;
        text(' ');
        s.ownartifact3 += 13;
        text(' ');
        s.take = 1;
        text(' ');
        s.ariareploot = 50;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        html(
          " <strong>You:</strong> <em>I never had any intention to take any of this. It's yours.</em><br><br>" +
            '<strong>Aria:</strong> <em>' +
            "Thank you. I didn’t expect that. You're truly a paragon of the third republic. I'll make this worth your while, trust me.</em>" +
            ' ',
        );
        s.ariareploot = 0;
        text(' ');
      }
      text(' ');
      if (s.adpos2 >= 1) {
        html(
          '<br><br>' +
            " Aria moves over to one of the windows and looks down on the green planet below. She says after a moment's silence: <br>" +
            '<br><em>' +
            'So. There\'s one last thing we must do. I have to go and address the Council. As well as the heads of all the great houses. Feather. Radio down to Raana and initiate operation "Herd the Cows".</em>' +
            '<br><br><strong>Ezra:</strong> <em>I\'m on it, Swallow.</em><br><br><div class="blink_me"> <strong>' +
            'Journal updated!</strong> </div>',
        );
        s.ariaass = 4;
        s.quest_aria = 19;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You walk over to the frightened girls, huddled together in a corner in one of the apartment rooms. They're guarded by a nearby rebel fighter. <br>" +
          '<br>' +
          ' Both slaves are dressed in Hakusan harnesses with leather strings that wrap tightly around their chiseled bodies. <br>' +
          '<br> One of the slaves, a brown-haired girl probably not older than 19, speaks out first: <br><br>' +
          '<em>I am your humble servant, great warlord. Please, do not hurt us.</em><br><br><strong>' +
          'You:</strong> <em>' +
          'Where\'s the rest? I know Mordecai had at least a dozen girls in his "collection".</em><br><br>' +
          ' The older woman, adorned with Celtic tattoos and dark-red hair, speaks out in a more austere voice: <br>' +
          '<br><em>' +
          "They've fled. A group used the old escape pod, by orders from Lord Mordecai himself. Poor girls. Only God knows where they'll end up. Ehm, and two other fled downstairs. We're the only ones left up here. </em>" +
          '<br><br><strong>New NPC location added (Upper Decks &gt; Eve)!<br>' +
          ' New NPC location added (Upper Decks &gt; Iona)!<br> <br><br> </strong> ',
      );
      s.owneve = 0;
      text(' ');
      s.owniona = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 62) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After blazing across Ikaanos in the mighty ICS Zephyr, which measures the length of the entire Hamilton Square, you hope that Aria's return will make enough of an impact for the nobility to understand there's a new leader in the colony. <br>" +
          '<br>' +
          ' Over 200 prominent men and women have gathered at the Red Guards\' Hall, awaiting the new (self-declared) Chancellor Aria Bianchi. Although you do suspect that the thousand-or-so rebels, "reinforced" by another thousand tattered raiders and wounded ex-skyguard militamen, might\'ve played a role in sweeping the nobles towards the palace gates. <br>' +
          '<br>' +
          ' You\'re even able to hear outcries of  "preposterousness" and "scandal" among the gathered mass of people. <br>' +
          '<br>' +
          ' As you enter the great hall with Aria, flanked by the Icarus squad and your own crew, Aria whispers: <br>' +
          '<br><em>' +
          "There's Mr. Kiduro. And a couple of Teresto council members. The rest of The Great Houses aren't here, though. What a shame. Probably holding out in their fortresses somewhere. I'll address that later.</em>" +
          '<br><br>' +
          " Ezra, who's managed to change into the latest Em-city fashion, puts his hand on Aria's shoulder and whispers back: <br>" +
          "<br><em>We'll get them, Swallow. Have no worry.</em><br><br>" +
          ' Aria, now also dressed for the occasion, carrying the fabled "purple diamond of Haalu" that used to belong to Mordecai\'s favorite wife, climbs up on the Red Captain\'s podium and looks out across the crowd.  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " It takes over five minutes before Aria's able to quiet the enraged crowd and finally get an opportunity to speak: <br>" +
          '<br><em>' +
          'Honorable citizens of Ikaanos! I shall talk clearly and not smother my words with poetic nonsense.  <br>' +
          '<br>' +
          "  I hereby declare the end of The Second Republic and the rise of the third. You all know me, and the attempted coup a couple of years ago. I swore I'd never give up after that failed first time - and here I am today. Fortitude and focus always produce results. <br>" +
          '<br>' +
          ' I will use the same fortitude when governing you, the citizens, and make sure Ikaanos finally rises from its ashes after centuries of hardship. Yes, I will <strong>' +
          'make sure</strong>' +
          " that this poor, dilapidated nation, that can't even offer enough security to its own citizens, prospers like never before.  <br>" +
          '<br>' +
          ' And rest assured – all is forgiven. I will not harm any noble house, or any nobleman, who from this day on doesn’t raise a hand against The Third Republic. You will be able to prosper together with a new nation that puts its citizens first. </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.skillroll = random(1, 120);
      text(' ');
      s.chance = s.npc.av11.charisma;
      text(' ');
      s.chance += s.npc.av11.traitstarlet;
      text(' ');
      if (s.npc.av11.traitstarlet <= 10) {
        s.chance += 30;
      }
      text(' ');
      s.chance += s.npc.av11.willpower;
      text(' ');
      s.chance += s.npc.av11.aca;
      text(' ');
      s.chance += s.npc.av11.discipline;
      text(' ');
      s.chance /= 5;
      text(' ');
      s.chance = Math.round(s.chance);
      text(' ');
      t.base = 40;
      text(' ');
      if (s.diff >= 3) {
        t.base = 50;
      }
      text(' ');
      t.lib = 0;
      text(' ');
      t.prosp = 0;
      text(' ');
      t.control = 0;
      text(' ');
      if (s.faction.ikaanos.prosp <= 10) {
        t.prosp += 15;
      }
      text(' ');
      if (s.faction.ikaanos.prosp <= 30) {
        t.prosp += 15;
      }
      text(' ');
      if (s.faction.ikaanos.prosp >= 70) {
        t.prosp -= 15;
      }
      text(' ');
      if (s.faction.ikaanos.lib <= 20) {
        t.lib += 15;
      }
      text(' ');
      if (s.faction.ikaanos.lib >= 40) {
        t.lib -= 15;
      }
      text(' ');
      if (s.faction.ikaanos.lib >= 60) {
        t.lib -= 15;
      }
      text(' ');
      t.cashey = 500;
      text(' ');
      t.cashey -= s.ariareploot;
      text(' ');
      t.cashey += 114;
      text(' ');
      t.cashey *= 10000;
      text(' ');
      s.faction.rebel.money *= 0.75;
      text(' ');
      if (s.faction.rebel.money >= 1) {
        t.cashey += s.faction.rebel.money;
      }
      text(' ');
      s.rebcashy = true;
      html(' <strong>HISTORICAL EVENT EFFECTS ("THE SWALLOW\'S SPEECH"):</strong><br>');
      el('li', {}, () => {
        html("<strong>Aria's base chance:</strong> ");
        show(s.chance, '$chance');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Base penalty:</strong> -');
        show(t.base, '_base');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Prosperity modifier:</strong> ');
        if (t.prosp >= 0) {
          text('+');
        }
        show(t.prosp, '_prosp');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Liberty modifier:</strong> ');
        if (t.lib >= 0) {
          text('+');
        }
        show(t.lib, '_lib');
        text('.');
      });
      s.chance -= t.base;
      s.chance += t.prosp;
      s.chance += t.lib;
      html('<br><strong>RESULT:</strong> ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          show(s.chance, '$chance');
          text('.');
        });
      } else {
        el('div', { class: 'red' }, () => {
          show(s.chance, '$chance');
          text('.');
        });
      }
      html('<br><br>');
      if (s.chance >= 1) {
        html(
          '<div class="green"><strong>Successful event!</strong></div><br><br>' +
            " Aria's speech is a success and with ICS Zephyr and USS Seneca hovering above them, the noble families of Ikaanos see no other option that to fully accept Aria as their new Chancellor. ",
        );
        s.faction.ikaanos.power += 2500;
        s.faction.ikaanos.control = 35;
        html(
          '<br><br>' +
            " The church representatives look mildly interested, however, even if they seem to acknowledge Aria's new status. ",
        );
      } else {
        html(
          '<div class="red"><strong>Failed event!</strong></div><br><br>' +
            ' Aria is unable to impress the gathering of nobles. With ICS Zephyr and USS Seneca under rebel control, they reluctantly accept her as their new Chancellor but The Third Republic Control and Power values start with a noticeable penalty. ',
        );
        s.faction.ikaanos.power -= 500;
        s.faction.ikaanos.control = 10;
        html(
          '<br><br>' +
            ' The church representatives don’t look convinced either. You can almost smell trouble looking at the strangely adorned Moon Cardinals as they shake their heads and whisper to each other. ',
        );
        s.badrepstart = 1;
        text(' ');
      }
      html('<br><br>');
      el('li', {}, () => {
        html('<strong>New Control (Ikaanos):</strong> ');
        show(s.faction.ikaanos.control, '$faction.ikaanos.control');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>New Power Value (Ikaanos):</strong> ');
        show(s.faction.ikaanos.power, '$faction.ikaanos.power');
        text('.');
      });
      s.faction.ikaanos.money = t.cashey;
      s.faction.ikaanos.standing = 90;
      s.faction.ikaanos.leader = 'Aria Bianchi';
      s.quest_aria = 20;
      s.missiontake = true;
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        " The nobles are released back into Emerald City after Aria's speech is over and the newly appointed Chancellor hurries into the cleared office where some of her clerks have gathered The Second Republic's old logs, diaries and business details. <br>" +
          '<br><strong>Aria:</strong> <em>I have tons of work to do here.</em><br><br><br>',
      );
      t.npc = s.npc.av11;
      t.clearslot = t.npc.actnpc;
      t.clearslot += 1;
      include('ClearSlot');
      html(
        '<center><div class="tex19px blink_me"><strong>ARIA BIANCHI HAS LEFT YOUR HOUSEHOLD!</strong></div>' +
          '</center><br><br>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.willpower >= 15) {
          text(" We'll have to catch up later, ");
          show(s.pcFirstName, '$pcFirstName');
          html(
            ', you can find me here at The Palace or in the Old City Halls.  <br><br>' +
              ' And thank you, very much, for everything. I cannot express my gratitude enough for ALL PARTIES that helped us, including you, the house of ',
          );
          show(s.pcLastName, '$pcLastName');
          text(". Let's go out for a hunt or ");
          if (s.npc.av11.status === 10) {
            text('enjoy a dinner like the married couple we are');
          } else {
            text('a movie');
          }
          text(
            ' in a couple of weeks, okay? Now, however, the people of Ikaanos need their Chancellor to be 100% devoted to her cause.  ',
          );
        } else {
          text(
            " Master, I believe I must take care of some business here before we're able to meet, ehm, properly, again. I hope you understand. (Whisper) I will always be your servant but Ikaanos needs to see a strong, independent Chancellor taking on her role. At least for the first couple of weeks. ",
          );
        }
        html(
          '<br><br>' +
            " You've also earned yourself a respectable title and the retainer we talked about earlier. Professor Graves here will help you with all the details. You can find him at the old city hall. ",
        );
      });
      html(
        '<br><br><strong>NEW ROAMING NPC LOCATIONS ADDED (ACTIVE AFTER 14 DAYS)!</strong><br><strong>' +
          'NEW TITLE AND RETAINER OPTIONS ENABLED (OLD CITY HALL)!</strong><br><br><br>',
      );
      t.main = true;
      include('MissionComp');
      html('<br><br>');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 63) {
    text(' ');
    if (s.ionafirst === 3) {
      html(
        ' <strong>Iona:</strong> <em>' +
          "Changed your mind about that offer? It's only $25,000. You'll be rewarded. Trust me. This guy's the real deal.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.ionafirst === 2) {
      html(
        ' You call Iona to your office and ask: <br><br><em>' +
          'So, about that investment. Can you give me the details?</em><br><br>' +
          " Iona's eyes light up. She sounds like quite the business woman as she speaks: <br><br><em>" +
          "Absolutely, Sir. I'm starting to like it here and I think this deal would be to the benefit of both of us – well, the entire household actually. Let me explain. <br>" +
          '<br>' +
          " I know this Irish dregger down in Myrdalen who's an expert blacksmith. He could turn a rusty iron rod into a plasma rifle. Well, almost anyway. His \"bad side\", if you wanna call it that, is that he's not really into the business part. I know he's looking for someone to steer him in the right direction through an investment. He's also quite shy so he's not reaching out any arms, if you know what I mean. <br>" +
          '<br>' +
          " He knows me. If I could go and talk to him, and offer the guy, say, $25,000, we'd be looking at a daily 250–300-dollar return. Plus providing ourselves with Master Weapons.  <br>" +
          '<br>' +
          ' If you want me to do this, I have just one demand. I want a $15 salary, per day. Sounds good? </em>' +
          ' ',
      );
      s.ionafirst = 3;
      text(' ');
    }
    text(' ');
    if (s.ionafirst === 3) {
      html(
        '<br><br><strong><em>' +
          "Note! Accepting Iona's suggestion will immediately remove her (and $25,000) from your household!</em>" +
          '</strong> ',
      );
    }
    text(' ');
    if (s.ionafirst === 4) {
      html(
        " <strong>You:</strong> <em>Deal! Here's the cash. Let me know how it goes.</em><br><br>" +
          ' Iona smiles and take the pouch of gold dollars. <br><br><strong>Iona:</strong> <em>' +
          "You'll hear from me in two or three days. And don’t forget about those 15 bucks per day, okay? (wink)</em>" +
          '<br><br><div class="blink_me"><strong>Journal updated!</strong></div><br><br>',
      );
      s.missiontake = true;
      t.npc = s.npc.av44;
      t.clearslot = 44;
      include('ClearSlot');
      html(
        '<center> <div class="tex18px"><strong>IONA FARLEY HAS LEFT YOUR HOUSEHOLD!</strong></div> <br><br>' +
          '<br> </center>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 64) {
    text(' ');
    if (s.adpos === 0) {
      text('Iona, dressed only in her underwear, leaves the meadow and heads into the towering forests to the north.');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.dex = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterdex;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 20;
      html(
        ' You chase after Iona, over old haal tree logs and through the swampy brooks that flow from Damian Lake. The forests are covered in a thick mist, which is unfortunately to your disadvantage.  <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " It doesn’t take long before Iona Farley becomes exhausted and trips over a fallen haal branch. You've won the chase! <br>" +
            '<br><strong>Iona:</strong> <em>' +
            "(Panting) I… I'm so sorry, Sir. I've lost all the money and I couldn’t return. I was afraid you'd kill me! Some raiders took them in Marston Avenue. Please, please, have mercy.</em>" +
            "<br><br><strong>You:</strong> <em>We'll see about that, young lady.</em><br><br>",
        );
        include('MissionComp');
        html("<br><br> Iona's <strong>WILLPOWER (-10)</strong> has decreased! ");
        s.npc.av44.willpower -= 10;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Unfortunately, Iona is too quick and disappears into the thick undergrowth. This time, she's permanently gone. ",
        );
        s.ionafirst = 25;
        html('<br><br>');
        if (t.genmerc !== undefined) {
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Fuck. We lost her.</em>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 1002) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You present ');
      show(t.npc.girlname, '_npc.girlname');
      html(' to Sgt. Williams. <br><br><strong>Sgt. Williams:</strong> ');
      el('em', {}, () => {
        text(' We are always looking for more manpower over here, Commander ');
        show(s.pcLastName, '$pcLastName');
        text('. We will get ');
        if (t.npc.sex === 0) {
          text(' her ');
        } else {
          text(' him ');
        }
        text(' trained if you decide to leave ');
        if (t.npc.sex === 0) {
          text(' her ');
        } else {
          text(' him ');
        }
        text(' for us. ');
      });
    } else if (s.adpos === 1) {
      text(' You watch as ');
      show(t.npc.girlname, '_npc.girlname');
      html(' is led away by Sgt. Williams. <br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      html('<br><br>');
      if (s.faction.warlord1.power >= 100) {
        s.faction.warlord1.standfill += 15;
        html('<strong>Standing (Fort Sera)</strong> has increased! ');
      } else {
        text(' ');
        s.faction.warlord1.standing += 1;
        html(' <strong>Standing (Fort Sera)</strong>: +1 ');
      }
      text(' ');
      if (s.faction.warlord1.power <= 999) {
        s.faction.warlord1.power += 1;
        html('<br><br><strong>Power (Fort Sera):</strong> +1');
      }
      text(' ');
      t.donateevent = true;
      text(' ');
      s.faction.warlord1.men += 1;
      text(' ');
      t.clearslot = t.npc.actnpc;
      text(' ');
      t.clearslot += 1;
      text(' ');
      t.deathevent = true;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 1003) {
    text(' ');
    include('NewLoad');
    text('  ');
    t.cash = 500;
    text(' ');
    t.agecash = 0;
    text(' ');
    t.likesadistcash = 0;
    text(' ');
    t.fightcash = 0;
    text(' ');
    t.domesticcash = 0;
    text(' ');
    t.incpow = 0;
    text(' ');
    t.bodycash = 0;
    text(' ');
    if (s.aesss === undefined) {
      s.aesss = 0;
    }
    text('  ');
    t.maxstanding = 10;
    text('  ');
    t.cashneeded = 2500;
    text('  ');
    if (t.npc.sex === 0) {
      text(' ');
      t.likesadistcash = 0;
      text(' ');
      t.cash += t.npc.beauty * 15;
      text(' ');
      t.cash += t.npc.charisma * 15;
      text(' ');
      if (t.npc.age <= 19) {
        t.agecash += 1500;
      }
      text(' ');
      if (t.npc.age <= 29) {
        t.agecash += 500;
      }
      text(' ');
      if (t.npc.maxstamina >= 80) {
        t.bodycash += 500;
      }
      text(' ');
      if (t.npc.likesadist >= 30) {
        t.likesadistcash += 500;
      }
      text(' ');
      if (t.npc.likesadist >= 60) {
        t.likesadistcash += 1500;
      }
      text(' ');
      if (t.npc.likesadist >= 90) {
        t.likesadistcash += 2500;
      }
      text(' ');
      if (t.npc.melee >= 60) {
        t.fightcash += 200;
      }
      text(' ');
      if (t.npc.melee >= 90) {
        t.fightcash += 600;
        t.incpow += 2;
      }
      text(' ');
      if (t.npc.ranged >= 60) {
        t.fightcash += 200;
      }
      text(' ');
      if (t.npc.ranged >= 90) {
        t.fightcash += 600;
        t.incpow += 1;
      }
      text(' ');
      if (t.npc.domestic >= 60) {
        t.domesticcash += 800;
      }
      text(' ');
      if (t.npc.domestic >= 90) {
        t.domesticcash += 1200;
      }
      text(' ');
    } else {
      text('  ');
      if (t.npc.melee >= 60) {
        t.fightcash += 200;
      }
      text(' ');
      if (t.npc.melee >= 90) {
        t.fightcash += 600;
        t.incpow += 2;
      }
      text(' ');
      if (t.npc.melee >= 120) {
        t.fightcash += 600;
        t.incpow += 2;
      }
      text(' ');
      if (t.npc.ranged >= 60) {
        t.fightcash += 200;
      }
      text(' ');
      if (t.npc.ranged >= 90) {
        t.fightcash += 600;
        t.incpow += 2;
      }
      text(' ');
      if (t.npc.ranged >= 120) {
        t.fightcash += 600;
        t.incpow += 2;
      }
      text(' ');
      if (t.npc.maxstamina >= 80) {
        t.bodycash += 500;
      }
      text(' ');
      if (t.npc.maxstamina >= 100) {
        t.bodycash += 500;
      }
      text(' ');
      if (t.npc.maxstamina >= 120) {
        t.bodycash += 1000;
      }
      text(' ');
      if (t.npc.str >= 80) {
        t.bodycash += 500;
      }
      text(' ');
      if (t.npc.str >= 100) {
        t.bodycash += 500;
      }
      text(' ');
      if (t.npc.str >= 120) {
        t.bodycash += 1000;
      }
      text(' ');
    }
    text('  ');
    t.bonus = 0;
    text(' ');
    if (t.npc.sex === 0) {
      text('  ');
      if (s.weatherroll <= 1 && (t.npc.melee <= 59 || t.npc.ranged <= 89)) {
        text(' ');
        if (t.npc.domestic >= 60) {
          t.bonus = 500;
        }
        text(' ');
        t.bonusname = 'Maid';
        text(' ');
        t.demand = 'Domestic 60+.';
        text(' ');
        t.bonus2 = 500;
        text(' ');
      }
      text('  ');
      if (s.weatherroll === 2 && (t.npc.melee <= 59 || t.npc.ranged <= 89)) {
        text(' ');
        if (t.npc.dancing >= 60) {
          t.bonus = 800;
        }
        text(' ');
        t.bonusname = 'Dancer';
        text(' ');
        t.demand = 'Dancing 60+.';
        text(' ');
        t.bonus2 = 800;
        text(' ');
      }
      text('  ');
      if (s.weatherroll === 3 && (t.npc.melee <= 59 || t.npc.ranged <= 89)) {
        text(' ');
        if (t.npc.acro >= 60) {
          t.bonus = 800;
        }
        text(' ');
        t.bonusname = 'Acrobat';
        text(' ');
        t.demand = 'Acrobatics 60+.';
        text(' ');
        t.bonus2 = 800;
        text(' ');
      }
      text('  ');
      if (s.weatherroll >= 8 && (t.npc.melee <= 59 || t.npc.ranged <= 89)) {
        text(' ');
        if (t.npc.per >= 60) {
          t.bonus = 2000;
        }
        text(' ');
        t.bonusname = 'Performer';
        text(' ');
        t.demand = 'Performance 60+.';
        text(' ');
        t.bonus2 = 2000;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    t.cash += t.agecash;
    text(' ');
    t.cash += t.likesadistcash;
    text(' ');
    t.cash += t.fightcash;
    text(' ');
    t.cash += t.domesticcash;
    text(' ');
    t.cash += t.bodycash;
    text(' ');
    t.cash += t.bonus;
    text(' ');
    if (s.adpos === 0) {
      text(' You present ');
      show(t.npc.girlname, '_npc.girlname');
      html(" to one of Trademaster Stenwall's associates. <br><br>");
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft left' }, () => {
          html('<div class="signvendor">stats</div>');
          el('div', { class: 'padd60left' }, () => {
            if (t.npc.sex === 0) {
              html(' <strong>Required BEAUTY:</strong> ');
              if (t.npc.beauty >= 40) {
                html('<div class="green">40+.</div>');
              } else {
                html('<div class="red">40+.</div>');
                t.nodonate = true;
              }
              html('<br><strong>Required CHARISMA:</strong> ');
              if (t.npc.charisma >= 35) {
                html('<div class="green">35+.</div>');
              } else {
                html('<div class="red">35+.</div>');
                t.nodonate = true;
              }
              html('<br><strong>Required Age:</strong> ');
              if (t.npc.age <= 39) {
                html('<div class="green">39 or younger.</div>');
              } else {
                html('<div class="red">39 or younger.</div>');
                t.nodonate = true;
              }
              html('<br>');
              if (t.agecash >= 1) {
                html('<strong>Age bonus:</strong>');
                el('div', { class: 'green' }, () => {
                  text('+$');
                  print(setup.formatNumber(t.agecash));
                  text('.');
                });
                html('<br>');
              }
              text(' ');
              if (t.agecash >= 1) {
                html('<strong>Corruption bonus:</strong>');
                el('div', { class: 'green' }, () => {
                  text('+$');
                  print(setup.formatNumber(t.likesadistcash));
                  text('.');
                });
                html('<br>');
              }
              text(' ');
              if (t.fightcash >= 1) {
                html('<strong>Skill bonus (fighting):</strong>');
                el('div', { class: 'green' }, () => {
                  text('+$');
                  print(setup.formatNumber(t.fightcash));
                  text('.');
                });
                html('<br>');
              }
              text(' ');
              if (t.domesticcash >= 1) {
                html('<strong>Skill bonus (domestic):</strong>');
                el('div', { class: 'green' }, () => {
                  text('+$');
                  print(setup.formatNumber(t.domesticcash));
                  text('.');
                });
                html('<br>');
              }
              text(' ');
              if (t.bonusname !== undefined) {
                hovertip(
                  () => {
                    show(t.demand, '_demand');
                  },
                  () => {
                    el('strong', {}, () => {
                      text('In demand (');
                      show(t.bonusname, '_bonusname');
                      text('):');
                    });
                  },
                );
                text(' ');
                if (t.bonus >= 1) {
                  el('div', { class: 'green' }, () => {
                    text('+$');
                    print(setup.formatNumber(t.bonus2));
                    text('.');
                  });
                } else {
                  text('  ');
                  hovertip(
                    () => {
                      html('<center>prerequisites not met!<br>(skill 60+)</center>');
                    },
                    () => {
                      el('div', { class: 'red' }, () => {
                        text('+$');
                        print(setup.formatNumber(t.bonus2));
                        text('.');
                      });
                    },
                  );
                  text(' ');
                }
                html('<br>');
              }
              text(' ');
            }
            text('  ');
            if (t.npc.sex === 1) {
              html(' <strong>Required STRENGTH:</strong> ');
              if (t.npc.str >= 30) {
                html('<div class="green">30+.</div>');
              } else {
                html('<div class="red">30+.</div>');
                t.nodonate = true;
              }
              html('<br><strong>Required STAMINA:</strong> ');
              if (t.npc.maxstamina >= 35) {
                html('<div class="green">35+.</div>');
              } else {
                html('<div class="red">35+.</div>');
                t.nodonate = true;
              }
              html('<br>');
              if (t.fightcash >= 1 && t.nodonate === undefined) {
                html('<strong>Skill bonus (fighting):</strong>');
                el('div', { class: 'green' }, () => {
                  text('+$');
                  print(setup.formatNumber(t.fightcash));
                  text('.');
                });
                html('<br>');
              }
              text(' ');
            }
            text('  ');
            if (t.bodycash >= 1 && t.nodonate === undefined) {
              html('<strong>Skill bonus (BODY):</strong>');
              el('div', { class: 'green' }, () => {
                text('+$');
                print(setup.formatNumber(t.bodycash));
                text('.');
              });
              html('<br>');
            }
          });
        });
        el('div', { class: 'vendorleft left' }, () => {
          if (t.nodonate === undefined) {
            html('<div class="signvendor">EFFECTS</div>');
            el('div', { class: 'padd60left' }, () => {
              html('<strong>Power (Aesir):</strong>');
              el('div', { class: 'green' }, () => {
                text('+');
                show(t.incpow, '_incpow');
                text('.');
              });
              html('<br>');
              if (s.aesss < t.maxstanding && t.cash >= t.cashneeded) {
                html('<strong>Standing:</strong><div class="green">+1. </div> (');
                show(s.aesss, '$aesss');
                text('/');
                show(t.maxstanding, '_maxstanding');
                html(')<br>');
                s.aesss1 = 1;
              }
              text(' ');
              if (t.npc.melee >= 90 && t.npc.ranged >= 60) {
                html(' <strong>Warriors (Aesir Tribe)</strong>: <div class="green">+1.</div><br>');
              }
            });
          }
        });
      });
      if (t.nodonate === true) {
        t.cash = 0;
      }
      html('<br><br>');
      el('center', {}, () => {
        html('<strong>MONEY OFFERED:</strong> $');
        print(setup.formatNumber(t.cash));
      });
      t.ran = random(1, 10);
      html('<br><strong>Aesir tradesman:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.sex === 0) {
          text('  ');
          if (t.nodonate === true) {
            text(' ');
            if (t.ran === 1) {
              text("No. She doesn't meet our standards.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I don't think she would fit the halls of Odensborg. Look at that bland face. Ikaanos has better to offer.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('Her skills, and appearance, fall short of what we require.');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Laughs) This?? She lacks the qualities we look for.');
            }
            text(' ');
            if (t.ran === 5) {
              text('(Laughs) I cannot see HER serving in the Aesir court.');
            }
            text(' ');
            if (t.ran === 6) {
              text('(Laughs) You have to do better, ');
              show(s.mctitle, '$mctitle');
              text('. She is not suitable for our ways.');
            }
            text(' ');
            if (t.ran === 7) {
              text('I doubt she would be chosen by any man. Sorry, ');
              show(s.mctitle, '$mctitle');
              text(". You'll have to do better.");
            }
            text(' ');
            if (t.ran === 8) {
              text('Her abilities and appearance do not match our expectations.');
            }
            text(' ');
            if (t.ran === 9) {
              text("She is ill-suited for the responsibilities here. I don't think we can take her.");
            }
            text(' ');
            if (t.ran === 10) {
              text(
                'I do not see her place among our kind. Look at that bland face. Ikaanos has better girls to offer.',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('She meets our standards perfectly!');
            }
            text(' ');
            if (t.ran === 2) {
              text('I believe she would fit well within the halls of the Aesir.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Her skills are exactly what we require. And she's not that bad-looking, to be honest.");
            }
            text(' ');
            if (t.ran === 4) {
              text('Yes. She definitely possesses the qualities we value in our people.');
            }
            text(' ');
            if (t.ran === 5) {
              text('I can see her serving admirably in the Aesir court.');
            }
            text(' ');
            if (t.ran === 6) {
              text('She is well-suited to our ways. Good face. Lean body.');
            }
            text(' ');
            if (t.ran === 7) {
              text('(Evil glare) I have no doubt she would thrive among the Aesir.');
            }
            text(' ');
            if (t.ran === 8) {
              text('Her abilities align perfectly with our expectations.');
            }
            text(' ');
            if (t.ran === 9) {
              text('We can definitely take this girl into the halls of Odensborg.');
            }
            text(' ');
            if (t.ran === 10) {
              text('I can see her place firmly among our kind! Good job, ');
              show(s.mctitle, '$mctitle');
              text('.');
            }
            text(' ');
            if (t.npc.melee >= 90 && t.npc.ranged >= 60) {
              if (t.npc.beauty >= 60) {
                text("While she's pretty,");
              } else {
                text('While most females become courtesans,');
              }
              text(' this girl is a good candidate for our hird. Shield-maiden ');
              show(t.npc.girlname, '_npc.girlname');
              text('. ');
              t.valkyria = true;
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.nodonate === true) {
            text(' ');
            if (t.ran === 1) {
              text('Too frail. He would break before the first harvest.');
            }
            text(' ');
            if (t.ran === 2) {
              text('There is no strength in this man - neither field nor shield would have him.');
            }
            text(' ');
            if (t.ran === 3) {
              text('His body is unfit for labor, and his spirit unfit for the hird.');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Laughs) He lacks the endurance required for New Vetlanda.');
            }
            text(' ');
            if (t.ran === 5) {
              text("No weight behind his arms. He would not last a season. We'll pass on this man.");
            }
            text(' ');
            if (t.ran === 6) {
              text('This one is weak of frame and weaker of will.');
            }
            text(' ');
            if (t.ran === 7) {
              text('Not approved. He would slow the others down, whether in the fields or on the line.');
            }
            text(' ');
            if (t.ran === 8) {
              text('There is nothing here worth shaping into a worker or a warrior. Get him out of my sight.');
            }
            text(' ');
            if (t.ran === 9) {
              text('He is not worth the food he would consume.');
            }
            text(' ');
            if (t.ran === 10) {
              text('No. Neither New Vetlanda nor the hird has use for him.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('Strong arms and a steady gaze. He will serve well in the fields of New Vetlanda.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Good. We'll see what we can do with this man.");
            }
            text(' ');
            if (t.ran === 3) {
              text('This one is made for hard labor - ');
              if (t.npc.ranged >= 60 && t.npc.melee >= 90) {
                text('a perfect candidate for the hird.');
              } else {
                text('New Vetlanda will make use of him.');
              }
            }
            text(' ');
            if (t.ran === 4) {
              text('There is discipline in him. Given time, he may yet stand shield to shield with the hird.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Good. Solid build. We will not waste his strength.');
            }
            text(' ');
            if (t.ran === 6) {
              text('He bears the marks of toil already. The ');
              if (t.npc.ranged >= 60 && t.npc.melee >= 90) {
                text('hird');
              } else {
                text('fields');
              }
              text(' will feel familiar to him.');
            }
            text(' ');
            if (t.ran === 7) {
              text('A broad frame and clear eyes - he could be shaped into a serviceable warrior.');
            }
            text(' ');
            if (t.ran === 8) {
              text('We will put this man to work, and he will earn his keep many times over.');
            }
            text(' ');
            if (t.ran === 9) {
              text('There is fire in him. Break it properly, and the hird may eventually claim this man.');
            }
            text(' ');
            if (t.ran === 10) {
              text('Whether behind a plow or behind a shield, he will be of use to us.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    } else if (s.adpos === 1) {
      delete s.aesss1;
      html('<br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me tex18px uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      html('<br><br> You watch as ');
      show(t.npc.girlname, '_npc.girlname');
      html(' is led down a dimly lit corridor and out of sight to an uncertain future.  <br><br>');
      if ((s.aesss < t.maxstanding && t.cash >= t.cashneeded) || t.incpow >= 1) {
        html(' <strong>EFFECTS</strong> ');
      }
      text(' ');
      if (s.aesss < t.maxstanding && t.cash >= t.cashneeded) {
        html('<br>');
        s.aesss += 1;
        html('<strong>Standing (Aesir Tribe):</strong><div class="green">+1.</div> (');
        show(s.aesss, '$aesss');
        text('/');
        show(t.maxstanding, '_maxstanding');
        text(') ');
        s.faction.viking.standing += 1;
        text(' ');
      }
      text(' ');
      if (t.incpow >= 1) {
        html('<br><strong>Power (Aesir Tribe)</strong>: ');
        el('div', { class: 'green' }, () => {
          text('+');
          show(t.incpow, '_incpow');
          text('.');
        });
        s.faction.viking.power += t.incpow;
      }
      text(' ');
      if (t.npc.melee >= 90 && t.npc.ranged >= 60) {
        html('<br><strong>Warriors (Aesir Tribe)</strong>: <div class="green">+1.</div>');
        s.faction.viking.men += 1;
        if (t.npc.sex === 0) {
          t.valkyria = true;
        }
      }
      text(' ');
      t.donateevent = true;
      text(' ');
      t.clearslot = t.npc.actnpc;
      text(' ');
      t.clearslot += 1;
      text(' ');
      t.deathevent = true;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 1004 && !setup.raanaModuleEnabledV16146('zapin') && s.guardsend === true) {
    delete s.guardsend;
    s.adpos = 0;
  }
  text(' ');
  if (setup.raanaModuleEnabledV16146('zapin')) {
    text('  ');
    if (s.mscaving === 1004) {
      text(' ');
      include('NewLoad');
      text('  ');
      t.stab = 10;
      text(' ');
      if (t.npc.willpower >= 7) {
        text(' ');
        if (t.npc.masterlove <= 9) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.masterlove <= 19) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 5) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 15) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.body >= 6 && t.npc.masterlove <= 14) {
          t.stab -= 6;
        }
        text(' ');
        if (t.npc.body >= 7 && t.npc.masterlove <= 14) {
          t.stab -= 6;
        }
        text(' ');
        if (t.npc.ranged >= 60 && t.npc.masterlove <= 14) {
          t.stab -= 20;
        }
        text(' ');
        if (t.npc.melee >= 60 && t.npc.masterlove <= 14) {
          t.stab -= 20;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
        text(' ');
        if (t.npc.ranged >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.ranged >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.masterlove >= 75) {
          t.stab += 10;
        }
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot9.other5 >= 1) {
        t.stab /= s.mch.yardslot9.other5;
      }
      text(' ');
      t.stab = Math.round(t.stab);
      text('  ');
      if (t.npc.masterlove >= 50) {
        text(' ');
        if (t.npc.ranged >= 40) {
          t.guard = true;
        }
        text(' ');
        if (t.npc.melee >= 40) {
          t.guard = true;
        }
        text(' ');
      }
      text('  ');
      t.guardstab = 0;
      text(' ');
      if (t.npc.willpower >= 7) {
        text(' ');
        if (t.npc.masterlove <= 9) {
          t.guardstab -= 10;
        }
        text(' ');
        if (t.npc.masterlove <= 19) {
          t.guardstab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 5) {
          t.guardstab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 15) {
          t.guardstab -= 10;
        }
        text(' ');
        if (t.npc.body >= 6 && t.npc.masterlove <= 14) {
          t.guardstab -= 6;
        }
        text(' ');
        if (t.npc.body >= 7 && t.npc.masterlove <= 14) {
          t.guardstab -= 6;
        }
        text(' ');
        if (t.npc.ranged >= 60 && t.npc.masterlove <= 14) {
          t.guardstab -= 20;
        }
        text(' ');
        if (t.npc.melee >= 60 && t.npc.masterlove <= 14) {
          t.guardstab -= 20;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
        text(' ');
        if (t.npc.ranged >= 50) {
          t.guardstab += 10;
        }
        text(' ');
        if (t.npc.ranged >= 80) {
          t.guardstab += 10;
        }
        text(' ');
        if (t.npc.melee >= 50) {
          t.guardstab += 10;
        }
        text(' ');
        if (t.npc.melee >= 80) {
          t.guardstab += 10;
        }
        text(' ');
        if (t.npc.masterlove >= 75) {
          t.guardstab += 10;
        }
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot9.other8 >= 1) {
        text(' ');
        t.guardstab /= s.mch.yardslot9.other8;
        text(' ');
      }
      text(' ');
      t.guardstab = Math.round(t.guardstab);
      text(' ');
      t.guardstab += 10;
      text(' ');
      if (t.guardstab < 10) {
        text(' ');
        t.guardstab = 10;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot9.other5 >= 50) {
        t.workerfull = true;
      }
      text(' ');
      if (s.adpos === 0) {
        text(' You contemplate on sending ');
        show(t.npc.girlname, '_npc.girlname');
        text(' off to work at the remote farm in Zapin fields. Doing so will permanently remove ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          ' from the game! <br><br> A transfer also costs $100 in shipping fees. <br><br><strong>' +
            'Worker Stability modifier:</strong> ',
        );
        if (t.stab >= 0) {
          text('+');
        }
        show(t.stab, '_stab');
        html('.<br>');
        if (t.guard === true) {
          html('<strong>Guard Stability modifier:</strong> +');
          show(t.guardstab, '_guardstab');
          html('.<br>');
        }
        text(' ');
        if (t.guard !== true) {
          html(
            '<br><center><strong>Guard assignment prerequisites not met!</strong><br> <em>' +
              '(Requires Affection Friendly+ and either Melee </em>or<em> Ranged weapon skill 40+)!</em> </center>',
          );
        }
        text(' ');
      } else if (s.adpos === 1) {
        html('<br><br>');
        el('center', {}, () => {
          el('div', { class: 'blink_me bigtex uppernocut' }, () => {
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(' has been removed from your household!');
            });
          });
        });
        if (s.guardsend === true) {
          s.mch.yardslot9.other8 += 1;
          s.mch.yardslot9.other6 += t.guardstab;
          html('<br><br><strong>Guard Stability modifier:</strong> +');
          show(t.guardstab, '_guardstab');
          html('.<br>');
        } else {
          s.mch.yardslot9.other5 += 1;
          s.mch.yardslot9.other6 += t.stab;
          html('<br><br><strong>Worker Stability modifier:</strong> ');
          if (t.stab >= 0) {
            text('+');
          }
          show(t.stab, '_stab');
          html('.<br>');
        }
        text(' ');
        if (s.mch.yardslot9.other6 > 100) {
          text(' ');
          s.mch.yardslot9.other6 = 100;
          text(' ');
        }
        html(' <strong>Current Stability (Zapin Fields):</strong> ');
        show(s.mch.yardslot9.other6, '$mch.yardslot9.other6');
        text('. ');
        delete s.guardsend;
        text(' ');
        s.cash -= 100;
        text(' ');
        t.donateevent = true;
        text(' ');
        t.clearslot = t.npc.actnpc;
        text(' ');
        t.deathevent = true;
        text(' ');
        t.clearslot += 1;
        text(' ');
        include('ClearSlot');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  } else {
    text('  ');
    if (s.mscaving === 1004) {
      text(' ');
      include('NewLoad');
      text(' ');
      t.stab = 10;
      text(' ');
      if (t.npc.willpower >= 7) {
        text(' ');
        if (t.npc.masterlove <= 9) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.masterlove <= 19) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 5) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 15) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.body >= 6 && t.npc.masterlove <= 14) {
          t.stab -= 6;
        }
        text(' ');
        if (t.npc.body >= 7 && t.npc.masterlove <= 14) {
          t.stab -= 6;
        }
        text(' ');
        if (t.npc.ranged >= 60 && t.npc.masterlove <= 14) {
          t.stab -= 20;
        }
        text(' ');
        if (t.npc.melee >= 60 && t.npc.masterlove <= 14) {
          t.stab -= 20;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
        text(' ');
        if (t.npc.ranged >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.ranged >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.masterlove >= 75) {
          t.stab += 10;
        }
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot9.other5 >= 1) {
        t.stab /= s.mch.yardslot9.other5;
      }
      text(' ');
      if (s.mch.yardslot9.other5 >= 50) {
        t.workerfull = true;
      }
      text(' ');
      t.stab = Math.round(t.stab);
      text(' ');
      if (s.adpos === 0) {
        text(' You contemplate on sending ');
        show(t.npc.girlname, '_npc.girlname');
        text(' off to work at the remote farm in Zapin fields. Doing so will permanently remove ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          ' from the game! <br><br> A transfer also costs $100 in shipping fees. <br><br><strong>' +
            'Stability modifier:</strong> ',
        );
        if (t.stab >= 0) {
          text('+');
        }
        show(t.stab, '_stab');
        html('.<br>');
      } else if (s.adpos === 1) {
        html('<br><br>');
        el('center', {}, () => {
          el('div', { class: 'blink_me bigtex uppernocut' }, () => {
            el('strong', {}, () => {
              show(t.npc.girlname, '_npc.girlname');
              text(' has been removed from your household!');
            });
          });
        });
        s.mch.yardslot9.other5 += 1;
        html('<br><br><strong>Stability modifier:</strong> ');
        if (t.stab >= 0) {
          text('+');
        }
        show(t.stab, '_stab');
        html('.<br>');
        s.mch.yardslot9.other6 += t.stab;
        if (s.mch.yardslot9.other6 > 100) {
          text(' ');
          s.mch.yardslot9.other6 = 100;
          text(' ');
        }
        html('<strong>Current Stability (Zapin Fields):</strong> ');
        show(s.mch.yardslot9.other6, '$mch.yardslot9.other6');
        text('. ');
        s.cash -= 100;
        text(' ');
        t.donateevent = true;
        text(' ');
        t.clearslot = t.npc.actnpc;
        text(' ');
        t.deathevent = true;
        text(' ');
        t.clearslot += 1;
        text(' ');
        include('ClearSlot');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 1005) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You contemplate on sending ');
      show(t.npc.girlname, '_npc.girlname');
      html(' off to work at the Kahill mine. Doing so will <strong>permanently remove</strong> ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' from the game! <br><br> A transfer also costs $100 in shipping fees. <br><br>');
      if (t.npc.masterlove >= 50) {
        text(' ');
        if (t.npc.ranged >= 40) {
          t.guard = true;
        }
        text(' ');
        if (t.npc.melee >= 40) {
          t.guard = true;
        }
        text(' ');
      }
      if (s.mch.yardslot10.other5 >= 75) {
        t.workerfull = true;
      }
      html('<br><br>');
      if (t.guard !== true) {
        html(
          '<center><strong>Guard assignment prerequisites not met!</strong> <br><em>' +
            '(Requires Affection Friendly+ and either Melee </em>or<em> Ranged weapon skill 40+)!</em></center>',
        );
      }
      text(' ');
    } else if (s.adpos === 1) {
      html('<br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      if (s.guardsend === true) {
        text(' ');
        s.mch.yardslot10.other8 += 1;
        text(' ');
      } else {
        text(' ');
        s.mch.yardslot10.other5 += 1;
        text(' ');
      }
      delete s.guardsend;
      s.cash -= 100;
      t.donateevent = true;
      t.clearslot = t.npc.actnpc;
      t.deathevent = true;
      t.clearslot += 1;
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 1006) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You contemplate on sending ');
      show(t.npc.girlname, '_npc.girlname');
      html(' off to work at the Silfren mine. Doing so will <strong>permanently remove</strong> ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' from the game! <br><br> A transfer also costs $100 in shipping fees. <br><br>');
      if (t.npc.masterlove >= 50) {
        text(' ');
        if (t.npc.ranged >= 40) {
          t.guard = true;
        }
        text(' ');
        if (t.npc.melee >= 40) {
          t.guard = true;
        }
        text(' ');
      }
      if (s.mch.yardslot11.other5 >= 75) {
        t.workerfull = true;
      }
      html('<br><br>');
      if (t.guard !== true) {
        html(
          '<center><strong>Guard assignment prerequisites not met!</strong> <br><em>' +
            '(Requires Affection Friendly+ and either Melee </em>or<em> Ranged weapon skill 40+)!</em></center>',
        );
      }
      text(' ');
    } else if (s.adpos === 1) {
      html('<br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      if (s.guardsend === true) {
        text(' ');
        s.mch.yardslot11.other8 += 1;
        text(' ');
      } else {
        text(' ');
        s.mch.yardslot11.other5 += 1;
        text(' ');
      }
      delete s.guardsend;
      s.cash -= 100;
      t.donateevent = true;
      t.clearslot = t.npc.actnpc;
      t.deathevent = true;
      t.clearslot += 1;
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 65) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You decide to bring ');
      show(t.npc.girlname, '_npc.girlname');
      html(' over to Mr. Furry and see what he thinks about her. <br><br><strong>Mr. Furry:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.age >= 23) {
          text(" Too old. You know what, I'll take her for $500. No questions asked. ");
        } else if (t.npc.girlid === 1) {
          text(
            " Oh, a slim-waisted Scandie? What a treat. This girl looks familiar somehow. … Anyway. I'll take her as my own personal slave. I hope she has enough endurance (laughter). Otherwise, we're in for a long, exhausting bootcamp her and I. I'm gonna chip in some extra gold for this small flower. $5,000. That's a generous price. ",
          );
        } else if (t.npc.girlid === 44) {
          text(' I… IONA? WHAT THE FUCK DID YOU DO? Where have you been? Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". This girl's mine. It's my wife. MY EX-WIFE! There must've been some form of misunderstanding.  ");
        } else if (t.npc.body <= 2) {
          text(' Ah. Great. Slim-waisted, petite. Just what the customers want. ');
        } else if (t.npc.age <= 19) {
          text(" A bit broad around the hips but young enough to satisfy most customers. I'll take her. ");
        } else if (t.npc.beauty >= 60) {
          text(" Maybe not the youngest woman around but she's rather cute. I'll take her. ");
        } else {
          text(" She'll probably do. Not much to display, I'm afraid, but okay. It's a deal. ");
        }
        html('<br><br>');
        if (t.npc.girlid !== 1 && t.npc.girlid !== 44 && t.npc.age <= 22) {
          text(' And you know the price, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". $1,500 and she's no longer your problem.  ");
        }
        text(' ');
      });
      text(' ');
      if (t.npc.girlid === 1) {
        html(' <strong>Lovisa:</strong> ');
        el('em', {}, () => {
          text('(Whisper) Oh, Gods, please, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ", don't sell me to this monster. He's an enemy of Mr. Robert. I remember how they had a business dispute some years ago. ",
          );
        });
        text(' ');
      }
      text(' ');
      if (t.npc.girlid === 44) {
        html(
          ' <strong>Iona:</strong> <em>Hey, Albert! I can explain. I… I had a…</em><br><br><strong>' +
            'Mr. Furry:</strong> <em>' +
            "Enough of your lies. You fooled me. You're gonna pay back everything. Somehow. Whore! It was someone else, wasn’t it?</em>" +
            '<br><br><strong>Iona:</strong> <em>There was never someone else, Albert (long pause).</em><br><br>' +
            '<strong>Mr. Furry:</strong> ',
        );
        el('em', {}, () => {
          text('Sign this girl over to me, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". We'll be allies if you do. Trust me, it is to your fullest advantage. I'll chip in $50,000 as a bonus.",
          );
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.atfurrys = true;
      text(' ');
      t.selling = true;
      html(' <strong>You:</strong> <em>Here you go, document signed!</em><br><br>');
      if (t.npc.girlid === 44) {
        html(
          " Mr. Furry takes off Iona's top and starts patting her naked upper body with his enormous hands. <br>" +
            '<br><strong>Furry:</strong> <em>' +
            'You and I are going to have a long, long conversation now, you hear? There are many things that needs to be set right.</em>' +
            '<br><br><strong>Iona:</strong> <em>Albert. As I said. I can expla…</em><br><br><strong>' +
            'Furry:</strong> ',
        );
        el('em', {}, () => {
          html('Hush, little flower. You know what The Moons say about liars?<br><br>You can leave us, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Close the door behind you.');
        });
        text(' ');
      } else {
        html(" <strong>Furry:</strong> <em>A pleasure doin' business with you.</em> ");
      }
      html('<br><br><br>');
      t.selli = 1500;
      if (t.npc.age >= 23) {
        t.selli = 500;
      }
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      html('<br><br>');
      el('strong', {}, () => {
        text('New occupation (');
        show(t.npc.girlname, '_npc.girlname');
        text('):');
      });
      text(' ');
      if (t.npc.girlid === 1) {
        text(" Furry's personal sex slave.  ");
        t.selli = 5000;
        text(' ');
      } else if (t.npc.girlid === 44) {
        text(' Only The Moons know! ');
      } else if (t.npc.body <= 2) {
        text(' Prostitute. ');
      } else if (t.npc.age <= 19) {
        text(' First class floor crawler. ');
      } else if (t.npc.beauty >= 70) {
        text(' Erotic performer. ');
      } else if (t.npc.dancing >= 70) {
        text(' Erotic dancer. ');
      } else if (t.npc.aca >= 80) {
        text(' Nude story teller. ');
      } else {
        text(' Second class Floor Crawler. ');
      }
      html('<br><strong>Sold slaves (Furry):</strong> ');
      show(s.furrysell, '$furrysell');
      text('. ');
      if (t.npc.girlid === 44) {
        html('<br><br><strong>New city effect (Redhaven):</strong> Ally of Mr. Furry. ');
        s.disp_furry = 100;
        text(' ');
        t.selli = 50000;
        text(' ');
      }
      text(' ');
      s.girlid = 99;
      text(' ');
      s.furrysell += 1;
      text(' ');
      s.cash += t.selli;
      text(' ');
      s.removebutt = true;
      text(' ');
      t.clearslot = t.npc.actnpc;
      text(' ');
      t.clearslot += 1;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 66) {
    text(' ');
    if (s.adpos2 === 0) {
      html(
        " You disembark inside a hidden cove, about 100 yards south of Camp Yoshida's Pier, and start walking through the swampy grasslands that leads up to Zapin Fields. <br>" +
          '<br><strong>Averil:</strong> <em>' +
          "There. Behind those hills (shivering voice). We're really close now.</em>",
      );
      s.aveen1 = 1;
      s.aveen2 = 1;
      s.aveen3 = 1;
      html('<br><br>');
      s.quest_ave = 2;
      html('<div class="blink_me"> <strong>Journal updated!</strong> </div>');
    }
    text(' ');
    if (s.adpos2 === 1) {
      html(
        ' <strong>You:</strong> <em>Tell me more about this Yoshida guy. And why did he sell you?</em><br>' +
          '<br><strong>Averil:</strong> ',
      );
      el('em', {}, () => {
        html(
          'Mast… Major Yoshida was a very… hungry guy. Hungry for young women. He wanted to taste his merchandise, which he did, daily. And I was his favorite for an unusually long time. <br>' +
            '<br>' +
            ' Last memory I have of him is the "Kymanto inspection day". That\'s when he sold us. Yoshida commanded all his slaves undressed, even the guys, and made a thorough inspection of "the goods" before sending us off. <br>' +
            '<br>',
        );
        if (t.anselhere === true) {
          text(
            "  I've been holding this off for a very long time but you were there too, Ansel. Don’t you remember me? ",
          );
        } else {
          text(
            ' Oh. And one of the guards back then was that slimy friend of yours. Ansel Motte. He was only there for a couple of weeks if I remember correctly. Booted for being a pain in the ass. He never touched me but he was a real creep. ',
          );
        }
        text(' ');
      });
      text(' ');
      if (t.anselhere === true) {
        html(
          '<br><br><strong>Ansel:</strong> <em>' +
            "Ehh… My memory's a bit vague but I remember workin' the ranches around here some time ago. Might've… stopped by Zapin for a couple of weeks (forced smile). I don’t recall your face exactly. It's been years. (shrugs innocently) <br>" +
            "<br> Okay crew! Let's move! </em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 2) {
      html(
        " <strong>You:</strong> <em>Hmm, that's unfortunate. I'm not surprised he was there, however. <br>" +
          '<br>' +
          ' How would you feel if you confronted him again? This time with a large piece of metal in your hands. </em>' +
          '<br><br><strong>Averil:</strong> <em>' +
          "Ehm, that would probably be a very thrilling experience (grin). … You know I've carried him with me all this time. Mr. Yoshida gave me a gift the night before I left for Kymanto. One of the handcuff rings that bound me during my first night at his camp. Somehow, I cannot get rid of it. <br>" +
          '<br> He said: "This will always remind you of who your real master is, my flower." </em><br><br>' +
          ' Averil turns quiet and stares out over the beautiful Red River Basin. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>We should probably head for those trees over there. We can't stay out here in the open.</em> ");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 67) {
    text(' ');
    s.ownzapin = 1;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' A minute after the violent gunfight has turned quiet, a group of almost a dozen peasant slaves emerge from the simple longhouses dominating the center of the camp.  <br>' +
          '<br> An old gentleman speaks out first: <br><br><em>' +
          'Please have mercy. We affirm you as our new Master.</em><br><br>',
      );
      if (s.npc.av10.state >= 0) {
        html(" Averil's <strong>Jaded trait value (-100)</strong> has decreased! ");
        s.npc.av10.traitjaded = 0;
        s.npc.av10.masterlove += 5;
        html("<br><br> Averil's <strong>Affection (+5)</strong> toward you has increased! ");
      } else {
        text(' Unfortunately, Averil is no longer alive to witness the conquest of Camp Yoshida. ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Who are you? Where are you from?</em><br><br><strong>Camp Elder:</strong>' +
          ' <em>' +
          "We are a diverse lot, my Lord. I'm from Lake Tarnasok, two others here are also from the same village as I am. We got two girls from the tribal kingdoms, a few captured during the border wars and a married couple from Hakusan. <br>" +
          '<br>' +
          ' (Trembling voice) All of us are now your humble servants. Master Yoshida barely used the fields here in Zapin – he was a slaver, not a farmer. I am certain we could grow crops here if you let us stay.  </em>' +
          '<br><br><strong>Workers (+7)</strong> added to Zapin Fields! ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 68) {
    text(' ');
    if (s.action2 !== true) {
      text(' ');
      if (s.adpos === 0) {
        html(
          'You spot Nadarian Wolf sitting in a secluded booth in the furthest corner of the restaurant.  <br>' +
            '<br> The professor greets you with a nod as you approach him. <br><br><strong>Prof. Wolf:</strong> ',
        );
        el('em', {}, () => {
          show(s.mctitle, '$mctitle');
          text('. Please, sit. ');
        });
        text(' ');
        if (t.budhere === true) {
          html(
            '<br><br><strong>Bud:</strong> <em>' +
              "Wow. Look at the dishes over there yo. I'm gonna get wasted AND stuffed.</em><br><br><strong>" +
              'Prof. Wolf:</strong> <em>Why did you bring this clown with you?</em><br><br><strong>Bud:</strong> ',
          );
          el('em', {}, () => {
            text('Yo, not cool, man. Hey ');
            show(s.pcFirstName, '$pcFirstName');
            text(". I'll be at the bar. Tell me when you've finished, okay?");
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          'You place yourself at the table opposite Professor Wolf. A waitress is standing close by, ready to take any orders. <br>' +
            '<br><strong>Professor Wolf:</strong> <em>' +
            "A plate of tonight's special for me. It's Indonesian, correct?</em><br><br><strong>" +
            'Waitress:</strong> ',
        );
        el('em', {}, () => {
          text("You're right, ");
          if (s.courtlevel >= 4) {
            show(s.mctitle, '$mctitle');
          } else {
            text('Professor');
          }
          text(" (smile). I'll have it ready in a minute. And what about your ");
          if (s.quest_aria >= 25 && s.quest_aria <= 98) {
            text('very prominent');
          }
          text(' friend here?');
        });
        html('<br><br><strong>Professor Wolf:</strong> <em>I think he can speak for himself.</em>  ');
      }
      text(' ');
      if (s.adpos === 3) {
        text(' ');
        if (s.adpos2 >= 1) {
          text(
            ' You look up at Nadarian Wolf after chewing through a delicious piece of fish and say with a discrete voice: ',
          );
        } else {
          text(' You lean over the table and say with a discrete voice: ');
        }
        html('<br><br><em>So, Professor Wolf. Why did you call on me?</em><br><br>');
        if (s.action10b === true) {
          html(
            " Prof. Wolf, who's eating his rice and fried faun fish with good appetite, responds after a moment's silence: <br>" +
              '<br><em>' +
              " Ah. Yes. The subject of tonight's meeting. We might as well get to it. I didn’t send you a letter because I'm looking for friends. I'm way too busy for that.   </em>" +
              ' ',
          );
        } else {
          html(
            " Prof. Wolf, who's eating his rice and faun fish with good appetite, gives you an irritated glare before responding: <br>" +
              '<br><em>' +
              " You want to go right to the point, even if we're not in the lecture room. Understandable, considering what we are dealing with. </em>" +
              ' ',
          );
        }
        html(
          '<br><br><em>' +
            " (Low voice) So, it turns out we got a little problem. Not so little anymore actually. (Long pause) There's a group of people, consisting of maybe a dozen gentlemen. You wouldn’t notice any peculiar about them out in the open; they look just like your ordinary dilettante or Academy lecturer if you'd pass them on the street.  <br>" +
            '<br>' +
            " They've been buzzing lately, however, preparing for something. I don’t know what it is but it has made me and a few others worried. It involves things that you've encountered before, so I hope you understand the severity of this matter.  <br>" +
            '<br>' +
            " Anyway. I'd like you to investigate these men further. See what they're up to. I'm not sitting here implying that you should break into their gathering hall or anything, (whisper) at least not officially, but try to find out what they're up to. <br>" +
            '<br>' +
            " They have a large house on Pembroke Street, in Whitehaven. Owner is a distinguished young professor named Reginald Blaylock. I've had my eyes on him for several years.  </em>" +
            '<br><br><div class="blink_me"> <strong>Journal updated!</strong> </div>',
        );
        s.oldone4 = 6;
        s.missiontake = true;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1) {
      text(
        "You're served a plate of mixed vegetables with fried rice and a bowl with smoked faun fish marinated in a spicy peanut sauce. ",
      );
      s.adpos2 = 2;
      s.action2 = false;
    }
    text(' ');
    if (s.adpos3 === 1) {
      text(' You order an extra bottle of Hakusan wine, Yokawa (vintage: 2480), and a chilled beer on the side. ');
      s.drunk += 3;
      text(' ');
      s.adpos3 = 2;
      s.action2 = false;
    }
    text(' ');
    if (s.adpos === 2 && s.action10b !== true) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.aca_work >= 1) {
          text(
            "This is just what I needed. So… How's work? I know you have three classes and two courses going on at the moment?",
          );
        } else {
          text("So, Professor, how's everything up at The Academy?");
        }
        text(' ');
      });
      html('<br><br><strong>Prof. Wolf:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.aca_work >= 1) {
          text('Oh, don’t get me started, Mr. ');
          show(s.pcLastName, '$pcLastName');
          html(
            ". I can manage the classes – kids are easier to silence. But the courses! By The Moons (shakes his head). Adults paying for lectures often think they're the one calling the shots. I can't slap them. I can't call them words. Their money is important for The Academy. <br>" +
              "<br> I'll do this for three more years, then I'm done. ",
          );
        } else {
          text(' Oh, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". You can't even imagine how it is. Sure, you've been to a couple of courses but actually manage one? HA! I'm envious of you. You've obviously chosen a life-path that's sustainable. Don’t get into the Academy world. That's my best advice. I believe you wouldn't be man enough to keep your head above water even for one day. ",
          );
          if (s.quest_aria >= 25 && s.quest_aria <= 98) {
            text(
              'Sure, you were able to storm that palace with the new Chancellor but 50 black guards are nothing compared to 50 spoiled emkids!',
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.action10b = true;
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>Who are these men and why do they have a gathering hall?</em><br><br>' +
          '<strong>Prof. Wolf:</strong> ',
      );
      el('em', {}, () => {
        html(
          'They are of the same clientele as the late Joseph Winton. Seekers, adventurers, delving into mental abysses that all sane persons should stay away from. I wouldn’t care if it wasn’t for the high social status of some of their members – and their far-reaching goals. <br>' +
            '<br>' +
            ' I… Involved myself with them a couple of years ago, hoping that my presence could calm their dangerous appetite for knowledge. I failed. And what I witnessed made me even more worried. <br>' +
            '<br> All I can say is that they must be stopped. ',
        );
        if (s.quest_aria >= 20 && s.quest_aria <= 98) {
          text(
            "And you can't exploit your unique Third Republic contacts on this one. Using force will only strengthen their beliefs. And might push them into doing something that's even more dangerous. ",
          );
        }
        text('  ');
      });
      html("<br><br><strong>You:</strong> <em>Alright. I'll see what I can do.</em> ");
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 69) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in front of Blaylock House – the supposed gathering hall mentioned by Professor Wolf. <br>" +
          '<br>' +
          " It's a rather austere building, erected centuries ago during the Pre-Severance era. Pembroke street is also an unusually quiet road, even if it runs parallel to the busy Whitehaven boulevard.    ",
      );
      if (t.nichere === true) {
        html(
          '<br><br><strong>Nicole:</strong> <em>' +
            "Blaylock. That's a familiar name. Old Mr. Blaylock was involved in some form of scandal at The Academy. Long time ago. Probably been dead for close to two decades. I can't remember exactly what it was though.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.knock = true;
      html(
        ' You decide to give the door a good knock. <br><br>' +
          " After three minutes, no one has yet answered the door. Either nobody's home, or someone inside doesn’t want any visitors. ",
      );
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' You take a thorough look around the house. <br><br>' +
          " It's noticeably quiet, with no lights coming from within and no curtains covering the windows. The place almost looks deserted. <br>" +
          '<br>' +
          " You're also able to observe a robust locking mechanism bolting the front entrance – between the actual door and the doorframe. <br>" +
          '<br>' +
          " There's a much-less robust kitchen entrance on the backside but accessing it would require you to jump over a 5-foot-tall stone wall.  <br>" +
          '<br><strong>Note!</strong>' +
          ' Entering the premises with assigned Followers will severely hamper any attempts at doing this discretely. ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        '  You decide to wait outside for half an hour, hidden in a nearby alley.  <br><br>' +
          ' There are no signs of any activity coming from the building. <br><br>',
      );
      if (s.adpos3 === 2) {
        text('A peddler with a horse-drawn cart passes through Pembroke street during your wait. ');
        if (t.nichere === true) {
          html(
            '<br><br><strong>Nicole:</strong> <em>' +
              'Now I remember.  Reginal Blaylock Sr. He\'s one of the witch guys. It was all hushed up back in the 2440s. He and a bunch of other professors took on the role of "warlocks" down in The Belows. They participated in orgies with female students. All masked so nobody would notice them. </em>' +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 3) {
        text(
          "Some kids decide to perform a game of marbles after another ten minutes, but they're too far away from noticing you.",
        );
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4 && s.action11 !== true) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.crew >= 1) {
        s.chance -= 40;
      }
      text(' ');
      if (s.crew >= 2) {
        s.chance -= 40;
      }
      text(' ');
      if (s.crew >= 3) {
        s.chance -= 40;
      }
      text(' ');
      s.jump = true;
      html(
        " You decide to jump the stone wall behind Blaylock's house and sneak through the unkept garden covering the yard. <br>" +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " You're able to do this without raising any suspicion from nearby neighbors and any potential house dwellers.  ",
        );
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You make too much of a scene and might've raised the suspicion of nearby neighbors or potential house dwellers. ",
        );
      }
      html(
        '<br><br>' +
          " You're standing in front of a small kitchen entrance that seems to be unlocked. A good push would've probably been sufficient to open the door, if it actually <em>" +
          'was</em> locked, however. ',
      );
    }
    text(' ');
    if (s.adpos === 4 && s.action11 === true) {
      html(
        ' You step past the unlocked entrance and make your way through an old kitchen. <br><br>' +
          ' The kitchen itself looks rather uninteresting but there are two full floors to explore further inside the house. ',
      );
      s.dooropen1 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " You sweep the bottom floor of Blaylock House, quickly realizing that this part of the building hasn’t been used for at least a decade. It's greatly deteriorated, with a thick layer of dust covering everything. <br>" +
          '<br>' +
          " There's also an empty wheelchair standing in the main hall, whispering about the last years of Blaylock Sr. – a prominent Whitehaven academist in the 2430s.  <br>" +
          '<br> You also discover a door leading down to some sort of basement. ',
      );
      if (s.action10 !== true) {
        text("There's probably best to cover the top floors before heading down to the cellar, however.");
      }
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.int = true;
      text(' ');
      if (s.chance >= 1) {
        html('<br><br>');
        include('Success');
        html('<br><br> The handle on the door seems rather recently installed.  ');
      }
      text(' ');
      if (t.nichere === true) {
        html(
          '<br><br><strong>Nicole:</strong> <em>' +
            "What a sad sight. Oh, look at that piano. It's a Kawai. Probably pre-Severance.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.action10 !== true) {
        text(' ');
        s.softstair = true;
        html(
          ' You make your way up through an old staircase and start searching the top floor for any clues of what might be going on here.  <br>' +
            '<br>' +
            ' This floor is dominated by four large bedrooms, all left in a deplorable state with sagging tapestry, dungah moss burrowing its way through the cracked windows and various unpleasant debris lying scattered across the floors. <br>' +
            '<br>' +
            " The Master Bedroom has been equipped with hangers, a medicine cabinet and other necessities used for palliative care, presumably for an old man who must've died at least a decade ago, judging form the layer of dust covering everything. <br>" +
            '<br>' +
            " There's also one bedroom that seems to have been used recently, with new bedsheets and a glass of water that's still half-full.  ",
        );
        t.lootme = true;
        text(' ');
      } else {
        html(
          ' You find some useful items, especially in the medicine cabinet, as well as an interesting note in the newly furnished bedroom. <br>' +
            '<br><strong>Clue added (letter)!<br> x3 Combat Tendstims added!<br> x2 Tendstims added! </strong>  ',
        );
        s.missiontake = true;
        text(' ');
        s.ownstima += 3;
        text(' ');
        s.ownstimb += 2;
        text(' ');
        s.action7 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(
        ' As you start walking down the stairs to the basement, a figure hiding in the shadows jumps out and attacks you! ',
      );
      s.softstairs = true;
      text(' ');
      s.manscream = true;
      text(' ');
      if (t.nichere === true) {
        html('<br><br><strong>Nicole:</strong> <em>Fuck!</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' The cellar remains silent. There are probably no other threats lurking in the shadows. <br><br>' +
          " You quickly discover that the building's basement is much more <em>in use</em>" +
          " than the rest of the house. There's a large boiler room that acts like a lecture hall and the old supply room seems to have been garnered into a ritualistic chamber with burning candles, probably lit by the man you defeated over at the staircase. ",
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' You spend a good half hour searching the cellar for clues.<br><br>' +
          " And you're actually able to make several interesting discoveries, including an ancient, leather-clad book from the ritual chamber that'll require a more thorough read in your library. <br>" +
          '<br><strong>Clue added (The Blaylock Stone)!</strong><br><strong>' +
          'Clue added (Strange letter)!</strong><br><strong>' +
          'Book added to Library (The Kessian Manuscripts)!</strong> ',
      );
      s.missiontake = true;
      text(' ');
      s.ownkessian = 1;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.oldone4 = 9;
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        '<div class="padd20left padd20right tex16px"> <em> Honorable Mr. Blaylock<br>' +
          " I've found the coordinates you requested regarding the Calypso crash site. Apparently, an Academy-funded expedition, led by Professor Charles Donner, set out to explore the location in 2477. <br>" +
          '<br>' +
          " Unfortunately, Prof. Donner and his crew mysteriously vanished – as well as all traces of the expedition itself. I suspect that forces within Ikaanos' elite didn’t want this event to be publicly known, for obvious reasons.   <br>" +
          '<br>' +
          " The Donner Expedition also seems to have slightly miscalculated their route. A famous adventurer, Ruben Carlisle, found the crash site again in 2482. His dead body was later discovered floating in Red River, just two days after revealing his findings to The Historical Society. Mr. Carlisle's coordinates are the ones I've printed below and they're obviously worth their weight in blood. They are locked in an ANG cipher for safety's sake.  <br>" +
          '<br>' +
          " I hope this discovery will finally grant you the answers that you seek. It's a big mystery that needs to be solved by the right kind of people. What is that thing and where did it come from? <br>" +
          '<br>' +
          ' I would also advise you to hasten any plans on a private expedition as I believe there are advanced plans to conduct a second one this or next year. <br>' +
          '<br> </em> <div class="written2"> <strong>Adem Cervas!</strong> <br><br>' +
          ' Yours truly, Michael Forlorn </div> </div><br><strong>Journal updated!</strong><br>',
      );
      s.missiontake = true;
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 70) {
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    if (s.mcpower >= 100) {
      s.chance += 20;
    }
    text(' ');
    if (s.occult >= 15) {
      s.chance += 20;
    }
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance -= 80;
    text(' ');
    t.mani = true;
    text(' ');
    if (s.adpos === 0) {
      html(
        " <strong>You:</strong> <em>It's time for you to talk! What's going on at Blaylock House?</em><br>" + '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br><strong>Albert:</strong> ');
        el('em', {}, () => {
          text(
            "(Long silence followed by a chuckle) Is your mind that curious? You know so very little, conqueror. Are you really certain you want to walk down this path? … Alright. We are… humble seekers and initiates of Adem. Adem is the crystal palace that lies beneath us. Home of Lord Cydikar. We are his disciples – Seekers of the Great Void. The things we've discovered would destroy you, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('. See that as a friendly warning. ');
        });
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Moons… Ramblings of a madman.</em> ');
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Albert:</strong> <em>' +
            "Haha! Nothing you'd ever be able to grasp, child. You'll burn just like the rest when Cydikar awakens.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'Where are your friends? Where did they go? Something about a crash site?</em><br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>Albert:</strong> <em>' +
            "(Long sigh) Yes. They left for an important mission. A mission that will bring truth not just to us but to all humans on Raana. Many missions are still unsolved, however; our journey has just begun. I hope the forces of Raana allow us to unveil the mystery in Celior. Everything is in the hands of Adem's princes.</em>" +
            ' ',
        );
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Albert:</strong> <em>' +
            '(Laughter) They are long gone now, my conqueror. You cannot catch them – and you can certainly not outsmart them!</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 71) {
    text(' ');
    if (s.adpos2 === 1 && s.action10 !== true) {
      text(
        ' You call for the same beverages as Professor Wolf – a mug of hot Hakusan coffee, dark brewed, and a sweet liqueur on the side. ',
      );
      s.drunk += 1;
      html('<br><br><strong>Waitress:</strong> <em>Enjoy, Sir.</em> ');
      t.food = true;
      text(' ');
      s.action10 = true;
      text(' ');
    }
    text(' ');
    if (t.food !== true) {
      text(' ');
      if (s.adpos === 0) {
        html(
          " You find the aged professor Wolf slumped over his usual table, where he's enjoying a mug of newly roasted coffee and a cherry liqueur.  <br>" +
            '<br><strong>Professor Wolf:</strong> ',
        );
        el('em', {}, () => {
          text('Back already, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. You have my respect. Unless something went terribly bad, of course.');
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          ' You tell Professor Wolf about your encounter with the Void Seeker and show him the strange book, the basalt stone and all the letters. <br>' +
            '<br>' +
            ' It takes the professor a good 15 minutes of reading and thinking before he finally responds: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          html(
            "By The Moons. It's worse than I thought. They've obviously come a long way since the days I was involved. <br>" +
              '<br>' +
              " Alright. Here's what we're going to do. These \"Void Seekers\" have obviously left Ikaanos, heading for an unknown location, probably investigating this Calypso site or whatever it is. I'll have to investigate that myself. Too bad I'll have to cancel tomorrow's lectures.  <br>" +
              "<br> And we desperately need these coordinates deciphered. I'll put that in your hands, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          html(
            '. I know you have the contacts or at least the equipment to perform such a feat.  <br><br>' +
              " And I'm sorry about what I'm just about to say but this matter requires extraordinary measures. (Long pause) When you have those coordinates, I implore you to seek out this expedition and… wipe it out. Understood? I reckon you could bolster up a military force strong enough to take out some crazed ex-lecturers from The Academy? <br>" +
              '<br>' +
              ' And as for this book… Do not read it. Never! Throw it into The Red River. I know a few examples of The Kessian Manuscripts that still exist. It is our responsibility as humans to make sure nobody gets the chance to extract the hideous information that lies between these red covers. <br>' +
              '<br>' +
              ' I have no information to give you regarding this stone. Best keep it at home, securely locked in one of your vaults.  <br>' +
              "<br> You can find me here at The Golden Dragon once you've found the coordinates.  ",
          );
        });
        html('<br><br><strong>Journal updated!</strong> ');
        s.oldone4 = 11;
        text(' ');
        s.missiontake = true;
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        html(
          ' <strong>You:</strong> <em>Who is this… Kessian?</em><br><br><strong>Prof. Wolf:</strong> <em>' +
            '(Sigh) Well. Henry Kessian was a mystic – a monk in the early days of The Church of The Two Moons. He came from Earth in the 2250s as a religious outcast before joining CTM. <br>' +
            '<br>' +
            " He supposedly lived in a cottage in the Bakony forests of Hungaria where he had all sorts of visions. Unknown deities whispering to him in his dreams… Et cetera. Just a lot of nonsense really. He got a lot of grist to his mill after coming here though. Suddenly, he became a religious leader with hundreds of followers. Thankfully, he's more or less forgotten today.  <br>" +
            '<br>' +
            ' But the horrible things he discovered while living on Raana still lurk in the shadows... He dabbled with extraterrestrial forces that are not meant for the primitive human mind.  <br>' +
            '<br> Anyway. I should get back. I have some questions to ask over at the academy.   </em><br><br>' +
            '<strong>You:</strong> <em>Alright. Stay safe, Professor!</em> ',
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.mscaving === 72) {
    text(' ');
    s.askedwright = true;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.faction.his.standing >= 10) {
        html(
          " As a prominent member of The Historical Society, you have no trouble getting in contact with someone who knows Professor Arkwright. It's in fact a rather familiar name – you've seen the old man on several occasions in the cigar room during your earlier visits here. <br>" +
            '<br>' +
            ' After just a couple of minutes, you place yourself opposite Mr. Poisson, one of the caretakers of The Cigar Room.  <br>' +
            '<br><strong>Mr. Poisson:</strong> ',
        );
        el('em', {}, () => {
          text('Please sit, ');
          show(s.mctitle, '$mctitle');
          text(
            ". So, you're looking for Mr. Arkwright? I guess you… haven’t heard? He perished about a week ago. Seems like an accident – he fell down the stairs in his town house. Mr. Arkwright was almost 90 years old so I guess his body couldn't take the trauma. He'll be missed here at The Society. He was a member of the Enlightened Circle.",
          );
        });
        text(' ');
      } else {
        html(
          " After asking around for Professor Arkwright, you're directed to the caretaker of The Cigar Room, Mr. Poisson, who's enjoying a whiskey in one of the room's chesterfield sofas. Mr. Poisson is informed about your acquirement and asks you to sit down on the opposite side of a large pre-Severance table. <br>" +
            '<br><strong>Mr: Poisson:</strong> ',
        );
        el('em', {}, () => {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          html(
            " was it? I heard you were looking for Mr. Arkwright? I guess you… haven’t heard? He perished about a week ago. Seemed like an accident – he fell down the stairs in his town house. Mr. Arkwright was almost 90 years old so I guess his body couldn't take the trauma of such a fall. He'll be missed here at The Society. He was a member of the Enlightened Circle. <br>" +
              "<br> I'm terribly sorry for the loss. Was he family? ",
          );
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>The Enlightened Circle?</em><br><br><strong>Mr. Poisson:</strong><em>' +
          "  Yes. That was a group of highly esteemed scholars back in the 2440s – the golden age of The Academy as many calls it. Professors Penzer, Dyre, Blaylock Sr, Hemme Sr, and Arkwright. Professor Arkwright was the last one alive up until a week ago. It's truly the End of an era. <br>" +
          '<br>' +
          " That's all the information I have, unfortunately. Arkwright didn't leave any children either so he signed over his house and all his belongings to The Academy. </em>" +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 73) {
    text(" Unfortunately, professor Wolf's usual table is empty tonight.  ");
    s.oldone4 = 13;
    html(
      '<br><br><strong>Waitress:</strong> <em>' +
        "It's odd. He's always here around this hour. The professor only skips his dinners at Moonmas and Beltane.</em>" +
        ' ',
    );
    if (t.nichere === true) {
      html(
        '<br><br><strong>Nicole:</strong> <em>I have a bad feeling about this. Did we check The Academy?</em>' + ' ',
      );
    }
    html('<div class="blink_me"> <br> <strong>Journal updated!</strong> </div>');
  }
  text(' ');
  if (s.mscaving === 74) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.askedawolf = true;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        " After searching fruitlessly for Professor Wolf for over half an hour, you're confronted by another prominent member of Wolf's faculty, Professor Hemme. <br>" +
          '<br><strong>Prof. Hemme:</strong> ',
      );
      el('em', {}, () => {
        if (s.aca_work >= 1) {
          text("Professor! As a matter of fact, I've also been looking for Nadarian Wolf. You know where he is?");
        } else {
          text(
            "Yes? Can I help you? Professor Wolf hasn't checked in today. I've actually been looking for him too. You have any information about his whereabouts?",
          );
        }
        text(' ');
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'Unfortunately not. I was hoping you could tell me that. Have you been to his house?</em><br><br>' +
          '<strong>Professor Hemme:</strong> <em>' +
          "No, he doesn’t own a house. He's living in a designated professor's apartment. Married to the Academy. I was there. No signs of him.</em>" +
          '<br><br><strong>Journal updated!</strong> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "You know if he's done any… unusual investigations lately? Especially concerning The Kessian Manuscripts and a group called The Void Seekers?</em>" +
          '<br><br><strong>Professor Hemme:</strong> <em>' +
          "(Long pause) I… I don’t think so. The Kessian Manuscripts. Hmm. That does sound familiar. But a group called The Void Seekers? No, I've never heard of them.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " <strong>You:</strong> <em>Alright, I'll let you know if I find him. Good day, Professor.</em><br>" +
          '<br><strong>Professor Hemme:</strong> <em>' +
          "Great. Do that. I'm getting a bit worried. He hasn’t been himself lately. Take care, Sir.</em> ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 76) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You enter Dajin Gardens – an Asian inspired backyard open to the public, established by the late Haoran Wu in the 2450s.  <br>' +
          '<br>' +
          " You're alone – except for a girl whose choice of \"discrete apparel\" completely works against her, especially since she's looking terribly nervous. The girl's a typical Emkid – dressed in expensive satin clothes and luxury shoes, crowned by a pair of $500 sunglasses. <br>" +
          "<br><strong>Girl:</strong> <em>Pssst! You're the Professor's friend?</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'm a dear friend of Professor Wolf, yes. Do you know where he is? How did you get my name and address?</em>" +
          '<br><br><strong>Aurora:</strong> <em>' +
          "Alright. Lucky me. You could've been one of his enemies (nervous chuckle). (Whisper) Name's Aurora Miller. The Professor's my personal mentor. Me and Philip and Edit are his \"prodigies\".  <br>" +
          '<br>' +
          " I, ehm, heard from a friend of mine, Dykka, her mom's a kitchen mistress at The Golden, that you were lookin' for the Professor. We're all terrified! I saw, and Philip saw it too, ehm, how the Professor was escorted away from his office not long ago. He was mad, it seemed like they almost forced him. One of the men also had this odd scar over his face. He looked like a monster. But it was so weird. The Professor didn’t call on the guards or anything. He just… went along. <br>" +
          '<br>' +
          " I followed them. They took a horse-carriage carriage, all the way to South Redhaven. I'm not supposed to go further down than Hamilton Square. Mom says it's raider territory, but I just had to see where they were taking him.   <br>" +
          '<br>' +
          " They escorted him to this strange opening in the hill, just west of the Sod House district. I can mark it on a map if you have one. You know I'm an expert map reader myself. I've actually made an essay on Raanic geography not that long ago.  </em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.oldone4 = 18;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(" <strong>You:</strong> <em>Who are you? And who's your father?</em><br><br><strong>Aurora:</strong> ");
      el('em', {}, () => {
        text(
          "I told you. Aurora Miller. I'm a firstyear – studying history and statesmanship under Professor Wolf. My dad, he's ",
        );
        if (s.quest_aria >= 27 && s.quest_aria <= 98) {
          text('an administrator for the Third Republic');
        } else {
          text('a merchant lord');
        }
        html(
          " by the way, insisted that I'd go to The Academy and paid A LOT of money to get me a personal tutor. <br>" +
            '<br>' +
            " The Professor can be rather strict but he's a really fun guy once you get to know him. Answer back with a joke and he can barely keep his face (laughter). I miss him. He's never been gone this long.  <br>" +
            "<br> I REALLY hope he's okay. Please, please get him out of trouble, Sir. ",
        );
      });
      html("<br><br><strong>You:</strong> <em>I'll make sure to bring him back. Don't worry.</em> ");
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'Did you notice anything strange with Professor Wolf for the last couple of weeks?</em><br><br>' +
          '<strong>Aurora:</strong> <em>' +
          'Yeah and that\'s made us even more worried. He was very busy and seemed tired all the time. I also remember this one incident when I was with him and an old guy came by his office with some "research answers". Professor Wolf got really excited but threw me out. "This is not for mortal ears" he said. And locked the door behind me. I knew something was wrong before he was abduct… before he disappeared.</em>' +
          '<br><br><strong>You:</strong> <em>Alright. Thank you.</em> ',
      );
      s.missiontake = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 77) {
    text(' ');
    if (s.adpos === 0) {
      text(" You're standing in front of a robust, Pre-Severance security door.  ");
      if (t.nichere === true && s.quest_aria >= 27 && s.quest_aria <= 98) {
        html(
          '<br><br><strong>Nicole:</strong> <em>' +
            'Wow. Not even one of those APC Tanks you took down in The Palace could open this door.</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text('  ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 5 && s.string2 === 5 && s.string3 === 5 && s.string4 === 5) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          ' You push through the security door and enter a large underground stairwell that leads down to a sewer-like system of tunnels. <br>' +
            '<br>',
        );
        if (t.nichere === true) {
          html(
            '<br><br><strong>Nicole:</strong> <em>' +
              "Ah. The catacombs. They're like a network underneath Ikaanos. I haven't explored this sector before, though.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' Investigating. ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(
        " You're force to wade in 1-feet deep water for the next 50 yards or so, until the corridor leads out into a larger chamber with two exits – a large passageway to your left and a smaller to your right. ",
      );
      if (t.budhere === true) {
        html("<br><br><strong>Bud:</strong> <em>It's all in my boots! Unrad, man. UN-Rad.</em> ");
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(" <em>Looks like the water's getting deeper. Be careful.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(
        ' The large tunnel ends abruptly after a couple of minutes. A cave in blocks any further passage through this corridor. ',
      );
      if (t.nichere === true) {
        html(
          '<br><br><strong>Nicole:</strong> <em>' +
            'In another 500 years, our Pre-Severance heritage will be nothing but crumbling rocks.</em> ',
        );
      }
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' You walk for at least one hundred yards before the roaring outlet that discharges the water into Red River grows uncomfortably loud. The current is also getting stronger, which makes further travel through this tunnel rather hazardous. <br>' +
          "<br>\t There's also a barred service door to your left. ",
      );
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.chance >= 1) {
        html('<br><br>');
        t.int = true;
        include('Success');
        html("<br><br>You're able to hear whispering voices coming from behind the door!");
      }
      text('   ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      s.stampoints -= 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.lock = true;
      text(' ');
      s.dooropen1 = true;
      html(
        " You release the hatch that bars the door from the other side and swing it open, revealing a small chamber that smells horribly from sweat and dampness. You spot two men in the middle of the room, sitting on an old rug; one of them is Professor Wolf himself, who bolts up like he's seen a ghost. <br>" +
          '<br> The man next to him is a younger gentleman ',
      );
      if (s.aca_disp >= 300) {
        text(
          "who you recognize as a junior at The Academy. You've probably seen him in the hallways after one of your many lectures",
        );
      } else {
        text('whom you haven’t seen before');
      }
      html('. <br><br><strong>Prof. Wolf:</strong> ');
      el('em', {}, () => {
        text("Good Gods you're a pleasant sight, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(' (relieved laughter). How were you able to track us down? Have you encountered any of the Void Seekers?');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' <strong>You:</strong> <em>' +
          "No, I just got back. I haven't done much else than trying to find you. And it was actually one of your st…</em>" +
          '<br><br><strong>Prof. Wolf:</strong> <em>' +
          " (Stressed voice) Okay. Never mind that. Listen. I have some new information Mr. Swanson here has provided. Swanson defected from The Void Seekers about a week ago. And as you'd expect, a member can't leave the organization alive so they put him here with me.</em>" +
          '<br><br> The young man stands up and look at you with tired eyes. <br><br><strong>' +
          'Mr. Swanson:</strong> ',
      );
      el('em', {}, () => {
        text('A pleasure, Sir. ');
        if (s.quest_aria >= 30 && s.quest_aria <= 98) {
          text("You’re the right hand of our new Chancellor, correct? I recognize you. It's an honor.");
        } else {
          text("I'm so glad you've found us. We've been down here for days!");
        }
      });
      html('<br><br><strong>Prof. Wolf:</strong> ');
      el('em', {}, () => {
        text('And it has been the longest days in my life. Anyway… Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          ". This might sound strange but you have to leave us here. And get the hell out! The Void Seekers are preparing something at Sentinel Hill in Raven Woods. It's scheduled in less than two days according to Mr. Swanson. Some form of ritualistic summoning. Once they've completed their ritual, we are to act as some form of… ingredients, or test subjects for whatever \"powers\" they're able to bring up. <br>" +
            '<br>' +
            " I don’t care about their nonsense seances but if we're suddenly gone, they'll know they're exposed and run back into the shadows. The ritual is our only chance to kill them all in one blow. … We have to take them down. YOU have to take them down! Stop the ritual and kill them. And you can't call on Skyguard. This thing CANNOT be made public. Understood?  <br>" +
            "<br> After you've stopped them, you <strong>can</strong>" +
            " call on Skyguard and tell them we're trapped in here. I'll blame my disappearance on a disgruntled ex-student. I have many of those and it'll look \"good\", or less worse, in front of the Academy council.",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "I don’t like that suggestion but I trust you know what you're talking about, Professor.</em>",
      );
      s.oldone4 = 19;
      html('<br><br>');
      include('Journal');
      text(' ');
      s.riteday = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' <strong>You:</strong> <em>' +
          'Anyway. I\'ve been to the site mentioned in the Pembroke letters. The so called "Calypso site".</em>' +
          '<br><br><strong>Prof. Wolf:</strong> <em>' +
          'Mr. Swanson here has informed me about the location as well. He was a part of the Void Seeker expedition three weeks ago. Did you recover any data from the probe?</em>' +
          '<br><br><strong>You:</strong> <em>Yes I did.</em><br><br><strong>Prof. Wolf:</strong> <em>' +
          "Good. We'll talk about that later.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' You provide the men with six hearty food rations and a large canteen of water. <br><br><strong>' +
          'You:</strong> <em>' +
          "I hope this will power you up a bit. Two more days down here in a dungeon… I can't imagine how that'll be.</em>" +
          '<br><br><strong>Prof. Wolf:</strong> ',
      );
      el('em', {}, () => {
        html(
          "It's for the greater good. And thank you. We appreciate it. Mr. Swanson, make sure to eat every last bit of this. Including the wrapping paper around that sandwich. There can't be an atom left or they'll get suspicious. <br>" +
            '<br> Now be on your way, Mr. ',
        );
        show(s.pcLastName, '$pcLastName');
        text('. And lock the door behind you. See you in Raven woods around midnight in two days! ');
      });
      html('<br><br><strong>You:</strong> <em>Alright, Professor. Good luck down here.</em> ');
      s.take = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' <strong>You:</strong> <em>Why did they put you here? Is this their headquarters?</em><br><br>' +
          '<strong>Mr. Swanson:</strong> <em>' +
          "I can answer that, Sir. No, it's not their HQ. One of the brothe… I mean members, has access to this part of the IC catacombs. We've been using this place to store rejects and other human projects. Right now, it's only us here, though.</em>" +
          '<br><br><strong>Prof. Wolf:</strong> ',
      );
      el('em', {}, () => {
        text('Enough with the questions. You better hurry out of here ');
        show(s.pcFirstName, '$pcFirstName');
        text('.');
      });
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 78) {
    text(' ');
    if (t.prow === true) {
      text(' ');
      if (s.adpos === 0) {
        text(
          " You're standing at the bottom of Sentinel Hill – a manmade, motte-and-bailey-shaped elevation in the northern parts of Raven Woods. The hill features an opening that was filled with concrete sometime in the Pre-Severance era. ",
        );
        if (t.nichere === true) {
          html(
            '<br><br><strong>Nicole:</strong> <em>' +
              "I wonder if the temple is still intact. Nobody's been in there for over two centuries.</em> ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.wolfm = 3;
        html(
          " As you make your way up the bush-covered slope, you're able to hear a fain humming sound – like a low-pitched singing or droning, coming from the largest of the two hills, where a set of ancient stones mark the center of the old Sentinel temple.  <br>" +
            '<br>' +
            " And there, inside the stone circle, you're able to observe three men, clad in ritualistic robes, all singing in that weird droning tone you heard earlier.  <br>" +
            '<br> The air is also stifled with a strange electric presence. ',
        );
        if (t.nichere === true) {
          html(
            '<br><br><strong>Nicole:</strong> <em>' +
              '(Whispering) Th… That sound. Gives me a headache. We have to act now!</em> ',
          );
        }
        html(
          '<br><br> One of the men, dressed in a red robe, suddenly screams out: <br><br><em>' +
            'Gatekeeper of Adem! We hear you. We call on you. Emerge from the depths, oh great beast of the void, and grant us your wisdom!</em>' +
            '<br><br>' +
            ' The three men walk forward and stares down into what you think is an opening in the middle of the stone circle. <br>' +
            '<br>' +
            " A faint shimmer of vapor coming from below also suggests that the stone circle's base has been removed. ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>(Whisper) What the hell are those guys up to?</em> ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        html(' You decide to storm the stone circle before anything spirals out of control! <br><br>');
        if (s.aca_disp >= 100) {
          text(
            ' Due to your position at The Academy, you recognize the red-robed man as Mr. Blaylock. As you move through the tall grass up toward their position, the deranged ex-lecturer speaks out in a booming voice: ',
          );
        } else {
          text(
            " As you move through the tall grass up toward the men's position, the red-robed leader speaks out in a booming voice: ",
          );
        }
        html(
          '<br><br><em>' +
            '(Laughter) I guess Adem will have its first sacrifice tonight! Disciples! Destroy them!</em> ',
        );
      }
      text(' ');
      if (s.adpos === 3) {
        html(
          ' You decide to wait for a couple of minutes, allowing the men to continue their incantations. <br>' +
            '<br><strong>Red-robed man:</strong> <em>Merge the stones!</em><br><br>' +
            ' All three men step forward, with hands wrapped around a blackish stone – very similar to the one you found in Blaylock house. <br>' +
            '<br>' +
            ' As the men hold the stones over the opening, another surge of electricity rushes through the area, causing a terrifying chill to grip your spines. <br>' +
            '<br><strong>Red-robed man:</strong> <em>Gatekeeper. Master of the Void! We are ready!</em><br><br>' +
            ' The ground suddenly starts to tremble, like something is collapsing. Or… emerging from the depths! ',
        );
      }
      text(' ');
      if (s.adpos === 4) {
        text(' ');
        s.voidbeast = true;
        text(' ');
        timed('2s', () => {
          text(' ');
          audio('voidbeast2', 'play');
          text(' ');
        });
        html(
          ' After another minute of loud chants and screams, the men are suddenly interrupted by a terrifying creature that bolts up from the opening – it looks like a cocoon that almost explodes in their faces. <br>' +
            '<br>' +
            " The creature is unlike anything you've ever seen and it doesn’t appear to hold the men in high regard as it starts to flail its blade-equipped hands uncontrollably from side to side.  <br>" +
            '<br><strong>Red-robed man:</strong> <em>Easy! Stand still. Let it embrace you!</em> ',
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>(Whisper) Fuck! What the hell is that?!</em> ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 5) {
        text(' ');
        s.sawvoidmonster = true;
        text(' ');
        audio('enemydie2', 'volume', 0.7, 'play');
        html(
          ' The embrace is far from gentle, however. <br><br>' +
            ' After a couple of seconds, when the creature has gotten its bearings, the horrible entity starts attacking the men, clutching one of them with its hideous jaws and throwing the other 40 feet up the air. <br>' +
            '<br> Their death screams echo out over Sentinel Hill as their bodies are ripped to shreds.    ',
        );
      }
      text(' ');
      if (s.adpos === 6) {
        text(
          " You pull your weapons, determined to destroy the abomination that's just crawled up from Raana's depths. ",
        );
        s.voidbeast2 = true;
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>Fuck! What's that horrible smell?! And look at those eyes!</em> ");
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 8) {
        text(' ');
        if (s.combat === 183) {
          text(' The cultists lie scattered around you like blood-soaked heaps of flesh. ');
        }
        text(' ');
        if (s.combat === 184) {
          text(
            ' The horrible thing from the depths is dead. Its chitin body parts lie scattered around the stone circle like bricks from an abandoned Westside building. ',
          );
        }
        html(
          '<br><br>' +
            " You notice how the central ground stone is missing inside the circle, revealing a bottomless pit that's spewing out hot vapor from Raana's interior. It would be impossible to climb down without scalding oneself to death.  <br>" +
            '<br>' +
            " There's also an interesting notebook lying next to a satchel belonging to one of the cultists. <br>" +
            '<br><strong>Occult incantation added (Affinity) to "Skill books"!</strong><br><br>',
        );
        if (t.gengirl !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(
            ' <em>' +
              "I think we have to go before Skyguard arrives. They must've heard the gunshots. I'll drop by the Hamilton Fortress and report Professor Wolf's whereabouts.</em>" +
              ' ',
          );
        } else if (t.genmerc !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>' +
              "Sir. I think we have to run before Skyguard arrives. They must've heard the gunshots. I'll drop by Hamilton Fort and report Professor Wolf's whereabouts.</em>" +
              ' ',
          );
        } else {
          text(' ');
        }
        html('<br><br>');
        include('Journal');
        text(' ');
        s.oldone4 = 22;
        text(' ');
        if (s.mctraithaunt >= 100) {
          html('<br><br> Your <strong>WILLPOWER (+10)</strong> has increased! ');
          delete s.mctraithaunt;
          text(' ');
          s.masterwill += 10;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.prow !== true && s.adpos === 0) {
      text(
        " You're looking up at Sentinel Hill – a manmade motte-and-bailey-shaped elevation in the northern parts of Raven Woods. An old stone circle, erected by a first-waver cult, crowns the largest of the two mounds. ",
      );
      for (t.seve of values(s.npc)) {
        text(' ');
        if (
          t.seve.girlid === 215 &&
          t.seve.analwear >= 60 &&
          t.seve.dayblock === 999 &&
          t.seve.masterlove >= 40 &&
          s.quest_seve4 === 1
        ) {
          text(' ');
          t.seveok = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.seveok === true) {
        html(
          '<br><br>' +
            ' Seve walks around the circle in silence, caressing the weathered stones with her hands. After a few minutes, she turns to you and says: <br>' +
            '<br><em>' +
            'Have you read about the legends surrounding this place? We had an old book back home, called "The Blind Oracle". The original was written in New Eden over 300 years ago, before the second wave came to Raana. <br>' +
            '<br>' +
            ' Back then, Raana was a completely different world. So… undisturbed. Anyway, The Blind Oracle mentions Sentinel Hill, back when it was called "The Well of Wisdom". Local priests that lived down here thought it was a direct link to The Great Eye, the beast that dwells in Raana\'s core. They used to spend weeks listening to the whispers that came up through a large pit, trying to interpret what The Great Eye said to them. Sorry if I\'m rambling on too much but I find this extremely interesting. <br>' +
            '<br>' +
            ' We all know what happened later when The Second Wave of settlers came and founded Ikaanos. They sealed the entry to a supposedly vast temple that was built beneath this hill, shutting of the local druids from their direct communication with sentient Raana. </em>' +
            '<br><br> Your <strong>Occult (+2)</strong> skill has increased! ',
        );
        delete s.quest_seve4;
        text(' ');
        s.occult += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 88) {
      html(
        ' You spend an hour praying to The Great Eye of Raana – allowing his calming vibrations to flow through you. <br>' +
          '<br> Your <strong>Devotion (+5)</strong> has increased! <br><br> You have regained <strong>' +
          '5 Stamina points</strong>! ',
      );
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.mcrel.devotion += 5;
      text(' ');
      s.stampoints += 5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 79) {
    text(' ');
    if (s.adpos === 0) {
      text(
        ' "Old Cob McCullan", who died in the late 2460s, is known as the last farmer in Whitehaven. His rich orchards of dates, red currant and chani pears still offer delicious treats for students and other whitehavenites that pass by.  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.foode = 1;
      text(' ');
      if (s.mctraitwild >= 76) {
        t.foode += 1;
      }
      html(" You spend some time gathering edible resources at Cob's Homestead. <br><br>");
      el('strong', {}, () => {
        text(' ');
        show(t.foode, '_foode');
        html(' Food ration added to Inventory!<br> 1 unit of Wood added to Inventory! ');
      });
      text(' ');
      s.cobloot = 1;
      text(' ');
      s.take = 1;
      text(' ');
      s.foodstuff += t.foode;
      text(' ');
      s.wood += 1;
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.stampoints -= 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mscaving === 80) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.crows = true;
      html(
        " Just as you're about to head out, a tired-looking Professor Wolf greets you in the yard passageway. <br>" +
          '<br><strong>You:</strong> <em>' +
          "Professor Wolf! Now you're the PLEASANT sight, I hope Skyguard were able to resc…</em><br><br>" +
          '<strong>Prof. Wolf:</strong> <em>' +
          'Yes, yes, they came for me and Mr. Swanson relatively quickly. Do you have a place we can talk undisturbed?</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Of course, professor.</em><br><br>' +
          ' You grab some coffee and lead Mr. Wolf into your office. The professor places himself in a chair opposite yours and takes a large sip from the mug. <br>' +
          '<br><strong>Prof. Wolf:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Strong. That's good. Tastes like Hakusan coffee? Anyway. Yes. I was rescued while the events of Sentinel Hill were still relatively fresh. ",
        );
        if (s.sawvoidmonster === true) {
          text('They blamed a feral charuck for the incident');
        } else {
          text('They blamed the incident on an "internal cult matter"');
        }
        html(
          ' so we thankfully avoided exposing too much information to the public. Just as I want it. <br><br>' +
            " You played an important part in all this and I'd like to extend my deepest gratitude. Thank you, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          '. <br><br>' +
            " But I cannot emphasize enough the importance of keeping this under wraps. I hope you understand that. What we've encountered and discovered while investigating The Void Seekers must not be shared to unstable parties. I implore you not to speak about this to anyone.  ",
        );
      });
      html('<br><br><br>');
      include('MissionComp');
      if (s.oldone4 === 99) {
        s.oldone4 = 77;
      }
      if (s.oldone4 === 22) {
        s.oldone4 = 23;
      }
      html('<br>');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'Tell me more about The Void Seekers? Who were they? What was their goal?</em><br><br><strong>' +
          'Prof. Wolf:</strong> <em>' +
          '(Takes another sip of coffee) From what I\'ve gathered, they\'re part, and probably a figurehead, of a wide-spread religious phenomenon calling themselves the "Disciples of Adem". I\'d say they\'re a sub-cult of "The worshippers of The Eye", whom we call The Cult of The Elder.  <br>' +
          '<br>' +
          ' Unlike The Cult of The Elder, the Disciples of Adem want to disturb the forces that keep Raana in balance, and unleash a "power". They call that "Opening the gate to Adem". But these people touch on things that are not meant for humans. Maybe the gate builders of the universe knew how to harness this power but we, a race of puny, hairless apes, cannot.  </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'What about those pentagrams? With the eye. I noticed they didn’t wear them?</em><br><br><strong>' +
          'Prof. Wolf:</strong> <em>' +
          'I guess they\'re just a religious symbol. Worthless. There\'s no scientific evidence that this type of metal can keep "forces at bay". <br>' +
          '<br> I wear mine from old habit. Just like The Christians wear their crucifixes.  </em> ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "What about the data recovered at The Calypso site? You want to read it? It's quite disturbing.</em>" +
          '<br><br><strong>Prof. Wolf:</strong> <em>' +
          ' I know. Mr.  Swanson informed me about the cryptic message from the probe of ICS Devak. I suspect the information has reached some parts of The Historical Society, and probably "old parties" within the republic. I\'ve been able to gather strands of that information from enlightened colleagues before all this but I didn’t know the whole picture up until recently.  <br>' +
          '<br>' +
          " I agree it contains some very disturbing information. But who knows? If it's true, the message is old and the earthians might've been able to turn the tide. If it's a hoax, we have nothing to worry about, right? Just keep on dreaming of a distant Earth that one day will save us from this infected planet. <br>" +
          '<br>' +
          " But if it is true, and if you choose to believe it, and look at the problem scientifically, I understand that the revelation is hard to take in. That would mean we're probably alone in the universe. Ikaanos is a small flicker of humanity in a remote part of the galaxy, a flicker that can barely keep itself burning.  <br>" +
          '<br>' +
          ' I can take a look at that data if you have it. According to Mr. Swanson, The Void Seekers were able to extract some information from it that they were supposed to use in their "reverse rituals". Not much left of that project now, however.  </em>' +
          ' ',
      );
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' You describe the horrible entity that emerged from the depths ');
      if (s.oldone4 === 23) {
        text('and how you were able to defeat it after a tough fight.');
      } else {
        text('just before you fled the scene.');
      }
      html('<br><br><strong>Prof. Wolf:</strong> ');
      el('em', {}, () => {
        text(
          '"The charuck"? Yes… I don’t know what that was but the hole it came from has been covered up by the authorities. ',
        );
        if (s.oldone4 === 77) {
          text(
            'A group of Space Marines also managed to take it down before it went on a city-wide rampage. Thank the Gods.',
          );
        }
        html(
          '<br><br>' +
            " While I have a very limited knowledge about Raana's rarer fauna, I suspect these creatures must be lurking around deep down in unexplored cave systems. One of ",
        );
        if (s.aca_work >= 1) {
          text('our');
        } else {
          text('my');
        }
        text(' colleagues in the biology faculty took some samples');
        if (s.oldone4 !== 77) {
          text(' of that mess of yours');
        }
        text(' and will investigate them later. Again, this is nothing you should think or speak about.');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.mscaving === 1007) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You contemplate on sending ');
      show(t.npc.girlname, '_npc.girlname');
      html(' off to work at the Darkmere mill. Doing so will <strong>permanently remove</strong> ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' from the game! <br><br> A transfer also costs $100 in shipping fees. <br><br>');
      if (t.npc.masterlove >= 50) {
        text(' ');
        if (t.npc.ranged >= 40) {
          t.guard = true;
        }
        text(' ');
        if (t.npc.melee >= 40) {
          t.guard = true;
        }
        text(' ');
      }
      if (s.mch.yardslot20.other5 >= 75) {
        t.workerfull = true;
      }
      html('<br><br>');
      if (t.guard !== true) {
        html(
          '<center><strong>Guard assignment prerequisites not met!</strong> <br><em>' +
            '(Requires Affection Friendly+ and either Melee </em>or<em> Ranged weapon skill 40+)!</em></center>',
        );
      }
      text(' ');
    } else if (s.adpos === 1) {
      html('<br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      if (s.guardsend === true) {
        text(' ');
        s.mch.yardslot20.other8 += 1;
        text(' ');
      } else {
        text(' ');
        s.mch.yardslot20.other5 += 1;
        text(' ');
      }
      delete s.guardsend;
      t.donateevent = true;
      s.cash -= 100;
      t.clearslot = t.npc.actnpc;
      t.deathevent = true;
      t.clearslot += 1;
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text('    ');
  if (s.mscaving === 1008) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You contemplate on sending ');
      show(t.npc.girlname, '_npc.girlname');
      text(' off to work at the remote farm in Zapin fields. Doing so will permanently remove ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' from the game! <br><br> A transfer also costs $100 in shipping fees. <br><br>');
      t.stab = 10;
      if (t.npc.willpower >= 7) {
        text(' ');
        if (t.npc.masterlove <= 9) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.masterlove <= 19) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 5) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 15) {
          t.stab -= 10;
        }
        text(' ');
      }
      if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
        text(' ');
        if (t.npc.ranged >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.ranged >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.masterlove >= 75) {
          t.stab += 10;
        }
        text(' ');
      }
      t.stab /= s.mch.yardslot20.other5;
      t.stab = Math.round(t.stab);
      html('<strong>Stability modifier:</strong> ');
      if (t.stab >= 0) {
        text('+');
      }
      show(t.stab, '_stab');
      html('.<br>');
    } else if (s.adpos === 1) {
      html('<br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      s.mch.yardslot20.other5 += 1;
      t.stab = 10;
      if (t.npc.willpower >= 7) {
        text(' ');
        if (t.npc.masterlove <= 9) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.masterlove <= 19) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 5) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.scarefactor >= 15) {
          t.stab -= 10;
        }
        text(' ');
        if (t.npc.body >= 6 && t.npc.masterlove <= 14) {
          t.stab -= 6;
        }
        text(' ');
        if (t.npc.body >= 7 && t.npc.masterlove <= 14) {
          t.stab -= 6;
        }
        text(' ');
        if (t.npc.ranged >= 60 && t.npc.masterlove <= 14) {
          t.stab -= 20;
        }
        text(' ');
        if (t.npc.melee >= 60 && t.npc.masterlove <= 14) {
          t.stab -= 20;
        }
        text(' ');
      }
      if (t.npc.masterlove >= 20 && t.npc.scarefactor <= 2) {
        text(' ');
        if (t.npc.ranged >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.ranged >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 50) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.melee >= 80) {
          t.stab += 10;
        }
        text(' ');
        if (t.npc.masterlove >= 75) {
          t.stab += 10;
        }
        text(' ');
      }
      t.stab /= s.mch.yardslot20.other5;
      t.stab = Math.round(t.stab);
      html('<br><br><strong>Stability modifier:</strong> ');
      if (t.stab >= 0) {
        text('+');
      }
      show(t.stab, '_stab');
      html('.<br>');
      s.mch.yardslot20.other6 += t.stab;
      if (s.mch.yardslot20.other6 > 100) {
        text(' ');
        s.mch.yardslot20.other6 = 100;
        text(' ');
      }
      html('<strong>Current Stability (Darkmere Farm):</strong> ');
      show(s.mch.yardslot20.other6, '$mch.yardslot20.other6');
      text('. ');
      s.cash -= 100;
      text(' ');
      t.donateevent = true;
      text(' ');
      t.clearslot = t.npc.actnpc;
      text(' ');
      t.deathevent = true;
      text(' ');
      t.clearslot += 1;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.mscaving === 1009) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You contemplate on trading ');
      show(t.npc.girlname, '_npc.girlname');
      html(' for the Helmet of Charlemagne.  <br><br><strong>Preacher Envoy:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.beauty >= 70) {
          text(" And she's beautiful too. She'll keep our Lord very busy for sure.");
        } else {
          text("She'll do, I guess. I can take her right away.");
        }
      });
      text(' ');
    } else if (s.adpos === 1) {
      text(' You watch as ');
      show(t.npc.girlname, '_npc.girlname');
      html(' is led out from your yard and walks away towards a new and most likely depraved future.  <br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      html('<br><br><strong>Helmet of Charlemagne added to Inventory!</strong><br><br>');
      include('Journal');
      text(' ');
      s.quest_catho3 = 6;
      text(' ');
      t.donateevent = true;
      text(' ');
      t.clearslot = t.npc.actnpc;
      text(' ');
      t.clearslot += 1;
      text(' ');
      t.deathevent = true;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mscaving === 1010) {
    text(' ');
    include('NewLoad');
    text(' ');
    if (s.adpos === 0) {
      text(' You contemplate on sending ');
      show(t.npc.girlname, '_npc.girlname');
      text(' ');
      show(t.npc.last, '_npc.last');
      html(' away to become a full member of The Iron Order. <br><br>');
      t.ran = random(1, 10);
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I pray that God gives me strength to serve the Church faithfully in Ikaanos.');
        }
        text(' ');
        if (t.ran === 2) {
          text('May the Lord guide my hand and guard my heart as I take up this sacred duty.');
        }
        text(' ');
        if (t.ran === 3) {
          text('I leave behind my comforts willingly, trusting in His will to see me through the trials ahead.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Grant me courage, O Lord, to uphold the faith and protect those who cannot defend it themselves.');
        }
        text(' ');
        if (t.ran === 5) {
          text('My life is Yours, Father. Use me as You see fit to defend the glory of the Church.');
        }
        text(' ');
        if (t.ran === 6) {
          text(
            'I ask for your blessing as I step into service with The Iron Order. And may God keep me steadfast in faith.',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text("Though the path is perilous, I trust in God's guidance to carry me through.");
        }
        text(' ');
        if (t.ran === 8) {
          text('May my deeds in Ikaanos honor Christ and strengthen the faithful who dwell there.');
        }
        text(' ');
        if (t.ran === 9) {
          text('Lord, grant me patience and vigilance, that I may serve with both heart and hand.');
        }
        text(' ');
        if (t.ran === 10) {
          text(
            "I am willing to offer my life to the Church's cause, that the light of our faith may shine even in darkness.",
          );
        }
        text(' ');
      });
      html('<br><br><strong>EFFECTS</strong><br>');
      if (s.faction.christian.standing <= 49) {
        html('<strong>Standing (Catholics):</strong><div class="green">+1.</div> (Cap: 50)<br>');
      }
      html(
        ' <strong>Power (Catholics):</strong><div class="green">+15.</div><br><strong>' +
          'Iron Order (Catholics):</strong><div class="green">+1.</div><br>',
      );
    } else if (s.adpos === 1) {
      text(' ');
      t.ran = random(1, 10);
      text(' ');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Thank you for everything, ');
          show(s.mctitle, '$mctitle');
          text('. May now God watch over me as I leave for Westside, guiding my steps in His service.');
        }
        text(' ');
        if (t.ran === 2) {
          text('I go now to defend the faithful. Lord, give me strength and courage! Farewell, brother!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Though I now walk into danger, I trust in the Lord to shield me and uphold His Church.');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'Father, grant me wisdom and steadfastness as I take up this sacred duty. Alright. Thanks for everything, ',
          );
          show(s.mctitle, '$mctitle');
          text('. I will now depart.');
        }
        text(' ');
        if (t.ran === 5) {
          text('I leave behind my home and comforts, yet I carry Christ in my heart. Farewell, brother!');
        }
        text(' ');
        if (t.ran === 6) {
          text('May my actions in Ikaanos honor the faith and bring glory to God. Deus Vult!');
        }
        text(' ');
        if (t.ran === 7) {
          text('Lord, grant me patience and vigilance as I serve among The Iron Order. Farewell, ');
          show(s.mctitle, '$mctitle');
          text('. Thanks for everything.');
        }
        text(' ');
        if (t.ran === 8) {
          text('I go now, brother. May we meet again in Heaven!');
        }
        text(' ');
        if (t.ran === 9) {
          text('Oh, God. Even in the shadows of Ikaanos, may Your light guide me and keep my faith unshaken.');
        }
        text(' ');
        if (t.ran === 10) {
          text('I walk now into service, Father, that the glory of the Church may shine ever brighter.');
        }
        text(' ');
      });
      html('<br><br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me bigtex uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has been removed from your household!');
          });
        });
      });
      html('<br><br>');
      s.faction.christian.ironmen += 1;
      if (s.faction.christian.standing <= 49) {
        s.faction.christian.standing += 1;
        html('<strong>Standing (Catholics):</strong><div class="green">+1.</div><br>');
      }
      text(' ');
      s.faction.christian.power += 15;
      html(
        ' <strong>Power (Catholics):</strong><div class="green">+15.</div><br><strong>' +
          'Iron Order (Catholics):</strong><div class="green">+1.</div><br>',
      );
      t.donateevent = true;
      t.clearslot = t.npc.actnpc;
      t.clearslot += 1;
      t.deathevent = true;
      include('ClearSlot');
      text(' ');
    }
    text(' ');
  }
}
