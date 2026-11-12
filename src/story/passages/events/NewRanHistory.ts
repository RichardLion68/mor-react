// Migrated from Twine passage "NewRanHistory" (tags: nobr).
import { action, el, html, popup, print, random, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'NewRanHistory', tags: ['nobr'] };

export default function p_NewRanHistory() {
  t.ran = random(1, 10);
  html('<strong>BACKGROUND</strong><br>');
  if (t.npc.aback === -20) {
    text('  ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      if (t.npc.aback3 <= 2) {
        t.stuff = 'Farm lords';
        text(' ');
      } else if (t.npc.aback3 <= 3) {
        t.stuff = 'Foremen';
        text(' ');
      } else if (t.npc.aback3 <= 4) {
        t.stuff = 'Vinery estate holders';
        text(' ');
      } else if (t.npc.aback3 <= 5) {
        t.stuff = 'Forest lords';
        text(' ');
      } else if (t.npc.aback3 <= 6) {
        t.stuff = 'Huntmasters';
        text(' ');
      } else if (t.npc.aback3 <= 7) {
        t.stuff = 'Beastmasters';
        text(' ');
      } else if (t.npc.aback3 <= 8) {
        t.stuff = 'Militia trainers';
        text(' ');
      } else if (t.npc.aback3 <= 9) {
        t.stuff = 'Merchants';
        text(' ');
      } else if (t.npc.aback3 <= 10) {
        t.stuff = 'Explorers';
        text(' ');
      } else if (t.npc.aback3 <= 11) {
        t.stuff = 'Academists';
        text(' ');
      }
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' was born into an honorable household sworn to the Daimyo of Bandai Castle, whose lands lay in the fertile heartland of the Hakusan Empire.  <br>' +
          '<br> Raised in a prosperous countryside manor, ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' enjoyed a comfortable upbringing surrounded by loyal retainers, rolling fields and the traditions of the lower nobility. That peaceful life came to an end when the call of the Oracle arrived. Viewing the summons as both a sacred duty and a great honor, ',
      );
      show(t.girlnames, '_girlnames');
      text(' family prepared ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' to leave home and dedicate ');
      if (t.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      html(" to the Oracle's service. <br><br><strong>Type of work (family):</strong> ");
      show(t.stuff, '_stuff');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('Our title gave us great pride. It was an honor given to my family through generations of work. ');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Bandai Castle is called the breath of Hakusan. It is a gleaming citadel, home to distinguished lords and great wealth.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'Parts of my heart is still in Bandai Castle. It was a great honor to work for my lord. But now, I serve the Oracle.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "If it had not been for the call of The Oracle, I would've served the samurai lords of Bandai Castle today.",
          );
        }
        text(' ');
        if (t.ran >= 6) {
          text('I am still pledged to the lords of Bandai Castle, even if my soul is now bound to your fate, domo.');
        }
        text(' ');
      });
      text('  ');
    } else if (t.npc.aback9 <= 3) {
      text(' ');
      if (t.npc.aback3 <= 2) {
        t.stuff = 'Palace guards';
        text(' ');
      } else if (t.npc.aback3 <= 3) {
        t.stuff = 'City captains';
        text(' ');
      } else if (t.npc.aback3 <= 4) {
        t.stuff = 'Lords of Jinmin Minpei';
        text(' ');
      } else if (t.npc.aback3 <= 5) {
        t.stuff = 'Forest lords';
        text(' ');
      } else if (t.npc.aback3 <= 6) {
        t.stuff = 'Cartographers';
        text(' ');
      } else if (t.npc.aback3 <= 7) {
        t.stuff = 'Kemono-goroshi (Beast killer)';
        text(' ');
      } else if (t.npc.aback3 <= 8) {
        t.stuff = 'Kahei no Tatsujin (Coin masters/treasurers)';
        text(' ');
      } else if (t.npc.aback3 <= 9) {
        t.stuff = 'Bajutsuka (master of horses)';
        text(' ');
      } else if (t.npc.aback3 <= 10) {
        t.stuff = 'Explorers';
        text(' ');
      } else if (t.npc.aback3 <= 11) {
        t.stuff = 'Gakusha (School masters)';
        text(' ');
      }
      text(' ');
      show(t.girlname, '_girlname');
      text(
        ' hails from a distinguished family that has loyally served the Emperor of Hakusan for at least three generations. The family owns an elegant mansion in the capital, where ',
      );
      show(t.girlname, '_girlname');
      html(
        ' was raised amidst considerable wealth, attended by numerous servants and surrounded by the comforts of noble life. <br>' +
          '<br><strong>Type of service:</strong> ',
      );
      show(t.stuff, '_stuff');
      html('. <br><br> The call of the Oracle changed ');
      show(t.girlnames, '_girlnames');
      text(' life overnight, however. Leaving behind family, status and the comforts of home, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' answered the summons without hesitation and devoted ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" future to serving The Oracle's will.<br><br>");
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text(
            "While my blood and honor are still bound to The Emperor, my soul's path now aligns with yours, until you decide to free me.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('It was the greatest of honors, serving the Emperor and the Oracle.');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'The customs of Ikaanos compared to that of the Imperial City are so different. It feels as if I am in a different world.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Serving the Oracle comes before serving the Emperor. You serve the Emperor through blood, flesh and honor, but the Oracle is beyond that. It is our people's soul, bound into one entity.",
          );
        }
        text(' ');
        if (t.ran >= 6) {
          text(
            'I still dream of the Imperial City, of its lush gardens and gold-crested palaces. One day, I will return.',
          );
        }
        text(' ');
      });
      text('  ');
    } else if (t.npc.aback9 <= 4) {
      text(' ');
      if (t.npc.aback3 <= 2) {
        t.stuff = 'Daimyō Takeda Harunobu';
        text(' ');
      } else if (t.npc.aback3 <= 3) {
        t.stuff = 'Kuroda Masanori';
        text(' ');
      } else if (t.npc.aback3 <= 4) {
        t.stuff = 'Hoshikawa Renji';
        text(' ');
      } else if (t.npc.aback3 <= 5) {
        t.stuff = 'Akechi Katsuro';
        text(' ');
      } else if (t.npc.aback3 <= 6) {
        t.stuff = 'Date Masayori (The Storm Daimyo)';
        text(' ');
      } else if (t.npc.aback3 <= 7) {
        t.stuff = 'Ishikawa Tadamasa';
        text(' ');
      } else if (t.npc.aback3 <= 8) {
        t.stuff = ' Lord Ishikawa Tadamasa (Master of the Silver Plains)';
        text(' ');
      } else if (t.npc.aback3 <= 9) {
        t.stuff = 'Ryōshu Fujiwara Nobutsune';
        text(' ');
      } else if (t.npc.aback3 <= 10) {
        t.stuff = 'Daimyō Shibata Naokatsu';
        text(' ');
      } else if (t.npc.aback3 <= 11) {
        t.stuff = 'Daimyō Tachibana Ryusei (Keeper of the Sapphire Coast)';
        text(' ');
      }
      text(' ');
      show(t.girlnames, '_girlnames');
      text(
        ' parents lived simple lives in a township just beyond the Imperial City of Hakusan, laboring in the fields and forests under the authority of a local landlord. When the call of the Oracle came several years ago, the family, long devoted to the will of the Great Sage, did not hesitate. Believing it a great honor, they prepared ',
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(
        ' to leave home and begin a new life in service to the Oracle. <br><br><strong>Served under:</strong>' + ' ',
      );
      show(t.stuff, '_stuff');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('My simple life has given me a pure soul. That is a gift I hold dearly to this day.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'We served our lord, we served our Emperor. Now, I serve the Oracle. Her wish is that I am now bound to you.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('I grew up knowing nothing but duty and servitude.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'Serving the Oracle comes before serving any Lord. And while I now swear fealty to you, I know that it is her wish that I do so.',
          );
        }
        text(' ');
        if (t.ran >= 6) {
          text("I still dream of the silver plains of Hakusan. One day, I will return, if it is the Oracle's wish.");
        }
        text(' ');
      });
      text('  ');
    } else if (t.npc.aback9 <= 7) {
      text(' ');
      show(t.girlname, '_girlname');
      text(' was raised within the grounds of a temple, where ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' spent much of ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' youth assisting priests and tending to the daily rituals of worship. Life was humble but orderly, guided by faith, discipline and service.  <br>' +
          '<br>' +
          ' Everything changed when the call of the Oracle arrived. Recognizing it as a sacred summons, the temple elders entrusted ',
      );
      show(t.girlname, '_girlname');
      text(" to the Oracle's cause, believing that a greater destiny awaited ");
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          ' I had parents, but I left them at an early age to serve at the temple. I knew the Oracle spoke to me before I reached shishunki, and I had awaited her call for many years before it eventually came. </em>' +
          '  ',
      );
    } else if (t.npc.aback9 <= 9) {
      text(' ');
      if (t.npc.aback3 <= 2) {
        t.stuff = 'Hakusan harnesses';
        text(' ');
      } else if (t.npc.aback3 <= 3) {
        t.stuff = 'Gold jewelry';
        text(' ');
      } else if (t.npc.aback3 <= 4) {
        t.stuff = 'Sculptures';
        text(' ');
      } else if (t.npc.aback3 <= 5) {
        t.stuff = 'Book-binding';
        text(' ');
      } else if (t.npc.aback3 <= 6) {
        t.stuff = 'Upper-class clothing';
        text(' ');
      } else if (t.npc.aback3 <= 7) {
        t.stuff = 'Armors';
        text(' ');
      } else if (t.npc.aback3 <= 8) {
        t.stuff = 'Weaponry';
        text(' ');
      } else if (t.npc.aback3 <= 9) {
        t.stuff = 'Fine leatherwork';
        text(' ');
      } else if (t.npc.aback3 <= 10) {
        t.stuff = 'Boat building';
        text(' ');
      } else if (t.npc.aback3 <= 11) {
        t.stuff = 'Engineers';
        text(' ');
      }
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' family lived in the Imperial city and earned their livelihood through craftsmanship, producing goods valued throughout the Empire.  <br>' +
          '<br> From an early age, in accordance with Hakusan customs, ',
      );
      show(t.girlname, '_girlname');
      html(
        " was taught the importance of patience, diligence and pride in one's work, spending countless hours assisting in the workshop. Life was modest but respectable, and the family took great satisfaction in their trade.  <br>" +
          '<br> Everything changed when the call of the Oracle arrived. Seeing it as a rare honor, ',
      );
      show(t.girlnames, '_girlnames');
      text(' family encouraged ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' to leave the workshop behind and devote ');
      if (t.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      html(' to a higher purpose. <br><br><strong>Production focus:</strong> ');
      show(t.stuff, '_stuff');
      text('. ');
    } else if (t.npc.aback9 <= 13) {
      text(' ');
      show(t.girlname, '_girlname');
      html(' was raised in the Imperial City of Hakusan to a family of scholars.  <br><br> From an early age, ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' family gave ');
      show(t.girlname, '_girlname');
      text(
        ' a life immersed in books, philosophy and the study of history, spending countless hours under the guidance of respected academists. While others pursued trade or warfare, ',
      );
      show(t.girlname, '_girlname');
      text(
        ' was taught that knowledge was the foundation of a prosperous Empire. This path changed when the call of the Oracle arrived. Recognizing the summons as a rare privilege, both ',
      );
      show(t.girlnames, '_girlnames');
      text(' mentors and family encouraged ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' to leave the halls of learning behind and devote ');
      if (t.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      html(" to the Oracle's greater purpose. <br><br>");
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            'The Imperial City was a place of endless study and discipline. I was shaped by its halls, and I carry that knowledge with me still.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'Books were my world, even if I trained in the arts of war, in accordance with the traditions of the Oracle, whom my family had worshipped for generations.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'We served the scholars, who served the Emperor. Now I serve the Oracle. Her will has bound my path to yours.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'I was raised among those who believed knowledge was the highest duty. Then I was granted an even higher duty serving the Oracle.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'The Oracle’s call is absolute. Even now, though I stand at your side, it is her will that defines my purpose.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            'There were days I thought I would spend my life among scrolls and stone walls. The Oracle chose a different path for me.',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text(
            "I remember the nanite-lit archives of Hakusan's capital. Sometimes I wonder if they are still as I left them.",
          );
        }
        text(' ');
        if (t.ran === 8) {
          text('The Oracle gave me a new path, even if my heart still belongs to the world of knowledge.');
        }
        text(' ');
        if (t.ran === 9) {
          text(
            'I left the imperial academy without protest. To refuse the Oracle would have been to refuse Sekai Reikon itself.',
          );
        }
        text(' ');
        if (t.ran >= 10) {
          text('Even now, I still find myself recalling old teachings. But the Oracle wanted differently.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === -75) {
    text(' ');
    show(t.npc.girlnames, '_npc.girlnames');
    html(
      " grew up in the teeming swamps stretching between the Lakka Mar estate and Preacher's Pond. Life was harsh, filled with choking humidity predators and desperate scavengers willing to kill for a handful of supplies. <br>" +
        '<br>' +
        '  From an early age, he learned how to navigate the muddy waters, survive on whatever the area could spare and keep himself alert at all times. Though outsiders saw the swamps as a miserable wasteland, to him they were home. ',
    );
  }
  text('  ');
  if (t.npc.aback === -74) {
    text(' ');
    show(t.npc.girlnames, '_npc.girlnames');
    html(
      ' alcoholic mother died when he was only four years old and his father threw him out on the streets at age ten. A severe burn scar from a childhood accident made him an easy target for harassment among other street children, and he never found belonging within any gang or group. <br>' +
        '<br>' +
        ' The boy later became the runner of "Roman\'s Crew", a now-extinct mercenary crew in South Redhaven, where he was taught a rare style of medieval longsword combat.   ',
    );
  }
  text('  ');
  if (t.npc.aback === -73) {
    text(' ');
    show(t.npc.girlnames, '_npc.girlnames');
    text(
      ' family were pelt hunters, living mostly in temporary camps out in the wilds. When his father was killed by a baneclaw north of Kahill Outpost, they were forced to abandon that life and scrape by on low-paying day work in Ikaanos. ',
    );
  }
  text('  ');
  if (t.npc.aback === -72) {
    text(' ');
    show(t.npc.girlnames, '_npc.girlnames');
    text(
      ' father was a successful marksman and sharpshooter, working for the Skyguard between 2470 and 2487. Unfortunately, he fell in a distant campaign (Border Wars), and with him went the family’s stability, protection and standing. ',
    );
  }
  text('  ');
  if (t.npc.aback === -71) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      " grew up in the teeming swamps that stretched between the Lakka Mar Estate and Preacher's Pond; a wild, untamed expanse of marshland where survival was a daily battle. ",
    );
  }
  text('  ');
  if (t.npc.aback === -70) {
    text(' Just like his brothers-in-arms, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' comes from a military background, where he was taught the art of war from an early age. ');
  }
  text('  ');
  if (t.npc.aback === -69) {
    text(
      ' Anders grew up in a relatively stable household, his mother and father working as peddlers and scavengers. He had one sister, Astrid, who he recalls with an almost disturbing emotional affection. Something happened between Anders and Astrid that eventually lead to him getting thrown out of the household.  ',
    );
  }
  text('  ');
  if (t.npc.aback === -68) {
    text(
      ' The Falkensteins have called Kasey’s Park their home for at least two centuries. What was once a thriving merchant’s district has lately turned into a cauldron of decadence and despair - forcing the family not only to fight for their survival, but also to bargain with shady businessmen and raiders. ',
    );
  }
  text('  ');
  if (t.npc.aback === -66) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      ' and his brothers inherited their father’s distillery after his passing, a weathered but locally well-respected establishment that had been in the family for generations. ',
    );
  }
  text('  ');
  if (t.npc.aback === -21) {
    text(' ');
    show(t.girlname, '_girlname');
    html(
      ' was raised in an affluent household, where comfort and refinement were part of everyday life. Together with her father, mother and her twin sister, Avery, she grew up surrounded by polished marble halls, attentive servants and the usual expectations that came with privilege. <br>' +
        '<br>',
    );
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(" I'm born and raised in the outskirts of Whitehaven. My father, the ");
      if (t.npc.aback1 <= 3) {
        text('"great"');
      } else {
        text('great');
      }
      html(
        " Mr. Hensel Dixon, was a chief engineer in The Mastersphere. Everyone laughs when I mention that. But believe me, it's true. The story doesn’t have a happy ending, though. <br>" +
          '<br>' +
          ' About a year ago, he got… No, WE got purged. Another engineer falsely accused us of siding with the rebellion. That my father somehow allowed them to open the hangar door and launch their attack against our great Spheremasters. <br>' +
          '<br>' +
          " Father and mother was sent to a work camp in Bellemme and me and my twin sister, Avery, were sold into slavery. Last I heard, she's serving as a maid in The Docks somewhere. I've been waiting in a barrack for ten grueling months. And now I'm here. ",
      );
    });
    text(' ');
  }
  text('  ');
  if (t.npc.aback === -3) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      t.reason = 'grew up as an urchin';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = "grew up in a hunter's family";
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = "grew up in a scrapper's family";
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = "grew up in a poor carpenter's household";
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = "grew up with in a poor worker's family";
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'family worked many hard days in the old assembly plants';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'grew up in a farm, parents were pretty poor';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = "was a farmer's daughter";
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = "grew up in a middle-class, merchant's household";
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'grew up in a middle-class carpenter household';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'grew up as the daughter of a fisherman';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = "grew up in a normal carpenter's household";
      text(' ');
    }
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    html(
      ' has lived an eventful and long life. She remembers mostly the happier parts of her background, some part of it obscured by the eons that have passed since then. <br>' +
        '<br><strong>Details:</strong> ',
    );
    show(t.reason, '_reason');
    html('.   <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('Most parts of my childhood are lost in the mists of time.');
      }
      text(' ');
      if (t.ran === 2) {
        text('Oh, those days. I miss them dearly. At least parts of them.');
      }
      text(' ');
      if (t.ran === 3) {
        text("One can say I've been around.");
      }
      text(' ');
      if (t.ran === 4) {
        text('I have so many stories to tell.');
      }
      text(' ');
      if (t.ran === 5) {
        text('I could write an entire book about my life…');
      }
      text(' ');
      if (t.ran === 6) {
        text('I still remember when Chancellor Mordecai claimed the throne. I was a young girl back then. ');
      }
      text(' ');
      if (t.ran === 7) {
        text('Oh, the times have gone by so fast…');
      }
      text(' ');
      if (t.ran >= 8) {
        text(
          "It was a different world back then. Father was born during the dark ages. An age so depraved and horrible that today's Ikaanos is an Em city park in comparison.",
        );
      }
      text(' ');
    });
    text(' ');
  }
  text('  ');
  if (t.npc.aback >= -2 && t.npc.aback <= 0) {
    text(' ');
    if (t.npc.aback2 <= 5) {
      t.oage = 9;
      text(' ');
    } else if (t.npc.aback2 <= 7) {
      t.oage = 10;
      text(' ');
    } else if (t.npc.aback2 <= 9) {
      t.oage = 11;
      text(' ');
    } else if (t.npc.aback2 <= 11) {
      t.oage = 12;
      text(' ');
    } else if (t.npc.aback2 <= 13) {
      t.oage = 13;
      text(' ');
    } else if (t.npc.aback2 <= 15) {
      t.oage = 10;
      text(' ');
    } else if (t.npc.aback2 <= 17) {
      t.oage = 11;
      text(' ');
    } else if (t.npc.aback2 <= 19) {
      t.oage = 14;
      text(' ');
    } else if (t.npc.aback2 <= 21) {
      t.oage = 13;
      text(' ');
    } else if (t.npc.aback2 <= 23) {
      t.oage = 11;
      text(' ');
    }
    text('  ');
    if (t.npc.aback3 === 1) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' became an urchin at an early age and was taken up by a vicious gang called "');
      show(t.npc.aback5, '_npc.aback5');
      text('", a sad gathering of lost souls that quickly taught ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' the harsh rules of the streets, surviving through cunning and speed. <br><br>');
      if (t.npc.sex === 0) {
        text(
          "The gang's leader eventually decided to use her as a prostitute to fill his coffers, forcing the girl to walk the streets almost every day for several years.",
        );
      } else {
        text(
          'The boy was almost immediately assigned as a gritter slave – forced to perform the lowliest kinds of duties for several years.',
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Hunger, fear and pain were all I ever knew.');
        }
        text(' ');
        if (t.ran === 2) {
          text('They treated us like animals, and I learned to hate every moment I spent under their rule.');
        }
        text(' ');
        if (t.ran === 3) {
          text('I spent years suffering, hiding and scraping by. Nothing about it felt fair or human.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Even the nights were cruel. Sleep offered no comfort, only dread of what would come next.');
        }
        text(' ');
        if (t.ran === 5) {
          text('I hated being ordered around, forced into tasks I didn’t like and couldn’t refuse.');
        }
        text(' ');
        if (t.ran === 6) {
          text('I never knew peace.');
        }
        text(' ');
        if (t.ran === 7) {
          text('I don’t remember ever feeling safe. Even when I thought I was alone, danger was never far behind.');
        }
        text(' ');
        if (t.ran === 8) {
          text(
            "It was a tough lesson… I don't know if it broke me or made me into a more resilient person. I've never known how the other side feels like.",
          );
        }
        text(' ');
        if (t.ran === 9) {
          text('Every day I survived was a reminder of how small and powerless I really was.');
        }
        text(' ');
        if (t.ran === 10) {
          text(
            'Looking back, all I see are shadows, pain and hunger. Nothing else from that life ever stayed with me.',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 >= 2 && t.npc.aback3 <= 4) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' became an orphan at the age of ');
      show(t.oage, '_oage');
      text(
        ' and survived, barely, by working as a helper’s hand for a scrapper. The work was harsh and unforgiving, but it taught ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' how to endure and make use of whatever could be found. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' became a street urchin at the age of ');
      show(t.oage, '_oage');
      text(
        ' and survived by working in the sweatshops of the Westside Assembly Plant, together with other children. Long hours and harsh conditions hardened ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(', leaving little room for anything beyond survival. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I still have nightmares about that. My childhood was stolen.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Westside… I can still hear the machines. Feels like I never really left that place.');
        }
        text(' ');
        if (t.ran === 3) {
          text('I was just a kid, and they worked me like I was nothing. Guess that’s where childhood ended for me.');
        }
        text(' ');
        if (t.ran === 4) {
          text('People talk about growing up… I didn’t get that. I got shifts and endless orders.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'Sometimes I wonder who I’d be if I hadn’t spent those years in that damn plant. Moons give and Moons taketh away…',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('You don’t forget a place like Westside. It takes something from you, and it never gives it back.');
        }
        text(' ');
        if (t.ran === 7) {
          text('I learned more about survival than anything else in there. Not much room for being a kid.');
        }
        text(' ');
        if (t.ran === 8) {
          text('Those years blur together… just noise, smoke and trying to keep up. The foreman was a real devil.');
        }
        text(' ');
        if (t.ran === 9) {
          text('I used to count the hours, thinking it would end. It never really did.');
        }
        text(' ');
        if (t.ran === 10) {
          text(
            'Funny thing is, I don’t remember much of my childhood… just that place. The foreman was okay, I guess, the only father-figure I had.',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text('  ');
    if (t.npc.aback3 === 6) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' ended up on the streets at the age of ');
      show(t.oage, '_oage');
      text(
        ' and found a place within a vicious gang of urchins. Together they survived through theft and violence, shaping ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' into someone hardened by necessity. <br><br> The gang in question was known as ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' became an urchin at the age of ');
      show(t.oage, '_oage');
      text(' and ran with a small street gang known as ');
      show(t.npc.aback5, '_npc.aback5');
      html('. It was a modest but steady way to survive through shared effort and resourcefulness. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Life in the gang was hard, but at least I wasn’t completely alone.');
        }
        text(' ');
        if (t.ran === 2) {
          text('We had to watch each other’s backs every day, or we wouldn’t last a week on these streets.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Some days were scary, some days were cold - but we got by together.');
        }
        text(' ');
        if (t.ran === 4) {
          text('I learned more about loyalty and trust from that gang than anywhere else.');
        }
        text(' ');
        if (t.ran === 5) {
          text('We didn’t have much, but the little we shared kept us alive.');
        }
        text(' ');
        if (t.ran === 6) {
          text('I remember the small victories - finding food, earning a coin or making it through the night.');
        }
        text(' ');
        if (t.ran === 7) {
          text('Being part of the gang taught me how to survive without anyone to protect me.');
        }
        text(' ');
        if (t.ran === 8) {
          text('I don’t miss the streets, but I do miss the way we had to rely on each other.');
        }
        text(' ');
        if (t.ran === 9) {
          text('It wasn’t pretty, and it wasn’t safe, but it was a life of its own.');
        }
        text(' ');
        if (t.ran === 10) {
          text(
            "Those years shaped me - toughened me, and made sure I could face almost anything. I wouldn't trade it for anything else.",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 8) {
      text(' ');
      if (t.npc.aback2 <= 5) {
        t.where = 'a ruthless warlord residing in Westside';
        text(' ');
      } else if (t.npc.aback2 <= 7) {
        t.where = 'a sadistic warlord in the outskirts of Ikaanos';
        text(' ');
      } else if (t.npc.aback2 <= 9) {
        t.where = 'a tradesman-turned-warlord in the Procoms district';
        text(' ');
      } else if (t.npc.aback2 <= 11) {
        t.where = 'a vicious houseowner in Westside';
        text(' ');
      } else if (t.npc.aback2 <= 13) {
        t.where = 'a ruthless warlord in Marston Avenue';
        text(' ');
      } else if (t.npc.aback2 <= 15) {
        t.where = 'a powerful tyrant in Stokke Hills';
        text(' ');
      } else if (t.npc.aback2 <= 17) {
        t.where = "a renown warlord in Kasey's Park";
        text(' ');
      } else if (t.npc.aback2 <= 19) {
        t.where = 'a war chieftain in the Ikaanian outskirts';
        text(' ');
      } else if (t.npc.aback2 <= 21) {
        t.where = 'a powerful lord in Westside';
        text(' ');
      } else if (t.npc.aback2 <= 23) {
        t.where = 'an enforcer in the slums of Westside';
        text(' ');
      }
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' ended up on the streets at the age of ');
      show(t.oage, '_oage');
      text(' and fell in with a gang that answered to ');
      show(t.where, '_where');
      text(
        '. Under his command, they were used for theft, collecting dues and other acts of violence. Those years shaped ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' into someone who understood both fear and survival. ');
    }
    text(' ');
    if (t.npc.aback3 === 9) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was cast into life as an urchin at the age of ');
      show(t.oage, '_oage');
      text(' and was taken in by a gang (');
      show(t.npc.aback5, '_npc.aback5');
      text(
        ') working for a local lord in Ikaanos. Their duties were mostly routine, ranging from deliveries to minor protection work. It gave ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' a chance to survive without constant desperation – food was on the table, and ');
      show(t.npc.girlname, '_npc.girlname');
      text(' had a decent place to sleep at night, as long as  ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' followed orders. ');
    }
    text(' ');
    if (t.npc.aback3 === 10) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' became an urchin at the age of ');
      show(t.oage, '_oage');
      text(' and joined a gang of performers known as ');
      show(t.npc.aback5, '_npc.aback5');
      text(
        '. They scraped by through music, acting and doing small shows on the streets. It was a harsh but lively way to survive. ',
      );
    }
    text(' ');
    if (t.npc.aback3 >= 11) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' became an urchin at the age of ');
      show(t.oage, '_oage');
      text('. ');
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' a lonely street child who survived on ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' own, not joining any of the many gangs roaming Ikaanos, even if ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' often ran with other friends. Days were spent scavenging, performing errands and doing whatever was needed to stay alive. Life was harsh, but it taught ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' independence early on. ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 1 || t.npc.aback === 2) {
    text(' ');
    if (t.npc.aback3 === 1) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        '’s parents were poor fishermen who traveled up and down the Red River, chasing seasonal catches. Life was hard, but the river provided both their livelihood and the rhythm of her early childhood. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 2 || t.npc.aback3 === 3) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        '’s family were poor travelling scrappers, moving across Ikaanos in search of discarded goods and salvageable materials. Life was a constant struggle, but it taught ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' how to make use of whatever could be found. <br><br> Their specialization was ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' grew up in a poor family of adventurers calling themselves "');
      show(t.npc.aback5, '_npc.aback5');
      text(
        '", wandering across Ikaanos in search of work, scraps and small fortunes. Life was unpredictable and every day brought new challenges to overcome. Those early adventures taught ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' courage, resilience and how to make the most of little they had. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I kinda miss those days. Sure, they were hard, but it was a very exciting life.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'Those years were tough, but I learned things I never would have anywhere else. I wouldn’t trade them for anything in the world.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('Life was rough and unpredictable, but there was a thrill to it...');
        }
        text(' ');
        if (t.ran === 4) {
          text('I remember feeling alive in ways I don’t anymore. Every small success felt like a victory.');
        }
        text(' ');
        if (t.ran === 5) {
          text('It wasn’t easy, and some days I hated it, but looking back, it was full of lessons and adventure.');
        }
        text(' ');
        if (t.ran === 6) {
          text('Those days kept me sharp. I had to think fast, move faster and never take anything for granted.');
        }
        text(' ');
        if (t.ran === 7) {
          text('I was poor, always on the move, but there was a freedom to it that I still remember fondly.');
        }
        text(' ');
        if (t.ran === 8) {
          text(
            'It could be dangerous, exhausting, and lonely - but there was a kind of beauty in living that way. I kinda miss it. ',
          );
        }
        text(' ');
        if (t.ran === 9) {
          text('Looking back, it was a hard life, but also one full of stories I’ll never forget.');
        }
        text(' ');
        if (t.ran === 10) {
          text('Those years shaped me. Harsh as they were, they made me who I am today.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text('’s family were vagrants, living rough in the ');
      show(t.npc.aback5, '_npc.aback5');
      text(' area, taking whatever the streets offered. ');
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' learned early how to find scraps, avoid danger and make the most of very little. ');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' was raised in a family whose small candy wagon was their main livelihood. Every day involved selling sweets, chatting with passersby and finding ways to keep afloat. Those years taught ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' resilience and the art of haggleship. ');
    }
    text(' ');
    if (t.npc.aback3 >= 7) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' grew up with a family of serfs that worked mainly in the town of ');
      show(t.npc.aback5, '_npc.aback5');
      text('. Life was difficult, but it taught ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to endure and survive through sheer persistence. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Life in the fields was endless work, but I learned to keep going no matter what.');
        }
        text(' ');
        if (t.ran === 2) {
          text('I spent more time under the sun than I did anywhere else, but it taught me patience and endurance.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Those days were harsh, and there was little comfort - but I learned how to make the most of what little I had. ',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'I remember how my muscles were aching and how I sometimes cried myself to sleep, yet somehow it didn’t break me. I had smaller siblings that needed food, and parents that relied on their children as much as we relied on them.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'We had no choice but to work from dawn to dusk, but it gave me a sense of discipline I’ve carried ever since.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('It was an unforgiving life, but it taught me to value the small victories.');
        }
        text(' ');
        if (t.ran === 7) {
          text('I grew up fast, learning that survival meant doing every task right…');
        }
        text(' ');
        if (t.ran === 8) {
          text(
            'Looking back, those long days in the fields were brutal, but they made me stronger than I knew at the time.',
          );
        }
        text(' ');
        if (t.ran === 9) {
          text("It was hard, exhausting and sometimes lonely. (Smiles) Can't say I miss it.");
        }
        text(' ');
        if (t.ran === 10) {
          text('Even though I was just a child, that life shaped me into someone who could endure almost anything.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 3 || t.npc.aback === 4) {
    text(' ');
    if (t.npc.aback2 <= 5) {
      t.great = 'a wounded charuck';
      text(' ');
    } else if (t.npc.aback2 <= 7) {
      t.great = 'a two-year-old baneclaw';
      text(' ');
    } else if (t.npc.aback2 <= 9) {
      text(' ');
      t.great = 'a wounded wrool alpha';
      text(' ');
    } else if (t.npc.aback2 <= 11) {
      t.great = 'a large boar';
      text(' ');
    } else if (t.npc.aback2 <= 13) {
      t.great = 'a wrool alpha';
      text(' ');
    } else if (t.npc.aback2 <= 15) {
      t.great = 'an infant night stalker';
      text(' ');
    } else if (t.npc.aback2 <= 17) {
      t.great = 'a beryll ape';
      text(' ');
    } else if (t.npc.aback2 <= 19) {
      t.great = 'a pair of large wrool cats';
      text(' ');
    } else if (t.npc.aback2 <= 21) {
      t.great = 'a wrool cat beta';
      text(' ');
    } else if (t.npc.aback2 <= 23) {
      t.great = 'a male wrool cat';
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 >= 1 && t.npc.aback3 <= 4) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' family made their living hunting large beasts in the forests and hills around the ');
      show(t.npc.aback5, '_npc.aback5');
      text(' area. Life was harsh and demanding, but it taught ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' skill, endurance and a deep respect for nature. ');
    }
    text(' ');
    if (t.npc.aback3 >= 5 && t.npc.aback3 <= 7) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' family survived by hunting small game, spending long days in the woods and fields around ');
      show(t.npc.aback5, '_npc.aback5');
      text('. Those early mornings and careful hunts shaped ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' instincts and sharpened ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' senses in ways the city never could. ');
    }
    text(' ');
    if (t.npc.aback3 >= 8 && t.npc.aback3 <= 9) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' spent ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(
        ' childhood tracking young baneclaws, chanoga wasps and wrool cats with the family, who specialized in hunting the large beasts of Raana - even if they rarely had the proper gear to face the deadliest monsters lurking in the dense jungles around Ikaanos. ',
      );
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(
        ' family was poor, using mostly rifles, crossbows and spears to take down their prey. <br><br>' +
          ' The life of a hunter made ',
      );
      show(t.npc.girlname, '_npc.girlname');
      html(" sharp-eyed and confident when facing the unknown. <br><br> The family's greatest kill was ");
      show(t.great, '_great');
      text(', something ');
      show(t.npc.girlname, '_npc.girlname');
      text(' takes great pride in. ');
    }
    text(' ');
    if (t.npc.aback3 >= 10) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' family tracked a wide range of game, from rabbits and birds to larger, dangerous prey like wrool cats and boars. ',
      );
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' childhood was perilous but exciting and ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' developed skill, courage and sharp instincts while hunting alongside ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' parents. <br><br> They operated mostly in the ');
      show(t.npc.aback5, '_npc.aback5');
      text(' area. ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 5 || t.npc.aback === 6) {
    text(' ');
    if (t.npc.aback3 === 1) {
      show(t.npc.girlname, '_npc.girlname');
      text(" grew up in a poor fisherman's household, living ");
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' early years in a simple shack somewhere along the banks of The Red River.');
    }
    text(' ');
    if (t.npc.aback3 === 2 || t.npc.aback3 === 3) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(' parents were Christians and ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' grew up in a small village a few miles outside Arvannis.  <br><br>' +
          ' The family never owned any property; they were simple serfs, bound to a cottage provided by the community, and more or less forced to work 12-hour shifts each day (except Sundays) to make ends meet.  ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        ' family worked for a respected landowner somewhere outside Ikaanos. Their master was a temperate and popular man who judged fairly and never abused his serfs.  <br>' +
          "<br><strong>Lord's name:</strong> ",
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' parents labored endlessly under the rule of a cruel and relentless lord. Day after day, they were forced to endure backbreaking work and constant threats, living under the shadow of a master who measured human worth only by what he could extract from it. ',
      );
      if (t.npc.aback9 === 6 && t.npc.sex === 0) {
        html('<br><br>At one occasion, ');
        show(t.girlname, '_girlname');
        text(
          " was summoned to her Lord's chamber where she was forced to satisfy his dark desires. This event is not something ",
        );
        show(t.girlname, '_girlname');
        text(' wants to discuss, but it has shaped her personality ever since. ');
      }
      html("<br><br><strong>Lord's name:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 >= 6) {
      show(t.npc.girlname, '_npc.girlname');
      text(' was raised as the ');
      if (t.sex === 0) {
        text('daughter');
      } else {
        text('son');
      }
      html(
        ' of a struggling farmer in a small hamlet in the outskirts of Ikaanos. Life there was simple but unforgiving, shaped by long days and the constant uncertainty of the next harvest. <br>' +
          '<br> From an early age, ',
      );
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' was expected by ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' family to contribute, which meant tending fields, mending tools and helping keep the household afloat as best as possible.  <br>' +
          '<br><strong>Location:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Those years taught me the importance of hard work.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "We rented a small shotgun house from the local lord. I still remember how nice I felt, sitting on the porch after a hard day's work.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'We were practically slaves. Of course, we could just break our contract and leave. But then what? Where would we go?',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'I often wondered why we, the peasants, the providers of food for all of humanity, were treated like simple cattle. ',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text("Hard work. I'm not afraid of that.");
        }
        text(' ');
        if (t.ran === 6) {
          text('Ikaanos is a completely different world. I was so scared when I first came to the city.');
        }
        text(' ');
        if (t.ran >= 7) {
          text('Storms and vermin were our greatest enemies. I still have nightmares about them.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.aback >= 7 && t.npc.aback <= 9) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Westside';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'North Marston Avenue';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Redhaven';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'South Redhaven';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'Hamilton Square';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Westside';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Westside Heights';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'North Westside';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'South Redhaven';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Procoms';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'The Docks';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Whitehaven';
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 <= 2) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was born to a pair of struggling carpenters who lived in ');
      show(t.reason, '_reason');
      html(
        ', where long days of labor brought little reward and survival often depended on careful planning and resilience.  <br>' +
          '<br>',
      );
      if (t.npc.aback2 <= 5) {
        text('Their livelihood came mostly from crafting home furniture, though work was scarce and poorly paid. ');
      } else if (t.npc.aback2 <= 7) {
        text('Their main source of income came from repairing household furniture. ');
      } else if (t.npc.aback2 <= 9) {
        text('Their livelihood came from crafting ladders, barrels and other simple equipment. ');
      } else if (t.npc.aback2 <= 11) {
        text('The family father worked mostly as a janitor at an esteemed household. ');
      } else if (t.npc.aback2 <= 13) {
        text('The family mostly worked as janitors for local households. ');
      } else if (t.npc.aback2 <= 15) {
        text(' ');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' parents made their living repairing and building boardwalks at the docks. ');
      } else if (t.npc.aback2 <= 17) {
        text('Making ends meet required them to accept all kinds of work, from crafting goods to manual labor. ');
      } else if (t.npc.aback2 <= 19) {
        text('They earned a modest living through a range of humble tasks, never specializing in one craft. ');
      } else if (t.npc.aback2 <= 21) {
        text('Their income came from making crates, mending wagons and carving simple household goods. ');
      } else if (t.npc.aback2 <= 23) {
        text('They took on jobs like building carts, repairing fences and shaping timber into usable goods. ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      show(t.npc.girlname, '_npc.girlname');
      text(' comes from a household of struggling leather workers living out of ');
      show(t.reason, '_reason');
      text(', where they had a small home since a few generations back.');
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' father was a struggling cobbler, producing everything from high-boots to simple sandals, providing footwear to the lower classes in ',
      );
      show(t.reason, '_reason');
      text(', where they had a small workshop.');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' family had a small house in ');
      show(t.reason, '_reason');
      text(', where they made their living as fishermen who drew nearly all their catch from the Red River.');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' comes from a long line of knife-sharpers, a family trade dating back to The Dark Ages. They lived out of ',
      );
      show(t.reason, '_reason');
      text(
        ', but travelled through most of lower-class Ikaanos, tending the tools of hundreds of households and workshops. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' family were simple cloth makers living in ');
      show(t.reason, '_reason');
      text(
        ', earning their upkeep through weaving, spinning raw fibers into thread and dyeing fabrics with whatever pigments they could obtain from the wilds or the markets. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 8) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' family were performers based in ');
      show(t.reason, '_reason');
      html(
        ', making their living through music, stagecraft and other spectacles. Their days were spent rehearsing routines, perfecting acts and moving from venue to venue, relying on their charm and skills. <br>' +
          '<br><strong>Main focus:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 >= 9) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        " family were poor craftsmen that didn't specialize in one trade. They made carpentry, boots, cloth and whatever work was most needed at the time.",
      );
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('Life was hard, working long days. I learned a lot growing up.');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Every day brought new challenges, but I learned to keep my hands busy... Something that I believe makes me useful today.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('I spent most of my youth learning the value of patience and precision.');
      }
      text(' ');
      if (t.ran === 4) {
        text('From sunrise to sunset, there was always work to do. It really taught me discipline.');
      }
      text(' ');
      if (t.ran === 5) {
        text('I grew up understanding what work really meant.');
      }
      text(' ');
      if (t.ran === 6) {
        text('Watching my family work taught me more than any lesson book ever could.');
      }
      text(' ');
      if (t.ran === 7) {
        text(' ');
        if (t.npc.aback3 === 8) {
          text('Making a good performance requires so much. You would never believe it.');
        } else {
          text('I learned early that every task mattered.');
        }
      }
      text(' ');
      if (t.ran === 8) {
        text('It wasn’t an easy life, but it gave me respect for craftsmanship and the struggling masses of Ikaanos.');
      }
      text(' ');
      if (t.ran === 9) {
        if (t.npc.aback3 === 8) {
          text('Making people happy through performing was almost like a religious work for my parents.');
        } else {
          text("Mistakes in our trade could be costly. That's how I learned the importance of being careful.");
        }
      }
      text(' ');
      if (t.ran === 10) {
        text(
          'From a young age, I understood that hard work and patience were the keys to surviving. I think that was a very useful lesson.',
        );
      }
      text(' ');
    });
    text(' ');
  }
  text('  ');
  if (t.npc.aback === 10 || t.npc.aback === 11) {
    text(' ');
    if (t.npc.aback3 <= 2) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        '’s family were farmers, residing in one of the many villages scattered across Ikaanos. Alongside tending their fields, ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' parents hunted wild game, supplementing their income and ensuring that ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' and ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' siblings had enough to eat. ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' family was considered relatively well-off, living comfortably in one of the many villages dotting the Ikaanian countryside. ',
      );
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(
        " father also held a respected position as one of the town's elders, granting the family a measure of influence and social standing among their neighbors. ",
      );
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text('  ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = "Father purchased slave that didn't perform well";
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Father had gambling issues';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Bad investments';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Inherited debt';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Father had a drinking problem';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Purchase of excessive goods';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Father collected useless but expensive trinkets';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Mother collected useless but expensive trinkets';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Lands were mostly infertile';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Had to repair house after storm';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Alien vermin';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Father collected rare weapons';
        text(' ');
      }
      text(' Although ');
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        ' family technically owned their own lands, they were burdened with heavy debts, which frequently caused tension and uncertainty in the household. This often led to a shortage of grain and cash, forcing the family to work with whatever they could. <br>' +
          '<br><strong>Cause of debt:</strong> ',
      );
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' While ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' family were technically farmers, their true livelihood revolved around hunting and trapping the wild game that roamed the surrounding forests and hills. Farming provided a steady, although modest supply of crops, but it was the skills with crossbows, traps and rifles that truly sustained the household. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Carpentry';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Binding books';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Carpentry (simple)';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Leather work';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Cloth';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Dyeing cloth';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Blacksmithing';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Fine crafts';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Decorations (wood)';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Simple weapons';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Building houses';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Lumberwork';
        text(' ');
      }
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        " family resided in a small town outside Ikaanos where they grew crops and specialized in various crafts. Having two professions gave them a steady flow of income, being less dependent on the outcome of the village's harvest. <br>" +
          '<br><strong>Type of craft:</strong> ',
      );
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'seven brothers, two sisters';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'five brothers, six sisters';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'nine brothers, two sisters';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'eight sisters, two brothers';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'one sister, seven brothers';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'two sisters, two urchins and five brothers';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'nine sisters, three brothers';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'eleven brothers, three sisters';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'ten brothers, five sisters';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'nine sisters, three brothers';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'one brother, eleven sisters';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'three sisters, eight brothers';
        text(' ');
      }
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' comes from a long line of farmers who have tended the fertile soils of Raana for generations. The household was large (',
      );
      show(t.reason, '_reason');
      text(
        '), bustling with activity from dawn till dusk as each person played a part in maintaining the farm and supporting the family’s way of life. ',
      );
    }
    text(' ');
    if (t.npc.aback3 >= 8) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' family where farmers, working their days in one of the many villages scattered across Ikaanos. Life was hard, but also rewarding; work meant food and coin, which taught ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' the values of discipline and effort.');
    }
    html('<br><br><strong>Town of residence:</strong> ');
    show(t.npc.aback5, '_npc.aback5');
    text('. ');
  }
  text('  ');
  if (t.npc.aback === 12 || t.npc.aback === 13) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'nine';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'ten';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'eleven';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'twelve';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = '13';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = '13';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = '13';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = '14';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = '14';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = '14';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = '15';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = '16';
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 <= 2) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        " family worked in one of the republic's harshest mines, where long hours underground, together with poor ventilation and dangerous conditions made every day a struggle for survival. The work was grueling, with meager pay and constant risk behind every corner, shaping ",
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' early life with a deep understanding of hardship and resilience. ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' father labored in the republic’s largest mine, Obsidian Reach, a sprawling labyrinth of tunnels where thousands of day-workers and slaves toiled in ceaseless shifts, hour after hour, day after day. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' family were iron miners, working tireless shifts as day-laborers in one of the larger iron deposits found inside the republic. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' family were coal miners, spending long days crawling through pitch-dark tunnels and twisting shafts, following the rich coal seams uncovered during the pre-Severance prospecting waves. Though coal extraction was largely automated in the first decades of the Raanic colony, today’s labor is grueling, resembling the harsh conditions of early 20th-century Earth mines. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        " father and mother worked in one of the republic's gold deposits, extracting precious minerals either through panning or breaking ore inside man-built caves. ",
      );
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        " family worked endless shifts inside one of the republic's copper mines, extracting precious ore using pickaxes or rudimentary machines. ",
      );
    }
    text(' ');
    if (t.npc.aback3 >= 8) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' family made their living as mine workers, extracting various minerals using pickaxes or simple machinery.',
      );
    }
    html('<br><br><strong>Started working:</strong> At age ');
    show(t.reason, '_reason');
    html('. <br><br><strong>Location:</strong> ');
    show(t.npc.aback5, '_npc.aback5');
    html('. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('A ');
        if (t.npc.sex === 0) {
          text('girl grew into a woman');
        } else {
          text('boy grew into a real man');
        }
        text(" after just a few months' work. It was relentless. ");
      }
      text(' ');
      if (t.ran === 2) {
        text('Now you know the reason why my arms are so strong.');
      }
      text(' ');
      if (t.ran === 3) {
        text('We had a culture of our own. The way people talked, the way they viewed things.');
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'If the mines would stop producing their materials, Ikaanos would fall within a year. We were as important as farmers. If not more.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "Slaves had 14-hour shifts. Day-workers could stop after nine hours. That's what kept us alive. Work was the same, didn't matter if you were slave or a freeman.",
        );
      }
      text(' ');
      if (t.ran === 6) {
        text(
          'Miners are a race of their own. Resilient people, always putting their full strength behind every blow against the hard rock.',
        );
      }
      text(' ');
      if (t.ran === 7) {
        text('(Laughs) Being claustrophobic meant you wouldn’t survive.');
      }
      text(' ');
      if (t.ran >= 8) {
        text('I rarely saw the sun back then.');
      }
      text(' ');
    });
    text(' ');
  }
  text('  ');
  if (t.npc.aback === 14 || t.npc.aback === 15) {
    text(' ');
    if (t.npc.aback3 <= 2) {
      text('  ');
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        ' family were involved in a mercenary group, moving from contract to contract across Ikaanos and beyond. Life was unpredictable and dangerous, forging a deep bond between the members who became like an extended family, each person carrying their own specialties and strengths. <br>' +
          '<br><strong>Group:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br><strong>INSIGHT REACHED:</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' receives a modifier (+20 chance) when fighting together with other members of ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' crew. ');
      for (t.ch of values(s.npc)) {
        text(' ');
        if (t.ch.actnpc !== t.npc.actnpc && t.ch.traitcompany === t.npc.traitcompany && t.npc.traitcompany !== 0) {
          html('<br><br><strong><em>Other</em> company member in household:</strong> ');
          show(t.ch.girlname, '_ch.girlname');
          text(' ');
          show(t.ch.last, '_ch.last');
          text('. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'hunting slaves for warlords';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'capturing female slaves';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'high-risk escort duties';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'palace guard';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'worked with The Black Guard';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'frontline combat';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'heavy weapons';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'spaceship guard duty';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'assaulting and taking down raider strongholds';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'assaulting and taking out cultist cells';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'hunting and taking out rebel strongholds';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'siege warfare';
        text(' ');
      }
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was raised in the shadow of ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(
        ' father, a renowned mercenary known for taking on the most dangerous and high-stakes contracts across Ikaanos. ',
      );
      if (t.npc.sex === 0) {
        text('The girl');
      } else {
        text('The boy');
      }
      text(' was shaped by ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        " parents' lifestyle and learned the art of combat from an early age.  <br><br><strong>" +
          "Father's name:</strong> ",
      );
      show(t.npc.aback5, '_npc.aback5');
      if (t.npc.last !== s.pcLastName) {
        text(' ');
        show(t.npc.last, '_npc.last');
      }
      html(".<br><strong>Father's specialty:</strong> ");
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'upper Westside barracks';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'patrol duties in Westside slums';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'escort duties';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Hamilton Fort';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'worked alongside The Space Marines';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'support troops for The Black Guard';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'engineering and support';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'border patrols';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'assaulting and taking down raider strongholds';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'assaulting and taking out cultist cells';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'assaulting and taking out rebel strongholds';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'siege equipment';
        text(' ');
      }
      text(' Your ');
      show(t.callit, '_callit');
      text("'s family served as Skyguard militia troops and ");
      show(t.npc.girlname, '_npc.girlname');
      text(' was taught the art of war from an early age. Daily life was shaped by rigorous training as ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' father prepared ');
      if (t.sex === 0) {
        text('his daughter');
      } else {
        text('his son');
      }
      html(
        ' to take up the family tradition: wrestling matches to build strength and agility, hours of pistol practice to hone precision and long, grueling physical drills that built endurance and discipline. <br>' +
          "<br><strong>Details (parent's main task):</strong> ",
      );
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      show(t.npc.girlname, '_npc.girlname');
      text('’s father was a veteran bounty hunter who at an early age trained his ');
      if (t.npc.sex === 0) {
        text('daughter');
      } else {
        text('son');
      }
      html(
        ' in the arts of combat, wilderness survival and staying alive in even the harshest conditions and most dangerous corners of Raana. <br>' +
          '<br>',
      );
      if (t.npc.aback9 <= 7) {
        text(' Unfortunately, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' had no desire to walk the same path as ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' father, choosing instead to pursue a different calling than the dangers involved with bounty hunting. ');
      } else {
        text(' Later, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' chose to follow in ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" father's footsteps, embracing the life of a bounty hunter.  ");
      }
      html("<br><br><strong>Father's name:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text('  ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' father was a celebrated arena fighter, earning his keep in Crystal Hills through weekly fights. ');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(
        ' grew up mesmerized by the spectacle, watching him face everything from wrool cats to ruthless raiders, each strike met with roaring approval from the crowd. <br>' +
          '<br>',
      );
      if (t.npc.aback9 >= 8) {
        text(' As ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' grew older, ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' eventually embraced that legacy, stepping into the arena a few times to test ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' own skill and courage. ');
      } else {
        text(' ');
        show(t.girlname, '_girlname');
        text(' never followed in ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(
          " father's footsteps, however, instead choosing a different path, honing other talents, leaving the roar of the arena behind. ",
        );
      }
      html("<br><br><strong>Father's name:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        ' father was a Skyguard employee, performing everything from patrols to military campaigns against the adversaries of The Great Republic.  <br>' +
          '<br>',
      );
      show(t.npc.girlname, '_npc.girlname');
      text(' never followed in ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" father's footsteps, however, focusing more on domestic chores as ");
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' grew up. ');
    }
    text(' ');
    if (t.npc.aback3 === 8) {
      text('  ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Hamilton Fort';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Westside Heights fort';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Hammerhead';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Darkmere camp';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Slough Fort';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Fort Krishna';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Fort Khorne';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'The Bellows';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Franconia Fort';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'The Drudge';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Fort Vishnu';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Fort Vrindaven';
        text(' ');
      }
      text(' ');
      if (t.npc.aback9 === 1) {
        text(' ');
        t.aged = 13;
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        text(' ');
        t.aged = 14;
        text(' ');
      } else if (t.npc.aback4 <= 9) {
        text(' ');
        t.aged = 15;
        text(' ');
      } else {
        text(' ');
        t.aged = 16;
        text(' ');
      }
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        ' father was part of the Skyguard, serving in everything from routine patrols to full-scale campaigns against the enemies of The Great Republic.   <br>' +
          '<br>',
      );
      show(t.npc.girlname, '_npc.girlname');
      text(' eventually followed in ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" father's footsteps and joined the militia at age ");
      show(t.aged, '_aged');
      text(', training out of ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7 || t.npc.aback3 === 8) {
      html('<br><br><strong>Father:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 >= 9) {
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        ' father worked as a guard, providing for his family through acts of duty, vigilance and protection. Long hours and constant risk were part of everyday life, but it ensured food on the table and that bills and debts were paid.  <br>' +
          '<br>',
      );
      if (t.npc.aback9 >= 8) {
        text(' At an early age, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' decided ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' wanted to follow in ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" father's footsteps and joined him in his profession.   ");
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' didn’t care much about ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" father's choice of profession, instead focusing on domestic chores in the household.  ");
      }
      html('<br><br><strong>Details:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 16 || t.npc.aback === 17) {
    text(' ');
    if (t.npc.aback3 <= 2) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' grew up in a community of raiders that made their living by hunting slaves, either chasing after escapees or by attacking first-wave settlements. <br>' +
          '<br><strong>Gang name:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text(
            'Having a line of bound slaves returning to our camp were always celebrated – just like "normal people" celebrated Moon day, or Easter. ',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'We kids were forbidden to mingle with our "catch". Sometimes, the catch was made up of other children. I dunno, maybe they didn\'t want us to befriend them.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text("Can't say it was a very glorious livelihood. But it put food on the table.");
        }
        text(' ');
        if (t.ran === 5) {
          text('Sometimes, we were away for weeks, living in fortified jungle camps.');
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "In most cases, we kids, along with our mothers, were living in Ikaanos' outskirts, waiting for our fathers to return with their spoils.",
          );
        }
        text(' ');
        if (t.ran === 7) {
          text(
            "Can't say it was something that made me proud. But the profits… Wow. We were as rich as Em City noblemen.",
          );
        }
        text(' ');
        if (t.ran >= 8) {
          text("You can't imagine the profits a good slaver could make. ");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Darkmere';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = "Kasey's Park";
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Darkmere';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = "Imogen's Barrow";
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'the Lakka Mar Estates';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Stokke Hills';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Marston Avenue';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Hammerhead';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'the Corazon Jungles';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Hamah Bay';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = "Malcom's Outpost";
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Lexington';
        text(' ');
      }
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        " father was more or less an outlaw, making his living by raiding unprotected settlements, catching slaves and stealing from those who couldn't guard their fortunes. He was part of a notorious gang that roamed the area around ",
      );
      show(t.reason, '_reason');
      html('. <br><br><strong>Gang:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text(
            'I remember the stories more than the man. Fires on the horizon, screams carried by the wind… He called it survival.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'He always said the world was cruel, and that he… just adapted. I think he believed that made it right.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('People feared his name. I was supposed to be proud of that…');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'He brought back gold, food… sometimes worse things. We lived well, if you could ignore where it all came from.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('I learned early not to ask about the details…');
        }
        text(' ');
        if (t.ran === 7) {
          text('They called it a gang. He called it a family. Truth is, it was neither.');
        }
        text(' ');
        if (t.ran >= 8) {
          text('Out there, father was a feared warrior people whispered about. At home… he was just my dad. ');
          if (t.npc.aback1 <= 3) {
            text('Not that he was in any way a good dad…');
          }
        }
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      show(t.npc.girlname, '_npc.girlname');
      text(' spent ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' early years among a band of raiders devoted to hunting down valuable relics – whether by theft or by delving into abandoned catacombs, caves and the crumbling ruins of Ikaanos. <br>' +
          '<br><strong>Group name:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text(
            'Relics, trinkets, machinery… They hunted everything from fusion cores to lost pre-Severance artifacts.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('They spent more time underground than under the sky. Ruins, caves… places better left forgotten.');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'Some stole what they wanted. Others dug it out of old assembly plants or abandoned off-city laboratories. We did both.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'Every ruin had its stories and dangers – curses, radiation, frenzied squatters. None of that stopped us.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('You learn quickly what was valuable. Probably my greatest skill.');
        }
        text(' ');
        if (t.ran === 7) {
          text('The deeper we went, the worse it got.');
        }
        text(' ');
        if (t.ran >= 8) {
          text(
            "Funny thing is, in my family's case, the real danger was never the ruins or old factories. It was the people you went in with.",
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      t.basep = 600;
      text(' ');
      t.basep *= t.npc.aback1;
      text(' ');
      t.basep *= t.npc.aback9;
      text(' ');
      t.basep *= t.npc.aback3;
      text(' ');
      t.basep *= t.npc.aback;
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' is the child of a feared raider who, together with his crew, made a living through extortion and kidnapping.  <br>' +
          '<br><strong>Gang name:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('I never felt any remorse. It fed us.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Most of those targets deserved it.');
        }
        text(' ');
        if (t.ran === 4) {
          text("I don't want to talk about it right now.");
        }
        text(' ');
        if (t.ran === 5) {
          text('We kept them chained up in a sound-proof basement, until their price was paid.');
        }
        text(' ');
        if (t.ran === 6) {
          if (t.npc.sex === 1 && t.npc.likesadist >= 60) {
            text('"Don\'t touch the goods", father said. Oh, I had to keep myself restrained many times.');
          } else {
            text('I never felt sorry for them. Does that make me a bad person?');
          }
        }
        text(' ');
        if (t.ran === 7) {
          text('The highest price we got for one target was $');
          print(setup.formatNumber(t.basep));
          text('. Try to beat that, ');
          show(t.callyou, '_callyou');
          text('.');
        }
        text(' ');
        if (t.ran >= 8) {
          text('Probably one of the most profitable occupations in Ikaanos.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' hails from a family of smuggler-raiders who earned their living by moving illegal or high-value goods past tolls and watchful eyes. They were usually heavily armed, ready to defend their shipments by force if necessary.  <br>' +
          '<br><strong>Smuggler group name:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      show(t.girlnames, '_girlnames');
      html(
        ' family were raider-saboteurs, carrying out destructive missions either for hire between warring houses or driven by a strong anarchist belief that a society on the brink of technological collapse was the ideal place to thrive. <br>' +
          '<br><strong>Gang name:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 8) {
      show(t.girlnames, '_girlnames');
      html(
        ' family were raiders under the command of a notorious warlord operating in the lawless borderlands of the Ikaanian Republic. They carved out a living by raiding settlements, ambushing trade caravans and taking whatever they needed to survive.  <br>' +
          "<br> Life under the warlord's rule was harsh and unforgiving, but it taught ",
      );
      show(t.girlname, '_girlname');
      html(
        ' early how to fight, survive and seize every opportunity in a world where danger lurked behind every corner. <br>' +
          '<br><strong>Warlord:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 >= 9) {
      show(t.girlnames, '_girlnames');
      html(
        ' parents were raider-mercenaries, carrying out missions for various Great Houses or other warlords. "Between jobs", the gang made what most raiders did: hunting slaves, attacking unprotected settlements or seizing caravans. <br>' +
          '<br><strong>Gang name:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('I spent most of my younger years in a raider camp. But that doesn’t mean I didn’t learn how to fight.');
        }
        text(' ');
        if (t.ran === 3) {
          text('I was taught the art of warfare from an early age.');
        }
        text(' ');
        if (t.ran === 4) {
          text("Sometimes, we had so much gold that we didn't know what to do with it.");
        }
        text(' ');
        if (t.ran === 5) {
          text('It was an adventurous life, to say the least.');
        }
        text(' ');
        if (t.ran === 6) {
          text("I did my first mission when I was 13 or 14. Can't exactly recall.");
        }
        text(' ');
        if (t.ran === 7) {
          text('I grew up thinking it was the only normal. I knew little of how city-life was like.');
        }
        text(' ');
        if (t.ran >= 8) {
          text('We had a pretty impressive camp. Fortified by palisades and watch towers.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 18) {
    text(' ');
    if (t.npc.aback3 <= 2) {
      show(t.girlname, '_girlname');
      text(' grew up in an otherwise ordinary household – except that both ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' father and mother made their living through thievery. Despite the illicit trade, there was always food on the table, and the home had its own rough sense of stability. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        text("Parents' specialty: ");
        show(t.npc.aback5, '_npc.aback5');
        text('.  ');
      });
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      show(t.girlname, '_girlname');
      text(' grew up in tents and temporary camps while ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        " parents carved out a living through thievery. They weren't exactly raiders, trying their best to blend into the lower-class society of Ikaanos while performing their shady trade mostly during nights. <br>" +
          '<br>',
      );
      show(t.girlname, '_girlname');
      text(' were more or less forced to participate in ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" parents' business from an early age. <br><br>");
      el('strong', {}, () => {
        text("Parents' specialty: ");
        show(t.npc.aback5, '_npc.aback5');
        text('. ');
      });
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Westside Assembly Plant';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Westside Assembly Plant';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Westside Assembly Plant';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Docks Loading Facility';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Upper Docks Assembly Plant';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Cyker Industries';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Westside Assembly Plant';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Docks Loading Facility';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Teresto Industries';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Westside Assembly Plant';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'South Redhaven workshops';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'The Grudge (Watery Eyes)';
        text(' ');
      }
      text(' ');
      show(t.girlname, '_girlname');
      text(' grew up working at one of Ikaanos’ factories, where ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' became involved in organized theft, stealing materials and valuables as part of carefully planned schemes. ',
      );
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' was drawn into it early on by ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' parents, who had made a steady living doing the same. <br><br><strong>Main workplace:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Darkmere';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Darkmere';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = "Kasey's Park";
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = "Imogen's Barrow";
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Red River Basin';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Red River Basin';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Corazon';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Kahill Outpost';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Lakka Mar Estate';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = "Preacher's Pond";
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Ishir Valley';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Watery Eyes';
        text(' ');
      }
      text(' ');
      show(t.girlname, '_girlname');
      text(' grew up in camps and outposts in the vicinity of Ikaanos, ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' father providing food and money as a highwayman. Life was often hard, marked by long stretches of scarcity, sudden violence and the constant need to move before trouble caught up with them. <br>' +
          '<br><strong>Main area of operations:</strong> ',
      );
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' From an early age, ');
      show(t.girlname, '_girlname');
      text(' belonged to a thieves guild, ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' parents having included ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' into its ranks as soon as ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' could be of use. They trained ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' in the quiet arts: lockpicking, pickpocketing and knowing when to vanish. <br><br>');
      if (t.npc.aback9 >= 8) {
        text(' ');
        show(t.girlname, '_girlname');
        text(' partook wholeheartedly, soaking up many important skills. ');
      } else {
        text(' ');
        show(t.girlname, '_girlname');
        text(' were more or less forced into it and never partook wholeheartedly in the family business. Instead, ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' focused on other skills, mostly of an academical nature. ');
      }
      html('<br><br><strong>Guild:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' parents were thieves, grooming their children from an early age to carry out all sorts of burglary, from pickpocketing to slipping into locked homes. What began as small, careful jobs soon grew into bolder, more calculated thefts as their skills sharpened. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text(
            "I learned to lift a purse before I could properly read. (Laughs) Where I'm from, that counted as education.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('We didn’t call it stealing. It was just… how we lived. Everyone had their part to play.');
        }
        text(' ');
        if (t.ran === 4) {
          text('"Small hands, light steps" - that’s what my parents always said. They made me useful early on.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Breaking into homes felt normal for me. Doors and locks just became puzzles to solve.');
        }
        text(' ');
        if (t.ran === 6) {
          text(
            'You\'d be surprised how much people don\'t notice. A missing trinket here, a few coins there… it adds up. As a kid, I could play out "the innocent card". My parents often dressed me well, in emkid clothes. I was practically invisible. ',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text(
            "I wasn't an urchin, clad in burlap clothes, face all smeared with filth. I was a normal-looking kid, which meant I could walk practically unseen.",
          );
        }
        text(' ');
        if (t.ran >= 8) {
          text('Funny thing is, I never thought of it as theft. It was just "family business".');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 >= 8) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        ' was raised by parents who lived as common bandits, drifting from place to place and taking what they needed to survive. There was nothing grand or noble about their work: ambushing travelers, looting caravans and the occasional "unseen" raid on poorly defended settlements. Life was rough, uncertain and often violent, but it taught ',
      );
      show(t.girlname, '_girlname');
      html(' how to survive, to read danger and to make do with whatever could be taken or salvaged. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('There wasn’t anything special about us. We took what we needed and moved on.');
        }
        text(' ');
        if (t.ran === 3) {
          text('It was just another way to make a living.');
        }
        text(' ');
        if (t.ran === 4) {
          text('We never stayed anywhere long. Too many enemies, and not enough reasons to settle.');
        }
        text(' ');
        if (t.ran === 5) {
          text("I really don't want to talk about it.");
        }
        text(' ');
        if (t.ran === 6) {
          text('Oh, it wasn’t glamorous in any way. Half the time we barely scraped by.');
        }
        text(' ');
        if (t.ran === 7) {
          text('You learn quick who fights back and who doesn’t.');
        }
        text(' ');
        if (t.ran >= 8) {
          text('We were just trying to get through another day.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback >= 19 && t.npc.aback <= 21) {
    text(' ');
    if (t.npc.aback3 === 1) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' family ran a coffee shop ');
      if (t.npc.aback4 <= 4) {
        text('in the quaint neighborhoods between Redhaven and Hamilton Square. ');
      } else if (t.npc.aback4 <= 8) {
        text('in the northern parts of Hamilton Square, close to Amber Mall. ');
      } else if (t.npc.aback4 <= 12) {
        text('in Hamilton Square, inside the bustling Amber Mall. ');
      } else if (t.npc.aback4 <= 16) {
        text('down in South Redhaven, close to the famous Boardwalk area. ');
      } else if (t.npc.aback4 <= 20) {
        text("down in South Redhaven, close to the mayor's office. ");
      } else if (t.npc.aback4 <= 24) {
        text('in the neighborhoods between Redhaven and Westside.  ');
      } else if (t.npc.aback4 <= 27) {
        text('close to Westside Assembly Plant. ');
      } else if (t.npc.aback4 <= 31) {
        text('in the middle of the bustling student districts of Whitehaven. ');
      } else if (t.npc.aback4 <= 35) {
        text('in the central parts of Redhaven. ');
      } else if (t.npc.aback4 <= 38) {
        text('close to the bustling Redhaven Market. ');
      } else if (t.npc.aback4 <= 40) {
        text('in the neighborhoods between Redhaven and Hamilton Square. ');
      }
      html('<br><br> Their establishment (');
      show(t.npc.aback5, '_npc.aback5');
      text(')  ');
      if (t.npc.aback2 <= 5) {
        text('was relatively successful, serving the locals with a unique blend of coffee beans from New Paris. ');
      } else if (t.npc.aback2 <= 7) {
        text('served a special blend of coffee beans from the Prometheus region. ');
      } else if (t.npc.aback2 <= 9) {
        text('was at its peak when it was suddenly shut down for an unknown reason. ');
      } else if (t.npc.aback2 <= 11) {
        text('was relatively famous, serving visitors from both Whitehaven and Em City.  ');
      } else if (t.npc.aback2 <= 13) {
        text('was known for its sugary blends, serving customers from all over the city. ');
      } else if (t.npc.aback2 <= 15) {
        text(
          'was visited mostly by local workers and middle-class families who praised the café for their low prices. ',
        );
      } else if (t.npc.aback2 <= 17) {
        text('was relatively successful, until a mishap forced them to shut down. ');
      } else if (t.npc.aback2 <= 19) {
        text('was infamous for its strong coffee, rumored to be spiked with stimulants. ');
      } else if (t.npc.aback2 <= 21) {
        text("were way past its heyday, living on its established name inherited from the family's ancestors. ");
      } else if (t.npc.aback2 <= 23) {
        text('was very successful, catering to a broad crowd that came all the way from Em City. ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.aback3 === 2) {
      text(' ');
      show(t.girlnames, '_girlnames');
      text(' parents had a spice shop');
      if (t.npc.aback9 >= 9) {
        text(' (still operational)');
      }
      html(
        ', a modest but well-kept establishment tucked away among the busy streets of Ikaanos. The shop dealt in a wide range of imported and locally produced spices, filling the air with a constant blend of warm, sharp and earthy aromas. <br>' +
          '<br><strong>Shop:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        ' comes from a family of livestock merchants, trading in animals and animal products at local markets and across rural trade routes. From an early age, ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' was surrounded by the sounds and rhythms of the trade – morning auctions at the great stables in Westside, long drives between settlements and the constant care required to keep herds healthy and market-ready. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      show(t.girlname, '_girlname');
      html(
        ' comes from a family of weaponsmiths and arms dealers, trading in blades, armor, guns and other tools of war. Trade was mostly done at their establishment, but could sometimes involve long trips to places like New Paris, Lake City and Ivardin.  <br>' +
          '<br><strong>Shop:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      show(t.girlname, '_girlname');
      text(
        ' comes from a family of second-hand merchants, dealing in used goods, salvaged items and whatever could be repaired, repurposed or resold. ',
      );
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(
        ' grew up surrounded by the cluttered rhythm of trade – sorting through discarded wares, haggling over worn but usable items and learning to see value where others saw simple scrap. <br>' +
          '<br><strong>Est. scale of operation:</strong> $',
      );
      print(setup.formatNumber(t.npc.aback5));
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        ' comes from a family of merchants who sold tools and equipment to laborers, craftsmen and dockworkers throughout the city of Ikaanos. From a young age, ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' was drawn into the daily workings of the trade, gradually learning to identify reliable tools, understand the needs of working clients and assist in the steady flow of goods that kept the city’s industries and assembly plants running. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        ' comes from a family that owned a tavern, where they served drinks, meals and lodging to locals, travelers, workers and adventure gangs. As ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' grew up, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' gradually became part of the tavern’s daily rhythm, starting with small errands behind the counter and slowly learning how to read a room, manage difficult patrons and keep the place running smoothly even during its busiest nights. <br>' +
          '<br><strong>Establishment:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 8) {
      text(' ');
      show(t.girlnames, '_girlnames');
      text(
        ' family ran a bookstore, trading in books, maps, manuscripts and other written works for scholars, travelers and curious locals. As ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' grew older, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        " slipped into the store's quiet routines; organizing shelves and dusting old volumes, learning how to read rare, pre-Severance texts, assist customers in finding what they sought and navigate the world of academia. <br>" +
          '<br><strong>Establishment:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 9) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' hails from a long line of glassworkers, who took pride in their knowledge about shaping glassware, create decorative pieces and craft practical vessels for both common households and wealthy patrons.  <br>' +
          '<br> As ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' grew up, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' was gradually introduced to the workshop floor, beginning with simple, safe tasks like sorting materials and polishing finished goods, before slowly learning the patience and respect for heat and timing that the craft demanbded. ',
      );
    }
    text(' ');
    if (t.npc.aback3 === 10) {
      show(t.girlname, '_girlname');
      text(
        ' comes from a family that ran a bakery, producing daily bread, pastries and other baked goods for the surrounding community. From an early age, ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        " helped prepare the dough before dawn and how to managed the main ovens, eventually learning the discipline and timing required to keep the bakery running through Ikaanos' constant demand for bread. <br>" +
          '<br><strong>Establishment:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 11) {
      text(' ');
      show(t.girlnames, '_girlnames');
      text(
        ' parents ran a relatively successful clothing store, where they traded in garments, fabrics and tailored wear for a wide range of customers across the city of Ikaanos. Eventually, ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' slowly became part of the shop\'s daily life, starting with simple tasks like folding and arranging clothes, then gradually learning how to match styles to customers, recognize "quality" and assist in keeping the business running. <br>' +
          '<br><strong>Establishment:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text('  ');
    if (t.npc.aback3 >= 2) {
      html('<br><br>');
      if (t.npc.aback9 >= 7) {
        text(' ');
        show(t.girlname, '_girlname');
        text(' took on the family business wholeheartedly and became deeply involved as ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' grew older. ');
      } else {
        text(' While ');
        show(t.girlname, '_girlname');
        text(' partook in the family business, ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(
          " mind often wandered elsewhere, focusing on soaking up other skills that weren't common among the merchant class. ",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 22) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Lake City';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'Lake City borderlands';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'New Paris';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Timber Cove';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'Dakon area';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Lake City';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Lake Plains';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = "Feeder's Canyon";
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Lake Linnea';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Perrin Plains';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Lake City';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Dovar Plains';
      text(' ');
    }
    text('  ');
    if (t.npc.aback3 <= 2) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        " parents used to run an old winery in the Prometheus region, an establishment that's been in the family for several generations. While they weren't one of the big wine producers, it gave them enough revenue to live a decent and comfortable life. <br>" +
          '<br> Growing up around the region of ',
      );
      show(t.reason, '_reason');
      text(' was an unforgettable experience; ');
      show(t.girlnames, '_girlnames');
      text(
        ' first memories include looking out over the fertile, almost iridescent lands around Lake Prometheus, a place ',
      );
      if (t.sex === 0) {
        text("she'd");
      } else {
        text("he'd");
      }
      text(' like to revisit someday. ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      show(t.girlnames, '_girlnames');
      text(
        ' family specialized in rare and obscure books, copying delicate manuscripts and trading them to scholars, collectors and discreet buyers throughout the Lake City region. Growing up in that environment, ',
      );
      show(t.girlname, '_girlname');
      html(' learned not only their worth, but also the secrets many of them contained. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Some of those books weren’t meant for open shelves. That’s what made them valuable.');
        }
        text(' ');
        if (t.ran === 2) {
          text("You can't imagine how much a good printing machine costs.");
        }
        text(' ');
        if (t.ran === 3) {
          text('Scholars came often, but it was the odd clientele that paid the best.');
        }
        text(' ');
        if (t.ran === 4) {
          text('I learned early never to ask where some of those books were going.');
        }
        text(' ');
        if (t.ran === 5) {
          text("I've read hundreds of books in my days.");
        }
        text(' ');
        if (t.ran === 6) {
          text("It was a quiet and uneventful life. Maybe that's why things turned out the way they did for me.");
        }
        text(' ');
        if (t.ran === 7) {
          text('When I meditate, I go back to those days. Things were so quiet and peaceful.');
        }
        text(' ');
        if (t.ran >= 8) {
          text("In the end, a book's worth isn't in its age, it's in who wants it, and how badly they WANT it.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' parents specialized in crafting exotic goods and furniture from the indigenous haal wood tree, a profession that demanded skills and knowledge that were guarded almost like a gold treasure.  <br>' +
          '<br> They worked mostly out of the ',
      );
      show(t.reason, '_reason');
      text(' region, where ');
      show(t.girlname, '_girlname');
      text(' also grew up – a world very different to Ikaanos. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' family were known as "Grand Leather Workers," a prestigious title reserved for the most skilled and respected leather craftsmen in the Prometheus region, marking them as leaders in their trade rather than mere artisans or cobblers. <br>' +
          '<br><strong>Specialization:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' father was a Lake City beast tamer, catching rare indigenous animals from the Beryll Mountains and beyond. He sold his living wares to arena masters, noblemen and other collectors from all regions of The Ikaanian Republic. <br>' +
          '<br>',
      );
      if (t.npc.aback9 >= 8) {
        text(' ');
        show(t.girlname, '_girlname');
        text(
          ' partook wholeheartedly in the family business and learned early how to track, trap and avoid the fauna of Raana. ',
        );
      } else {
        text(' ');
        show(t.girlname, '_girlname');
        text(' never partook in ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" father's business, almost despising it instead of embracing the family trade. ");
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' focused on other skills instead, mostly of an academical nature. ');
      }
      html("<br><br><strong>Father's specialization:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      show(t.girlnames, '_girlnames');
      text(
        ' parents worked as healers or doctors in the Prometheus region, with a relatively established medical center in the ',
      );
      show(t.reason, '_reason');
      html(
        ' area. Their practice drew a steady stream of patients, mostly from laborers seeking basic care but also middle- and upper-class clients in need of more specialized treatment, earning them a local reputation for reliability and skill. <br>' +
          '<br><strong>Reputation:</strong> ',
      );
      show(t.npc.aback9, '_npc.aback9');
      text('/12. ');
    }
    text(' ');
    if (t.npc.aback3 >= 8) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' comes from a family that ran a general store, supplying a little bit of everything to the people of the surrounding area; from food and tools to small luxuries and everyday necessities.  <br>' +
          '<br> As ',
      );
      show(t.girlname, '_girlname');
      text(' grew up, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' became familiar with the constant flow of customers and goods, gradually learning how to manage the counter, handle trade and understand the balance between supply and demand. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (
          t.npc.aback5 === 'Bell & Barrel General Store (Ivardin)' ||
          t.npc.aback5 === 'Ivardin Supply House (Ivardin)' ||
          t.npc.aback5 === 'Grey Market Goods (Ivardin)'
        ) {
          text(
            ' Running a business in the pirate capital of Ikaanos was a very special experience. It gave me a long set of valuable skills. ',
          );
        } else {
          text(' ');
          if (t.ran <= 3) {
            text("I've lived an eventful past. The trade up there in Prometheus is very different form down here.");
          }
          text(' ');
          if (t.ran === 5) {
            text('Trading goods up in Prometheus is much cleaner then down here. More honest, in a way.');
          }
          text(' ');
          if (t.ran === 6) {
            text('Yeah, eventful times, to say the least. I met a lot of interesting people.');
          }
          text(' ');
          if (t.ran === 7) {
            text('It was never boring… Each day carried new customers, new situations to overcome.');
          }
          text(' ');
          if (t.ran >= 8) {
            text('I miss some parts of it. Running a store is a very focused task, simple but intriguing. ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br><strong>Store:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback >= 23 && t.npc.aback <= 25) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = "South Feeder's Canyon";
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'Lexington';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Retford';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'New Kalmar';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'Eate';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Dovaria';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Twelve Houses';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Ashbury';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Harrow Island';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Sanguine';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Rotte';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Kingsport';
      text(' ');
    }
    text(' ');
    t.serfs = 5;
    text(' ');
    t.serfs += t.npc.aback9 * 3;
    text(' ');
    show(t.girlname, '_girlname');
    text(
      ' grew up in a household of prosperous farmers, where wide fields, well-kept herds and steady harvests defined daily life. As ',
    );
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' grew older, ');
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(
      ' became involved in managing the estate, learning to oversee workers, care for livestock and understand the chaotic cycles of Raana, helping to keep the family’s wealth secure. <br>' +
        '<br>',
    );
    if (t.npc.aback3 <= 2) {
      text('The farm specialized in livestock; mostly cows, sheep, hogs and a few indigenous femmer beasts.');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      text(
        'The farm specialized in indigenous livestock, primarily femmer beasts, while also maintaining smaller herds of Earth-descended cattle and hogs among their pastures, blending old-world stock with local breeds.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text(
        'The farm specialized in growing crops; mostly wheat and barley, but also potatoes, cabbage and other foodstuffs.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(
        'The estate maintained a thriving vineyard, producing wine for local markets and wealthier clients. They also dabbled in other crops and had a few horses and cows.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(
        ' The estate’s main source of income was a vast coffee plantation, producing up to three tons of beans for the caffeine-dependent inhabitants of Ikaanos.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text(
        ' The estate’s main source of income was a vast cotton plantation, producing large harvests that supplied textiles and fabric production for the bustling markets of Ikaanos.',
      );
    }
    text(' ');
    if (t.npc.aback3 >= 8) {
      text(
        "The family specialized in a little bit of everything, spreading their investments in a secure pattern that wouldn't make the blow from unforeseen tragedies, diseases or storms too hard.",
      );
    }
    html('<br><br><strong>Location:</strong> ');
    show(t.reason, '_reason');
    html('.<br><strong>Number of serfs:</strong> ');
    show(t.serfs, '_serfs');
    text('. ');
  }
  text('   ');
  if (t.npc.aback >= 26 && t.npc.aback <= 29) {
    text(' ');
    if (t.npc.aback3 === 1) {
      text('  ');
      show(t.girlname, '_girlname');
      html(
        ' comes from a family of elite slavers – not the kind who scour the wilds for First Waver settlements, but the sort who run the markets and turn human lives into real profit. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('We didn’t hunt people… we traded them. That was the family business.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Slavery isn’t hunts, chains and cages to everyone. To us, it was contracts and ledgers.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Some people called it cruel. My family called it commerce.');
        }
        text(' ');
        if (t.ran === 4) {
          text('My father made sure the markets kept running.');
        }
        text(' ');
        if (t.ran === 5) {
          text('It was all about profit margins and agreements.');
        }
        text(' ');
        if (t.ran === 6) {
          text('I grew up around negotiations where human lives were just numbers on a page.');
        }
        text(' ');
        if (t.ran === 7) {
          text('The city called it order. (Smiles) Dad called it opportunity.');
        }
        text(' ');
        if (t.ran === 8) {
          text('I learned early: everything has a price. Especially people.');
        }
        text(' ');
        if (t.ran >= 9) {
          text(
            'We were so close to forming our own Great House. Competing with the likes of Kymanto and Cyker is a dangerous act, however.',
          );
        }
        text(' ');
      });
      text('   ');
    }
    text(' ');
    if (t.npc.aback3 === 2) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' comes from a respected family of goldsmiths (Ikaanos), known for their precision work and finely crafted luxury pieces. They supplied wealthy patrons, merchant houses and occasional noble commissions, turning raw metal into symbols of status and power. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Gold isn’t just wealth. It’s reputation you can hold in your hand.');
        }
        text(' ');
        if (t.ran === 2) {
          text('My family didn’t trade in simple gold; we shaped it into something people would kill to own.');
        }
        text(' ');
        if (t.ran === 3) {
          text('I remember… Almost every piece had a buyer before it was even finished.');
        }
        text(' ');
        if (t.ran === 4) {
          text('We worked for the city’s elite. Our pieces are still present in many homes and noble households.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Father always said: "Gold is honest. It shows you exactly how much the world values you."');
        }
        text(' ');
        if (t.ran === 6) {
          text('I grew up with the smell of molten metal.');
        }
        text(' ');
        if (t.ran === 7) {
          text('I come from a very distinguished household. I wasted it all away.');
        }
        text(' ');
        if (t.ran === 8) {
          text('Many Emkids and noble women are still wearing our pieces today.');
        }
        text(' ');
        if (t.ran >= 9) {
          text('We didn’t mine the gold. We made it into something that was truly valuable.');
        }
        text(' ');
      });
      html("<br><br><strong>Establishment's name:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        '’s family were wealthy importers of exotic goods, operating between major trade hubs such as Lake City, Hakusan and New Eden. Their business thrived on rare commodities such as spices, textiles, relics, coffee and luxury curiosities. They secured agreements and maintained trade routes with a wide range of different suppliers.  <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('If you’ve seen it on a noble’s table, chances are we were the ones who brought it there.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Distance doesn’t matter when you control the routes between cities. That's what my father always said.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Lake City deals in volume, Hakusan in refinement, New Eden in secrecy – we learned to profit from all three.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'People think luxury just appears in the markets. It doesn’t. The steady flow relied on people like us.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'Every crate that passed through our hands had a unique story to tell, be it pre-Severance artifacts or rare hallucinogenic plants from New Klamath.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('We never sold simple goods. We sold luxury.');
        }
        text(' ');
        if (t.ran === 7) {
          text(
            'Hakusan was always the hardest; too many secrets, too many things you’re not meant to ask about. Especially when you dealt with The Red Tide.',
          );
        }
        text(' ');
        if (t.ran === 8) {
          text(
            'A major trade caravan that ran through New Eden-Lake City-Hakusan could net us over one million in profits.',
          );
        }
        text(' ');
        if (t.ran >= 9) {
          text(
            'Father always said: "If it can survive the journey, it can be sold for a price." It\'s always the journey people pay for.',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' family were once respected shipbuilders in service of the Republic Navy and the great merchant houses of Ikaanos City. They built both gunboats and trading vessels, supplying the Republic with the ships that kept its seas secure and its commerce flowing. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('We buily ships for the Navy and for trade, whatever the Republic needed.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Father always said: "A good hull is the difference between profit and ruin at sea."');
        }
        text(' ');
        if (t.ran === 3) {
          text('Every vessel we launched were carefully assembled by a skilled crew of timberwrights.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Warships, merchants, it all starts with the same timber and steel.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            ' I’ve studied the history of shipbuilding. I know about the titan warships of Old Earth and how far we’ve come trying to recreate even fragments of that legacy. In the Dark Ages, our naval technology barely surpassed 18th-century standards. Now, we’re producing crafts that rival the great warships of the WW2 era. ',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('Roughly 97% of all trade goes by water.');
        }
        text(' ');
        if (t.ran === 7) {
          text("We don’t just didn't build ships, we shaped the routes they sail.");
        }
        text(' ');
        if (t.ran === 8) {
          text('A vessel is only as strong as the hands that built it. ');
          if (t.npc.aback5 === 'The Virgin Fang (private yacht, 2/4, still operational)') {
            text(
              'Our greatest "pride" was The Virgin Fang. A floating Mastersphere, filled with sex slaves, orgies and everything else that would satisfy a member of the ruling elite of Ikaanos. Commissioned by House Cyker, to nobody\'s surprise. ',
            );
          }
        }
        text(' ');
        if (t.ran >= 9) {
          text('In Ikaanos, everything moves by water.');
        }
      });
      html('<br><br><strong>Recognized for:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        " family were master tailors in Ikaanos, renowned for producing high-quality garments for the city’s elite. Their work ranged from finely fitted uniforms and ceremonial wear to luxury clothing for merchants, officers, emkids and nobles. Precision, reputation and high-quality defined their standing in the city's upper districts. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "I learned that clothes don't just cover you from the rain, they announce who you are before you speak.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text('Father always said: "A perfect fit can change how the world sees you."');
        }
        text(' ');
        if (t.ran === 3) {
          text("We didn't follow fashion. We set it for those who could afford to follow. ");
        }
        text(' ');
        if (t.ran === 4) {
          text('Every stitch had to be made with uttermost precision. ');
        }
        text(' ');
        if (t.ran === 5) {
          text('Uniforms, gowns, coats, we made it all. ');
        }
        text(' ');
        if (t.ran === 6) {
          text('Mom always said, "The elite don’t wear what’s made quickly. They wear what’s made correctly."');
        }
        text(' ');
        if (t.ran === 7) {
          text('"Master Tailor" is a title you earn, through the work of generations.');
        }
        text(' ');
        if (t.ran === 8) {
          text(
            'Father always said: "You can tell a great city by the quality of its clothing." Sure, we had to compete with the extravagant fashion of Lake City, but I\'d say Ikaanos always had the upper hand in those battles.',
          );
        }
        text(' ');
        if (t.ran >= 9) {
          text('In Ikaanos, status is worn.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        " family were esteemed jewelers, working from the finer districts of Ikaanos. They crafted fine pieces for wealthy merchants, industry magnates and the city's upper class. Their work includes rings, ceremonial adornments and intricate gemstones. With each piece designed to reflect status, wealth and influence. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('We were 100% dependent on the adventurous gemstone hunters of Ikaanos.');
        }
        text(' ');
        if (t.ran === 2) {
          text('A fine piece of jewelry gave not just beauty, but also status.');
        }
        text(' ');
        if (t.ran === 3) {
          text("The weight of someone's jewels mirrored their influence in society.");
        }
        text(' ');
        if (t.ran === 4) {
          text('Father only accepted perfection.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Father worked 14 hours minimum each day…');
        }
        text(' ');
        if (t.ran === 6) {
          text("We amassed so much wealth. You wouldn't believe it.");
        }
        text(' ');
        if (t.ran === 7) {
          text('xx');
        }
        text(' ');
        if (t.ran === 8) {
          if (t.npc.aback1 <= 3) {
            text(
              'I remember when I started working in the trade. If I made one flaw, father would punish me with ten lashes. Three flaws meant 30 lashes… It was brutal. Worse than an orphanage sweatshop.',
            );
          } else {
            text(
              "I must've wasted tens of thousands of raanic dollars in destroyed gemstones when I first started with the trade.",
            );
          }
        }
        text(' ');
        if (t.ran >= 9) {
          text('Precision is everything. One flaw, and the value is gone.');
        }
        text(' ');
      });
      html('<br><br><strong>Scale of wealth:</strong> $');
      print(setup.formatNumber(t.npc.aback5));
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' family were art and relic dealers in Ikaanos, importing and exporting rare antiquities, artworks and recovered artifacts from across the known worlds – both pre-Severance and indigenous items. Their clientele included wealthy collectors, institutions, academies and influential patrons. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('We didn’t sell objects, we sold history.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Authenticity was everything. Without it, a relic was just decoration.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Father always said: "Collectors don’t want art, they want legacy."');
        }
        text(' ');
        if (t.ran === 5) {
          text('One thing was certain, if it had a story, it had a price.');
        }
        text(' ');
        if (t.ran === 6) {
          text('We dealt in things that far outlasted their owners.');
        }
        text(' ');
        if (t.ran === 7) {
          text('Some artifacts were worth more for what they implied than what they were.');
        }
        text(' ');
        if (t.ran === 8) {
          text('The right relic could open doors gold never could.');
        }
        text(' ');
        if (t.ran >= 9) {
          text("You wouldn't believe how big the market is for relics in Ikaanos.");
        }
        text(' ');
      });
      html('<br><br><strong>Most precious item handled:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    text(' ');
    if (t.npc.aback3 === 8) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' family were once esteemed perfume makers in Ikaanos, known for their skill in blending rare oils, botanical extracts and synthetic essences into highly desired fragrances for the city’s elite.  <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('A wise word from our guild: "A scent is the first thing people remember, and the last they forget."');
        }
        text(' ');
        if (t.ran === 2) {
          text("Sent is as much status as a nobleman's garments.");
        }
        text(' ');
        if (t.ran === 3) {
          text('In Ikaanos, every real person has his or her own fragrance.');
        }
        text(' ');
        if (t.ran === 4) {
          text('One drop can change how the entire room feels about you.');
        }
        text(' ');
        if (t.ran === 5) {
          text('The right perfume makes the difference between generic and legendary .');
        }
        text(' ');
        if (t.ran === 6) {
          text('We worked with essences from all parts of Raana. Some were even bottled on other continents.');
        }
        text(' ');
        if (t.ran === 7) {
          text('We defined how people wanted to be remembered.');
        }
        text(' ');
        if (t.ran === 8) {
          text('My father always said, "A fragrance is a unique signature."');
        }
        text(' ');
        if (t.ran >= 9) {
          text("You wouldn't believe how much a single bottle could cost.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 9) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' family were famous sculptors in Ikaanos, shaping stone, metal and composite materials into commissioned works for public squares, private estates and civic monuments. Their craft was sought after by merchants, officials and institutions seeking prestige, beauty and legacy through art. <br>' +
          '<br><strong>Most famous work:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          if (t.npc.aback9 >= 4) {
            text(
              'My parents were swamped with work. I remember how they sometimes worked 14-hour shifts for weeks without any rest.',
            );
          } else {
            text("Our business wasn't the best but we still had lots of work to do. ");
          }
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'Some clients wanted rubber, others wanted plastics. The most expensive works were made with stone, however. Hakusani marble was the most sought-after material.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'I remember one day how father came home with a batch of pristine Hakusan marble. That meant we had work to do.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'Father handled most of the carving while mother focused on the finer details. She could spend days perfecting a single face.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'When I was little, they had me sweep marble dust from the workshop floor. We mixed that together with plastics to form something called "Poor-man\'s-marble". ',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            'The sound of chisels striking stone filled our home from sunrise to sunset. (Sighs) Sometimes I still miss that noise…',
          );
          if (t.npc.aback1 <= 3) {
            text(" I only father hadn't been the man he was…");
          }
        }
        text(' ');
        if (t.ran === 7) {
          text(
            'Customers would travel from all over the region to commission statues. Some wanted ancestors immortalized, others wanted heroes and saints.',
          );
        }
        text(' ');
        if (t.ran === 8) {
          text(
            'A single mistake could ruin months of work. I once watched father throw away an entire sculpture after a crack appeared in the marble. He was devastated.',
          );
        }
        text(' ');
        if (t.ran === 9) {
          text(
            'The workshop was always cluttered with unfinished pieces. Arms, heads and torsos stood everywhere. (Laughs) It was a little unsettling at night.',
          );
        }
        text(' ');
        if (t.ran === 10) {
          text(
            'My parents used to say that every block of stone hid a masterpiece inside it. Their job was simply to set it free. They were, in their own way, like gods creating life out of nothing.',
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 10) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' comes from a family of industrial magnates in, who controlled large-scale production networks across manufacturing, logistics and resource refinement. Their influence extended into all classes of Ikaanos, either through assets of sheer economic power. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text(
            ' My childhood wasn\'t much "outside play" – it was walking through factories and listening to my family talk numbers I didn’t understand. Of course, I did get to bathe in the wealth my family were able to amass. ',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('I learned early the value of money. And we had lots of it.');
        }
        text(' ');
        if (t.ran === 4) {
          text("At the height of our power, there wasn't any THING we couldn't buy.");
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'I didn’t see much of the outside of the city. I was, in all matters considered, a true emkid growing up. ',
          );
          if (t.npc.aback1 <= 3) {
            text("Too bad my father's shadow always chased me.");
          }
        }
        text(' ');
        if (t.ran === 6) {
          text('Yeah, you got me. I was one of those emkids when growing up.');
        }
        text(' ');
        if (t.ran === 7) {
          text(
            'Sometimes, I miss the possibilities my background gave me. Although much of "the other side" of Ikaanos was locked and inaccessible.',
          );
        }
        text(' ');
        if (t.ran === 8) {
          text('I thought every family had hundreds of people working for them when I was young.');
        }
        text(' ');
        if (t.ran >= 9) {
          text('In our household, everything revolved around output, even the conversations.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback3 === 11) {
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' family were part of a wealthy merchant house in Ikaanos, dealing in high-value trade across the city’s districts and beyond. Their influence came from commerce and carefully maintained networks of suppliers, clients and intermediaries, securing their place among the city’s affluent elite. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("I've probably been to all the great cities of the republic; Hakusan, Ivardin, Lake City… ");
        }
        text(' ');
        if (t.ran === 2) {
          text('I had it all, but eventually lost it.');
        }
        text(' ');
        if (t.ran === 3) {
          text('All those memories are hard to talk about today.');
        }
        text(' ');
        if (t.ran === 4) {
          text('I consider myself a very world-attentive ');
          if (t.sex === 0) {
            text('woman');
          } else {
            text('man');
          }
          text('.');
        }
        text(' ');
        if (t.ran === 5) {
          text("The sights and ports I've seen. Enough for three lifetimes. ");
        }
        text(' ');
        if (t.ran === 6) {
          text("I've been around practically everywhere.");
        }
        text(' ');
        if (t.ran === 7) {
          text('I really miss those days sometimes.');
        }
        text(' ');
        if (t.ran === 8) {
          text("Maybe one day, I'll be able to reclaim my lost prestige.");
        }
        text(' ');
        if (t.ran >= 9) {
          text('I grew up practically surrounded by gold, slaves and excess.');
        }
        text(' ');
      });
      html('<br><br><strong>Great House:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      text('. ');
    }
    html('<br><br><strong>Success level:</strong> ');
    if (t.npc.aback9 <= 3) {
      text('Mediocre');
    } else if (t.npc.aback9 <= 5) {
      text('Good');
    } else if (t.npc.aback9 <= 7) {
      text('Great');
    } else if (t.npc.aback9 <= 10) {
      text('Excellent');
    } else {
      text('Legendary');
    }
    text(' (');
    show(t.npc.aback9, '_npc.aback9');
    text('/12). ');
  }
  text('   ');
  if (t.npc.aback === 30) {
    text(' ');
    show(t.girlnames, '_girlnames');
    html(
      " comes from a family of doctors who ran a well-regarded private practice that catered to both the city’s affluent and those who could afford discretion. Their work ranged from routine care to complex procedures, involving many ailments and complications that a tendstim couldn't mend, such as diseases, addictions and plastic surgery. <br>" +
        '<br>',
    );
    if (t.npc.aback9 <= 5) {
      text(' ');
      show(t.girlname, '_girlname');
      text(' fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" parents' profession and became a skilled physician at an early age.  ");
    } else if (t.npc.aback9 <= 6) {
      text(' Even if ');
      show(t.girlname, '_girlname');
      text(' learned a thing or two about how to treat diseases, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" parents' profession, instead choosing a militaristic path. <br><br><strong>Path:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      html('.  <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>I was never meant to live a quiet life. I wanted an adventure.</em>  ');
    } else if (t.npc.aback9 <= 8) {
      text(' Even if ');
      show(t.girlname, '_girlname');
      text(' picked up a thing or two about how to treat diseases, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" parents' profession, instead choosing a path within the academic world of Ikaanos. <br><br>");
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>I could never see myself as a doctor. I wanted to pursue a different life. </em>  ');
    } else if (t.npc.aback9 <= 10) {
      text(' Even if ');
      show(t.girlname, '_girlname');
      text(" picked up a thing or two from her family's profession, ");
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" parents' way of life, instead choosing a path that took ");
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' out into the wilderness surrounding Ikaanos. <br><br><strong>Path:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>The wilds were calling me.</em>  ');
    } else {
      text(' Unfortunately, ');
      show(t.girlname, '_girlname');
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        " parents' profession, instead choosing a reckless life of adventure and thrills in search of something worth holding onto. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>That life was never meant for me.</em> ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 31) {
    text(' ');
    show(t.girlnames, '_girlnames');
    html(
      " family were renowned scientists, their names known across Ikaanos and beyond for groundbreaking research and scientific achievement. Their work shaped entire fields, earning them recognition, funding and influence within the higher circles of IRP's technological world. <br>" +
        "<br><strong>Parents' main task:</strong> ",
    );
    show(t.npc.aback10, '_npc.aback10');
    html('. <br><br>');
    if (t.npc.aback9 <= 6) {
      text(' ');
      show(t.girlname, '_girlname');
      text(' fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" parents' profession and became a skilled scientist at an early age.  ");
    } else if (t.npc.aback9 <= 7) {
      text(' While ');
      show(t.girlname, '_girlname');
      text(' learned a thing or two about science, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" parents' profession, instead choosing the life of a performer. <br><br><strong>Path:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      html('.  <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>I felt I had more to give to the people of Ikaanos.</em>  ');
    } else if (t.npc.aback9 <= 8) {
      text(' Even if ');
      show(t.girlname, '_girlname');
      text(' got a solid scientific education, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        " parents' profession, instead choosing a path within the academic world of Ikaanos. <br><br><strong>" +
          'Focus:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>Mathematics and science were never meant for me. I wanted to study the world as it is.</em>  ');
    } else if (t.npc.aback9 <= 10) {
      text(' Even if ');
      show(t.girlname, '_girlname');
      text(" picked up a thing or two from her family's profession, ");
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(
        " parents' way of life, instead focusing on becoming a crafter, even if those plans never lead to anything that could mirror the success of ",
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' parents. <br><br><strong>Focus:</strong> ');
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>I always loved to work with my hands.</em>  ');
    } else {
      text(' Unfortunately, ');
      show(t.girlname, '_girlname');
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        " parents' scientific pursuits, instead choosing a reckless life of adventure and thrills in search of something worth holding onto. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>I was never meant for a life studying books and solving mathematical problems…</em> ');
    }
    html('<br><br>');
    if (t.npc.aback2 <= 20 || t.npc.aback4 === 10) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Explosion.';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Moved to Prometheus.';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Killed by cult members.';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Father was killed in freak accident.';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Were poisoned by unknown perpetrator.';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Were killed in an accident.';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Killed in lab accident.';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Moved to New Eden.';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Left the city and settled in wilderness.';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Father mysteriously disappeared.';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Both parents mysteriously disappeared.';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Mother died and father was grief-stricken, now only a shadow of his former self.';
        text(' ');
      }
      text(' ');
      if (t.npc.aback4 === 10) {
        t.reason = 'Dissolved.';
      }
      text(' ');
      show(t.girlnames, '_girlnames');
      html(
        ' parents are no longer active in their research, which was recently brought to an end.  <br><br>' +
          '<strong>What happened:</strong> ',
      );
      show(t.reason, '_reason');
      text(' ');
    } else {
      text(' Last ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' heard, ');
      show(t.girlnames, '_girlnames');
      text(' parents are still active as scientists today. ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 32) {
    text(' ');
    show(t.girlname, '_girlname');
    html(
      "’s parents were esteemed academists, respected within Ikaanos' academical world for their scholarship and intellectual contributions. Their lives revolved around teaching, historical research and shaping new ideas. <br>" +
        "<br><strong>Parents' main focus:</strong> ",
    );
    show(t.npc.aback10, '_npc.aback10');
    html('. <br><br>');
    if (t.npc.aback9 <= 6) {
      text(' ');
      show(t.girlname, '_girlname');
      text(' fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" parents' profession, delving into books and various academical subjects from an early age.  ");
    } else if (t.npc.aback9 <= 7) {
      text(' While ');
      show(t.girlname, '_girlname');
      text(' learned a thing or two about history and geography, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" parents' profession, instead choosing the life of a performer. <br><br><strong>Path:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      html('.  <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>My home has always been up on stage.</em>  ');
    } else if (t.npc.aback9 <= 8) {
      text(' Even if ');
      show(t.girlname, '_girlname');
      text(' got a solid academical education, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" parents' path, instead choosing to study the art of science. <br><br><strong>Focus:</strong> ");
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          'I was better at understanding mathematics and scientific problems, not delving into history and geography.</em>' +
          '  ',
      );
    } else if (t.npc.aback9 <= 10) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' never really felt the calling of the academic world, eventually choosing the life of a survivalist. <br>' +
          '<br><strong>Focus:</strong> ',
      );
      show(t.npc.aback5, '_npc.aback5');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          'The forests have always been my home. I probably disappointed my parents, but I felt the calling. I had to answer it.</em>' +
          '  ',
      );
    } else {
      text(' Unfortunately, ');
      show(t.girlname, '_girlname');
      text(' never fully embraced ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        " parents' academical pursuits, instead choosing a life of adventure and thrills in search of something worth holding onto. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          'I had the money; I had the option. I wanted an eventful life, far away from the safe haven of our prosperous home.</em>' +
          ' ',
      );
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 33) {
    text(' ');
    show(t.girlname, '_girlname');
    text(
      '’s parents were successful academists, respected for their work and standing within the scholarly circles of Ikaanos. Their home was once defined by learning and prestige – but something happened. The scandal made the fall sudden and unforgiving, plunging ',
    );
    show(t.girlnames, '_girlnames');
    html(' life into misery and despair. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('At first, I didn’t notice anything.');
      }
      text(' ');
      if (t.ran === 2) {
        text('The world can be really cruel sometimes.');
      }
      text(' ');
      if (t.ran === 3) {
        text('I don’t want to talk about it right now.');
      }
      text(' ');
      if (t.ran === 4) {
        text('One big mistake. One big fall.');
      }
      text(' ');
      if (t.ran === 5) {
        text("We could've done so much more.");
      }
      text(' ');
      if (t.ran === 6) {
        text("What can I say? It's sad, everything.");
      }
      text(' ');
      if (t.ran === 7) {
        text("I don't know what to say, really.");
      }
      text(' ');
      if (t.ran >= 8) {
        text('Maybe we could talk about it some other day.');
      }
      text(' ');
    });
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 34) {
    text(' ');
    show(t.girlname, '_girlname');
    text(
      ' grew up in the shadow of a high-ranking military officer, where discipline, duty and reputation shaped every aspect of ',
    );
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(
      ' life. Today, little remains of that once great household, either due to an unfortunate event or family-related issues. ',
    );
    if (s.aback9 >= 9) {
      html('<br><br><strong>INSIGHT REACHED:</strong> ');
      show(t.girlname, '_girlname');
      text(' rebelled against ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(" father's authority, focusing on other things not related to a military career (");
      if (s.aback9 === 9) {
        text('music and performance');
      } else if (s.aback9 === 10) {
        text('academics');
      } else if (s.aback9 === 11) {
        text('wilderness survival');
      } else {
        text('science');
      }
      text('). ');
    }
    html('<br><br><strong>Father:</strong> ');
    show(t.npc.aback5, '_npc.aback5');
    html(". <br><br><strong>Father's fate:</strong> ");
    show(t.npc.aback10, '_npc.aback10');
    html('. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('Rank mattered more than anything in our household.');
      }
      text(' ');
      if (t.ran === 2) {
        text('I grew up hearing orders…');
      }
      text(' ');
      if (t.ran === 3) {
        text("People treated me differently once they heard my father's name.");
      }
      text(' ');
      if (t.ran === 4) {
        text('Discipline was always expected in our household.');
      }
      text(' ');
      if (t.ran === 5) {
        text('I learned to fire an automatic rifle before I was 10 years old.');
      }
      text(' ');
      if (t.ran === 6) {
        text('My father sent me to a military school once. It was brutal.');
      }
      text(' ');
      if (t.ran === 7) {
        text("Many people spoke of my family with respect. Today, I don't want to have anything to do with it.");
      }
      text(' ');
      if (t.ran === 8) {
        text("You don't question authority when you're raised around it.");
      }
      text(' ');
      if (t.ran === 9) {
        text('Whatever happened, it changed how everyone looked at us.');
      }
      text(' ');
      if (t.ran >= 10) {
        text('I never knew whether to be proud… or ashamed.');
      }
      text(' ');
    });
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 35 || t.npc.aback === 36) {
    text(' ');
    if (t.npc.aback === 35) {
      text(' ');
      show(t.girlname, '_girlname');
      text(
        ' comes from a true nobleman’s household, born into the highest tiers of the Ikaanian society where lineage, influence and reputation carry as much weight as wealth itself. ',
      );
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(
        ' upbringing was defined by strict etiquette, political awareness and constant expectation; surrounded by servants, alliances and the pressure of maintaining a name that could open almost any door in society. ',
      );
    } else {
      text(' ');
      show(t.girlname, '_girlname');
      text(" never had a life outside the reach of Ikaanos' noble elite. From the earliest days, ");
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' was surrounded by wealth, ceremonies and servants. Things like hunger, decrepitude and desolation were something told in stories or hastily seen through the windows of armored carriages.  ',
      );
    }
    html('<br><br><strong>Family focus:</strong> ');
    if (t.npc.aback3 <= 2) {
      text('Imperial slave trainers.');
    } else if (t.npc.aback3 === 3) {
      text('Industry magnates. ');
    } else if (t.npc.aback3 === 4) {
      text('Palace courtiers. ');
    } else if (t.npc.aback3 === 5) {
      text('Banking aristocracy. ');
    } else if (t.npc.aback3 === 6) {
      text('Trade guild oligarchs. ');
    } else if (t.npc.aback3 === 7) {
      text('Landowning nobility. ');
    } else if (t.npc.aback3 === 8) {
      text('Military high command. ');
    } else if (t.npc.aback3 === 9) {
      text('Judicial elite (high court).');
    } else if (t.npc.aback3 >= 10) {
      text('The Senate.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('I grew up where conversations were just negotiations in disguise.');
      }
      text(' ');
      if (t.ran === 2) {
        text('Titles mattered more than names in our household.');
      }
      text(' ');
      if (t.ran === 3) {
        text('You learn early that everyone wants something from you.');
      }
      text(' ');
      if (t.ran === 4) {
        text('I had it all, I had what ninety-nine percent of all Ikaanians want.');
      }
      text(' ');
      if (t.ran === 5) {
        text(
          'Growing up, I could have anything I wanted. I got used to that, which proved to be a pretty dangerous thing.',
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('Every visit, every guest, every smile had a purpose behind it.');
      }
      text(' ');
      if (t.ran === 7) {
        text('Affluence everywhere. That was my life before…');
      }
      text(' ');
      if (t.ran === 8) {
        text("I don't know if I ever had any true friends.");
      }
      text(' ');
      if (t.ran === 9) {
        text(
          "There was always someone watching, always someone judging… That's NOT something I miss about my old life.",
        );
      }
      text(' ');
      if (t.ran >= 10) {
        text("In our world, things were very different. I'm still getting used to my new life.");
      }
      text(' ');
    });
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 37) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = "Cobbler's daughter";
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = "Gambler's daughter (lost child in bet)";
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Petty merchant';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Failed musicians';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'Parents committed treason';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Low-ranking militia';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Academy lecturers';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Farmers';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Carpenters';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Prometheus farmers';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Survivalists';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Artisans';
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    text(' married a handsome and charismatic man (');
    show(t.npc.aback5, '_npc.aback5');
    html(
      ') at a young age, drawn in by charm, status and the promise of a life that were supposed to offer something above everything she had ever known. On the surface, it looked like a perfect union, but beneath the elegance and "love", her husband harbored far more sinister ambitions. <br>' +
        '<br> When he deemed ',
    );
    show(t.girlname, '_girlname');
    text(' ready, Mr. ');
    show(t.npc.aback5, '_npc.aback5');
    html(
      ' set into motion a century-old tradition known as <strong>coniunx serva</strong>' +
        ' – a wife slave, that would yield him a profitable income on the slave markets. <br><br>',
    );
    el('strong', {}, () => {
      show(t.npc.aback5, '_npc.aback5');
      text("'s profession:");
    });
    text(' ');
    if (t.npc.aback3 <= 2) {
      text(' Esteemed Professor (Whitehaven Academy). ');
    } else if (t.npc.aback3 === 3) {
      text(' High-ranking military officer. ');
    } else if (t.npc.aback3 === 4) {
      text(' Renowned gambler. ');
    } else if (t.npc.aback3 === 5) {
      text(' Industry magnate. ');
    } else if (t.npc.aback3 === 6) {
      text(' Slaver. ');
    } else if (t.npc.aback3 === 7) {
      text(' Science Professor (Whitehaven Academy). ');
    } else if (t.npc.aback3 === 8) {
      text(' Esteemed Doctor. ');
    } else if (t.npc.aback3 === 9) {
      text(' Professional pervert. ');
      show(t.npc.aback5, '_npc.aback5');
      text(' was not new to the game of corrupting wives and slaves. He put ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' through endless sessions of vaginal, anal and oral sex, while also teaching her about the pleasures of day-long bondage sessions.  ',
      );
    } else if (t.npc.aback3 >= 10) {
      text(' Jack-of-all-trades. ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      text('Family background (');
      show(t.girlname, '_girlname');
      text('):');
    });
    text(' ');
    show(t.reason, '_reason');
    html('. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('I was really naïve when I married him. Worst mistake of my life.');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'First year was… perfect. Then, I noticed how he changed, demanding more of me. Acrobatics training four times a week, along with dancing, studies… He prepared me.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Now I know why he wanted to shape my body into perfection with all those dancing and acrobatic sessions. ',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('I thought he taught me everything because he loved me.');
      }
      text(' ');
      if (t.ran === 5) {
        text('A devil in disguise.');
      }
      text(' ');
      if (t.ran === 6) {
        text('I don\'t know why so many people desire slave wives. I guess we\'re "ready to serve".');
      }
      text(' ');
      if (t.ran === 7) {
        text("I understood later that I wasn't the first wife he'd sold that way.");
      }
      text(' ');
      if (t.ran >= 8) {
        text('I never saw it coming. I was such a naïve fool…');
      }
      text(' ');
    });
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 38) {
    text(' ');
    show(t.girlname, '_girlname');
    text('’s father (known as "');
    show(t.npc.aback10, '_npc.aback10');
    html(
      '") was a well-known figure in the upper taverns of Ikaanos. He was a man whose reputation was built on high-stakes games, bold wagers and a charm that could win him allies as easily as it could endanger both himself and his family.   <br>' +
        '<br>',
    );
    if (t.npc.aback3 <= 2) {
      text('In addition to being a skilled gambler, ');
      show(t.girlnames, '_girlnames');
      text(
        ' father had once been a praised mathematician at Whitehaven Academy, his sharp mind later finding a new purpose at the tables rather than in lecture halls.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 3) {
      text('Before his gambling career, ');
      show(t.girlnames, '_girlnames');
      text(
        ' father had been a decorated military officer and veteran of the Border Wars, trading discipline and command for risk and chance.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 4) {
      text('Before turning to gambling, ');
      show(t.npc.aback10, '_npc.aback10');
      text(
        ' had belonged to a noble household, but was shunned for reasons rarely spoken of – forcing him to abandon that life and find his fortune among cards and dollars instead.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 5) {
      text('Before the taverns, "');
      show(t.npc.aback10, '_npc.aback10');
      text(
        '" had lived as a stage actor, a past that somehow explains his charm, confidence and talent for deception.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 6) {
      text('Before gambling consumed his life, ');
      show(t.npc.aback10, '_npc.aback10');
      text(
        ' had surprisingly been a monster hunter, accustomed to risking everything – something that translated all too well to the tables at Dockgrave, Redhaven and Em City.',
      );
    }
    text(' ');
    if (t.npc.aback3 === 7) {
      text('Before he gained his reputation in the taverns, "');
      show(t.npc.aback10, '_npc.aback10');
      text('" worked as a scientist, his analytical mind naturally drawn to the allure of chance.');
    }
    text(' ');
    if (t.npc.aback3 >= 8) {
      text('Before taking on a gambler\'s career, "');
      show(t.npc.aback10, '_npc.aback10');
      text(
        '" had simply walked away from a former life, whatever it was, leaving behind more questions than answers, questions that not even ',
      );
      show(t.npc.girlname, '_npc.girlname');
      text(' can answer.');
    }
    html('<br><br><strong>Est. scale of operation:</strong> $');
    print(setup.formatNumber(t.npc.aback5));
    text('. ');
  }
  text('   ');
  if (t.npc.aback === 39) {
    text(' ');
    show(t.girlnames, '_girlnames');
    html(
      ' family were once wealthy businessmen in Ikaanos, known for bold investments and an appetite for risk that brought them great success and influence within their field.  <br>' +
        '<br>' +
        " For generations, they'd lived among the city’s elite surrounded by comfort, connections and an abundance of servants. But a series of failed adventures, bad deals and miscalculations suddenly destroyed everything they had built. Creditors closed in and assets were seized, their name losing its weight overnight. In the end, they were all enslaved under the asset <strong>" +
        'forfeit clause</strong>, and ended up on the markets to pay for their debts. <br><br>',
    );
    show(t.girlname, '_girlname');
    text(' was the ');
    if (t.npc.aback9 <= 6) {
      text('daughter');
    } else {
      text('wife');
    }
    html(' of one of the principal stakeholders, tied closely to the very heart of the venture. <br><br>');
    if (t.npc.aback3 <= 2) {
      text(
        ' The family invested heavily in farmlands. Vermin, storms and raiders were obstacles they never fully considered, however.   ',
      );
    } else if (t.npc.aback3 === 3) {
      text(' The family invested in industry but failed to compete with the established Great Houses in Ikaanos.  ');
    } else if (t.npc.aback3 === 4) {
      text(' The family invested in slave markets and slave trade but were "taken out" by House Kymanto.  ');
    } else if (t.npc.aback3 === 5) {
      text(
        ' The family decided to invest in high-risk shipping ventures that were ultimately destroyed by unforeseen events (Ivardin raiders, storms).  ',
      );
    } else if (t.npc.aback3 === 6) {
      text(
        ' The family opened a bioengineering plant in an effort to bring back many comforts of the pre-Severance world. Failing computer tech, poor infrastructure and the lack of skilled scientists eventually lead to their downfall, however.  ',
      );
    } else if (t.npc.aback3 === 7) {
      text(
        ' The family were in the entertainment business but failed to compete with the well-established restaurants and dancing houses already present in Ikaanos.  ',
      );
    } else if (t.npc.aback3 >= 8) {
      html(
        " The family made an effort to colonize the wilds outside Ikaanos' already established lands but didn't put into account the dangers and hardships that lurked there. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('You can\'t imagine the monsters surrounding our "peaceful" republic. It was a brutal awakening.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Logistics, infrastructure. Everything just… failed.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Monsters, raiders… They all played with us.');
        }
        text(' ');
        if (t.ran === 4) {
          text('We lost every third shipment – either due to pirates, raiders or monster attacks.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "If we'd only had more guards. Half-a-dozen militiamen can't protect a caravan from a pair of baneclaws.",
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('We were such fools…');
        }
        text(' ');
        if (t.ran === 7) {
          text("I don't want to talk about it. We lost millions.");
        }
        text(' ');
        if (t.ran >= 8) {
          text('We were too naïve. Before everything started, I thought a "charuck" was some kind of bird.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 40) {
    text(' ');
    show(t.girlnames, '_girlnames');
    html(
      " belonged to a wealth family that was purged in the aftermath of the Aria Bianchi incident, when Aria's failed attack on USS Seneca sent shockwaves through Ikaanos’ upper circles.  <br>" +
        '<br>' +
        " In the wake of The Swallow's capture, accusations spread quickly, and in many cases truth never really mattered. Whether ",
    );
    show(t.girlnames, '_girlnames');
    html(
      ' family had any real involvement remains unclear; some claimed rebel sympathies, others spoke of "fabricated ties" used to justify taking the family down. <br>' +
        '<br>',
    );
    show(t.girlname, '_girlname');
    text(' was the ');
    if (t.npc.aback9 <= 6) {
      text('daughter');
    } else {
      text('wife');
    }
    html(" of the head of the family. <br><br><strong>Family's main occupation:</strong> ");
    if (t.npc.aback3 <= 2) {
      text('Ranch masters.');
    } else if (t.npc.aback3 === 3) {
      text(' Industry magnates.');
    } else if (t.npc.aback3 === 4) {
      text('Grand academists.');
    } else if (t.npc.aback3 === 5) {
      text(' Shipping enterprise.');
    } else if (t.npc.aback3 === 6) {
      text('Engineering and technology.');
    } else if (t.npc.aback3 === 7) {
      text(' Courtiers.');
    } else if (t.npc.aback3 >= 8) {
      text('"Old money".');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('They said we were involved but no one ever proved it.');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'After Aria Bianchi was caught, people started pointing fingers. An old enemy of ours made an accusation, fabricated evidence… And it led to our downfall.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('It didn’t matter what was true, only what people believed.');
      }
      text(' ');
      if (t.ran === 4) {
        text("We had a respected name. Now it's all gone.");
      }
      text(' ');
      if (t.ran === 5) {
        text('I still don’t know if my family was guilty…');
      }
      text(' ');
      if (t.ran === 6) {
        text('They called it justice. It felt more like opportunity.');
      }
      text(' ');
      if (t.ran === 7) {
        text("I don't want to talk about it.");
      }
      text(' ');
      if (t.ran === 8) {
        text('No trial, no defense. Just accusations... A judge was probably bribed. Now here I am.');
      }
      text(' ');
      if (t.ran === 9) {
        text('People… You can never trust them.');
      }
      text(' ');
      if (t.ran >= 10) {
        text('In Ikaanos, being suspected is often the same as being guilty.');
      }
      text(' ');
    });
    text(' ');
  }
  text('   ');
  if (t.npc.aback === 41) {
    text(' ');
    show(t.girlname, '_girlname');
    html(
      ' hails from one of Ikaanos’ most affluent and influential families, counted among the ranks of the high nobility.  <br>' +
        '<br> From birth, ',
    );
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(
      ' was surrounded by wealth and respect while living a privileged life that provided both security and opportunity. <br>' +
        "<br><strong>Family's main occupation:</strong> ",
    );
    if (t.npc.aback3 <= 2) {
      text('The Senate.');
    } else if (t.npc.aback3 === 3) {
      text('Industry magnates.');
    } else if (t.npc.aback3 === 4) {
      text('Great Estate holders.');
    } else if (t.npc.aback3 === 5) {
      text('Great Shipping enterprise.');
    } else if (t.npc.aback3 === 6) {
      text('Collectors of relics and rare technology.');
    } else if (t.npc.aback3 === 7) {
      text('High Courtiers.');
    } else if (t.npc.aback3 >= 8) {
      text('"Old money".');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text("There was a certain quiet order to everything… I didn't appreciate it back then.");
      }
      text(' ');
      if (t.ran === 2) {
        text('People used to bow before I even spoke… I miss that… quiet respect.');
      }
      text(' ');
      if (t.ran === 3) {
        text('I complained about etiquette once… now I miss how safe it made everything feel.');
      }
      text(' ');
      if (t.ran === 4) {
        text('There was always someone to handle things before they became problems. What a life I used to live.');
      }
      text(' ');
      if (t.ran === 5) {
        text("I can't still believe that life is over.");
      }
      text(' ');
      if (t.ran === 6) {
        text("Please, don't remind me…");
      }
      text(' ');
      if (t.ran === 7) {
        text("I don't like the silence in here.");
      }
      text(' ');
      if (t.ran === 8) {
        text('This home of yours… It almost feels claustrophobic. ');
      }
      text(' ');
      if (t.ran === 9) {
        text('If you have any more questions, I can direct you to my former headmistress.');
      }
      text(' ');
      if (t.ran >= 10) {
        text('(Sighs) I miss not having to think about survival every single day.');
      }
      text(' ');
    });
    text(' ');
  }
  html('<br><br><strong>FAMILY ENVIRONMENT</strong><br>');
  if (t.npc.aback >= -2 && t.npc.aback <= 0) {
    text('  ');
    if (t.npc.aback2 <= 5) {
      t.where = 'were killed in a horse-carriage accident';
      text(' ');
    } else if (t.npc.aback2 <= 7) {
      t.where = 'were murdered by a warlord';
      text(' ');
    } else if (t.npc.aback2 <= 9) {
      t.where = 'met their end after a ship accident in the Red River';
      text(' ');
    } else if (t.npc.aback2 <= 11) {
      t.where = 'were killed in a flood';
      text(' ');
    } else if (t.npc.aback2 <= 13) {
      t.where = 'were killed by a group of raiders';
      text(' ');
    } else if (t.npc.aback2 <= 15) {
      t.where = 'were murdered by a bandit';
      text(' ');
    } else if (t.npc.aback2 <= 17) {
      t.where = 'were forcefully enslaved by a warlord';
      text(' ');
    } else if (t.npc.aback2 <= 19) {
      t.where = 'got into an accident and died';
      text(' ');
    } else if (t.npc.aback2 <= 21) {
      t.where = 'had a freak accident and died';
      text(' ');
    } else if (t.npc.aback2 <= 23) {
      t.where = 'were killed in a fire';
      text(' ');
    }
    text(' ');
    if (t.npc.aback1 === 1) {
      show(t.npc.girlname, '_npc.girlname');
      text(' had a very abusive and sadistic father, who was the very reason ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' escaped ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' household at an early age. ');
    }
    text(' ');
    if (t.npc.aback1 === 2) {
      show(t.npc.girlname, '_npc.girlname');
      text(' had an abusive father who ruled his household with fear and threats. One could say he was the reason ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' became an urchin, since living under the fist of a drunkard eventually became unbearable.');
    }
    text(' ');
    if (t.npc.aback1 === 3 || t.npc.aback1 === 4) {
      show(t.npc.girlnames, '_npc.girlnames');
      text(' mother and father were never any good parents, forcing ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' to learn the art of survival from a very young age. After their demise, when ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was ');
      show(t.oage, '_oage');
      text(', ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' already had the tools to manage ');
      if (t.npc.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      text(' on the streets.');
    }
    text(' ');
    if (t.npc.aback1 === 5) {
      show(t.npc.girlname, '_npc.girlname');
      text(' grew up with a caring mother. Unfortunately, ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' father was the opposite, both abusive and sadistic. When ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' mother died, ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' father abandoned his children, forcing them out on the streets.');
    }
    text(' ');
    if (t.npc.aback1 === 10) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' grew up in a household dominated by ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' mother, who unfortunately was a very distant and uncaring woman. ');
      if (t.npc.sex === 0) {
        text('The girl');
      } else {
        text('The boy');
      }
      text(' took to the streets at age ');
      show(t.oage, '_oage');
      text(' and has been living without a biological family ever since. ');
    }
    text(' ');
    if (t.npc.aback1 === 11) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' grew up in a household dominated by ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' mother, who was a strong feminist that taught ');
      if (t.npc.sex === 0) {
        text('the girl');
      } else {
        text('the boy');
      }
      text(' about equality, justice and how to take care of oneself. Something happened, however, and ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was forced to live out on the streets at age ');
      show(t.oage, '_oage');
      text('. ');
    }
    text(' ');
    if (t.npc.aback1 === 12) {
      text(' ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' strongest memories of ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' family was ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' father, a powerful warrior who taught his child about self-defense, combat prowess and how to survive in the wilds. <br>' +
          '<br>' +
          " Unfortunately, the father's profession led to his death, and with no mother or other relatives around, ",
      );
      if (t.npc.sex === 0) {
        text('the girl');
      } else {
        text('the boy');
      }
      text(' had to live out on the streets from the age of ');
      show(t.oage, '_oage');
      text('.  ');
    }
    text(' ');
    if (t.npc.aback1 === 14 || t.npc.aback1 === 15 || (t.npc.aback1 >= 6 && t.npc.aback1 <= 9)) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' remembers ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' early days as a warm and happy episode in ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' life. Both parents were caring and loved their children but unfortunately, they ');
      show(t.where, '_where');
      text(' when ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was only ');
      show(t.oage, '_oage');
      text(' years old, forcing ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' out on the streets. ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.aback >= 1 || t.npc.aback <= -3) {
    text('  ');
    if (t.npc.aback1 === 1) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' grew up with a sadistic and ');
        if (t.npc.sex === 0) {
          text('sexually ');
        }
        text('abusive father who held complete control over ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' mother. The household was dominated by fear, leaving ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' with little sense of safety or comfort. ');
      } else {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' father was a cruel man who regularly abused his children. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' grew up in an atmosphere where ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' had to constantly look over ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' shoulder, never knowing what he had in store for ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text('. ');
      }
      text(' ');
    } else if (t.npc.aback1 === 2) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' grew up with an abusive father who ruled the household through fear and intimidation. His temper shaped the atmosphere of the home, leaving little room for comfort or security. ',
        );
        if (t.npc.sex === 0) {
          text('On rare occasions, the father even abused her sexually.');
        }
        text('  ');
      } else {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' father was an abusive man who ruled over his household like a despot. Punishments were executed on a daily basis and left ',
        );
        if (t.sex === 0) {
          text('the girl');
        } else {
          text('the boy');
        }
        text(' both physically and mentally scarred. ');
      }
      text(' ');
    } else if (t.npc.aback1 === 3) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up with a cruel father who regularly punished ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' physically. Those harsh lessons left a lasting mark on ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(', shaping the way ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' viewed authority and trust. ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' grew up in a household ruled by the firm hand of a physically abusive father. The mother had very little say in the matter, bowing to the will of her husband. <br>' +
            '<br>',
        );
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' upbringing left ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' emotionally scarred, making it hard to completely trust authority. ');
      }
      text(' ');
    } else if (t.npc.aback1 === 4) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(" parents were distant and rarely showed much interest in their childrens' lives. As a result, much of ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' upbringing was shaped by neglect rather than guidance. ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " was raised by parents who remained emotionally removed and largely uninvolved in their childrens' lives. Without meaningful attention or support, ",
        );
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' came of age shaped more by indifference than by guidance or care. ');
      }
      text(' ');
    } else if (t.npc.aback1 === 5) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up with an abusive father that regularly exercised physical punishment in his household. ');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' mother was however of a kind spirit that cared for her children. ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up with a caring mother who showed support and love towards her children. Unfortunately, ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(
          ' father was the opposite, regularly exercising physical and emotional punishment for any wrongdoings that happened.  ',
        );
      }
      text(' ');
    } else if (t.npc.aback1 === 6) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' Both parents were normal, although they were mostly occupied with their own lives, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' still remembers good times spent with ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' mother and father. Thankfully, neither parent was abusive. ');
      } else {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' parents were ordinary people, though often preoccupied with their own concerns. Despite this, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' can still recall moments of warmth shared with ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' mother and father. Fortunately, their distance never turned into cruelty. ');
      }
      text('  ');
    } else if (t.npc.aback1 === 7) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up with relatively normal parents that never abused ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' physically. ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' father was unusually well-educated and taught ');
        show(t.npc.girlname, '_npc.girlname');
        text(' a lot about  ');
        if (t.npc.aback3 <= 1) {
          text('medieval history. ');
          t.moth = 'a very good cook';
          text(' ');
        } else if (t.npc.aback3 === 2) {
          text('Ikaanian politics. ');
          t.moth = 'an amateur comedian';
          text(' ');
        } else if (t.npc.aback3 === 3) {
          text('Raanic geology. ');
          t.moth = "also pretty involved in her husband's interest";
          text(' ');
        } else if (t.npc.aback3 === 4) {
          text('Raanic geography. ');
          t.moth = 'once a beautiful model that performed at The Golden Dragon in her teens';
          text(' ');
        } else if (t.npc.aback3 === 5) {
          text('Ikaanian wars. ');
          t.moth = 'a collector of rare books';
          text(' ');
        } else if (t.npc.aback3 === 6) {
          text('European history.');
          t.moth = 'a true history nerd as well';
          text(' ');
        } else if (t.npc.aback3 === 7) {
          text('American history. ');
          t.moth = 'a collector of pewter figurines';
          text(' ');
        } else if (t.npc.aback3 === 8) {
          text("Earth's history. ");
          t.moth = 'a woman with unrealized dreams';
          text(' ');
        } else if (t.npc.aback3 === 9) {
          text('flora and fauna. ');
          t.moth = 'a First Waver who chose the way of the city in her early teens';
          text(' ');
        } else if (t.npc.aback3 === 10) {
          text('occultism. ');
          t.moth = 'a dabbler in various shady books';
          text(' ');
        } else if (t.npc.aback3 === 11) {
          text('fringe history. ');
          t.moth = 'a chemist with a shady past';
          text(' ');
        } else if (t.npc.aback3 >= 12) {
          text('history.');
          t.moth = 'a relatively normal wife';
        }
        html('<br><br>');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' mother was ');
        show(t.moth, '_moth');
        text('. ');
      } else {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' parents were relatively normal, providing enough attention and care to give ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' a safe and trustful upbringing. ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' father also had a special academic interest in ');
        if (t.npc.aback3 <= 1) {
          text('Medieval history');
          t.moth = 'a very good cook';
          text(' ');
        } else if (t.npc.aback3 === 2) {
          text('Ikaanian history');
          t.moth = 'an amateur comedian';
          text(' ');
        } else if (t.npc.aback3 === 3) {
          text('Star systems');
          t.moth = "also pretty involved in her husband's interest";
          text(' ');
        } else if (t.npc.aback3 === 4) {
          text('Space exploration');
          t.moth = 'once a beautiful model that performed at The Golden Dragon in her teens';
          text(' ');
        } else if (t.npc.aback3 === 5) {
          text('Astarox 4 geology');
          t.moth = 'a collector of rare books';
          text(' ');
        } else if (t.npc.aback3 === 6) {
          text('European history');
          t.moth = 'a true history nerd as well';
          text(' ');
        } else if (t.npc.aback3 === 7) {
          text('European history');
          t.moth = 'a collector of pewter figurines';
          text(' ');
        } else if (t.npc.aback3 === 8) {
          text("Earth's history");
          t.moth = 'a woman with unrealized dreams';
          text(' ');
        } else if (t.npc.aback3 === 9) {
          text('flora and fauna');
          t.moth = 'a First Waver who chose the way of the city in her early teens';
          text(' ');
        } else if (t.npc.aback3 === 10) {
          text('the Great Houses of Ikaanos');
          t.moth = 'a dabbler in various shady books';
          text(' ');
        } else if (t.npc.aback3 === 11) {
          text('the Nobility of Ikaanos');
          t.moth = 'a chemist with a shady past';
          text(' ');
        } else if (t.npc.aback3 >= 12) {
          text('general history');
          t.moth = 'a relatively normal wife';
        }
        text('  that he passed on to his ');
        if (t.sex === 0) {
          text('daughter');
        } else {
          text('son');
        }
        if (t.npc.aback <= 18) {
          text(" - despite the family's rather simplistic background");
        }
        text('.  ');
      }
      text(' ');
    } else if (t.npc.aback1 === 8) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' was raised by ordinary, attentive parents who took an active role in ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' upbringing. ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up with caring, present parents who were closely involved in shaping ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' upbringing. ');
      }
      text('  ');
      if (t.npc.sex === 0) {
        text("The girl's");
      } else {
        text("The boy's");
      }
      text(' father had a keen interest in  ');
      if (t.npc.aback2 <= 1) {
        text('chemical processes ');
      } else if (t.npc.aback2 === 2) {
        text('psychedelic drugs  ');
      } else if (t.npc.aback2 === 3) {
        text('worm-holes and spacefaring  ');
      } else if (t.npc.aback2 === 4) {
        text('computer hardware technology  ');
      } else if (t.npc.aback2 === 5) {
        text('computer software  ');
      } else if (t.npc.aback2 === 6) {
        text('the grid and hacking techniques ');
      } else if (t.npc.aback2 === 7) {
        text('radio equipment ');
      } else if (t.npc.aback2 === 8) {
        text('radiation and its chemical properties  ');
      } else if (t.npc.aback2 === 9) {
        text('computers and servers  ');
      } else if (t.npc.aback2 === 10) {
        text('the occult powers surrounding prowlers  ');
      } else if (t.npc.aback2 === 11) {
        text('fringe science  ');
      } else if (t.npc.aback2 >= 12) {
        text('science and computer hardware');
      }
      text('   – a fascination he eagerly shared with his ');
      if (t.npc.sex === 0) {
        text('daughter');
      } else {
        text('son');
      }
      html(' from an early age. <br><br>');
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' mother was ');
      if (t.npc.aback3 === 1) {
        text("not very happy about her husband's research, however. ");
      } else if (t.npc.aback3 === 2) {
        text("also a very adamant helper in her husband's research. ");
      } else if (t.npc.aback3 === 3) {
        text("not a very bright woman and never dabbled much in her husband's research. ");
      } else if (t.npc.aback3 === 4) {
        text("very supportive of her husband's research. ");
      } else if (t.npc.aback3 === 5) {
        text('occupied with other tasks involving her own career.  ');
      } else if (t.npc.aback3 === 6) {
        text('a very shy woman who mostly did what she was told.  ');
      } else if (t.npc.aback3 === 7) {
        text('more of a usual housewife that never dabbled in anything exotic. ');
      } else if (t.npc.aback3 === 8) {
        text("a collector of odd books, indirectly helping with her husband's research. ");
      } else if (t.npc.aback3 === 9) {
        text("more interested in simpler things, never caring that much about her husband's research. ");
      } else if (t.npc.aback3 === 10) {
        text('a normal housewife. ');
      } else if (t.npc.aback3 === 11) {
        text("a good aide in her husband's research. ");
      } else if (t.npc.aback3 === 12) {
        text('the reason ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' father started his research. ');
      } else if (t.npc.aback3 === 13) {
        text("occupied with other affairs and never dabbled in her husband's research. ");
      } else if (t.npc.aback3 >= 14) {
        text("a normal housewife that didn't care that much about her husband's research. ");
      }
      text(' ');
    } else if (t.npc.aback1 === 9) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' parents were unusually kind and devoted a large part of their lives to raising their children. Their household was defined by patience, guidance and a sincere desire to see their family prosper. ',
        );
      } else {
        text(' ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          " parents were exceptionally kind, dedicating much of their lives to raising their children. The homestead was shaped by patience, guidance and a genuine commitment to the family's well-being and success. ",
        );
      }
      text(' ');
    } else if (t.npc.aback1 === 10) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' was raised mostly by ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(
          ' mother, who was a distant and reserved woman. Affection was rare in their household, and much was left unsaid between them. ',
        );
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up under the care of ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' mother, a quiet and emotionally distant parent. Their home completely lacked the warmth a normal family usually has, and most feelings remained unspoken.  <br>' +
            '<br>',
        );
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(
          " father was present in name, but in practice almost entirely absorbed by the family's primary work, leaving little of his attention for anything beyond it. ",
        );
      }
      text(' ');
    } else if (t.npc.aback1 === 11) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' was raised mostly by ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' mother, an independent and strong-willed woman. ');
        if (t.npc.sex === 0) {
          text('The experience shaped her into an outspoken supporter of women’s rights and independence.');
        } else {
          text(
            "The experience taught him about the nature of powerful women – a skill he's able to use in many different ways.",
          );
        }
        text(' ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up primarily under the influence of ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(
          ' mother, a fiercely independent woman with a strong sense of will. That upbringing left a lasting imprint: ',
        );
        if (t.npc.sex === 0) {
          text(
            "she developed a firm belief in autonomy and equality, often advocating for women's independence in both thought and action.",
          );
        } else {
          text(
            'he gained an early understanding of strong-willed women, learning to read and navigate their influence in ways that later proved useful in a variety of situations.',
          );
        }
        text(' ');
      }
      text(' ');
    } else if (t.npc.aback1 === 12) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' was raised mostly by ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' father, who taught ');
        if (t.npc.sex === 0) {
          text('the girl');
        } else {
          text('the boy');
        }
        text(' a thing or two about self-defense and how to become a strong and independent ');
        if (t.npc.sex === 0) {
          text('woman');
        } else {
          text('individual');
        }
        text('. ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' was raised primarily by ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' father, a practical man who believed in resilience and action. From an early age, he made sure ');
        if (t.npc.sex === 0) {
          text('the girl');
        } else {
          text('the boy');
        }
        text(' learned how to handle ');
        if (t.npc.sex === 0) {
          text('herself');
        } else {
          text('himself');
        }
        text(
          ', teaching self-defense alongside lessons in discipline, awareness and independence. These lessons would later carry into ',
        );
        show(t.girlnames, '_girlnames');
        text(' adulthood. ');
      }
      text(' ');
    } else if (t.npc.aback1 === 13) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' was raised mostly by ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' mother, who taught ');
        if (t.npc.sex === 0) {
          text('the girl');
        } else {
          text('the boy');
        }
        text(' a thing or two about self-defense and how to become a strong and independent ');
        if (t.npc.sex === 0) {
          text('woman');
        } else {
          text('individual');
        }
        text('. ');
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(' grew up under the care of ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' mother, a woman who believed strength came from preparation and rescilence. She made sure ');
        if (t.npc.sex === 0) {
          text('the girl');
        } else {
          text('the boy');
        }
        text(
          ' learned practical self-defense early on, alongside lessons in confidence and independence, encouraging ',
        );
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' to stand on ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' own and face the world of Raana without hesitation. ');
      }
      text(' ');
    } else if (t.npc.aback1 === 14) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(" was raised by two strong individuals who catered to their childrens' needs without spoiling them. ");
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(
          ' upbringing was disciplined but fair, teaching the value of responsibility, resilience and self-reliance. ',
        );
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " was raised by two capable and grounded parents who met their children's needs without over-indulging them. ",
        );
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' childhood was structured and disciplined, but never unkind, giving ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(" lessons in responsibility, resilience and the importance of standing on one's own feet. ");
      }
      text(' ');
    } else if (t.npc.aback1 === 15) {
      text(' ');
      if (t.npc.aback9 <= 6) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' was raised in a relatively normal family who prided themselves on being able to handle almost any problem that came their way, valuing independence and trust above everything else. ',
        );
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' upbringing was practical and hands-on, giving ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' an even higher level of skills related to ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" parents' main occupation.  ");
      } else {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          " grew up in a fairly ordinary household ruled by two strong parents who showed their children the importance of standing on one's own feet. From an early age, ",
        );
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(
          ' was taught that every problem has a solution, whether through careful thought or practical effort, and that relying on others should never replace learning how to handle things independently. ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  html('<br><br><strong>CHARACTER EVENT</strong><br>');
  if (t.npc.aback2 === 1) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    html(
      ' once embarked on a long journey to Lake City and the northern provinces, traveling through rugged terrain, bustling towns and quiet villages, experiencing sights and dangers far beyond the familiar streets of home. <br>' +
        '<br>',
    );
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text(
          'That journey to Prometheus… I’ll never forget the endless roads and the cold nights under the stars. It was magnificent.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'The northern provinces were nothing like home - strange people, strange customs and dangers around every corner. At least outside the cities. ',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'I saw things I’d only ever heard about in stories. Some of them were beautiful… some terrifying. Ivardin pirates, Red Tide mercenaries… cultures belonging to legends.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'Traveling that far made me realize how small I really was in the world, but also how much I could endure. It was a tough and eventful trek. ',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text('There were moments I thought I wouldn’t make it, but pushing on showed me what I was capable of.');
      }
      text(' ');
      if (t.ran === 6) {
        text("I'd really like to go there again one day. It was beautiful. ");
      }
      text(' ');
      if (t.ran === 7) {
        text(
          'I met all sorts of people along the way – most were actually very kind and hospitable, honest, hard-working families. Each encounter left a mark.',
        );
      }
      text(' ');
      if (t.ran === 8) {
        text(
          'Even now, I remember the sound of the wind in the northern forests and the rivers near Lake City. It felt alive in ways unknown down here in Ikaanos.',
        );
      }
      text(' ');
      if (t.ran === 9) {
        text(
          'I learned that the world is bigger and stranger than I ever imagined, and that home is just one part of it. You should see it someday, ',
        );
        show(t.npc.callname, '_npc.callname');
        text('.');
      }
      text(' ');
      if (t.ran === 10) {
        text('That journey changed me. I came back stronger, wiser and a little more wary of the world.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 2) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Mentor had a sexual interest toward ' + t.girlname;
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'A close friend';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'A distant relative';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'A Buddhist monk who randomly took on students';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'A monk that saved ' + t.girlnames + ' life';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = "Parents' close friend";
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'A distant friend that came with an offer';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'A stranger who made an offer';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Inspired by book about mentor';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Met randomly in a forest';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Met randomly on the streets';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'A close friend';
      text(' ');
    }
    text(' For some reason, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' went and stayed at the household of a combat artist, a mentor of sorts, who taught ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(
      ' not only how to fight, but also the deeper philosophy behind every strike, block and stance. Those lessons went beyond mere skill - they shaped the way ',
    );
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(' approached danger and life itself. <br><br><strong>Relationship:</strong> ');
    show(t.reason, '_reason');
    html('. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('I have to say it shaped who I am today. He was a wonderful teacher. In so many ways.');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'My master taught me more than techniques. I learned patience, awareness and the weight of every decision in combat.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Every lesson was hard, but I started to see that true skill comes from understanding, not just force. I still carry every lesson within me today.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('It made me understand the true art of combat.');
      }
      text(' ');
      if (t.ran === 5) {
        text('Those years totally changed how I see conflict.');
      }
      text(' ');
      if (t.ran === 6) {
        text(
          "Even when exhausted, he'd push me until I understood the reasoning behind each move. That’s what made it stick.",
        );
      }
      text(' ');
      if (t.ran === 7) {
        text(
          'I learned to read opponents, anticipate their actions and stay calm. I consider myself a decent fighter today.',
        );
      }
      text(' ');
      if (t.ran === 8) {
        text(
          'It wasn’t easy. Some days I wanted to quit, but each struggle taught me more than any victory ever could.',
        );
      }
      text(' ');
      if (t.ran === 9) {
        text('Fighting became almost meditative. My friend showed me that the mind and body must move as one.');
      }
      text(' ');
      if (t.ran === 10) {
        text(
          'Looking back, the lessons weren’t just about combat—they taught me discipline, respect and the importance of thinking before acting. I still carry that inside me today.',
        );
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 3) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      " spent time as an apprentice to a skilled healer, learning how to tend wounds, mix poultices, prepare and craft tendstims, apply doctor's kits and care for the sick. It was demanding work, but it gave ",
    );
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(' a sense of purpose and the satisfaction of helping others. ');
  }
  text(' ');
  if (t.npc.aback2 === 4) {
    text(' For several years, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' battled a terrifying illness, often feeling trapped and isolated. The experience taught ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' to endure hardships and value small comforts in life. <br><br> Unfortunately, it also left ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(' physically weakened, with lower strength and dexterity than most of ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' peers. ');
  }
  text(' ');
  if (t.npc.aback2 === 5) {
    text(' ');
    if (t.npc.aback === -20) {
      text(' A couple of years before leaving Hakusan, ');
      show(t.girlname, '_girlname');
      html(
        ' was involved in a rather famous incident that made headlines from Yanai all the way to Lake City. <br>' +
          '<br><strong>Event:</strong> ',
      );
      show(t.npc.aback6, '_npc.aback6');
      text('. ');
    } else {
      text(' A couple of years ago, ');
      show(t.npc.girlname, '_npc.girlname');
      text(', either intentionally or unintentionally, solved a mystery ("');
      show(t.npc.aback6, '_npc.aback6');
      html('") that made it into the news.  <br><br> This event made ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' somewhat famous, as well as bestowing ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' with the pride of leaving a mark in the world.  ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 6) {
    text(' A couple of years ago, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' embarked on an epic journey to New Eden and The Kingdom of David, which changed ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    html(' life in many different ways, facing both dangers and awe-inspiring experiences.  <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text(
          'The journey to New Eden was grueling - storms, wind and endless miles—but every step gave me a new view of the world.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'I’ll never forget the mountains and forests we crossed to reach New Eden. It tested everything I thought I knew about endurance. It was, if I should use a single word, magnificent.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Traveling that far north, I learned to survive on little food, harsh weather and sheer willpower. And I met so many interesting people on the road, in small villages, in shady taverns and on the streets of countless towns.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'New Eden seemed like a dream at first glance, but the path to my destination was well worth it. A trip I wish every person would make some day in their lives.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(
          'I met people along the way who changed my view of the world. Some were kind, others cruel but all unforgettable.',
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('Every day of that journey felt like a test of patience and endurance. But it was worth it. ');
      }
      text(' ');
      if (t.ran === 7) {
        text(
          'New Eden was just like in the legends. A white, crystalline city, surrounded by beauty unmatched by anything down here in Ikaanos.',
        );
      }
      text(' ');
      if (t.ran === 8) {
        text('I’ve never been more alive than during that trek… Every danger, every obstacle made the end worth it.');
      }
      text(' ');
      if (t.ran === 9) {
        text('I remember the first glimpse of New Eden over the horizon. It’s a memory I’ll never forget.');
      }
      text(' ');
      if (t.ran === 10) {
        text('That journey taught me so much and shaped me into the person I am today.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 7) {
    text(' ');
    if (t.npc.sex === 0) {
      text(' For a couple of years, ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' was in a very destructive relationship with a dominant partner who not only tried to control the girl, but also subjected her to all sorts of sexually gratifying stuff, making sure she satisfied his desires. <br>' +
          "<br><strong>Partner's obsession:</strong> ",
      );
      show(t.npc.aback6, '_npc.aback6');
      html('. <br><br> The relationship changed how ');
      show(t.npc.girlname, '_npc.girlname');
      text(' views sex and the bond between two people in general.  ');
      if (t.npc.aback9 <= 6) {
        text(
          ' Her partner was also significantly older, an imbalance that granted him a clear emotional advantage throughout the brief yet intense partnership they shared. ',
        );
      }
      html('<br><br>');
      t.dayssex = 5;
      t.dayssex += t.npc.aback9;
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('He used my body for hours each day. There was no stop to it.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Some days, I survived on nothing but his cum… He used to call it ');
          action('The Rite of Virile Sustenance', () => {
            s.tutorial = 372;
            popup('QuestTexts');
          });
          text(' - a tradition that he said would strengthen our bond. ');
        }
        text(' ');
        if (t.ran === 3) {
          text('Sometimes, we could have sex for up to ');
          show(t.dayssex, '_dayssex');
          text(' hours during a single day.');
        }
        text(' ');
        if (t.ran === 4) {
          text('He said my holes were his sacred altars, on which he honored old traditions.');
        }
        text(' ');
        if (t.ran === 5) {
          text('I was his sacred vessel, as he called me. Every fuck, every ejaculation, filled a sacred purpose.');
        }
        text(' ');
        if (t.ran === 6) {
          text('There was no end to his hunger…');
        }
        text(' ');
        if (t.ran === 7) {
          text('I was his servant, fulfilling a sacred goal that I think neither of us really understood.');
        }
        text(' ');
        if (t.ran >= 8) {
          text('The things he did to me. It could fill an entire book.');
        }
        text(' ');
        if (t.npc.likesadist >= 60 && t.npc.daysa <= 2) {
          text(
            ' (Long pause, smile) I have to admit, I loved every second of it. At least after I learned to appreciate his methods. ',
          );
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' A couple of years ago, ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' had a very perverted girlfriend who satisfied all of his sexual desires. He remembers those years as very exhausting, although also rewarding, as he was more or less forced to fuck the girl for hours each day. <br>' +
          "<br><strong>Girlfriend's obsession:</strong> ",
      );
      show(t.npc.aback6, '_npc.aback6');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Oh, boy, that girl could take a fuck…');
        }
        text(' ');
        if (t.ran === 2) {
          text("(Smiles) Yeah, I'm not saying it was a bad thing.");
        }
        text(' ');
        if (t.ran === 3) {
          text("The things she wanted me to do. Man, you wouldn't believe it.");
        }
        text(' ');
        if (t.ran === 4) {
          text(
            '(Nostalgic smile) Whipping sessions, gangbangs, large buttplugs, the list goes on. She wanted it all. ',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'She could wake me up with a deep blowjob, while her ass was being stretched by a goliath. Man, I consider myself a lucky guy.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('She was the definition of a personal sex toy. ');
        }
        text(' ');
        if (t.ran === 7) {
          text("I could write a novel about all the things we did. You can't even imagine. ");
        }
        text(' ');
        if (t.ran >= 8) {
          text("(Laughs) Most people would call me a lucky guy. I don't disagree.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 8) {
    text(' For most of ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' teens, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' delved deep into history books, focusing mostly on ');
    show(t.npc.aback6, '_npc.aback6');
    text('. ');
    if (t.npc.sex === 0) {
      text('Her');
    } else {
      text('His');
    }
    text(' history interest is still strong today and ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' likes taking some time each morning reading through any available books on the subject. ');
  }
  text(' ');
  if (t.npc.aback2 === 9) {
    text(' A couple of years ago, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' was publicly humiliated and suffered great emotional pain, as well as a tarnished reputation. ');
    if (t.npc.sex === 0) {
      text('She');
    } else {
      text('He');
    }
    html(' doesn’t want to talk about it today. <br><br><strong>Incident:</strong> "');
    show(t.npc.aback6, '_npc.aback6');
    text('". ');
  }
  text(' ');
  if (t.npc.aback2 === 10) {
    text(' A few years ago, ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      ' had an encounter with the unknown forces of Raana, facing an abomination of unspeakable horrors. The incident has strengthened ',
    );
    show(t.npc.girlnames, '_npc.girlnames');
    text(' mental resolve, but also tained ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' soul. ');
  }
  text(' ');
  if (t.npc.aback2 === 11) {
    text(' ');
    if (t.npc.aback3 <= 1) {
      t.child = 'an urchin';
      text(' ');
    } else if (t.npc.aback3 === 2) {
      t.child = 'an orphan';
      text(' ');
    } else if (t.npc.aback3 === 3) {
      t.child = 'a prodigy who later died';
      text(' ');
    } else if (t.npc.aback3 === 4) {
      t.child = 'an urchin who was sick';
      text(' ');
    } else if (t.npc.aback3 === 5) {
      t.child = 'a brother who was terminally sick';
      text(' ');
    } else if (t.npc.aback3 === 6) {
      t.child = 'an orphan';
      text(' ');
    } else if (t.npc.aback3 === 7) {
      t.child = 'a little brother who eventually died';
      text(' ');
    } else if (t.npc.aback3 === 8) {
      t.child = 'a little sister who later ended up at an orphanage';
      text(' ');
    } else if (t.npc.aback3 === 9) {
      t.child = 'a runaway kid from Em City';
      text(' ');
    } else if (t.npc.aback3 <= 14) {
      t.child = 'a younger sister';
      text(' ');
    } else if (t.npc.aback3 <= 19) {
      t.child = 'a little brother';
      text(' ');
    }
    text(' Several years ago, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' cared for a young child (');
    show(t.child, '_child');
    text('), which taught ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(' about kindness, caring and humility.  ');
  }
  text(' ');
  if (t.npc.aback2 === 12) {
    text(' ');
    if (t.npc.aback3 <= 2) {
      text(' Some years ago, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' cannot recall exactly when, ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(' took a hard hit to the head that was left untreated.  <br><br>');
      show(t.npc.girlname, '_npc.girlname');
      text(' has mostly recovered from the incident but ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(" suffered serious brain damage that'll take years to fully heal from. ");
    } else if (t.npc.aback3 <= 5) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Fell off a wall';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Was run over by a carriage';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Got stuck in pre-Severance machinery';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Was struck by lightning during a storm';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Barely survived a building collapse';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Took a bad fall from a horse at full speed';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Was injured when a bridge gave way mid-crossing';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = "Was caught in a blacksmith's forge accident";
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Was knocked unconscious by a falling beam';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Got caught in a malfunctioning lift mechanism';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Was trampled during a panicked evacuation';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Took a hit from a misfired training weapon';
        text(' ');
      }
      text(' About six months before ending up in your household, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was involved in a freak-accident that caused ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' severe nerve and muscle damage. The incident has noticeably affected ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' DEXTERITY-based skills. <br><br><strong>Incident:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    } else if (t.npc.aback3 <= 7) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Denaar';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Denaar';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Cocaine';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Amphetamine';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Fentanyl';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Hakusan smack';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Hakusan red';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Denaar';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Ghostfire';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Omnidyne';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Zenthra';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Astarox Gold';
        text(' ');
      }
      text(' A couple of years ago, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' suffered an accidental overdose (');
      show(t.reason, '_reason');
      text(') that nearly proved fatal. ');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' has mostly recovered from the incident, even if it caused ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(" mild to moderate brain damage that'll take some time to fully heal from.  ");
    } else if (t.npc.aback3 <= 9) {
      text(' A few years ago, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was involved in a terrible accident that left ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' clinically dead for several minutes. While ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' got away with only mild brain damage from the lack of oxygen, the experience has left a noticeable mark in both ',
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' mind and body. ');
    } else {
      text(' ');
      show(t.girlname, '_girlname');
      text(' suffered complicated fractures after an accident that happened a couple of years ago. While ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' didn’t suffer any brain damage, the incident took a toll on ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' DEXTERITY skills.   ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 13) {
    text(' ');
    if (t.npc.sex === 1 || t.npc.aback9 <= 9) {
      text(' ');
      if (t.npc.aback === 37) {
        text(" Some time ago, despite her husband's charm, ");
        show(t.npc.girlname, '_npc.girlname');
        text(' had a loving relationship with another ');
        if (t.npc.sex === 0) {
          text('man');
        } else {
          text('woman');
        }
        text(
          '. They had to separate when her husband found out about it, but it gave the girl a feeling that there actually is true love out there somewhere. ',
        );
      } else {
        text(' Some time ago, ');
        show(t.npc.girlname, '_npc.girlname');
        text(' was in a long-term relationship with another ');
        if (t.npc.sex === 0) {
          text('man');
        } else {
          text('woman');
        }
        html(
          '. While it had been a healthy and meaningful bond, unforeseen circumstances ultimately led to their separation. <br>' +
            '<br> The relationship gave ',
        );
        show(t.npc.girlname, '_npc.girlname');
        text(' some domestic skills and a belief that there are good, lasting moments in this world.  ');
      }
      text(' ');
    } else {
      text('  A few years before ending up in your household, ');
      show(t.girlname, '_girlname');
      text(' had a lesbian relationship with another female');
      if (t.npc.aback === 37) {
        text(' - unbeknownst to her charming husband');
      }
      text('. This brief put passionate event gave ');
      show(t.npc.girlname, '_npc.girlname');
      text(' some domestic skills');
      if (t.npc.aback === 37) {
        text(", as it was more of an equal relationship compared to the flair of her husband's dazzling household,");
      }
      html(
        ' and a belief that there is true love out there in the world. Unfortunately, some unforeseen consequences ultimately lead to their separation. <br>' +
          '<br><strong>Partner:</strong> ',
      );
      show(t.npc.aback6, '_npc.aback6');
      text('. ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 14) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      ' had administrative duties for a couple of years, either family-related or for another businessman. The years as a novice accountant gave ',
    );
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(" a set of important skills that'll hopefully prove useful one day. ");
    if (t.npc.aback >= 15 && t.npc.aback <= 18) {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('By "administrative duties", I mostly mean counting gold obtained through violent acts.');
        }
        text(' ');
        if (t.ran >= 3 && t.ran <= 6) {
          text('Even a marksman needs to count his money, right?');
        }
        text(' ');
        if (t.ran >= 7) {
          text('A violent profession often came with gold-related benefits, if you know what I mean?');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 15) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    text(' had a small side business (');
    show(t.npc.aback6, '_npc.aback6');
    text(') for a few years, which occupied much of ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' time. It provided both experience and a modest sense of independence during that period. ');
  }
  text(' ');
  if (t.npc.aback2 === 16) {
    text(' During ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' teens, ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      ' took care of a younger brother who was very sick and eventually died. This painful period left a lasting impression in ',
    );
    show(t.npc.girlname, '_npc.girlname');
    text(' and still affects ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' to this day. <br><br><strong>Brother:</strong> ');
    show(t.npc.aback6, '_npc.aback6');
    text('. ');
  }
  text(' ');
  if (t.npc.aback2 === 17) {
    text(' During ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' teens, ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      ' took care of a younger sister who was very sick and eventually passed away. This painful period left a lasting impression in ',
    );
    show(t.npc.girlname, '_npc.girlname');
    text(' and still affects ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' to this day. <br><br><strong>Sister:</strong> ');
    show(t.npc.aback6, '_npc.aback6');
    text('. ');
  }
  text(' ');
  if (t.npc.aback2 === 18) {
    text(' ');
    if (t.npc.sex === 0) {
      text(' Back in the 80s, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was abducted by a vicious raider (');
      show(t.npc.aback6, '_npc.aback6');
      html(
        ') who held her captive for a couple of days. The raider used her sexually and subjected her to several humiliating acts until she was able to run away. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('He said he wanted a new personal fuck-toy after he sold his last girl. I… I refused to become that.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "I believe he's still out there somewhere, abducting girls, fucking them, tying them up… sharing them with his brothers. ",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'I spent most of those days with my hands bound, naked inside a tent. I was used as a simple cum-dumpster.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'Thankfully, he was a denar addict, so one day, when he was "out", I managed to escape back into the safety of East Ikaanos.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text("I… really don't want to talk about it…");
        }
        text(' ');
        if (t.ran === 6) {
          text('I really would want to track him down and press a rifle barrel up his ass.');
        }
        text(' ');
        if (t.ran >= 7) {
          text('I was just a piece of flesh with holes he could use whenever he wanted…');
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' Sometime in the mid-80s, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was captured by a raider (');
      show(t.npc.aback6, '_npc.aback6');
      html(
        ') who intended to use him as a gritter slave when his crew prepared for a slave run up north. <br>' +
          '<br> Thankfully, ',
      );
      show(t.npc.girlname, '_npc.girlname');
      text(' was able to run away into the safety of East Ikaanos before they departed. ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 19) {
    text(' ');
    if (t.npc.aback4 <= 5) {
      text(' ');
      t.where = 'Darkmere';
      text(' ');
    } else if (t.npc.aback4 <= 8) {
      t.where = 'Stokke Hills';
      text(' ');
    } else if (t.npc.aback4 <= 12) {
      t.where = "Valarian's Crest";
      text(' ');
    } else if (t.npc.aback4 <= 16) {
      t.where = 'the Lakka Mar region';
      text(' ');
    } else if (t.npc.aback4 <= 20) {
      t.where = "north Imogen's Barrow";
      text(' ');
    } else if (t.npc.aback4 <= 24) {
      t.where = "Kasey's Park";
      text(' ');
    } else if (t.npc.aback4 <= 28) {
      t.where = 'Marston Avenue';
      text(' ');
    } else if (t.npc.aback4 <= 32) {
      t.where = 'Marston Swamps';
      text(' ');
    } else if (t.npc.aback4 <= 36) {
      t.where = 'The Wetlands';
      text(' ');
    } else if (t.npc.aback4 <= 38) {
      t.where = 'Darkmere';
      text(' ');
    } else if (t.npc.aback4 <= 40) {
      t.where = 'Corazon';
      text(' ');
    } else if (t.npc.aback4 <= 41) {
      t.where = 'Virax Landing';
      text(' ');
    }
    text(' Not long before ending up at your household, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' was abducted by a vicious raider known as ');
    show(t.npc.aback6, '_npc.aback6');
    text(', which held her captive for months at his camp in ');
    show(t.where, '_where');
    html(
      '. <br><br>' +
        ' During her captivity, the girl was frequently used as a sex toy and had to endure many other humiliating acts. Fortunately, she managed to escape after some time. <br>' +
        '<br> This incident has left a deep mark in ',
    );
    show(t.npc.girlname, '_npc.girlname');
    html(' and has in many ways formed her into the woman she is today.  <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text(
          "I wasn't alone, there were other girls there too who were forced to work as sex slaves. Sometimes they made us do things to each other as well. It was… ghastly…",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "I'm lucky I made it out alive. I pretended to be broken and then saw my chance when they had their guard down.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "The sad thing is, this isn't very uncommon. Raiders are known to keep sex slaves. There must be hundreds, if not thousands of girls out there who're currently going through what I did.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "My days were spend looking up at the skies, or a tent's ceiling as I was being fucked, when I wasn't providing them with blowjobs.",
        );
      }
      text(' ');
      if (t.ran === 5) {
        text("I… really don't want to talk about it…");
      }
      text(' ');
      if (t.ran === 6) {
        text(
          "I don't know if they grew tired of me but escaping that camp was actually quite easy. I just slipped out during an unguarded moment. They never came after me, thankfully. The punishment would've been severe.",
        );
      }
      text(' ');
      if (t.ran >= 7) {
        text('I kinda just shut down and carried myself through the days. Until I was able to escape.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 20) {
    text(' In ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' late teens, ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      ' developed a profound affinity for animals, finding in them a sense of comfort and understanding rarely matched by people, often preferring their companionship over the noise of human company. ',
    );
    if (t.npc.sex === 0) {
      text('She');
    } else {
      text('He');
    }
    html(' also spent many months travelling the wilds. <br><br><strong>INSIGHT REACHED:</strong> Due to ');
    show(t.npc.girlnames, '_npc.girlnames');
    text(' strong bond with animals, you will not receive any bonuses from ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    html(' <strong>Survival skill</strong> during normal hunting trips. ');
    if (t.npc.aback4 === 10 || t.npc.aback4 === 11) {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I value animals above humans. We are the true vermin of Raana.');
        }
        text(' ');
        if (t.ran === 2) {
          text('A perfect world would be me, alone, with only animals around. ');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "I wouldn't care one second if humans became extinct. Animals are much better suited to rule this planet.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('Sometimes I dream about the day animals will conquer Ikaanos and put an end to humanity.');
        }
        text(' ');
        if (t.ran === 5) {
          text("We don't deserve living here. We've caused so much misery.");
        }
        text(' ');
        if (t.ran === 6) {
          text("I'd value a Chanooga wasp higher than my brother any day.");
        }
        text(' ');
        if (t.ran >= 7) {
          text(
            'Animals are much more valuable and sacred than us humans. I could kill a human as easy as a human squashes a bug underneath his feet.',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 21) {
    text(' Some years ago, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' was responsible for an impressive garden, which ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' either planted ');
    if (t.npc.sex === 0) {
      text('herself');
    } else {
      text('himself');
    }
    html(' or was assigned to.  <br><br> The experience gave ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(' valuable lessons in gardening, as well as insights into the world of Raanic flora.  ');
  }
  text(' ');
  if (t.npc.aback2 === 22) {
    text(' In ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' early teens, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' chose to enroll at Whitehaven Academy, where ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(' went on to study for several years. <br><br>');
    if (t.npc.sex === 0) {
      text('Her');
    } else {
      text('His');
    }
    text(' studies provided ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(' with valuable academic and scientific knowledge and a good injection of discipline. ');
  }
  text(' ');
  if (t.npc.aback2 === 23) {
    text(' At an early age, ');
    show(t.npc.girlname, '_npc.girlname');
    text(
      ' became obsessed with nature, feeling drawn to its quiet rhythms and untamed beauty. What began as simple fascination soon deepened into something more profound, as ',
    );
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(' came to feel a near-spiritual bond with the wilds. <br><br>');
    show(t.npc.girlname, '_npc.girlname');
    text(' also spent many months out in the forests surrounding Ikaanos, ventures that provided ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' with excellent survival skills and a physically fit body. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('The natural world around us is alive in ways you cannot imagine.');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'There’s a balance out there, fragile and ancient. We can either become its caretakers or allow it to kill us.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('People take and take, but rarely stop to listen to what the LAND needs.');
      }
      text(' ');
      if (t.ran === 4) {
        text('Out there, everything has a purpose, even if we fail to see it.');
      }
      text(' ');
      if (t.ran === 5) {
        text("I'm not at ease when I'm living inside the city. It's too crammed. Too unnatural.");
      }
      text(' ');
      if (t.ran === 6) {
        text('The winds out there can speak of unimaginable things. You should stop and listen someday. ');
      }
      text(' ');
      if (t.ran === 7) {
        text('This world has more than meets the eye.');
      }
      text(' ');
      if (t.ran === 8) {
        text('When I’m among the trees, I feel like I belong to something greater.');
      }
      text(' ');
      if (t.ran === 9) {
        text('We, humans, and the animals, are only visitors. The forests have been here for eons. ');
      }
      text(' ');
      if (t.ran === 10) {
        text("The world outside speaks to me, in ways that don't require words.");
      }
      text(' ');
    });
    html('<br><br><strong>INSIGHT REACHED:</strong> ');
    show(t.npc.girlnames, '_npc.girlnames');
    html(' <strong>Happiness</strong> caps at 60 as long as ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' is staying at your Redhaven household. ');
  }
  text(' ');
  if (t.npc.aback2 === 24) {
    text(' When ');
    show(t.npc.girlname, '_npc.girlname');
    text(' was a teenager, ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' was accepted into a respected martial arts organization (');
    show(t.npc.aback6, '_npc.aback6');
    text('), a place known for its strict discipline and demanding training. It marked a turning point in ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' life, setting ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' on a path of growth, resilience and mastery. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('The way of the fist keeps my mind and body sharp.');
      }
      text(' ');
      if (t.ran === 2) {
        text('Discipline was literary beaten into me at ');
        show(t.npc.aback6, '_npc.aback6');
        text(', but I carry it with pride.');
      }
      text(' ');
      if (t.ran === 3) {
        text('Every scar I bear is a lesson I earned in training.');
      }
      text(' ');
      if (t.ran === 4) {
        text('Strength means nothing without control; that’s what they taught me.');
      }
      text(' ');
      if (t.ran === 5) {
        text('I still hear my instructors correcting every flaw in my stance.');
      }
      text(' ');
      if (t.ran === 6) {
        text('They never accepted weakness. It was brutal, but oh, so rewarding.');
      }
      text(' ');
      if (t.ran === 7) {
        text('Even now, I train as if my old Master is watching me.');
      }
      text(' ');
      if (t.ran === 8) {
        text('Pain was part of the process; you either endured it or you left.');
      }
      text(' ');
      if (t.ran === 9) {
        text('The discipline I learned there never truly fades.');
      }
      text(' ');
      if (t.ran === 10) {
        text('It wasn’t just about fighting… It was about becoming something more.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 25) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    text(' possessed a powerful academic drive that ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(
      ' eventually could no longer ignore. That urge eventually took shape as a written work - a detailed book centered on ',
    );
    show(t.npc.aback6, '_npc.aback6');
    html('. <br><br>');
    if (t.npc.aback4 <= 5) {
      text('The book was unfortunately not well-received and ended up in the dusty basements of Whitehaven Academy. ');
    } else if (t.npc.aback4 <= 8) {
      text('The book never gained any fame, but still gave ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' important academic skills. ');
    } else if (t.npc.aback4 <= 12) {
      text('The research was ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' main benefit from this chapter in ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(
        ' life. The book never became popular, ending up in unvisited corners of bookstores and rarely used as reference at Whitehaven Academy. ',
      );
    } else if (t.npc.aback4 <= 16) {
      text(
        "While the book never reached the same fame as many other Neo-Ikaanian works, it's still used today as reference for students at Whitehaven Academy. ",
      );
    } else if (t.npc.aback4 <= 26) {
      text(
        'The book received generally positive reviews but failed to make it into the canon works of the Neo-Ikaanian scholarship. ',
      );
    } else if (t.npc.aback4 <= 36) {
      text('The book received positive reviews and is still often used as reference among Whitehaven students. ');
    } else if (t.npc.aback4 <= 99) {
      text(
        ' The book was met with widespread critical acclaim and has since become a cornerstone of Neo-Ikaanian literature within its field, widely regarded as a defining work on the subject it explores. ',
      );
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback2 === 26) {
    text(' Several years ago, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' somehow became involved with a religious community that took ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(
      ' beliefs to a new level, living under austere conditions, performing rites and masses several hours each day. ',
    );
  }
  text(' ');
  if (t.npc.aback2 === 27) {
    text(' In ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' late teens, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' became involved with a devout Christian community (');
    show(t.npc.aback6, '_npc.aback6');
    text(') that took a strong role in shaping ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' beliefs and daily life.  ');
  }
  text(' ');
  if (t.npc.aback2 === 28) {
    text(' ');
    if (t.npc.aback4 <= 5) {
      t.mage = 14;
      text(' ');
    } else if (t.npc.aback4 <= 8) {
      t.mage = 15;
      text(' ');
    } else if (t.npc.aback4 <= 12) {
      t.mage = 16;
      text(' ');
    } else if (t.npc.aback4 <= 24) {
      t.mage = 16;
      text(' ');
    } else if (t.npc.aback4 <= 34) {
      t.mage = 17;
      text(' ');
    } else if (t.npc.aback4 <= 99) {
      t.mage = 17;
      text(' ');
    }
    text(' ');
    if (t.npc.aback >= 19) {
      text(' In search of an adventure far away from her secure background, ');
    }
    show(t.npc.girlname, '_npc.girlname');
    text(' made the decision to enlist in the military when ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' was only ');
    show(t.mage, '_mage');
    text(' years old. Despite ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' youth, ');
    if (t.npc.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' approached the commitment with an unexpected seriousness and it shaped both ');
    if (t.npc.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' body and spirit.  ');
  }
  text(' ');
  if (t.npc.aback2 === 29) {
    text(' ');
    show(t.npc.girlname, '_npc.girlname');
    text(' survived a historical disaster that left ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(' permanently marked by the experience, shaping both ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    html(' mental health and outlook in ways that would never fully fade. <br><br><strong>Incident:</strong> ');
    show(t.npc.aback6, '_npc.aback6');
    text('. ');
  }
  text(' ');
  if (t.npc.aback2 === 30) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'tricked a young dengi';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'ran away in the night';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'killed dengi guard and ran away';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'dengi holdout was attacked by other raiders';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'dengi holdout was attacked by Hakusan samurais';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'made a dengi friend who freed' + ' ' + t.girlname;
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'escaped when whole dengi tribe was drunk';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'ran away during storm';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'dengi holdout was taken out by beryll warriors';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'dengi holdout was taken out by Ikaanian warlord';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'dengis abandoned slaves for unknown reasons';
      text(' ');
    } else {
      text(' ');
      t.reason = 'dengi holdout was attacked by feral charucks';
      text(' ');
    }
    text(' Some years ago, while on an expedition outside Ikaanos, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' was captured by a group of Dengis and had to endure several relentless months as a gritter slave. ');
    if (t.sex === 0) {
      text(
        'Apart from simple domestic chores, she was also used as a breeder, although fortunate enough to never produce any offspring. ',
      );
    } else {
      text(
        ' He was forced to construct fortresses, haul heavy loads and fight other men in the crude arena bouts that many Dengis enjoy.',
      );
    }
    html('<br><br> Eventually, ');
    show(t.npc.girlname, '_npc.girlname');
    text(' was able to return to the safety of human civilization (');
    show(t.reason, '_reason');
    html('). <br><br><strong>Slave to:</strong> ');
    show(t.npc.aback6, '_npc.aback6');
    text('. ');
  }
  text('   ');
  if (t.npc.aback4 >= 1 || t.npc.aback4 === -1 || t.npc.aback4 === -2 || t.npc.aback4 <= -66) {
    html('<br><br>');
    if (t.npc.aback4 !== -2 && t.npc.aback4 >= -65) {
      html('<strong>REASON FOR ENSLAVEMENT</strong><br>');
    }
    text(' ');
    if (t.npc.aback4 === -2 || t.npc.aback <= -66) {
      html(' <strong>LIFE BEFORE GETTING CAPTURED</strong><br>');
      if (t.npc.aback === -20 && t.npc.sex === 1) {
        text(' In accordance with the traditions of the Oracle, ');
        show(t.girlname, '_girlname');
        text(' is bound to silence regarding ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' life in service to the Great Sage. It is Kindan no Kotoba – the Forbidden Words, bound by sacred prohibition. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I am not permitted to speak of what I have seen under the Oracle’s service.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Those memories are sealed by oath. I cannot share them.');
          }
          text(' ');
          if (t.ran === 3) {
            text("The Great One's rules forbid me from speaking of my time under her dominion.");
          }
          text(' ');
          if (t.ran === 4) {
            text('Even if I wished to answer, I would not be able to break the Oracle’s silence.');
          }
          text(' ');
          if (t.ran === 5) {
            text('My past under the Oracle is not mine to speak of.');
          }
          text(' ');
          if (t.ran === 6) {
            text('There are things I carry that cannot be spoken aloud.');
          }
          text(' ');
          if (t.ran === 7) {
            text('I still serve the Oracle, and that service requires silence.');
          }
          text(' ');
          if (t.ran === 8) {
            text('To speak of it would be to dishonor the Oracle’s will.');
          }
          text(' ');
          if (t.ran === 9) {
            text('Ask instead what I can do now, not what I have been.');
          }
          text(' ');
          if (t.ran >= 10) {
            text('The Oracle took my words as much as my freedom. I remain bound by that oath.');
          }
          text(' ');
        });
        text(' ');
        t.blockmalered = true;
        text(' ');
      }
      text('  ');
      if (t.npc.aback4 === -75) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          ' knew very little of the world outside the swamps – the light-creating demon to the east, Ikaanos, hovered like a cloud above the horizon, a place filled with remarkable stories that he only really got to know after ending up in your household. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'This place, where I live now, where rumored to be the home of sorcerers and star-travelling robots. Now I have knowledge so was not only the case.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('I miss the quiet.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I miss the sound of insects, the darkness, the warmth from the fires.');
          }
          text(' ');
          if (t.ran === 4) {
            text('When I am done here, I hope I have permission to return.');
          }
          text(' ');
          if (t.ran === 5) {
            text('I am my people.');
          }
          text(' ');
          if (t.ran === 6) {
            text('One day I will return to my home.');
          }
          text(' ');
          if (t.ran === 7) {
            text('I miss the warmth of our fires.');
          }
          text(' ');
          if (t.ran === 8) {
            text('The tribe is still in my heart.');
          }
          text(' ');
          if (t.ran >= 9) {
            text("Collectin' good, making offspring, drinking dekna. That was my life.");
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
      if (t.npc.aback4 === -74) {
        html(
          " For the past five years or so, after Roman's Crew were destroyed in The Border Wars, Roderick has roamed the streets of Westside and Redhaven, taking on small jobs here and there. <br>" +
            '<br>' +
            ' His hatred for street urchins gave him the name "The Redhaven Butcher", and he\'s rumored to have attacked at least half-a-dozen kids in the lower Ikaanian area.  <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(" <em>Those fucking urchins. They're like vermin…</em> ");
      }
      text('  ');
      if (t.npc.aback4 === -73) {
        text(' In 2487, ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' fell in with another outcast named James, and together they drifted into a life of petty banditry, surviving on the fringes of society where trust was scarce and every day was a gamble. <br>' +
            '<br>' +
            ' Later, they found a third ally in Kate Veeron, who excelled in skills that complemented their own, making the trio far more capable, and dangerous, than they had ever been alone. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>Man… When Kate came along, we became a real team. Too bad she was… so distant.</em> ');
      }
      text('  ');
      if (t.npc.aback4 === -72) {
        text(' In 2487, ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' fell in with another outcast named Tom, and together they drifted into a life of petty banditry, surviving on the fringes of society where trust was scarce and every day was a gamble. <br>' +
            '<br>' +
            ' Later, they found a third ally in Kate Veeron, who excelled in skills that complemented their own, making the trio far more capable, and dangerous, than they had ever been alone. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'I know Tom had a thing for Kate, but he never dared to make a move. We had a sort of equilibrium that made things work well between us.</em>' +
            ' ',
        );
      }
      text('  ');
      if (t.npc.aback4 === -71) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' assumed the title of "King of the Swamps" a few years before you took out his people, granting him sole control over the tribe’s sex slaves, food and treasure. His rule was defined by fear, unpredictable whims, and a string of ruthless, often erratic decisions. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>I am still king and my tribe awaits my return.</em> ');
      }
      text('  ');
      if (t.npc.aback4 === -70) {
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' roamed Ikaanos and the outskirts for many years, together with the other members of the Urban Titans. They amassed substantial wealth doing dangerous missions, hunting high-tier bounties and extorting the lower masses, offering safety through "protection money". <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>We were the kings of Ikaanos…</em> ');
      }
      text('  ');
      if (t.npc.aback4 === -69) {
        html(
          " The last years of Anders' life can be summarized by pussy, booze, drugs and gunfights; the classic life of a raider. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(" <em>If all that can be provided, I'm willing to forgive you.</em> ");
      }
      text('  ');
      if (t.npc.aback4 === -68) {
        html(
          " Gero Falkenstein and Gero Jr. had been on Skyguard's radar for years before they were taken out by you, which ended a long period of paranoia and fear of getting hauled off to the mines – a fate worse than death. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>Ending up here is actually a relief.</em> ');
      }
      text('  ');
      if (t.npc.aback4 === -66) {
        html(
          ' The Felton brothers certainly lived an eventful life, their days rarely bound by routine, often stretching long past midnight dealing with trade caravans and shady middlemen that came and went from the distillery. <br>' +
            '<br>' +
            " What began as a simple family business back in the 2440s slowly grew into something far more unpredictable – and dangerous. The brothers took on their father's trade and expanded their reach, experimenting with stronger blends, rare ingredients and riskier deals.  ",
        );
      }
      text('  ');
      if (t.npc.aback4 >= -65 && t.blockmalered === undefined) {
        text('  ');
        if (t.npc.aback9 === 1) {
          text(' Bound by an old debt, whether owed in dollars or in a favor that could never be repaid, ');
          show(t.npc.girlname, '_npc.girlname');
          html(' ended up joining the band of misfits you would eventually bring down. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('I know, it was stupid. And I KNEW it would end with me dead or in chains sooner or later.');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "When a gang marks you, when you have their cross-eye on your back, you don't get many choices. I picked the one that kept me alive the longest.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('Debt like that doesn’t just disappear. You either pay it… or you become it.');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "It started with a few dollars I couldn't repay. Then came the threats. After that… I didn’t really have a say anymore. I joined them. And somehow came to enjoy that life.",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text('I told myself it was temporary. One job, then another… and suddenly I was one of them.');
            }
            text(' ');
            if (t.ran === 6) {
              text(
                "You ever feel the noose tightening before it's even around your neck? That’s what it was like. Joining them just delayed the drop. Now I'm here, at the bottom of the gallows.",
              );
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'Call it survival, call it cowardice - I did what I had to, man. They owned my debt, and for a time, they owned me. Eventually, I came to enjoy the lifestyle.',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text('I didn’t join for loyalty or glory. I joined because the alternative was a knife in the dark.');
            }
            text(' ');
            if (t.ran >= 9) {
              text("I don't want to talk about it. My life is too much of a mess already.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 2) {
          text(' After years of misfortune and poor choices, ');
          show(t.npc.girlname, '_npc.girlname');
          text(' found ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(' with nowhere else to turn. ');
          if (t.npc.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          html(
            ' eventually came into the company of a notorious gang, drawn by the promise of money and glory. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Booze, drugs… ');
              if (t.sex === 1) {
                text('Pussy.');
              }
              text(
                " I had it all. I don't say I'm proud about the way I choose to live, but I had damn fun while doing it.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('A childish dream, perhaps, but yeah, I sought glory. We… I wanted to become a great ');
              if (t.sex === 0) {
                text('warrioress');
              } else {
                text('warlord');
              }
              text(", with minions and slaves at my feet. Now I ended up as a slave instead. Life's funny sometimes.");
            }
            text(' ');
            if (t.ran === 3) {
              text("I couldn't say no to the boons. Drugs, booze, parties. ");
              if (t.sex === 1) {
                text('Endless amounts of pussy.');
              }
              text(' It was wild. And I enjoyed it.');
            }
            text(' ');
            if (t.ran === 3) {
              text('I couldn’t resist the boons: drugs, booze, wild nights that never ended. ');
              if (t.sex === 1) {
                text('And a never-ending flow of young pussy.');
              }
              text(
                ' It was intoxicating, the thrill of doing everything forbidden. I loved every chaotic minute, even if it brought me here.',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'I ran with fire in my heart and nothing to lose. Theft, fights, debts… the world was mine to defy. Looking back, it was reckless, but at the time, it felt like freedom. And, yes… I had fun, in our own destructive way.',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                'I sought excitement. And glory. Dangerous games, forbidden pleasures moments that made my pulse race. ',
              );
            }
            text(' ');
            if (t.ran === 6) {
              text(
                'Every day was a gamble. Yeah… I chased highs, thrills and a sense of belonging with my crew, when I had one. I got lost in the chaos… and for a moment, I forgot the world outside, until reality caught up with me. Now here I am. Paying my debt.',
              );
            }
            text(' ');
            if (t.ran === 7) {
              text(
                "I thought I was untouchable. Nights spent partyin', schemes and secrets swirling around me. Oh yeah, it was WILD. I believed I could outrun everything. ",
              );
            }
            text(' ');
            if (t.ran === 8) {
              text('I pushed every limit in search of glory. Parties, substances, power plays');
              if (t.sex === 1) {
                text(', pussy');
              }
              text(
                '. I wanted to taste it all. Looking back, it was foolish and dangerous, but I fucking enjoyed every moment.',
              );
            }
            text(' ');
            if (t.ran >= 9) {
              text('Chaos was my closest friend. There was nothing else in my life… before you took us out.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 3) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(' either enlisted or took part in a military campaign before choosing the life ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' of a roaming warrior. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          html(' wanted more action, more thrills, and decided to continue the path of war as a freelancer. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("Everything is about war. It's always present, shaping humanity's fate.");
            }
            text(' ');
            if (t.ran === 2) {
              text("I was never fit for anything else but fighting. It's who I am.");
            }
            text(' ');
            if (t.ran === 3) {
              text("That's just who I am.");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Well… Things turned out the way they did. Can't change that. I am now at your service. You know my skills.",
              );
            }
            text(' ');
            if (t.ran >= 5) {
              text("That's me. Can't change anything, really.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 4) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(' hates authority, either out of revenge or due to solid anarchistic beliefs. Those beliefs led ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          html(' to a life of constant violence. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I did what I wanted to do. That's how it should be.");
            }
            text(' ');
            if (t.ran === 2) {
              text("There's no such thing as family. Everyone is alone, fighting for themselves.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Laws are just words on a paper. It's nothing real.");
            }
            text(' ');
            if (t.ran === 4) {
              text("The only true law is that of a knife's edge, or at the end of a gun barrel. ");
            }
            text(' ');
            if (t.ran === 5) {
              text('Might is the only true law.');
            }
            text(' ');
            if (t.ran === 6) {
              text('I write my own laws.');
            }
            text(' ');
            if (t.ran === 7) {
              text('I have nothing more to say in the matter.');
            }
            text(' ');
            if (t.ran === 8) {
              text('The Republic can never win over me. I do what I feel is right.');
            }
            text(' ');
            if (t.ran >= 9) {
              text("It's all going to hell anyway.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 5) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(' lives by a creed that has guided ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(
            " every step for the past years: fighting is sacred – it's not merely a necessity, but a <em>" +
              'right</em>' +
              ' granted to every man and woman. To deny someone the chance to prove their strength and claim wealth and power is in ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' eyes the greatest injustice of all. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('I have proven myself and stand by this creed.');
            }
            text(' ');
            if (t.ran === 2) {
              text('It is in our human nature. Why resist it?');
            }
            text(' ');
            if (t.ran === 3) {
              text('Laws and order… They always fail. Just look at the history of our race.');
            }
            text(' ');
            if (t.ran === 4) {
              text('War is as natural as eating. Why deny it?');
            }
            text(' ');
            if (t.ran === 5) {
              text("Defiling, harassing, ruining… Those words carry such negativity. They don't have to.");
            }
            text(' ');
            if (t.ran === 6) {
              text('Our race has waged wars for 20,000 years. It never stops, and it never should stop.');
            }
            text(' ');
            if (t.ran === 7) {
              text('It is in our very nature. Why deny something that is so natural?');
            }
            text(' ');
            if (t.ran === 8) {
              text('War never stops. I never stop.');
            }
            text(' ');
            if (t.ran >= 9) {
              text('War is a sacred thing.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 6) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          html(
            ' is an obsessive collector of relics, merchandise and other valuable stuff. An obsession that eventually led to a very dangerous and violent lifestyle.  <br>' +
              '<br><strong>Main obsession:</strong> ',
          );
          show(t.npc.aback7, '_npc.aback7');
          html('. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I like to hoard. Couldn't get the stuff any other way.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "You ever hold something ancient and really, really precious in your hands? Makes you feel like you matter. I'd do anything for that feeling.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("Markets are for fools. I take what I want, straight from those who don't deserve it.");
            }
            text(' ');
            if (t.ran === 4) {
              text("It started small… a trinket here, a relic there. Now? I can't stop. Don't want to.");
            }
            text(' ');
            if (t.ran === 5) {
              text('Every piece has a story. I just make sure it ends with me.');
            }
            text(' ');
            if (t.ran === 6) {
              text('Some people collect memories. I collect things.');
            }
            text(' ');
            if (t.ran === 7) {
              text('Soo… Got anything interesting in that basement of yours?');
            }
            text(' ');
            if (t.ran === 8) {
              text('(Laughs) Once you’ve tasted the thrill of finding something rare… you stop caring how you get it.');
            }
            text(' ');
            if (t.ran >= 9) {
              text(
                "It's not about the thing itself. It's about ownership. Holding something no one else can… that's power.",
              );
            }
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 7) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(" had no other option than to take the raider's path after being wrongfully accused of a crime ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' claims ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          html(' never committed.  <br><br><strong>Accusation:</strong> ');
          show(t.npc.aback7, '_npc.aback7');
          html('. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('What should I do? Starve to death?');
            }
            text(' ');
            if (t.ran === 2) {
              text('I saw no other way…');
            }
            text(' ');
            if (t.ran === 3) {
              text('That hate I had, against the state, drove me to that life.');
            }
            text(' ');
            if (t.ran === 4) {
              text("Please, I don't want to talk about it.");
            }
            text(' ');
            if (t.ran === 5) {
              text("There's no balance is life. No justice.");
            }
            text(' ');
            if (t.ran === 6) {
              text('I spit in the face of justice.');
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'There was so much rage inside me. So much hate. I had to stay alive, always on the run. And all that hate eventually changed me. Killing another person felt like crushing an insect underneath my boot. I just shrugged it off.',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text('What can I say? Justice was never my friend.');
            }
            text(' ');
            if (t.ran >= 9) {
              text('Well, my old life is over. Here I am, paying the price.');
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
        if (t.npc.aback9 === 8) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          html(
            ' spent the last few years slipping deeper into a violent way of life, driven by an unhealthy addiction to conflict. What began as necessity has long since turned into something far more dangerous - almost a craving. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("It started as survival. Now? I don't feel right without a fight.");
            }
            text(' ');
            if (t.ran === 2) {
              text("You ever feel your heart pound before a clash? That's the only time I feel alive.");
            }
            text(' ');
            if (t.ran === 3) {
              text("I told myself I'd stop. Funny thing is… I never really wanted to.");
            }
            text(' ');
            if (t.ran === 4) {
              text('Peace is boring. Quietness makes my skin crawl.');
            }
            text(' ');
            if (t.ran === 5) {
              text("Bullets flying over your head, the sound of steel clashing against steel… It's better than sex.");
            }
            text(' ');
            if (t.ran === 6) {
              text("It's like a drug. And I call myself a true addict.");
            }
            text(' ');
            if (t.ran === 7) {
              text("Every scar reminds me I'm still here, ready for the next rush.");
            }
            text(' ');
            if (t.ran === 8) {
              text('I don’t pick fights anymore. (Laughs) I just… stop avoiding them.');
            }
            text(' ');
            if (t.ran >= 9) {
              text('Call it addiction if you want. I call it knowing what I am.');
            }
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 9) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(' can’t quite explain what drew ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' into a life of violence — somehow, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          html(' just drifted into it, step by step, until there was no turning back. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I didn't choose this life. It just… kept choosing me.");
            }
            text(' ');
            if (t.ran === 2) {
              text('One bad turn after another. You stop noticing when it becomes who you are.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Can't point to a moment it began. I just know I never walked away from it once it started.");
            }
            text(' ');
            if (t.ran === 4) {
              text("I really don't want to talk about it.");
            }
            text(' ');
            if (t.ran === 5) {
              text('At first, I thought it was temporary.');
            }
            text(' ');
            if (t.ran === 6) {
              text('Funny thing… I barely remember what or who I was before all this began.');
            }
            text(' ');
            if (t.ran === 7) {
              text("It wasn't a decision. It was more like a slow fall that never stopped.");
            }
            text(' ');
            if (t.ran === 8) {
              text("I guess it's just how life works out for some people.");
            }
            text(' ');
            if (t.ran >= 9) {
              text('Does it matter how it started? This is what I am now.');
            }
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 10) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(' was drawn into a life of violence long before ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' fully understood it. From a young age, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(
            " was guided, pressured or manipulated into fighting, learning quickly that aggression and ruthlessness were necessary to get by in Ikaanos. It wasn't inheritance or circumstance alone, but something shaped ",
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' into what ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          html(' is today. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('People showed me early what it takes to survive. ');
            }
            text(' ');
            if (t.ran === 2) {
              text('I didn’t choose this path. I was… guided onto it before I even knew better. ');
            }
            text(' ');
            if (t.ran === 3) {
              text('Somebody always wanted me strong and ruthless. I just grew into it. ');
            }
            text(' ');
            if (t.ran === 4) {
              text("I really don't want to talk about it.");
            }
            text(' ');
            if (t.ran === 5) {
              text('I never questioned it. ');
            }
            text(' ');
            if (t.ran === 6) {
              text('My old life feels so distant. Like an old dream I barely remember. ');
            }
            text(' ');
            if (t.ran === 7) {
              text('I was shaped to fight, though no one ever asked if I wanted to. ');
            }
            text(' ');
            if (t.ran === 8) {
              text('It wasn’t a choice at the time…');
            }
            text(' ');
            if (t.ran >= 9) {
              text('I was molded before I understood what it meant. Now it’s just who I am. ');
            }
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 === 11) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          text(' never wanted a life of violence  - ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(
            ' had other dreams and other interests, whether it was study, crafting, medicine or simply surviving. But fear became a teacher: threats, intimidation or looming danger left ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          html(' little choice.  <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('I didn’t want this.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Fear leaves little choice. You do what you must, or you don’t survive. Right?');
            }
            text(' ');
            if (t.ran === 3) {
              text('I never picked a sword over a book… ');
            }
            text(' ');
            if (t.ran === 4) {
              text("I had plans once. But plans don't matter when someone's always ready to kill you. ");
            }
            text(' ');
            if (t.ran === 5) {
              text('I learned fast that if you hesitate, someone else will decide for you. ');
            }
            text(' ');
            if (t.ran === 6) {
              text('I never liked this life. I just couldn’t walk away from it. ');
            }
            text(' ');
            if (t.ran === 7) {
              text('They scared me into it. Fight or be destroyed. ');
            }
            text(' ');
            if (t.ran === 8) {
              text('My interests were elsewhere… I never choose this life. ');
            }
            text(' ');
            if (t.ran >= 9) {
              text('I didn’t choose this path. You gotta believe me.');
            }
          });
          text(' ');
        }
        text(' ');
        if (t.npc.aback9 >= 12) {
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          html(
            ' was always clever and capable, with talents that could have led to a different life – academics, crafting, medicine and other professions. But <em>' +
              "those abilities</em> didn’t go unnoticed. Others, who'd chosen a more violent path, saw value in ",
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' skills, and fear or circumstance steered ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' toward a life far away from the humble setting of the academy. ');
          show(t.girlnames, '_girlnames');
          text(' intelligence and expertise became tools for plunder instead of passion. ');
          if (t.npc.aback2 === 12) {
            html('<br><br> All this happened before ');
            show(t.npc.girlname, '_npc.girlname');
            text(' took a hit to the head. After that incident, ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(
              ' found the world sharper, louder and more intense — reasoning and careful planning mostly giving way to instinct and sudden violence.  ',
            );
          }
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('I had other plans… but someone realized my skills could be used for more than study. ');
            }
            text(' ');
            if (t.ran === 2) {
              text('Brains and hands can earn you a quiet life… or a place among "bad people". Guess which I got. ');
            }
            text(' ');
            if (t.ran === 3) {
              text('I didn’t pick this. I just had skills that others wanted. ');
            }
            text(' ');
            if (t.ran === 4) {
              text('I could build, fix and plan… back then, I used those talents for chaos. ');
            }
            text(' ');
            if (t.ran === 5) {
              text('They saw my sharp mind and my skillful hands… It lead me into a life of chaos. ');
            }
            text(' ');
            if (t.ran === 6) {
              text('I wanted to craft and learn in peace. Look where it got me. ');
            }
            text(' ');
            if (t.ran === 7) {
              text('It’s funny how everything turned out.');
            }
            text(' ');
            if (t.ran === 8) {
              text('I thought I was smart enough to avoid trouble. ');
            }
            text(' ');
            if (t.ran >= 9) {
              text('I was a necessity.');
            }
          });
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('   ');
    if (t.npc.aback4 === -1) {
      html(' <strong>Asset forfeit. Involvement with insurgents.</strong> ');
      show(t.girlnames, '_girlnames');
      html(
        " entire family was enslaved after being accused of aiding the Bianchi rebellion, a charge that carried merciless consequences. Whether the accusations were true didn't matter – once their family name was tied to the uprising, their fate was sealed. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          ' I never saw anything… My mother and father were not the kind that mingled with rebels. They kept to themselves, to their work and to their duties. <br>' +
          '<br>' +
          " I… suspect the accusations were born out of jealousy. My father's success, our family's standing - it drew attention. The wrong kind of attention. Someone probably wanted to take over his position. </em>" +
          ' ',
      );
    }
    text(' ');
    if (t.npc.aback4 === 1) {
      text(' ');
      if (t.npc.aback3 <= 1) {
        t.what = 'killing a Skyguard captain';
        text(' ');
      } else if (t.npc.aback3 === 2) {
        t.what = 'killing a Skyguard general';
        text(' ');
      } else if (t.npc.aback3 === 3) {
        t.what = 'taking out a Skyguard patrol';
        text(' ');
      } else if (t.npc.aback3 === 4) {
        t.what = 'assaulting a militia fortress';
        text(' ');
      } else if (t.npc.aback3 === 5) {
        t.what = 'attacking an IC trade caravan';
        text(' ');
      } else if (t.npc.aback3 === 6) {
        t.what = 'attacking a weapon depot';
        text(' ');
      } else if (t.npc.aback3 === 7) {
        t.what = 'attacking and killing a Skyguard captain';
        text(' ');
      } else if (t.npc.aback3 === 8) {
        t.what = 'attacking a Skyguard patrol';
        text(' ');
      } else if (t.npc.aback3 === 9) {
        t.what = 'attempting to free a group of other rebels from a prison facility';
        text(' ');
      } else if (t.npc.aback3 === 10) {
        t.what = 'attacking a prison facility';
        text(' ');
      } else if (t.npc.aback3 >= 11) {
        t.what = 'trying to attack a weapon transport';
        text(' ');
      }
      html(' <strong>Rebel activity.</strong> A couple of years ago, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' decided to join the rebel forces (');
      show(t.npc.aback7, '_npc.aback7');
      text(') – a decision that proved catastrophic; ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' was caught after ');
      show(t.what, '_what');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 2) {
      html(' <strong>Member of an illegal cult.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' struggles to put into words what drew ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' into the shadowed ranks of "');
      show(t.npc.aback7, '_npc.aback7');
      html(
        '", a secretive and violent sect notorious for its ruthless devotion and willingness to perform unspeakable things such as human sacrifices and depraved sex acts. <br>' +
          '<br>' +
          ' Maybe it was the promise of forbidden knowledge, or a spiritual void that only the cult could fill. Whatever the reason, ',
      );
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' found ');
      if (t.npc.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      html(
        ' entangled in rituals that blurred the line between devotion and horror, leaving scars that were as much of the soul as of the flesh. <br>' +
          '<br> Upon entering your household, ',
      );
      show(t.npc.girlname, '_npc.girlname');
      text(' swore that ');
      if (t.npc.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      text(' now faithless. You are not truly sure that is the case, however.  ');
    }
    text(' ');
    if (t.npc.aback4 === 3) {
      html(' <strong>Member of a forbidden military cult.</strong>  ');
      if (t.npc.aback9 <= 9) {
        text(' A few years ago, ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' became ensnared by a secretive religious military order, a cult that wielded its devout followers as an illicit "sword" against those it deemed "enemies of faith". Its rituals were brutal, its discipline unyielding and its missions often crossed the line into lawlessness. <br>' +
            '<br>',
        );
        if (t.npc.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' endured grueling physical trials, long marches and relentless combat drills as the cult shaped ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' into a warrior of faith. By the time ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' became a full member, ');
        show(t.npc.girlname, '_npc.girlname');
        text(" was no longer just an individual, but a living instrument of the cult's dark purpose. ");
        if (t.npc.aback === 41) {
          text('They had turned the former ');
          if (t.sex === 0) {
            text('princess');
          } else {
            text('prince');
          }
          text(' into an unimaginably powerful asset.');
        }
        text(' ');
      } else {
        text('  A couple of years ago, ');
        show(t.girlname, '_girlname');
        html(
          ' became involved with the Brotherhood of Ryzaan – a powerful offshoot of The Cult of The Elder, its members numbering close to seventy-five thousand worshippers. <br>' +
            '<br>',
        );
        if (t.sex === 0) {
          text(
            'She took the sisterly thread of Vanaar with pride, focusing mostly on growing crops, guarding outposts and performing theatre shows out on the streets of Ikaanos. ',
          );
        } else {
          text("After clothing himself with Vanaar's thread, ");
          show(t.girlname, '_girlname');
          text(
            " became a member of the brotherhood's military branch, focusing on guarding settlements, attacking enemies and protecting the many theatrical street shows the brotherhood is known for.",
          );
        }
        html(
          '<br><br>' +
            " Being a member of Ryzaan, regardless of sex, also meant enduring a relentless regimen of daily workouts, combat drills and long hours spent tending properties. Physical strength and endurance were cultivated alongside discipline and zealous religious belief, each task reinforcing the order's main principle; that the body and Raana's soil are bound together, physically and spiritually. <br>" +
            '<br><strong>Reason for enslavement:</strong> ',
        );
        show(t.npc.aback7, '_npc.aback7');
        html('. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran <= 3) {
            if (t.npc.traitrel === 6) {
              text('My brothers and sisters are still out there, preaching the right path.');
            } else {
              text('I was lost… Now I know the truth.');
            }
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "The Brotherhood has grown remarkably for the past two decades. They'll soon become as powerful as The Church of The Two Moons.",
            );
          }
          text(' ');
          if (t.ran >= 5) {
            text(
              "Earth is a hoax. We've always lived here, descendants from a great race of empire builders that once reached across Raana. It's all there, the evidence, the signs.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 4) {
      html(' <strong>Member of a state enemy cult.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' somehow associated with a sect that has been declared an enemy of the state (');
      show(t.npc.aback7, '_npc.aback7');
      text('), which eventually led to ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' imprisonment. <br><br>');
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(
        ' involvement is officially no longer active but the effects of joining the ranks of a secretive order still remain to some degree.  ',
      );
    }
    text(' ');
    if (t.npc.aback4 === 5) {
      html(' <strong>Prisoner of war.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        " decided to join The Grand Army of New Eden after the Border Wars broke out, believing that the Ikaanian Republic's imperialism was an act of evil. Unfortunately, ",
      );
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' was eventually caught and sentenced to a life-time of slavery for ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' actions. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            'I… I just felt I had to pick a side. The Chancellor had no right to take the lands of the people of the north.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text('The war was fundamentally wrong. In every possible way.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "I wasn't wrong. And regardless of my fate, I'm happy the army of the free people were able to withstand the onslaught of The Republic. ",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('The Republic is evil to its very core.');
        }
        text(' ');
        if (t.ran === 5) {
          text('The Republic is rotten to its core.');
        }
        text(' ');
        if (t.ran === 6) {
          text("I'm not sad about what happened. In fact, I am proud. The war was fundamentally wrong.");
        }
        text(' ');
        if (t.ran === 7) {
          text(
            "HA. And the IC republic failed miserably. Didn't matter they hammered us with artillery 24-7. We were able to push them back. ",
          );
        }
        text(' ');
        if (t.ran === 8) {
          text("It is one thing I am really proud about. I'd do it again in a heartbeat.");
        }
        text(' ');
        if (t.ran >= 9) {
          text(
            'I still say we won the war. A handful of brave fighters withstood the onslaught of the republic. They are nothing but orcs.',
          );
        }
        text(' ');
      });
      text('   ');
    }
    text(' ');
    if (t.npc.aback4 === 6) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'older brother';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'older sister';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'watching over younger brother';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'tricked into joining';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'naiveness';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'read a very convincing recruitment poster';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'border wars';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'joined with a friend';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'joined because of a friend';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'was convinced by very charismatic man';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'chased after love interest';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'persuaded by uncle';
        text(' ');
      }
      text(' ');
      if (t.npc.aback3 <= 1) {
        text(' ');
        t.why = 'killing first wave civilians';
        text(' ');
      } else if (t.npc.aback3 === 2) {
        t.why = 'killing first wave children';
        text(' ');
      } else if (t.npc.aback3 === 3) {
        t.why = 'attacking a peaceful cult';
        text(' ');
      } else if (t.npc.aback3 === 4) {
        t.why = 'attacking a civilian caravan';
        text(' ');
      } else if (t.npc.aback3 === 5) {
        t.why = 'defiling a temple';
        text(' ');
      } else if (t.npc.aback3 === 6) {
        t.why = 'burning down a village';
        text(' ');
      } else if (t.npc.aback3 === 7) {
        t.why = 'executing prisoners of war';
        text(' ');
      } else if (t.npc.aback3 === 8) {
        t.why = 'attacking an urchin gang';
        text(' ');
      } else if (t.npc.aback3 === 9) {
        t.why = 'attacking female raiders';
        text(' ');
      } else if (t.npc.aback3 === 10) {
        t.why = 'taking out an orphanage';
        text(' ');
      } else if (t.npc.aback3 >= 11) {
        t.why = 'battle nervousness';
        text(' ');
      }
      html(' <strong>Mutiny</strong>. For some reason (');
      show(t.reason, '_reason');
      text('), ');
      show(t.npc.girlname, '_npc.girlname');
      text(' joined up with the Skyguard militia. After training with them for a couple of months, ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' was sent out on a mission that proved too much (');
      show(t.why, '_why');
      text(') so ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' decided to disobey orders and run away from ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' squad.  <br><br>');
      show(t.npc.girlname, '_npc.girlname');
      text(' was captured and swiftly brought before a field court-martial, where ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' received a sentence condemning ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to a lifetime of slavery. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('The Captain never liked me anyway. One "mistake" and I was set for the block.');
        }
        text(' ');
        if (t.ran === 2) {
          text('I still believe I did the right thing.');
        }
        text(' ');
        if (t.ran === 3) {
          text('What can I say? Mistakes, mistakes… You learn from them.');
        }
        text(' ');
        if (t.ran === 4) {
          text("I don't want to talk about it.");
        }
        text(' ');
        if (t.ran === 5) {
          text("I still believe they were too hard. What should I've done?");
        }
        text(' ');
        if (t.ran === 6) {
          text('You live and you learn.');
        }
        text(' ');
        if (t.ran === 7) {
          text('I never liked my comrades anyway.');
        }
        text(' ');
        if (t.ran >= 8) {
          text("I just couldn't do it.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 7) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'due to personal matters';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'followed an older brother';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'followed a close friend';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'in order to accumulate wealth';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'naiveness';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'searching for a great adventure';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'in the search of an adventure';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'joined together with a friend';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'was convinced by brother';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'was interested in military history';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'chased a naïve dream';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'persuaded by close friend';
        text(' ');
      }
      text(' ');
      if (t.npc.aback3 <= 1) {
        text(' ');
        t.why = 'played with a grenade that killed other military personnel';
        text(' ');
      } else if (t.npc.aback3 === 2) {
        t.why = 'accidentally killed a high-ranking officer';
        text(' ');
      } else if (t.npc.aback3 === 3) {
        t.why = 'accidentally shot and killed a high imperial envoy, thinking he was the enemy';
        text(' ');
      } else if (t.npc.aback3 === 4) {
        t.why = 'accidentally killed an officer while intoxicated';
        text(' ');
      } else if (t.npc.aback3 === 5) {
        t.why = 'ignored direct orders and led a reckless charge that got fellow soldiers killed';
        text(' ');
      } else if (t.npc.aback3 === 6) {
        t.why = 'fell asleep while on watch, allowing an enemy raid that ended in deaths';
        text(' ');
      } else if (t.npc.aback3 === 7) {
        t.why = 'set fire to supplies while intoxicated, leading to deaths in the ensuing chaos';
        text(' ');
      } else if (t.npc.aback3 === 8) {
        t.why = 'failed to secure a weapon cache, which later exploded and killed personnel';
        text(' ');
      } else if (t.npc.aback3 === 9) {
        t.why = 'failed to secure a perimeter, allowing enemies to infiltrate and kill officers';
        text(' ');
      } else if (t.npc.aback3 === 10) {
        t.why = 'involvement with a theft ring that stole and sold military equipment';
        text(' ');
      } else if (t.npc.aback3 >= 11) {
        t.why = 'accidentally spread false intel that led troops into a deadly ambush';
        text(' ');
      }
      html(' <strong>Severe military recklessness.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' chose to enlist in the military ranks of the Ikaanian Republic (');
      show(t.reason, '_reason');
      text('). Unfortunately, ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' became involved in a grave incident that led to ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' being sentenced to a lifetime of slavery. <br><br><strong>Incident:</strong> ');
      show(t.why, '_why');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 8) {
      text(' Later in her life, ');
      show(t.npc.girlname, '_npc.girlname');
      html(' somehow became involved in a <strong>bootlegging operation</strong>, running with "');
      show(t.npc.aback7, '_npc.aback7');
      text('". This episode taught ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' a thing or two about running a business. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I miss those days. We had a lot of fun.');
        }
        text(' ');
        if (t.ran === 2) {
          text('It was hard trying to stay sober.');
        }
        text(' ');
        if (t.ran === 3) {
          text('We made the finest whiskey in all of Ikaanos. Too bad some idiot had to rat us out.');
        }
        text(' ');
        if (t.ran === 4) {
          text("If it wasn't for that explosion, I'd still be running.");
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "I wasn't involved in the production very much, but I took a big part in the distribution. Probably why I got caught.",
          );
        }
        text(' ');
        if (t.ran === 6) {
          text('It was really fun. The excitement of not getting caught…');
        }
        text(' ');
        if (t.ran === 7) {
          text('I really miss those days…');
        }
        text(' ');
        if (t.ran >= 8) {
          text(
            'There were never any market caps or shortage of resources. The wine and booze flowed like the Red River.',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 9) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'failed three exams in a row';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'spent most money on parties and buying stuff';
        text(' ');
      } else if (t.npc.aback9 <= 3 && t.npc.sex === 0) {
        t.reason = 'made good results but refused sexual invites from asset provider';
        text(' ');
      } else if (t.npc.aback9 <= 4 && t.npc.sex === 0) {
        t.reason = 'tried to break contract after asset provider demanded sexual services as part of the deal';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'dyslexia';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'asset recipient was found to be mentally impaired';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'failed five exams out of ten';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = "became burned out and wasn't able to continue studies";
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'had a mental breakdown and became unfit for continued studies';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'became bored with studies and tried to break contract';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'was overly-materialistic and spent all money in the first two months';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'provided poor results due to bullying';
        text(' ');
      }
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' made the mistake of signing an asset contract with Mr. ');
      show(t.npc.aback7, '_npc.aback7');
      text(', in order to enroll at Whitehaven Academy. Unfortunately, ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' failed providing results and was therefore guilty of an <strong>asset violation</strong>. <br><br>' +
          '<strong>Incident:</strong> ',
      );
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 10) {
      text(' ');
      if (t.npc.aback1 >= 3) {
        text(' ');
        if (t.npc.aback9 <= 1) {
          text(' ');
          t.reason = 'A simple dispute';
          text(' ');
        } else if (t.npc.aback9 <= 2) {
          t.reason = 'Accusations of petty theft';
          text(' ');
        } else if (t.npc.aback9 <= 3) {
          t.reason = 'Gave a bothersome look';
          text(' ');
        } else if (t.npc.aback9 <= 4) {
          t.reason = 'A perceived insult that went too far';
          text(' ');
        } else if (t.npc.aback9 <= 5) {
          t.reason = 'Jealousy';
          text(' ');
        } else if (t.npc.aback9 <= 6) {
          t.reason = 'A heated argument that spiraled out of control';
          text(' ');
        } else if (t.npc.aback9 <= 7) {
          t.reason = 'A moment of uncontrollable rage';
          text(' ');
        } else if (t.npc.aback9 <= 8) {
          t.reason = 'Fear of being exposed for a secret';
          text(' ');
        } else if (t.npc.aback9 <= 9) {
          t.reason = 'A struggle for control within the family';
          text(' ');
        } else if (t.npc.aback9 <= 10) {
          t.reason = 'A heated dispute';
          text(' ');
        } else if (t.npc.aback9 <= 11) {
          t.reason = 'A rivalry that turned violent';
          text(' ');
        } else if (t.npc.aback9 <= 12) {
          t.reason = 'Victim laughed at the wrong moment';
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.aback9 <= 1) {
          text(' ');
          t.reason = 'A dispute';
          text(' ');
        } else if (t.npc.aback9 <= 2) {
          t.reason = 'Grave accusations';
          text(' ');
        } else if (t.npc.aback9 <= 3) {
          t.reason = 'Long grievance';
          text(' ');
        } else if (t.npc.aback9 <= 4) {
          t.reason = 'Hate that boiled up';
          text(' ');
        } else if (t.npc.aback9 <= 5) {
          t.reason = 'Uncontrolled rage';
          text(' ');
        } else if (t.npc.aback9 <= 6) {
          t.reason = 'A heated argument that spiraled out of control';
          text(' ');
        } else if (t.npc.aback9 <= 7) {
          t.reason = 'A moment of uncontrollable rage';
          text(' ');
        } else if (t.npc.aback9 <= 8) {
          t.reason = 'Sexual invites';
          text(' ');
        } else if (t.npc.aback9 <= 9) {
          t.reason = 'A struggle for control within the family';
          text(' ');
        } else if (t.npc.aback9 <= 10) {
          t.reason = 'Hatred that grew out of control';
          text(' ');
        } else if (t.npc.aback9 <= 11) {
          t.reason = 'A rivalry that turned violent';
          text(' ');
        } else if (t.npc.aback9 <= 12) {
          t.reason = 'Was bullied by victim';
          text(' ');
        }
        text(' ');
      }
      html(' <strong>Murder.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' murdered one of ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' close family members. ');
      if (t.npc.aback1 <= 3) {
        text(' It may have been a consequence of ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(
          ' troubled upbringing; whatever the cause, the incident deepened the fractures within a family that was already falling apart, now leaving it completely broken.',
        );
      } else {
        text(
          'What should have remained a comforting bond was shattered by a sudden act of irreversible violence, leaving lasting scars on both the family and ',
        );
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' reputation.');
      }
      html('<br><br><strong>Who:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      html('.<br><strong>Reason:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 11) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Was a sexual predator';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Due to being sexually abused by murder victim';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Due to repeated sexual abuse';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Victim was taking money from the family';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Victim had previously murdered another family member';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Victim was physically abusive toward other family members';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Victim was caught trying to murder another family member';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Victim had tried to poison family';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Victim tried to set fire to family home';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Victim made grave, untrue accusations against family';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Victim tried to embezzle family';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = "Was a menace who damaged the family's reputation";
        text(' ');
      }
      html(' <strong>Murder.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was caught after murdering one of ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' close family members, someone ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(' claims was a really bad person.  <br><br><strong>Who:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      html('.<br><strong>Reason:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 12) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = ' due to being sexually abused by murder victim ';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'due to repeated sexual abuse ';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'due to trivial matters';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'victim was taking money from the family';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'victim had previously murdered another family member';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'victim was a very irritating person';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'victim was a renowned embezzler';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'victim had tried to trick family into dangerous business affairs';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'victim stole a large sum of money from the family';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'victim made grave, untrue accusations against family';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'victim constantly harassed family';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'victim had dementia and became very violent';
        text(' ');
      }
      html(' <strong>Murder.</strong> For some reason, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' murdered one of ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' distant family members.  <br><br><strong>Who:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      html('.<br><strong>Reason:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 13) {
      el('strong', {}, () => {
        text('Murder (');
        show(t.npc.aback7, '_npc.aback7');
        text(')');
      });
      text(' ');
      if (t.npc.aback2 <= 5) {
        text('- an older neighbor who had been tormenting ');
        show(t.npc.girlname, '_npc.girlname');
        text(' since ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' was a small child. ');
        t.deserve = true;
        text(' ');
      } else if (t.npc.aback9 <= 1) {
        text('- after a dispute over trivial matters. ');
      } else if (t.npc.aback9 <= 2) {
        text('- a person who ');
        show(t.npc.girlname, '_npc.girlname');
        text(' had hated since ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' was a young teenager. ');
        t.deserve = true;
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        text("- an old friend who'd had a dispute with ");
        show(t.npc.girlname, '_npc.girlname');
        text('. ');
      } else if (t.npc.aback9 <= 4) {
        text("- who'd been a friend of the family for a very long time. Reason for the incident is unclear. ");
      } else if (t.npc.aback9 <= 5) {
        text('- who tried to steal a prized possession from ');
        show(t.npc.girlname, '_npc.girlname');
        text('. ');
      } else if (t.npc.aback9 <= 6) {
        text('- who caught ');
        show(t.npc.girlname, '_npc.girlname');
        text(' as ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' was trying to steal a prized possession. ');
      } else if (t.npc.aback9 <= 7) {
        text('- a person who ');
        show(t.npc.girlname, '_npc.girlname');
        text(' says was "annoying as hell". ');
        t.deserve = true;
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        text('- incident happened during a party.  ');
      } else if (t.npc.aback9 <= 9) {
        text('- a person ');
        show(t.npc.girlname, '_npc.girlname');
        text(' calls ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' "long-time nemesis". ');
        t.deserve = true;
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        text('- a person ');
        show(t.npc.girlname, '_npc.girlname');
        text(' claims was sexually abusing ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' as a child. ');
        t.deserve = true;
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        text('- was accidentally killed in a friendly brawl.  ');
      } else if (t.npc.aback9 <= 12) {
        text('- a person who had been bugging ');
        show(t.npc.girlname, '_npc.girlname');
        text(' for a very long time. ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.deserve === true) {
          text(' ');
          if (t.ran === 1) {
            text("I don't regret anything.");
          }
          text(' ');
          if (t.ran === 2) {
            text("What can I say? I'm truly sorry? No, I'm actually not sorry.");
          }
          text(' ');
          if (t.ran === 3) {
            text("I can't say I'm sorry about what happened. You wouldn't believe what I had to go through when ");
            show(t.npc.aback7, '_npc.aback7');
            text(' was still alive.');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "I'm not regretful. Might be strange to say something like that but you have no idea what I had to go through.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("Please, I don't want to talk about it.");
          }
          text(' ');
          if (t.ran === 6) {
            text('Sometimes the universal justice acts through us simple humans.');
          }
          text(' ');
          if (t.ran === 7) {
            text("Only thing I'm sorry about is that I was caught.");
          }
          text(' ');
          if (t.ran >= 8) {
            text("Definitely had it coming. I'd do it again in a heartbeat. Pure evil.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("Please, I don't want to talk about it. Everything about it is so… stupid.");
          }
          text(' ');
          if (t.ran === 2) {
            text("I don't have any comments about that.");
          }
          text(' ');
          if (t.ran === 3) {
            text("My life's biggest mistake.");
          }
          text(' ');
          if (t.ran === 4) {
            text('I don’t know what to say, really.');
          }
          text(' ');
          if (t.ran === 5) {
            text('I have no further comments.');
          }
          text(' ');
          if (t.ran === 6) {
            text("Please, I don't want to talk about it.");
          }
          text(' ');
          if (t.ran === 7) {
            text('What happened is something only I can understand.');
          }
          text(' ');
          if (t.ran >= 8) {
            text("There you have it. I'm a branded murderer.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text('   ');
    if (t.npc.aback4 === 14) {
      text(' ');
      if (t.npc.aback9 <= 1 && t.npc.sex === 0) {
        text(' ');
        t.reason = 'had an endless hunger for sex';
        text(' ');
      } else if (t.npc.aback9 <= 2 && t.npc.sex === 0) {
        t.reason = 'normal except for demanding hours of oral sex each day';
        text(' ');
      } else if (t.npc.aback9 <= 3 && t.npc.sex === 0) {
        t.reason = 'was an adamant follower of kinky sex';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'was a normal slave owner';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'was a great scholar';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = " was a great academic's professor ";
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = "was away a lot and didn't put much demands on his slaves";
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'was a militaristic man';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'was a Border Wars veteran';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'drove his slaves hard (physically)';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'used his slaves for menial and physically demanding tasks';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'was a very violent slave owner';
        text(' ');
      }
      html(' <strong>Voluntary.</strong> Due to a series of unforeseen events, ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' chose to enter a state of slavery. While the decision was technically voluntary, it was shaped by circumstances beyond ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' control, leaving ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' with little real choice in the matter. <br><br> For some reason, ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' former owner decided to return ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to the slave auctions.  <br><br><strong>Former owner:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      html(".<br><strong>Former owner's style:</strong> ");
      show(t.reason, '_reason');
      text('. ');
    }
    text('  ');
    if (t.npc.aback4 === 15) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Advanced deep throat training';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Threesomes and foursomes';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Gangbangs';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Rope-play';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Roleplaying';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Large buttplugs';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Humiliation';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Bondage sex';
        text(' ');
      }
      text(' ');
      if (t.npc.aback9 <= 4) {
        html(' <strong>Voluntary.</strong> Driven by an insatiable thirst for sex, ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' recently invoked the "IC Law SL001, Virax’s Fourth Amendment" clause, formally and willingly signing herself to the slave market. The record includes a clear notation of her preference: she is to be assigned, wherever possible, to duties of a sexual nature. <br>' +
            "<br> You are her first Master and she's both anxious and excited to see where things will go. ",
        );
        if (t.npc.daysa <= 9) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I haven’t been here many days… But I'm looking forward to… everything you have in store for me.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Don't hold back on anything, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 3) {
              text("I'm still a bit afraid. But that shouldn't stop you.");
            }
            text(' ');
            if (t.ran === 4) {
              text('I\'m your "new girl". Make sure I get what I deserve.');
            }
            text(' ');
            if (t.ran === 5) {
              text("I'm looking forward to my first weeks here in your household, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 6) {
              text("I'm ready. My body's ready.");
            }
            text(' ');
            if (t.ran === 7) {
              text('Make sure I "feel" every part of our future interactions. ');
            }
            text(' ');
            if (t.ran >= 8) {
              text('(Shivering, excited voice) I am ready to begin my training, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        html(' <strong>Voluntary.</strong> Some time ago, ');
        show(t.npc.girlname, '_npc.girlname');
        text(
          ' willingly invoked the “IC Law SL001, Virax’s Fourth Amendment” clause, formally signing herself to the slave market. Driven by an insatiable thirst for sex, ',
        );
        show(t.npc.girlname, '_npc.girlname');
        html(
          ' made it clear that she preferred getting assigned, wherever possible, to duties of a sexual nature. <br>' +
            '<br>' +
            ' Her wish was eventually fulfilled, and she spent a period under a master who indulged her appetite for unimaginable amounts of perverted activities. For reasons unclear, however, her former owner was forced to return her to the slave markets - an outcome she regarded not with disappointment, but as the beginning of yet another intriguing chapter in her life. <br>' +
            '<br><strong>Former owner:</strong> ',
        );
        show(t.npc.aback7, '_npc.aback7');
        html(".<br><strong>Former owner's preference:</strong> ");
        show(t.reason, '_reason');
        text('. ');
      }
      text(' ');
      if (t.npc.aback9 >= 5 || t.npc.daysa >= 10) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I view it as an almost religious duty.');
          }
          text(' ');
          if (t.ran === 2) {
            text('I never regretted it. Every new day is so tremendously exciting.');
          }
          text(' ');
          if (t.ran === 3) {
            text('My entire body, with all its holes, exist only for the pleasure of others.');
          }
          text(' ');
          if (t.ran === 4) {
            text('View me as a palace of pleasure. (Smiles) All entries are open.');
          }
          text(' ');
          if (t.ran === 5) {
            text('I have felt, for a very long time, that my main goal in life is to satisfy others.');
          }
          text(' ');
          if (t.ran === 6) {
            text('I am a bringer of joy and pleasure.');
          }
          text(' ');
          if (t.ran === 7) {
            text('I exist for the sole purpose of pleasuring others – both men and women.');
          }
          text(' ');
          if (t.ran === 8) {
            text('Your cock is my altar – an altar that fills me with purpose and joy.');
          }
          text(' ');
          if (t.ran >= 9) {
            text('I feel I exist for one single purpose. Nothing else really matters.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 16) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        t.reason = 'The Grand Cathedral of Crystal Hills';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'The Grand Cathedral of Crystal Hills';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'The Cathedral of Whitehaven';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'The Temple of Redhaven';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = "Marston's church";
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Marlborough Temple';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'The Temple of The Sacred Disk';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'The Temple of Dravin';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'The Temple of Govinda';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'The Govinda Shrine';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'The Chasm';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Temple of Duality';
        text(' ');
      }
      html(' <strong>Temple desecration.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' views or viewed CTM as ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(
        " enemy religion and therefore participated in a sabotage attempt against a one of Ikaanos' moon temples. Unfortunately, ",
      );
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(' was caught and sentenced to 99 years of slavery. <br><br><strong>Target:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 17) {
      html(' <strong>Grand theft.</strong> A few years ago, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' decided ');
      if (t.npc.sex === 0) {
        text("she'd");
      } else {
        text("he'd");
      }
      text(' turn to thievery, driven either by desperation for money or the thrill such an endeavor would give ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(
        '. What began as small, opportunistic crimes soon escalated into far bolder acts - targeting wealthy estates, caravans and guarded storehouses. <br>' +
          '<br>' +
          ' Eventually, the risks caught up, and the consequences proved far more severe than anticipated - ',
      );
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' was sentenced, in accordance to IC-L542, to the highest possible punishment for Grand Theft: 50 years of slavery. <br>' +
          '<br><strong>Got caught trying to steal:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      text('. ');
      if (t.npc.aback >= 22) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran <= 2) {
            text(
              "I can't really say I needed the money. I guess I just read too many stories about famous thieves. That life… I thought it would be an adventure.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('I had money. I just… wanted to feel alive.');
          }
          text(' ');
          if (t.ran === 4) {
            text("I don't want to talk about it.");
          }
          text(' ');
          if (t.ran === 5) {
            text('The excitement was the thing I was after… Not really the money.');
          }
          text(' ');
          if (t.ran === 6) {
            text('What can I say? I made one stupid mistake.');
          }
          text(' ');
          if (t.ran === 7) {
            text('I was after the rush. Not actually the money, even if that was a nice bonus.');
          }
          text(' ');
          if (t.ran >= 8) {
            text('I know… My family was wealthy enough. I just… wanted to feel alive.');
          }
          text(' ');
        });
        text(' ');
      } else if (t.npc.aback <= 13) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran <= 2) {
            text("We've scraped by all our lives. I needed the money.");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "I swore that should've been my last hit. And it was, in a way. Although I wasn't prepared for the consequences. ",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("I know destitution. I didn't want my future kids to go through what I did.");
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'I was so sick of my old life. Never enough money to buy a skirt or a nice trinket. This was a way to get out of the destitution.',
            );
          }
          text(' ');
          if (t.ran === 6) {
            text('I don’t want to talk about it. I was stupid. Reckless.');
          }
          text(' ');
          if (t.ran >= 7) {
            text(
              'I only meant to shift a bit of money around. The noblemen I took it from had more than they could ever need.',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 18) {
      html('<strong>Temple desecration.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' insists that ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(
        ' never intended to commit any offense - that the act was the result of misfortune, poor timing or sheer clumsiness rather than malice. Still, the temple authorities saw matters very differently - ',
      );
      show(t.npc.girlname, '_npc.girlname');
      html(' was later sentenced to 20 years of slavery. <br><br><strong>Incident:</strong>  ');
      if (t.npc.aback7 === 1) {
        text('Inner shrine defecation.');
      }
      text(' ');
      if (t.npc.aback7 === 2) {
        text('Accidentally defaced a holy statue.');
      }
      text(' ');
      if (t.npc.aback7 === 3) {
        text('Fell over a Moon nun and accidentally tore her clothes off.');
      }
      text(' ');
      if (t.npc.aback7 === 4) {
        text('Accidentally head-butted a Moon priest.');
      }
      text(' ');
      if (t.npc.aback7 === 5) {
        text('Set a small shrine ablaze.');
      }
      text(' ');
      if (t.npc.aback7 === 6) {
        text('Entered a restricted chamber and destroyed relics meant to remain untouched.');
      }
      text(' ');
      if (t.npc.aback7 === 7) {
        text('Allowed animals to wander inside a shrine, leading to chaos and destruction.');
      }
      text(' ');
      if (t.npc.aback7 === 8) {
        text('Threw up over a sacred Moon altar.');
      }
      text(' ');
      if (t.npc.aback7 === 9) {
        text('Destroyed a priceless pre-Severance mosaic.');
      }
      text(' ');
      if (t.npc.aback7 === 10) {
        text('Destroyed an old and sacred book.');
      }
      text(' ');
      if (t.npc.aback7 === 11) {
        text('Started a fire inside a cathedral.');
      }
      text(' ');
      if (t.npc.aback7 === 12) {
        text('Bumped into a Moon priest who fell and severely injured himself.');
      }
      text(' ');
      if (t.npc.aback7 === 13) {
        text('Accidentally shoved an old Moon priest who fell so bad that he later died.');
      }
      text(' ');
      if (t.npc.aback7 >= 14) {
        text('Engaged in illicit Urban Exploration beneath the Crystal Hills Cathedral.');
      }
      text(' ');
      if (t.npc.sex === 1 && t.npc.aback7 === 3 && t.npc.masterlove >= 60 && t.npc.likesadist >= 30) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("Now that we know each other, I'm gonna be honest with you, ");
          show(s.pcFirstName, '$pcFirstName');
          text(
            '. I… kinda thought she was hot, and I wanted to see what was behind all that clothing. So stupid, I know.',
          );
        });
        text(' ');
      }
      text(' ');
      if (t.npc.aback7 >= 14) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'What I saw down there… gods, it wasn’t meant for human eyes. You couldn’t even begin to imagine it - nor would you want to.</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 19) {
      html(' <strong>Grand theft (embezzlement).</strong> Either out of stupidity, ignorance or malice, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' embezzled a lot of money from an Em city businessman (');
      show(t.npc.aback7, '_npc.aback7');
      text(').  ');
    }
    text(' ');
    if (t.npc.aback4 === 20) {
      html('<strong>Member of a vicious gang.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' somehow became entangled with a ruthless street–mercenary gang known as ');
      show(t.npc.aback7, '_npc.aback7');
      text('. What began as a chance encounter, or perhaps a desperate need for protection or gold, soon pulled ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' deeper into their violent world. <br><br>');
      show(t.npc.girlname, '_npc.girlname');
      text(' was eventually rounded up and sentenced to 99 years of slavery. ');
    }
    text(' ');
    if (t.npc.aback4 === 21) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'An old bully';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Made sexual advances';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Victim was a known menace';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Unknown';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'An enemy of the family';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Victim was caught stealing';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Tried to rape me';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Accident during party';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Claims it was an accident';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'A brawl getting out of control';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Victim made slanderous remarks';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Self-defense';
        text(' ');
      }
      html(' <strong>Deadly assault.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was caught after assaulting and killing another Ikaanian citizen. ');
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(
        ' had no prior record of violence and claims it was a one-time occurrence. <br><br><strong>' +
          'Victim:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html('.<br><strong>Reason:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 22) {
      html('<strong>Deadly assault.</strong> Due to getting into the wrong crowd, ');
      show(t.npc.girlname, '_npc.girlname');
      text(" had been on Skyguard's radar for some time before ");
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' finally was caught after killing another Ikaanian citizen. ');
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(' crimes eventually lead to a life-time of slavery. <br><br><strong>Victim:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 23) {
      html('<strong>Hacking.</strong> Early in ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' life, ');
      show(t.npc.girlname, '_npc.girlname');
      text(' became obsessed with computers - ancient, impossibly advanced relics left behind from a long-lost era. ');
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(
        ' soon learned to manipulate these machines with an uncanny skill, eventually infiltrating the city-wide network known as "The Grid." <br>' +
          '<br>',
      );
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(
        ' exploits were often illegal, focusing on the banking sector, which still relied on outdated pre-Severance digital systems. Through clever techniques, ',
      );
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' could extract funds and abuse various vulnerabilities that were left unchecked by a city that had long forgotten the dangers of technology. <br>' +
          '<br> Eventually, after a stupid mistake, ',
      );
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' was caught and sentenced to slavery (Grand Theft). <br><br><strong>' + 'Est. scale of operation:</strong> $',
      );
      print(setup.formatNumber(t.npc.aback7));
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I still have a hidden server out there.');
        }
        text(' ');
        if (t.ran === 2) {
          text('I really miss those days.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "The Grid has its own culture – techies, nerds… they use a different language, a different approach to things. I'm happy to call myself one of them.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('I really miss my old computer.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "You know about those laptops they have up on USS Seneca? Wouldn't mind getting my hands on one of those.",
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "The computers we use today are nothing compared to the machines used by the old builders. The raw power they had… It's almost impossible to imagine for an outsider.",
          );
        }
        text(' ');
        if (t.ran === 7) {
          text("I even programmed my own AI agent. She's still out there, on my secret server.");
        }
        text(' ');
        if (t.ran === 8) {
          text('Too bad The Grid is down at the moment.');
        }
        text(' ');
        if (t.ran >= 9) {
          text(
            " I could lose myself for twelve hours straight on The Grid. You wouldn’t believe the sheer number of hidden forums, secret drop-servers, H-AI knowledge models and shady chatrooms that old interface still contains. It's a whole different world with its own rules, secrets and possibly dangers, lurking around every corner.",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 24) {
      text(' ');
      if (t.npc.aback3 <= 1) {
        text(' ');
        t.code = 'The Red';
        text(' ');
      } else if (t.npc.aback3 === 2) {
        t.code = 'The Diamond';
        text(' ');
      } else if (t.npc.aback3 === 3) {
        t.code = 'The Shadow';
        text(' ');
      } else if (t.npc.aback3 === 4) {
        t.code = 'The Dark';
        text(' ');
      } else if (t.npc.aback3 === 5) {
        t.code = 'Agent';
        text(' ');
      } else if (t.npc.aback3 === 6) {
        t.code = 'The invisible';
        text(' ');
      } else if (t.npc.aback3 === 7) {
        t.code = 'The Blue';
        text(' ');
      } else if (t.npc.aback3 === 8) {
        t.code = 'The Emerald';
        text(' ');
      } else if (t.npc.aback3 === 9) {
        t.code = 'The City';
        text(' ');
      } else if (t.npc.aback3 === 10) {
        t.code = 'The Jungle';
        text(' ');
      } else if (t.npc.aback3 >= 11) {
        t.code = 'The Golden';
        text(' ');
      }
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.code2 = 'Tiger';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        text(' ');
        t.code2 = 'Lion';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.code2 = 'Swallow';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.code2 = 'Eagle';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.code2 = 'Boar';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.code2 = 'Hawk';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.code2 = 'Baneclaw';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.code2 = 'Wasp';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.code2 = 'Moss bearer';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.code2 = 'Cikoria';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.code2 = 'Margrave runner';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.code2 = 'Promethian';
        text(' ');
      }
      text(' ');
      t.codename = t.code + ' ' + t.code2;
      html(' <strong>Espionage.</strong> For reasons not entirely clear, ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' became a runner for a powerful organization, carrying messages, data and contraband through unseen channels. What began as a simple errand, soon escalated into covert operations. With each mission more dangerous than the last and aimed directly against the interests of the state. <br>' +
          '<br>',
      );
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(
        ' learned to move quietly, to trust no one and to vanish without a trace - but even the most careful operatives make mistakes. It was during one such mission that ',
      );
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(' was finally caught and sentenced to 500 years of slavery. <br><br><strong>Worked for:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      html('.<br>');
      el('strong', {}, () => {
        text('Code name (');
        show(t.npc.girlname, '_npc.girlname');
        text('):');
      });
      text(' ');
      show(t.codename, '_codename');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 25) {
      html('<strong>Arson.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' got caught and sentenced to a life time of slavery after intentionally setting a structure ablaze. <br>' +
          '<br><strong>Target:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I acted in the heat of the moment… So stupid…');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "I still dream about that fire sometimes. I wouldn't call it a nightmare. It was… terrifying but also very fascinating.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text("It's not something I'll put on my resumé if you intend to put me to work at a finer establishment, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (t.ran === 4) {
          text('It was a long time ago. The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('man');
          }
          text(' I was then is not who I am now (long silence).');
        }
        text(' ');
        if (t.ran === 5) {
          text('Not one of my proudest moments.');
        }
        text(' ');
        if (t.ran === 6) {
          text("It's hard to understand, perhaps, but I know those who were in that building deserved it.");
        }
        text(' ');
        if (t.ran === 7) {
          text('I might sound a bit harsh but luckily, those who were in that building deserved it.');
        }
        text(' ');
        if (t.ran >= 8) {
          text('Look up the word stupid in a dictionary. It has a picture of my face there.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 26) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        t.reason = 'jealousy';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'a random murder spree';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'accusation against parent';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'claims child was irritating and spoiled';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'target was picked randomly';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = "claims child's parents owed money";
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'child was a witness to other crime';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'a witness that had to be silenced';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'claims child was a demon';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'claims child draw first blood';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'wanted to reduce the human population on Raana';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'enjoyed the thrill of murder';
        text(' ');
      }
      html(' <strong>Murdering a child.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' was apprehended after committing a particularly vile and unforgivable act. The severity of the offense shocked even hardened officials and ',
      );
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(' was later sentenced to three lifetimes of slavery. <br><br><strong>Target:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      html('.<br><strong>Reason:</strong> ');
      show(t.reason, '_reason');
      html('.<br><br><strong>INSIGHT REACHED:</strong> Freeing this slave from ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' crimes requires 10,000+ Influence. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Greater powers acted through me.');
        }
        text(' ');
        if (t.ran === 2) {
          text('You have no right to question my actions.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Yeah? So?');
        }
        text(' ');
        if (t.ran === 4) {
          text('I just felt it was necessary.');
        }
        text(' ');
        if (t.ran === 5) {
          text('That child is in a much better place now.');
        }
        text(' ');
        if (t.ran === 6) {
          text('It had to be done. Sadly, I got caught.');
        }
        text(' ');
        if (t.ran === 7) {
          text("I don't want to talk about it right now.");
        }
        text(' ');
        if (t.ran === 8) {
          text('A mistake? Perhaps? Who knows. ');
        }
        text(' ');
        if (t.ran >= 9) {
          text('I just felt it had to be done.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 27) {
      html('<strong>Arson.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' insists that ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' never meant to start the fire that later caused ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(
        ' to be sentenced to 25 years of slavery. It was an accident born from carelessness, poor judgment or just a moment that spiraled out of control. What began as a spark quickly grew into an uncontrollable blaze, consuming the building before anyone could contain it. <br>' +
          '<br><strong>Target:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html('.<br><strong>Casualties:</strong> None. ');
    }
    text(' ');
    if (t.npc.aback4 === 28) {
      html(' <strong>Arson.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' maintains that ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' never intended for things to escalate - that it was just a small mistake, a careless moment that got out of hand. <br>' +
          '<br>' +
          ' The fire spread rapidly and by the time it was contained, little remained but a charred ruin. Authorities were quick to assign blame: for the destruction left behind, ',
      );
      show(t.npc.girlname, '_npc.girlname');
      html(' was condemned to 50 years of slavery. <br><br><strong>Target:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      html('.<br><strong>Casualties:</strong> ');
      show(t.npc.aback9, '_npc.aback9');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 29) {
      html(' Fraud and forgery (minting illegal coins). <br><br><strong>Scale of operation:</strong> $');
      print(setup.formatNumber(t.npc.aback7));
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I got caught after being careless. I was such an idiot.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Doing silver coins was fine. I got caught when shifting over to gold.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'I left my old ways and perused a new goal. I wanted to get rich. But I got to pay the highest price of all…',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('Never thought It would lead to me getting enslaved. A nightmare…');
        }
        text(' ');
        if (t.ran === 5) {
          text("Who doesn't want to be rich? I tried really hard. One stupid mistake got me caught.");
        }
        text(' ');
        if (t.ran === 6) {
          text('I was caught after making one stupid mistake.');
        }
        text(' ');
        if (t.ran === 7) {
          text("I don't regret anything, other than getting caught.");
        }
        text(' ');
        if (t.ran >= 8) {
          text('Yeah, I know. It was stupid.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 30) {
      html('<strong>Fraud and forgery (slave documents).</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' somehow became involved with forging documents that condemned (often) innocent Ikaanian citizens to slavery. ',
      );
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(
        ' eventually got caught and sentenced to 99 years of slavery (High Forgery). <br><br><strong>' +
          'Scale of operations:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html(' documents. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 4) {
          text('I was naïve back then. A bad mistake.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Good money. But I didn’t realize the consequences.');
        }
        text(' ');
        if (t.ran === 6) {
          text("Please, I don't want to talk about it.");
        }
        text(' ');
        if (t.ran >= 7) {
          text('I know, I know. It was stupid. But it gave me good money.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 31) {
      html(' <strong>Arson (multiple targets).</strong> ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(
        ' had a fascination for fire that eventually grew out of control and resulted in a spree of unexplainable blazes throughout Ikaanos. ',
      );
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' became known as "');
      show(t.npc.aback7, '_npc.aback7');
      html('" and eluded the authorities for several years. <br><br> In the end, the pattern led back to ');
      show(t.npc.girlname, '_npc.girlname');
      text('. When ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' was finally apprehended, the list of charges was extensive, and the damage left behind ensured a severe and lasting sentence. <br>' +
          '<br>',
      );
      t.bu = t.npc.aback9;
      t.bu *= 5;
      html('<strong>Buildings hit:</strong> ');
      show(t.bu, '_bu');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 32) {
      html(' <strong>Petty crimes.</strong> Whether driven by thrill or the need for money, ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' frequently shoplifted from popular locations such as Hamilton Square, Amber Mall and the renowned Whitehaven stores. ',
      );
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' was caught multiple times, eventually triggering the "IC Five Strikes" law, which escalated ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to a more serious charge (Grand Theft). <br><br>');
      if (t.npc.aback >= 19) {
        text(' Despite coming from a relatively comfortable background, ');
        show(t.npc.girlnames, '_npc.girlnames');
        text(' relatives had grown tired of ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(
          ' reckless behavior. They viewed the court process as a necessary lesson, believing that facing the legal system would make ',
        );
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' understand the consequences of ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' repeated crimes. ');
        if (t.npc.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' was later sentenced to 15 years of slavery. ');
        if (t.npc.aback1 >= 6) {
          text('Much to the shock of her otherwise kind-spirited parents.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' repeated offenses left the court with few options, and ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' was sentenced accordingly to 25 years of slavery. ');
      }
      html('<br><br><strong>Last object stolen:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 33) {
      html('<strong>Endangering a noble child.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        " was sentenced to 15 years of slavery after putting a young member of Ikaanos' high nobility at risk. The incident sparked outrage among the upper classes, creating a perfect storm of scandal and legal pressure that ultimately led to ",
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' harsh punishment.  <br><br><strong>Incident:</strong> ');
      show(t.npc.aback7, '_npc.aback7');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 34) {
      html('<strong>Grand insult.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' was sentenced to 15 years of slavery after committing a severe offense that shocked the high classes of Ikaanos. <br>' +
          '<br><strong>Incident:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("If I'd known the consequences I wouldn't be here. ");
        }
        text(' ');
        if (t.ran === 2) {
          text('It was all so stupid. A small joke that destroyed my life.');
        }
        text(' ');
        if (t.ran === 3) {
          text("Can't a ");
          if (t.npc.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' make an innocent joke around here? I fucking hate The Republic.');
        }
        text(' ');
        if (t.ran === 4) {
          text('It was a fucking joke.');
        }
        text(' ');
        if (t.ran === 5) {
          text('One small, perfectly innocent joke… I hate the authorities even more now than I did back then.');
        }
        text(' ');
        if (t.ran === 6) {
          text('Please, stop reminding me about it.');
        }
        text(' ');
        if (t.ran === 7) {
          text('What can I say? The level of humor of the high-society is as shallow as The Bellemme River. ');
        }
        text(' ');
        if (t.ran >= 8) {
          text('Everything just blew out of proportion.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 35) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        t.reason = 'involved in anti-Cyker hostilities';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'had an anarchist partner';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'involved with crew who stole scientific secrets from House Teresto';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'friend schemed to kill The Chancellor';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'friends were anarchists who wanted to overthrow The Republic';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'friends schemed to kill a republic official';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'was co-sentenced along with others for the murder of a high republic official';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'was at the wrong place at the wrong time';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'mingled with a forbidden cult but never shared their beliefs';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'allowed friend to hide contraband at home';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'helped family member to distribute anti-government flyers';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'had friends who were part of forbidden cult';
        text(' ');
      }
      html(' <strong>High treason.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' maintains ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' is innocent, insisting that ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('he');
      }
      html(
        ' only became entangled with the wrong people at the wrong time. <br><br>' +
          " Unfortunately, that didn't convince the judges who sentenced ",
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to a life-time of slavery. <br><br><strong>Incident:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 36 || t.npc.aback4 === 41) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        t.reason = 'voluntary';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'unknown';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Asset violations';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Grand Theft';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'High Treason';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'was tricked into slavery';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'forged slave document';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Treason';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Asset forfeit';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'became involved with the wrong crowd';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Grand Theft';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'had friends who was part of forbidden cult';
        text(' ');
      }
      html(' <strong>Sold by former owner.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' had been put up for auction by her former owner, who for some reason had to sell his slave.  <br>' +
          '<br><strong>Former owner:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html('. <br><br><strong>First enslavement cause:</strong> ');
      show(t.reason, '_reason');
      text('. ');
      if (t.npc.aback === 35 || t.npc.aback === 36) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Once a noble, now… thrown between various owners like a simple plaything…');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Humility is something I've learned on my life's path. Going from the high-classes to a simple commodity.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('I have become a simple commodity. ');
          }
          text(' ');
          if (t.ran === 4) {
            text('My old life feels so distant.');
          }
          text(' ');
          if (t.ran === 5) {
            text("My family once traded in slaves. Now I've become one.");
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "This is the second time I've been up on the markets. Never thought I'd be a simple commodity, walking in the halls of my forefathers as a young child.",
            );
          }
          text(' ');
          if (t.ran >= 7) {
            text('My old life in the courts of the high-class… It feels like an eternity ago.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 37) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        t.reason = 'voluntary';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'unknown';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Asset violations';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Grand Theft';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'High Treason';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'was tricked into slavery';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'forged slave document';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'former owner forged slave document';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Asset forfeit';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'became involved with the wrong crowd';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Grand Theft';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'had friends who were part of forbidden cult';
        text(' ');
      }
      html(' <strong>High Treason.</strong> For some reason, ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        " eventually decided to join an anti-government organization, where she became a high-ranking member of a network of rebels, orchestrating plots designed to destabilize the republic at its very core. The group was however discovered and destroyed; its members sentenced to the harshest penalty in the republic's arsenal: a lifetime of slavery. <br>" +
          '<br><strong>Group name:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.quest_aria >= 36 && s.quest_aria <= 98) {
          text(' Our fight is over. I believe The Swallow will guide us to a new, golden age. ');
        } else if (t.npc.willpower >= 10) {
          text(' ');
          if (t.ran === 1) {
            text('Long live ');
            show(t.npc.aback7, '_npc.aback7');
            text('!');
          }
          text(' ');
          if (t.ran === 2) {
            show(t.npc.aback7, '_npc.aback7');
            text(' is still strong, as long as its members are alive, breathing, waiting…');
          }
          text(' ');
          if (t.ran === 3) {
            text('Long live ');
            show(t.npc.aback7, '_npc.aback7');
            text('. Long live The Swallow!');
          }
          text(' ');
          if (t.ran === 4) {
            text('The rebellion never dies.');
          }
          text(' ');
          if (t.ran === 5) {
            text('A new age will come, I am certain of it.');
          }
          text(' ');
          if (t.ran === 6) {
            text('The fight never ends.');
          }
          text(' ');
          if (t.ran === 7) {
            text("We are humanity's last chance to rise up and reclaim the stars.");
          }
          text(' ');
          if (t.ran === 8) {
            text('I will never let the fire die.');
          }
          text(' ');
          if (t.ran >= 9) {
            text('Long live the rebellion!');
          }
          text(' ');
        } else {
          text(' (Submissive look) My past life is over. I have accepted my role as your servant, ');
          show(s.callname, '$callname');
          text('. ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 39) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        t.reason = 'Insulting The Chancellor';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Unknown';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Asset violations';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Grand Theft';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'High Treason';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Was tricked into slavery';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'forged documents';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Treason';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Asset forfeit';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Became involved with the wrong crowd';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Grand Theft';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Had friend who was part of forbidden cult';
        text(' ');
      }
      html(' <strong>Sold by former mistress.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        ' had been put up for auction by her former mistress, who for some reason had to sell her slave.  <br>' +
          '<br><strong>Former owner:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      html('. <br><br><strong>First enslavement cause:</strong> ');
      show(t.reason, '_reason');
      text('. ');
    }
    text(' ');
    if (t.npc.aback4 === 40 || t.npc.aback4 === 38) {
      html(' <strong>Asset forfeit.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      html(
        " interacted with the wrong crowd and was deemed a criminal asset after a Skyguard raid took down the main perpetrator's household. <br>" +
          '<br><strong>Details:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      text('.  ');
    }
    text('  ');
    if (t.npc.aback4 === 42) {
      html(' <strong>Military captive.</strong> ');
      show(t.girlname, '_girlname');
      text(
        ' was captured during the great war against The Red Tide. As most of her fellow Hakusani sisters, she was transferred to the slave auctions where her price would help pay rebuilding the havoc left by The Oracle.  ',
      );
    }
    text(' ');
    if (t.npc.aback4 === 43) {
      html(' <strong>Asset forfeit.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(
        ' was part of an academic household that had committed a serious crime, one grave enough to strip them of status and civil protection. ',
      );
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(
        ' entire household was seized; their property confiscated, their names erased from respectable circles, and a heavy sentence that bound them to a life time of slavery.<br>' +
          '<br><strong>Details:</strong> ',
      );
      show(t.npc.aback7, '_npc.aback7');
      text('.  ');
      if (t.npc.aback7 === 'Mother involved in cult (The Yellow Queen)' && t.sex === 0) {
        text(' ');
        if (t.npc.aback9 >= 8) {
          html('<br><br><strong>INSIGHT REACHED:</strong> ');
          show(t.girlname, '_girlname');
          text(' was involved in the cult together with her mother. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 44) {
      html(' <strong>Contract transfer.</strong> ');
      show(t.npc.girlname, '_npc.girlname');
      text(' was sold by her former husband, ');
      show(t.npc.aback5, '_npc.aback5');
      html(
        ', who decided to use the century-old tradition of <strong>coniunx serva</strong>' +
          ', which involves the act of producing highly sought-after <em>slave wives</em>' +
          ', molded into servitude; obedient and skilled in many arts that could potentially be desired by her new master. <br>' +
          '<br>',
      );
      if (t.npc.aback9 <= 6) {
        text(' Right before the auction, a document was signed, without ');
        show(t.girlnames, '_girlnames');
        text(' knowledge, that bound ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(' into slavery. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(" <em>I couldn't protest. Couldn't do anything. I was bound to him, as a simple asset.</em> ");
      } else {
        text(' Early in her relationship with ');
        show(t.npc.aback5, '_npc.aback5');
        text(', ');
        show(t.girlname, '_girlname');
        html(
          ' recalls signing a contract of servitude with her new husband, who assured her it was merely a formality, and something that would ultimately work in her favor. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              '"Sign it and we\'ll head out for a nice dinner, my love"… It was so… casual. And I never thought about it until he declared his intentions.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("I should've read it through more thoroughly. I was really… naïve back then.");
          }
          text(' ');
          if (t.ran === 3) {
            text('I really trusted him… ');
          }
          text(' ');
          if (t.ran === 4) {
            text("Smiles, hugs, attention… All that go a long way when you want to conquer someone's trust.");
          }
          text(' ');
          if (t.ran === 5) {
            text('I was so naïve, believing he was the one.');
          }
          text(' ');
          if (t.ran === 6) {
            text("I thought we'd stay together for ever. A simple document didn't matter for me. I just signed it.");
          }
          text(' ');
          if (t.ran >= 7) {
            text(
              "He said it had something to do with inheriting his fortune if he'd get himself killed. Little did I know about his true intentions.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 45) {
      html(' <strong>Contract transfer.</strong> ');
      show(t.npc.girlnames, '_npc.girlnames');
      html(
        ' father recently lost his daughter in a high-stakes gambling bet. The winner never intended to keep the girl, however, and therefore put her up for sale at the markets, hoping to make some easy, quick money. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "My dad? I fucking hate him! If I see his face around here, I'll kill the bastard. They used a forged slave document to get me into this mess.</em>" +
          ' ',
      );
    }
    text(' ');
    if (t.npc.aback4 === 46) {
      html(' <strong>Asset forfeit.</strong> ');
      show(t.npc.girlnames, '_npc.girlnames');
      html(' entire family were enslaved to pay for their debts after a failed business venture. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('I hope you can still see my worth, ');
        show(s.callname, '$callname');
        text('. I am not a simple urchin.');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 47) {
      html(' <strong>Asset forfeit. Involvement with insurgents.</strong> ');
      show(t.girlnames, '_girlnames');
      text(' entire family were enslaved after being accused of siding with the Aria Bianchi rebellion. ');
      if (s.quest_aria >= 30 && s.quest_aria <= 98 && t.npc.status <= 2) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("Now that Aria is the Chancellor, wouldn't it be right to make me a free ");
          if (t.sex === 0) {
            text('woman');
          } else {
            text('man');
          }
          text('?');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.aback4 === 48) {
      html(' <strong>Depraved actions.</strong> ');
      show(t.girlnames, '_girlnames');
      html(
        ' father used the old IC Law SL001 (eighth amendment) that gives the Lord of a <em>' +
          'judicial household</em>' +
          ' the right to de-rank members of his family due to extreme forms of depravity, carelessness or disobedience. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I was a real bitch, okay?');
        }
        text(' ');
        if (t.ran === 2) {
          text('I don’t want to talk about it.');
        }
        text(' ');
        if (t.ran === 3) {
          text('A real father-figure…');
        }
        text(' ');
        if (t.ran === 4) {
          text('Oh yeah, I really LOVE my dad.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Our family is twisted beyond words.');
        }
        text(' ');
        if (t.ran === 6) {
          text('My family is a really special case…');
        }
        text(' ');
        if (t.ran >= 7) {
          text('Yeah. How about that? My father basically turned me into a slave because I was "an obnoxious bitch". ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  html('<br><br><strong>SPECIAL INTEREST</strong><br>');
  if (t.npc.aback8 === 1) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Guitar';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'Guitar';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Drums';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Bongo drums';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'Xylophone';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Piano';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Electric guitar';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Violin';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Flute';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Bass';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Maracas';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Lute';
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    html(' has always enjoyed playing instruments. <br><br><strong>Type of instrument:</strong> ');
    show(t.reason, '_reason');
    text('. ');
  }
  text('  ');
  if (t.npc.aback8 === 2) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Handholding';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'Love stories';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Love stories';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Dating and sex';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'Swinger parties';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Casual erotic novels';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Romantasy';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Sex in historic eras';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Roadtrip sex';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Plugs and kinky outfits';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Flagellation';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Bondage sex';
      text(' ');
    }
    text(' A couple of years ago, ');
    show(t.girlname, '_girlname');
    text(' became obsessed with erotic literature, which has made ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' a bit more curious when it comes to sex. <br><br><strong>Type:</strong> ');
    show(t.reason, '_reason');
    text('. ');
    if (t.npc.aback === -20) {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "According to the words of the Oracle, what I've studied is deemed kinki, or forbidden in your language. But I study it for the sake of reaching satori, making me skilled and enlightened in the ways of your people.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            '(Wide, awkward eyes) I know the Oracle condemns it. I understand I am tainted. The battle inside me is still burning. Let us not speak more of this.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text("(Fake smile) I study it only for the purpose of gaining knowledge about the Oracle's enemies. ");
        }
        text(' ');
        if (t.ran === 4) {
          text(
            '(Awkward voice) Those scriptures you saw me page through earlier, domo. I thought they were about garden duty. The Oracle has proclaimed sesai to be kindan, forbidden. I would never let hungry eyes touch picture of naked bodies. ',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text('I confess, I have studied them. The taint in my body is massive. I shall perform Harai immediately.');
        }
        text(' ');
        if (t.ran === 6) {
          text(
            'I… use these pictures and stories of naked girls to fill my body with taint and then cleanse it through Harai. It is… a custom among the group of Kenshi I earlier interacted with. It purifies the soul.',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text(
            'Even an emissary of the Oracle is not truly pure. It is a battle still ongoing in my soul. I ask you to be careful and not allow the sins of Ikaanos to corrupt me. ',
          );
        }
        text(' ');
        if (t.ran >= 8) {
          text(
            'The Oracle does not condone seiai, the bodily affection between two bodies, because we are sworn to her and no one else. (Hurried, awkward voice) But… I hope my studies will awaken more understanding. We will not speak more about the subject now.',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback8 === 3) {
    text(' ');
    show(t.girlname, '_girlname');
    text(
      ' is a tinkering hobbyist. Repairing old electronics, building models and fixing broken stuff in general feels almost like meditation for ',
    );
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(
      '. <br><br><strong>INSIGHT REACHED:</strong>' +
        ' This NPC gets an additional -1/day Disrepair score if assigned as a Janitor. ',
    );
  }
  text(' ');
  if (t.npc.aback8 === 4) {
    text(' ');
    show(t.girlname, '_girlname');
    text(' is an amateur astronomer. The endless skies above ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(
      ' have always been an inspiring vista, offering both comfort and wonder. <br><br><strong>' +
        'INSIGHT REACHED:</strong>' +
        ' This NPC gets an additional +1 Happiness and +1 Affection (cap: Amiable) during a "Viewing The Stars" event. ',
    );
  }
  text(' ');
  if (t.npc.aback8 === 5) {
    text(' ');
    show(t.girlname, '_girlname');
    text(' has taken ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' family background to an almost spiritual level – fighting is a sacred artform that ');
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(
      ' tries to perfect through rigorous training. <br><br><strong>INSIGHT REACHED:</strong>' +
        ' This NPC receives a +10 chance score during training sessions (Melee &amp; Ranged, cap: 120). ',
    );
  }
  text(' ');
  if (t.npc.aback8 === 6) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'soccer';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'soccer';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'dueling';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'basketball';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'water sports';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'tennis';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'aerodisk';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'wrestling';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Raikan football';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'baseball';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'horse racing';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'rugby';
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    text(' has a big sports interest which has contributed to ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' being in good, physical shape. <br><br><strong>Details:</strong> ');
    show(t.reason, '_reason');
    text('. ');
  }
  text('  ');
  if (t.npc.aback8 === 7) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Black metal music and its culture';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'Heavy meal';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Aero Disco';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Italo Disco';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'The Eighties music and culture';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Classical Music';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Medieval music';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Pop music';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Rock music';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Techno and Trance';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Verrano music';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'IC pop music';
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    text(' has a particular interest in music. While ');
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' has often sung along to ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' favorite tunes, this interest has never developed into any formal musical training, leaving ');
    show(t.girlname, '_girlname');
    html(' with enthusiasm rather than technical skill. <br><br><strong>Favorite music:</strong> ');
    show(t.reason, '_reason');
    text('. ');
  }
  text(' ');
  if (t.npc.aback8 === 8) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Lovecraftian worlds';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'Fantasy';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'old Earth thrillers';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Medieval';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'The Eighties';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Enlightenment era';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Pirates';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Horror';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Splatterpunk';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'World of Gor';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'US Deep south';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Fantasy';
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    text(' has always enjoyed telling and writing stories, ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    html(' mind often drifting away into other worlds. <br><br><strong>Favorite setting:</strong> ');
    show(t.reason, '_reason');
    text('. ');
  }
  text(' ');
  if (t.npc.aback8 === 9) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'D&D (Forgotten Realms)';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'D&D (Ravenloft)';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Lovecraft';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Medieval';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = 'Symbaroum';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Ars Magica';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Modern horror';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Horror';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Cyberpunk (2399)';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Houserules (fantasy)';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Houserules (horror)';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Pathfinder';
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    text(
      ' started enjoying roleplaying games from an early age and has since developed a strong tendency to drift into imagined worlds, finding comfort and escape in stories beyond ',
    );
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    html(' own reality. <br><br><strong>Favorite game/setting:</strong> ');
    show(t.reason, '_reason');
    html('. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.aback === -2 || t.npc.aback === -1 || t.npc.aback === 0) {
        text(' ');
        if (t.ran === 1) {
          text(
            'Playing those games, when we huddled in dark, abandoned factories during the night, were what kept us going.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text("We'd sit in corners and make up whole worlds just to escape the streets for a little while.");
        }
        text(' ');
        if (t.ran === 3) {
          text('Even in hunger or cold, pretending to be knights or explorers gave us hope.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Those little games made us forget, even if only for a moment, that life out there was brutal.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'I remember crafting stories and roles for us - sometimes we’d be heroes, sometimes rogues - but always free. (Laughs) And filthy rich.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            'We weren’t much, just kids in the alleys, but in our games, we could be anything. Kings, renowned knights… Purses brimming with cash.',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text('Roleplaying gave me a sense of control I never had on the streets. It kept me alive, in some ways.');
        }
        text(' ');
        if (t.ran === 8) {
          text('Some nights, we’d play until dawn, forgetting the cold and the hunger - lost in our imagined worlds.');
        }
        text(' ');
        if (t.ran === 9) {
          text(
            'Those games taught me strategy, teamwork and how to think on my feet long before anyone called it a skill.',
          );
        }
        text(' ');
        if (t.ran === 10) {
          text(
            'Even now, I can still hear the clatter of dice and the laughter echoing through abandoned buildings. Ah. Great times.',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text('I’ve always loved losing myself in games, imagining stories and worlds far away from my own life.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Creating characters and telling their stories has always been my favorite escape.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Even on the hardest days, I could always dive into a game and feel a sense of control.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Roleplaying taught me to see things from other perspectives, which came in handy more than once.');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'I spent hours plotting adventures and strategies, sometimes more invested than in real life. Ah. I miss those days.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            'Those games showed me the thrill of choices and consequences, long before I understood them in reality. So it kinda prepared me for the life that lay ahead.',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text('I still remember the first time I created a world of my own… It felt like magic.');
        }
        text(' ');
        if (t.ran === 8) {
          text('Playing together with friends or strangers always taught me teamwork, patience and improvisation.');
        }
        text(' ');
        if (t.ran === 9) {
          text('I loved exploring imaginary lands, sometimes learning more about myself in the process.');
        }
        text(' ');
        if (t.ran === 10) {
          text('Even now, thinking back to those games reminds me how imagination can shape who we are. Right?');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback8 === 10) {
    text(' ');
    show(t.girlname, '_girlname');
    text(' has always felt inspired by poetry, which now holds a special place in ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    html(' heart. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('I am but a leaf, driven by the wind.');
      }
      text(' ');
      if (t.ran === 2) {
        text('You know that words are the only things that ever truly stay?');
      }
      text(' ');
      if (t.ran === 3) {
        text('A single line can hold more truth than a lifetime of silence.');
      }
      text(' ');
      if (t.ran === 4) {
        text('I write to understand the parts of myself I cannot speak.');
      }
      text(' ');
      if (t.ran === 5) {
        text("It's hard, but oh so rewarding trying to but Raana's atmosphere into words.");
      }
      text(' ');
      if (t.ran === 6) {
        text('The world around me kinda feels quieter when I shape it into verse.');
      }
      text(' ');
      if (t.ran === 7) {
        text("I'd love to read you some of my poems one day. My urge to write what I'm thinking is so strong…");
      }
      text(' ');
      if (t.ran === 8) {
        text('The saga of this world earns to be written down.');
      }
      text(' ');
      if (t.ran === 9) {
        text("I chase meaning. Glory, honor… All that really doesn't matter.");
      }
      text(' ');
      if (t.ran === 10) {
        text("What are your thoughts on the creations spawned by old-Earth's great poets?");
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback8 === 11) {
    text(' ');
    if (t.npc.aback <= 13) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'a 20th century comic book';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = "a piece of a colony ship's hull";
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'an old pre-Severance watch';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'a cracked data slate';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'a rusted military dog tag';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'a worn deck of antique playing cards';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'a faded photograph from Old Earth';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'a salvaged navigation chip';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'a chipped ceramic figurine from Old Earth';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'an old field journal';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'an energy cell';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'a bundle of 20th century currency notes';
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'a pristine Old Earth first-edition book';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'a durasteel icon from Old Earth';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'an 18th century relic';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'a preserved AI core from the early expansion era';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = "a ceremonial officer's blade from the Border Wars";
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'a holy idol from a fallen exotic cult';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'a rare Old Earth art piece';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'an ancient beryll ape artifact';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'a signed artifact from a historic Ikaanian figure';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'a sealed container of unknown origin';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'a set of dried leaves from the planet of Astarox 4';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'a preserved artifact from the Remiken solar system';
        text(' ');
      }
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    text(' has always enjoyed collecting rare relics, mostly from the pre-Severance era. ');
    if (t.npc.aback <= 13) {
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' collections were mostly of the cheaper kind, considering ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' poor background.');
    }
    html('<br><br><strong>Most valued piece:</strong> ');
    show(t.reason, '_reason');
    html('. <br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text("There's something about old relics… like they're still holding onto pieces of the past. ");
        if (t.npc.aback === -20) {
          text("In the Imperial City, we have several museums about our people's past, filled with ancient relics.");
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text('I used to collect whatever I could find, anything with a story attached to it.');
      }
      text(' ');
      if (t.ran === 3) {
        text('Some things feel… different when you hold them. Like they remember. ');
        if (t.npc.aback === -20) {
          text('The Oracle says all objects have a soul. I can feel it, so strongly.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 4) {
        text("Not all relics are valuable. But some are… in ways people don't understand. ");
        if (t.npc.aback === -20) {
          text('The Oracle says all objects have a soul. I believe that, strongly.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 5) {
        text("I've always enjoyed collecting artifacts.");
      }
      text(' ');
      if (t.ran === 6) {
        text("It's not about the object, it's about what it's been through. ");
        if (t.npc.aback === -20) {
          text('All things have Tamashii, a soul.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 7) {
        text('Unearthing relics has an almost erotic feel to it…');
      }
      text(' ');
      if (t.ran === 8) {
        text('I liked finding things that are forgotten.');
      }
      text(' ');
      if (t.ran === 9) {
        text('I started off collecting out of sheer curiosity.');
      }
      text(' ');
      if (t.ran >= 10) {
        text('Every relic carries a story.');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.npc.aback8 === 12) {
    text(' ');
    if (t.npc.aback9 <= 1) {
      text(' ');
      t.reason = 'Vegetarian food';
      text(' ');
    } else if (t.npc.aback9 <= 2) {
      t.reason = 'Seafood';
      text(' ');
    } else if (t.npc.aback9 <= 3) {
      t.reason = 'Fenner meat';
      text(' ');
    } else if (t.npc.aback9 <= 4) {
      t.reason = 'Game meat';
      text(' ');
    } else if (t.npc.aback9 <= 5) {
      t.reason = '21st century food';
      text(' ');
    } else if (t.npc.aback9 <= 6) {
      t.reason = 'Pastries and desserts';
      text(' ');
    } else if (t.npc.aback9 <= 7) {
      t.reason = 'Meat dishes';
      text(' ');
    } else if (t.npc.aback9 <= 8) {
      t.reason = 'Pizza and hamburgers';
      text(' ');
    } else if (t.npc.aback9 <= 9) {
      t.reason = 'Italian cuisine';
      text(' ');
    } else if (t.npc.aback9 <= 10) {
      t.reason = 'Creole cuisine';
      text(' ');
    } else if (t.npc.aback9 <= 11) {
      t.reason = 'Scandinavian cuisine';
      text(' ');
    } else if (t.npc.aback9 <= 12) {
      t.reason = 'Hungarian cuisine';
      text(' ');
    }
    text('  ');
    if (t.npc.aback === -20) {
      text(' ');
      if (t.npc.aback9 <= 1) {
        text(' ');
        t.reason = 'Vegetarian food';
        text(' ');
      } else if (t.npc.aback9 <= 2) {
        t.reason = 'Seafood';
        text(' ');
      } else if (t.npc.aback9 <= 3) {
        t.reason = 'Fenner meat';
        text(' ');
      } else if (t.npc.aback9 <= 4) {
        t.reason = 'Game meat';
        text(' ');
      } else if (t.npc.aback9 <= 5) {
        t.reason = 'Yanai steaks';
        text(' ');
      } else if (t.npc.aback9 <= 6) {
        t.reason = 'Yanai desserts';
        text(' ');
      } else if (t.npc.aback9 <= 7) {
        t.reason = 'Prometheus seafood';
        text(' ');
      } else if (t.npc.aback9 <= 8) {
        t.reason = 'Hakusani pastries';
        text(' ');
      } else if (t.npc.aback9 <= 9) {
        t.reason = 'Luxury Mochi';
        text(' ');
      } else if (t.npc.aback9 <= 10) {
        t.reason = 'Soba with accessories';
        text(' ');
      } else if (t.npc.aback9 <= 11) {
        t.reason = 'Yakizakana (Grilled fish)';
        text(' ');
      } else if (t.npc.aback9 <= 12) {
        t.reason = 'Nimono (Seafood)';
        text(' ');
      }
      text(' ');
    }
    text(' ');
    show(t.girlname, '_girlname');
    html(
      ' has always taken pleasure in cooking and blending ingredients to make distinctive and memorable meals. <br>' +
        '<br><strong>INSIGHT REACHED:</strong> Assigning ',
    );
    show(t.girlname, '_girlname');
    html(
      ' as a Head Chef provides an additional +2 <em>Chef Happiness bonus</em>' +
        ' to all NPCs in your household.  <br><br>',
    );
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text("Put me in the kitchen, and I promise you I'll make your household stand out.");
      }
      text(' ');
      if (t.ran === 2) {
        text("Food is life. It's more important than anything. Why not make it good?");
      }
      text(' ');
      if (t.ran === 3) {
        text("Even a small traveler's biscuit can be made into an exotic meal that blows the eater's mind away.");
      }
      text(' ');
      if (t.ran === 4) {
        text('Every bite should feel like a denaar rush.');
      }
      text(' ');
      if (t.ran === 5) {
        text("It's always been my main priority in life.");
      }
      text(' ');
      if (t.ran === 6) {
        text("The world around me feels safer when I'm around an oven or a fire.");
      }
      text(' ');
      if (t.ran === 7) {
        text('Every meal should be unique.');
      }
      text(' ');
      if (t.ran >= 8) {
        if (t.npc.aback <= 19) {
          text(
            "I come from a simple background, but that shouldn't stop my people from experiencing a delicious meal.",
          );
        } else {
          text('Where I grew up, we always had food in abundance. Why not make the best of it?');
        }
      }
      text(' ');
    });
    html('<br><br><strong>Favorite food:</strong> ');
    show(t.reason, '_reason');
    text('. ');
  }
  text(' ');
  if (t.npc.aback8 === 13) {
    text(' ');
    if (t.npc.aback <= 20 || t.npc.aback === 38) {
      text(' Earlier in ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' youth, ');
      show(t.girlname, '_girlname');
      text(
        ' developed a strong fascination with motorized vehicles, from ethanol-powered merchant wagons to electrically driven carts. This special interest gave ',
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' improved mechanical and science skills. ');
      if (t.npc.aback === -20) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>You believe Hakusan is medieval? We have technology, just like in Ikaanos.</em> ');
      }
      text('  ');
    } else {
      text(' Due to ');
      show(t.girlnames, '_girlnames');
      html(' privileged background, combined with a <strong>fascination for motorized vehicles</strong>, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' became involved in the revver culture of Emerald City. The revvers consist mostly of rich emkids that compete against each other in races driving ethanol-driven automobiles in speeds of up to 80 mph.  <br>' +
          '<br> This interest has given ',
      );
      show(t.girlname, '_girlname');
      html(' improved knowledge within mechanics and science. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('We could keep whole neighborhoods up at night.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'One race could cost a car up to $400 in ethanol. We only used the pristine stuff, with oil additives. ',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('The smells, the sounds… I miss it. ');
          if (t.npc.sex === 0) {
            text('It was mostly the guys doing the driving, but I enjoyed every part of the culture.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text('We could spend several days in a row adjusting camshafts and tuning engines… ');
          if (t.npc.sex === 0) {
            text('Most revvies were guys, but that didn’t stop me from getting my hands dirty.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 6) {
          text('Several of my friends got killed driving too fast or too reckless. But it was all part of the sport. ');
        }
        text(' ');
        if (t.ran === 7) {
          text(
            "It was never about the prize money. Driving in those speeds… It was magical… Unmatched by anything else. Except for those boring space shuttles going up to The Sen'. But throttling your way across a pre-Severance, broken-up tarmac made you feel more alive than anything. ",
          );
        }
        text(' ');
        if (t.ran >= 8) {
          text(
            'It was all about knowing the limitations of your engine. A good revver could push it up to 10k RPM without any issues. ',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.aback8 >= 14) {
    text(' ');
    show(t.girlname, '_girlname');
    text(' doesn’t have any particular interests.  ');
  }
}
