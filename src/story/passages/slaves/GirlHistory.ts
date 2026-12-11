// Migrated from Twine passage "GirlHistory" (tags: nobr).
import { spyderBackground, spyderHopes } from '../../lib/spy-history';
import {
  action,
  el,
  hovertip,
  html,
  include,
  link,
  linkReplace,
  passage,
  popup,
  random,
  s,
  show,
  t,
  text,
} from '../../api';

export const meta = { name: 'GirlHistory', tags: ['nobr'] };

export default function p_GirlHistory() {
  t.passage = passage();
  s.descroll2 = random(1, 5);
  if (s.girlid >= 100) {
    text(' ');
    if (s.girlid === 206) {
      t.back = -23;
    }
    text(' ');
    if (s.girlid === 211) {
      t.back = -28;
    }
    text(' ');
  }
  t.girlid = s.girlid;
  t.body = s.body;
  t.age = s.age;
  t.girlname = s.girlname;
  t.name = s.girlname;
  t.lastname = t.last;
  t.girlnames = s.girlnames;
  t.scarefactor = s.scarefactor;
  t.likesadist = s.likesadist;
  t.willpower = s.willpower;
  t.callname = s.callname;
  t.last = s.last;
  t.fear = s.afraid;
  t.masterlove = s.masterlove;
  t.disp = t.masterlove;
  t.resp = 0;
  t.fe = 0;
  t.willp = 0;
  if (t.respect >= 10) {
    t.masterlove += 10;
    text(' ');
    t.disp += 10;
    text(' ');
    t.resp += 10;
    text(' ');
  }
  if (t.respect >= 20) {
    t.masterlove += 10;
    t.disp += 10;
    t.resp += 10;
    text('  ');
  }
  if (t.respect >= 30) {
    t.masterlove += 10;
    t.disp += 10;
    text(' ');
    t.resp += 10;
    text(' ');
  }
  if (t.respect >= 50) {
    t.masterlove += 10;
    t.disp += 10;
    t.resp += 10;
    text('  ');
  }
  if (t.fear >= 5) {
    t.masterlove += 5;
    t.disp += 5;
    text(' ');
    t.fe += 5;
    text(' ');
  }
  if (t.fear >= 10) {
    t.masterlove += 10;
    t.disp += 10;
    text(' ');
    t.fe += 10;
    text(' ');
  }
  if (t.fear >= 25) {
    t.masterlove += 10;
    t.disp += 10;
    text(' ');
    t.fe += 10;
    text(' ');
  }
  if (t.willpower <= 9) {
    t.masterlove += 10;
    t.disp += 10;
    t.willp += 10;
    text('  ');
  }
  if (t.willpower <= 0) {
    t.masterlove += 10;
    t.disp += 10;
    text(' ');
    t.willp += 10;
    text(' ');
  }
  if (s.action === 2 || t.wback === true) {
    text(' ');
    if (s.action1 === false && s.action2 === false) {
      text('Hoping that ');
      show(t.girlnames, '_girlnames');
      text('  ');
      hovertip(
        () => {
          html(' <strong>- Disposition modifiers –</strong><br><strong>Affection:</strong> ');
          if (t.npc.masterlove >= 0) {
            text('+');
          }
          show(t.npc.masterlove, '_npc.masterlove');
          html('.<br><strong>Respect:</strong> +');
          show(t.resp, '_resp');
          html('.<br><strong>Fear:</strong> +');
          show(t.fe, '_fe');
          html('.<br><strong>Willpower:</strong> +');
          show(t.willp, '_willp');
          html('.<br>');
        },
        () => {
          html('<div class="red">Disposition</div>');
        },
      );
      text(' toward you is sufficient enough, you ask ');
      if (t.sex === 0) {
        text('the girl');
      } else {
        text('him');
      }
      text(' about ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' background and history, trying to find any useful or interesting information that could build your relationship or be used in other ways. <br>' +
          '<br>',
      );
    }
    text(' ');
    if (t.masterlove >= 20 && s.action1 === false && s.action2 === false && t.girlid <= 22 && t.girlid !== 16) {
      html(' You’ve managed to gather the following information so far: <br><br>');
    }
    text(' ');
    if (t.masterlove <= 19 && t.willpower <= 0) {
      text(' ');
      el('b', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text('  ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.status !== 10) {
          text(' ');
          if (s.descroll2 === 1) {
            text('I… My former life is unimportant, I only live to… to serve you, ');
            show(t.callname, '_callname');
            text('… (shivering voice)');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('It’s nothing important, ');
            show(t.callname, '_callname');
            text('. I live in the… in the present, where master’s little cunt-whore’s only purpose is to please you… ');
            if (t.scarefactor >= 2) {
              text('(shivering voice)');
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I’ve forgotten');
            if (t.scarefactor >= 1) {
              text(' (faint sobbing)');
            }
            text('. Thoughts about your ');
            if (s.cock >= 3) {
              text('massive');
            }
            text(' cock is the only thing occupying my mind. It’s my only purpose in life.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I only live to serve you');
            if (t.scarefactor >= 2) {
              text(' (faint sobbing)');
            }
            text('. All other… things are unimportant.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I live to serve you, ');
            show(t.callname, '_callname');
            text('. Who master’s little whore was before all this is unimportant. ');
            if (s.cock >= 3) {
              text("I worship your enormous manhood. It's my God.");
            }
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'Husband… There is… Nothing interesting to discuss. I only live to serve you as wife, fuck-toy and aid.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'I am but a vessel for your children and a container to hold your manhood. There is nothing worth discussing.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I only live to serve you. There is nothing to discuss.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('But… Husband…? My former life is unimportant. I only live… to service you.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("I am your wife, that's all that matters. There is no need to discuss my former life.");
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      show(t.girlname, '_girlname');
      text(" says what's expected of ");
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' but is otherwise reluctant to share anything about ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' past. You have to raise your ');
      show(t.callit, '_callit');
      text("'s Disposition if you want to learn more. ");
    }
    text(' ');
    if (t.masterlove <= 4 && t.willpower >= 1) {
      text(' Your ');
      show(t.callit, '_callit');
      text(' ');
      if (t.masterlove <= 0) {
        text('hates you and refuses to share');
      } else {
        text('despises you and will not share');
      }
      text(' anything about ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' past. <br><br>');
      if (t.willpower >= 25) {
        text(' ');
        if (t.npc.status !== 10) {
          text(' ');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(' <em>You’re not my friend! You’re just a savage beast! Leave me alone!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(' <em>I have nothing to say to you. Get lost, asshole!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(' <em>Fuck you! I’ll never tell you anything. And I’ll never be your friend!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(' <em>Get lost! I don’t want to talk to you.</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(' <em>Just leave me alone ok? I don’t want to talk to you. You’re despicable!</em>');
          }
          text(' ');
        } else {
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                'Fuck you. Okay? I might be your wife but that doesn’t mean we have to be all nice and discuss personal stuff.',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'I don’t know why I agreed to become your wife but it certainly doesn’t involve chatting about our pasts, okay? Get lost. Please.',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "Oh, you're suddenly interested in me? Hey, I'm grateful for not being a slave anymore, but that doesn’t mean I've forgotten what you've done.",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Get lost. Okay, dear husband?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("You're still an asshole, and I will not get personal with you. Even if we're married now.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.status !== 10) {
            text(' ');
            if (s.descroll2 === 1) {
              text('I… I don’t want to discuss this you. Leave me alone!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Please, just leave me alone! I don’t think you're really interested!");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I refuse to speak with you! Leave me alone!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("You've been so mean to me. I… I don’t wanna talk to you!");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("We're not friends! Just leave me alone!");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Please. Husband. I… I don’t want to discuss that right now.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'You still treat me like a whore, despite our marriage. I feel… No obligations to be personal, okay?',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I… I don’t want to get personal, okay? This marriage is only political.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Hey… I agreed to marry you to get some leniency. That doesn't involve getting personal, okay.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I have nothing I want to discuss with you, okay?');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          text('You need to improve ');
          show(t.girlnames, '_girlnames');
          text(' Disposition if you want to attain any information about ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' past.');
        });
      });
      text(' ');
    }
    text(' ');
    if (t.masterlove <= 19 && t.masterlove >= 5 && t.willpower >= 1) {
      text(' Your ');
      show(t.callit, '_callit');
      text(" doesn't want to share anything about ");
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' past right now. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.willpower >= 12) {
          text(' ');
          if (t.npc.status !== 10) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Don’t bother me with questions, please.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("That's something I don’t wanna discuss with you, okay?");
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.body >= 2) {
                text('Please, just leave me alone!');
              } else {
                text("I… I'm afraid of you and I don’t… I don’t wanna share anything you might use against me.");
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (t.masterlove <= 12 && t.willpower >= 35) {
                text('Leave me the fuck alone, asshole! I don’t wanna talk to you!');
              } else {
                text('No… I don’t wanna discuss that. May I go?');
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("That's too personal. Please. Are we done here?");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text("Ehm… Please. No. We are married, but we're certainly not friends.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "Okay, dear husband. We must make one thing clear. We are not friends, okay? So let's just stay away from the personal discussions. Understood?",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(' ');
              if (t.girlid === 1) {
                text(
                  "Sorry, I cannot discuss that. I don't feel relaxed when I'm around you. Okay, husband? You should learn from Mr. Robert. He knew what kindness was.",
                );
              } else {
                text('This… Is not something I want to discuss with you, husband. Okay?');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (t.girlid === 1) {
                text(
                  'I really feel the need to get close with caring husband, but you are still… Not that man, okay? I knew an older man before all this who… Ah, never mind. ',
                );
              } else {
                text('We are far from friends, husband. Please realize that.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('This is something you only discuss with friends, okay? Real friends.');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.status !== 10) {
            text(' ');
            if (s.descroll2 === 1) {
              text("I beg you… That's too personal…");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("There's nothing to discuss really… May I continue with my… chores now?");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Please, ');
              show(t.callname, '_callname');
              text(", that's too personal. And there's nothing to discuss really.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("My previous life is of no interest. There's nothing to discuss.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I have nothing interesting to say really.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text("Please… Husband… That's way too personal.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Nah, I hope you don’t mind but I don’t want to discuss that, okay?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Please. I know we're married but… That's way too personal.");
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text('I know my duties as a wife… But… Revealing my past is not part of that, okay?');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          text('You need to improve your Disposition with ');
          show(t.girlname, '_girlname');
          text(' if you want to delve deeper into ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' past.');
        });
      });
      text(' ');
    }
    text(' ');
    if (t.girlid === 1) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        show(t.girlname, '_girlname');
        text(
          " has told you about her days as a household maid, before the Kymanto Syndicate bought her. She was sold into domestic slavery at the age of eleven, along with her parents and twin sister, to a Timberlord, whose palace stood massive and proud about a day's walk outside ",
        );
        action('The Great City.', () => {
          s.history = 1;
          popup('History');
        });
        html(
          '<br><br>' +
            '  The Timberlord, Charles Robárt (called Mr. Robert by his servants), ended up in prison after some controversies and had to sell his property, including ',
        );
        show(t.girlname, '_girlname');
        text(
          ' and her family. The girl’s parents were relocated to the great ranches even further away from civilization but ',
        );
        show(t.girlname, '_girlname');
        html(
          ' and her sister, both blessed with slender, durable bodies, became a natural grab for the entertainment industry. <br>' +
            '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              if (t.isinwife === true) {
                link('More information available!', t.passage, () => {
                  s.action1 = true;
                });
              } else {
                link('More information available!', t.passage, () => {
                  s.action1 = true;
                });
              }
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        text(' You have concluded that ');
        show(t.girlnames, '_girlnames');
        html(
          ' great-great-grandparents belonged to an honored family that arrived with the second wave of settlers. Three generations of her kin made their living by repairing computer hardware and supposedly amassed a substantial wealth from their expert knowledge of technology and science.<br>' +
            '<br>',
        );
        action('The severance', () => {
          s.history = 2;
          popup('History');
        });
        text(
          ", a catastrophic event that shocked Raana's inhabitants in 2290, caused an abysmal economic decline that slowly impoverished the girl’s family, who finally had to sell themselves into slavery to the Timberlord she mentioned before. But ",
        );
        show(t.girlnames, '_girlnames');
        html(
          ' parents took great pride in their knowledge, all the way to the end, despite the last years of destitution. <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        html(' has also repeatedly mentioned her sister, <strong>Tori</strong>, who’s currently ');
        if (s.npc.av42.state <= 0) {
          text('living under unknown conditions as a slave-maid somewhere in Ikaanos');
        } else {
          text('a part of your household');
        }
        html('. <br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition to learn more!');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              if (t.isinwife === true) {
                link('More information available!', 'WInt', () => {
                  s.action2 = true;
                });
              } else {
                link('More information available!', t.passage, () => {
                  s.action2 = true;
                });
              }
            });
          }
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' ');
        show(t.girlname, '_girlname');
        text(
          ' has trusted you enough to share her most intimate and personal memories – crowned by the girl’s early childhood years, which had an abundance of joy and positive experiences. Her caring parents taught their daughter everything they knew and ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' solid upbringing made her the careful woman she is today. There’s one especially interesting detail that the girl mentioned:<br>' +
            '<br>',
        );
        el('em', {}, () => {
          text(
            "You know, my parents didn’t quite lose everything. We had something stuffed away in the hidden room my father used for repairing computers. It's in our apartment. My father said that soldiers would take it if they knew we had it. It was something from… ",
          );
          action('The Mastersphere', () => {
            s.history = 3;
            popup('History');
          });
          text(
            "  that orbits Raana. A grid key. A key that'll give you access to the encrypted data files that were lost when Harnassy's network crashed a long time ago. And I think it’s still there, locked away. Hidden from anyone who doesn’t know where to look. The thing is… Our home was included when Mr. Robert purchased us. He actually used it as a sleep-over apartment when he took us girls to the city. Kind of him to let us re-live our past like that. Oh, you're probably gonna need a hacking device as Mr. Robert used that place to store stuff. He changed the code because he didn't want us girls walking around in there for some reason.",
          );
        });
        html('<br><br>');
        if (s.quest_lovi === undefined) {
          text(' ');
          el('b', {}, () => {
            el('em', {}, () => {
              action('Worth checking out?', () => {
                s.history = 6;
                s.quest_lovi = 1;
                delete s.quest_lov;
                popup('History');
              });
            });
          });
          text(' ');
        }
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 2) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          ' has told you about her troubled past and the series of unlucky events that lead to her enslavement by the Kymanto Syndicate.<br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        text(
          ' was already an orphan at the age of five and her two older brothers quickly molded the young girl into an impoverished existence of petty crime and begging. This was a rather happy period in ',
        );
        show(t.girlnames, '_girlnames');
        text(
          ' life, contradictory to what one might think; a time of freedom and urchin traditions that taught the girl how it felt to belong to a real family. A feeling her parents could never provide for her. ',
        );
        el('b', {}, () => {
          html('<br><br>');
          if (t.masterlove <= 29) {
            text('Raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition to learn more!');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        text(' ');
        show(t.girlnames, '_girlnames');
        html(
          ' life as a street-smart girl took a turn for the worse when she got involved with an older boyfriend and his hazardous burglar adventures.  <br>' +
            '<br> For five years, the girl took part in several smuggler runs between ',
        );
        el('b', {}, () => {
          action('The Kingdom of David', () => {
            s.history = 4;
            popup('History');
          });
        });
        text(' and Ikaanos, robbed resource deliveries to the Irendorian forts and made a few daring heists inside ');
        el('b', {}, () => {
          action('The Great City', () => {
            s.history = 1;
            popup('History');
          });
        });
        html(
          '. <br><br>' +
            'Unfortunately, her glorious days as a successful raider came to a bitter end when the Kymanto Syndicate proved to be too tough of an opponent as the gang tried to rob one of their slave transports. Several of ',
        );
        show(t.girlnames, '_girlnames');
        html(
          " friends ended up dead and The Republic's judges sentenced the girl and three other survivors to a life of slavery – within the organization they tried to rob. This was two months before ending up in your household. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text('Raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition to learn more!');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          ' has trusted you enough to talk about her former family’s way of life when they didn’t engage in criminal activities. In fact, one single heist could supply the group with enough wealth and food to last for six months, granting long swaths of free-time between the violent robberies. <br>' +
            '<br><em>Westside Punks</em>' +
            ', as the group called themselves, had a small forest village about 40 miles north of Ikaanos, where they lived a carefree life bartering with first wavers, indulging in naked dancing and other hippiesque activities most of the year. <br>' +
            '<br>',
        );
        if (s.quest_reb !== 5) {
          html(
            ' Rebecca has also told you about a hidden cache of goods that should remain undiscovered thanks to its very special location. Attempting to retrieve the cache would require a costly expedition through the jungles outside Ikaanos, however. <br>' +
              '<br>',
          );
        }
        text(' ');
        if (s.quest_reb === undefined) {
          text(' ');
          el('b', {}, () => {
            el('em', {}, () => {
              action('Worth checking out?', () => {
                s.history = 7;
                popup('History');
              });
            });
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 3) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " Amelia has told you about her upbringing as the daughter of a leather tanner that met a grim fate during one of his walks in the jungles. A monstrous lizard completely devoured him and left a family of six without a father. The only setback from his death was economic, however, as Amelia's dad ruled his family with the cruelty of an unloving patriarch, that regularly abused her mother and older sisters.  <br>" +
            '<div class="tex10px"><br></div>' +
            ' The time right after the crunching fate of their father was peaceful and happy, but unfortunately short, as very few single mothers with five children can endure the onset of poverty in a place like Ikaanos. <br>' +
            '<div class="tex10px"><br></div>' +
            ' To avoid famine, Amelia, then aged 13, saw no other choice than to enter the bonds of slavery. She ended up spending five years with a demanding older Whitehaven recluse that used her both sexually and for domestic labor. <br>' +
            '<div class="tex10px"><br></div>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text('Raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " adapted to a life in servitude as she became older, and learned to enjoy most of the benefits involving slavery. When she was 19, Amelia's owner died in a gunfight, and she was set free by the Ikaanian government. Shortly after, Amelia chose to voluntarily enter slavery again, as the mistress of a shunned Spheremaster that lived a reclusive life on the surface of Raana.  <br>" +
            '<br> Two and a half years passed, and ',
        );
        show(t.girlname, '_girlname');
        html(
          " learned the art of pleasing a man; in this case, a man three times her age that buried his sorrows in the young girl's bosom, with a hunger that pulled her to the brink of what her body could endure. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          " The Spheremaster, named Ferando Di Silvio, turned more devious as the years passed, distraught by his fate as an outcast; a fallen God from the skies that could never return home. He projected his fury at his slave, and the old orgies of unending blowjobs that were common at first transformed into nightly bondage sessions that taught Amelia about the depths of a sadistic mind. Months passed, filled with scheduled whipping sessions, permanently inserted butt-plugs and a diet consisting of cum and whatever the girl's owner threw at his slave when he was feeling generous. <br>" +
            '<br>' +
            " Amelia talks about this like it's an everyday thing, though; like she either accepted it as natural, or that some part of her enjoyed it. <br>" +
            '<br>' +
            " Amelia's master eventually perished of old age and Kymanto Hall snatched his vast lands in an auction that also included his slave and other belongings. One thing that Amelia knows Kymanto never discovered is a hidden building on the property, a place Di Silvio called <em>" +
            'The gate</em>' +
            ". Your slave is oblivious about its use or powers, and its exact location, but it was something her former master held dear, and Amelia has offered to take you to his old lands, Ashbury Estate, if you're up for a long expedition outside the city. ",
        );
        if (s.quest_amel === undefined) {
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              action('Worth checking out?', () => {
                s.history = 34;
                s.quest_amel = 1;
                popup('History');
              });
            });
          });
          text(' ');
        }
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 4) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(
          ' During a large part of her time on Raana, Juno lived a quiet and uneventful life in the household of her father, Callestor Rowena. Callestor is a tradesman in the town of ',
        );
        el('b', {}, () => {
          action('New Eden', () => {
            s.history = 4;
            popup('History');
          });
        });
        html(
          ', where he dabbles in a wide array of business – contraband from Ikaanos, natural remedies, and pelts gathered by a small army of hired trappers, just to name a few. <br>' +
            '<br>Juno moved in with her uncle in Ikaanos right before ',
        );
        el('b', {}, () => {
          action('The Border Wars', () => {
            s.history = 12;
            popup('History');
          });
        });
        text(
          ", and learned from him about humankind's long and magnificent history. Contrary to the past-worshipping people of Ikaanos, New Eden's inhabitants, offspring from ",
        );
        el('b', {}, () => {
          action('The First Wave', () => {
            s.history = 13;
            popup('History');
          });
        });
        html(
          ', forgot most of their heritage during a century of forest-dwelling chaos that favored those who gathered food more than gatherers of scripture and history.   <br>' +
            '<div class="tex2px"><br></div>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text('Raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more!');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          " Juno's uncle was a book collector, and tried to make a business by producing cheap literature and investing his technological knowledge in letter-pressing machines. <br>" +
            '<br>' +
            ' Her uncle set up a factory right outside the city, but ran into unexpected trouble from other book dealers in town – one of them was the owner of <em>' +
            'Secret Garden Bookstore</em>' +
            ". According to Juno, the store owner, Diana, is a dangerous woman who's into other devious business than just selling printed literature. Her uncle was onto something about Diana. But suddenly, only two days after confronting his enemy with proof that could send her to a work camp, a speeding horse cart hit and killed Mr. Rowena. The same day, raiders attacked his factory and burned it to the ground, after snatching up Juno as their captive.  <br>" +
            '<br> Two weeks later, you stepped in and saved the girl from her dreadful captivity.      <br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          " Juno would like nothing more than to get back to her father in New Eden, and she suggests that you should follow her and leave the forsaken lands of Ikaanos behind. It would be a new adventure and a chance for you to join in humanity's only opportunity to regain their natural state of freedom and modesty. <br>" +
            '<br>' +
            " However, the girl implores you to forget all about humankind's history before leaving with her. In history lies remembrance. In remembrance lies mimicry. What humans have done is nothing to be proud of. This is Juno's mantra, and after learning all there is to know about her ancestry, she's convinced that the human race must leave the past behind if they're going to survive on Raana.  ",
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 5) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " Piper has mentioned some parts of her earlier life before ending up as a devout slave to her first master. The girl's father was a known scientist, <em>" +
            'Laggard Holdman</em>' +
            " - a tribalist-turned-technologist, piously researching ways to retrofit and reverse-engineer quantum computers. Piper's first baby steps were in a cellar filled with electrical wires and used motherboards, but she never acquainted herself with the unseen universe of microchips and binary transmissions.<br>" +
            '<br>' +
            " After reaching her teens, Piper set out and trekked the world on her own. She was childishly naive and gullible, traits that didn't do her any good, and six months after leaving the safety of a quiet but loving home, Piper found herself bound to a master's bed with a slave's collar around her neck. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            show(t.girlname, '_girlname');
            text(' will reveal more if you raise her Disposition! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        text(' Fortunately, ');
        show(t.girlnames, '_girlnames');
        html(
          ' first master was far away from the brute, meat-fucking slaveowners that usually snatch up lost girls from the streets. Mr. Fallon, a lean, sandy-haired young man, was a meticulous researcher within the Explorers guild and used the same care with slaves as he did with strange alien artifacts that he studied in his laboratory.<br>' +
            '<br>' +
            ' While minding the pleasures of his menials, Mr. Fallon still did indulge them in games of perverted bondage that Piper seems to have appreciated with an almost religious zeal. She underwent long hours tied up in weird contraptions, endured sessions of mild but painful caning, and spent months walking only on all fours. <br>' +
            '<br>' +
            " It was underneath Mr. Fallon's wooden desk, lodged obediently between his legs, that Piper learned not only about the pleasures of servitude but also about the avid researcher's strange and adventurous life. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            show(t.girlname, '_girlname');
            text(' will reveal more if you raise her Disposition! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(
          ' Four years ago, Mr. Fallon met his fate as the lead scientist in a lost expedition, sent out to study some unusual rock formations in the jungles far away from human civilization. ',
        );
        if (s.thetrip >= 1) {
          html('<br><br>');
          el('strong', {}, () => {
            el('em', {}, () => {
              text(
                'What are the odds? You were a member of that troop of unlucky bastards! Yes, of course, Mr. Fallon, the scientist! ',
              );
              if (s.semenswallowed >= 1) {
                text("You've dumped your load in the same slave's mouth as that scrupulous twat. Interesting.");
              } else {
                text("You're now the owner of that scrupulous twat's old property. Interesting.");
              }
            });
          });
          text(' ');
        }
        html(
          '<br><br>' +
            " Piper, known for her skills and devotion, later went for a hefty sum at the Crystal Haven slave auctions and ended up as one of the Cyker family's fuck-toys, before moving on to Miss Devious in Whitehaven, where she spent almost three grueling years. ",
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 6) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        show(t.girlname, '_girlname');
        text(
          " didn’t get an easy start. Her parents left her in the care of an elderly couple from North Whitehaven when she was only four years old. The couple didn’t abuse her in any way, but showed very little interest in the girl's emotional life. When ",
        );
        show(t.girlname, '_girlname');
        text(' came of age, she voluntarily entered into an agreement with the elderman ');
        linkReplace(
          'James Cyker',
          () => {
            text(' James Cyker ');
            el('b', {}, () => {
              text('(I know about James. A dirty old man who all young girls should stay away from. ');
              show(t.girlname, '_girlname');
              text(' had no idea who she got herself involved with!)');
            });
          },
          true,
        );
        text(
          '. He was to pay for her tutorage at the Academy, including room and board. The girl was meant to enter into his ',
        );
        linkReplace(
          'service',
          () => {
            html(' service <b>(Mr. Cyker probably fooled the young girl to sign a slave contract)</b>');
          },
          true,
        );
        text(' after a three-year education, working as a scribe and ');
        linkReplace(
          'household servant',
          () => {
            html(
              ' household servant <b>' +
                '(Service would include offering her entire arsenal of holes to the old guy.)</b>',
            );
          },
          true,
        );
        text('. "Unfortunately", James Cyker passed away and all his possessions ended up on auction, including ');
        show(t.girlnames, '_girlnames');
        html(' contract. Old Cooney was the buyer. <br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more!');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        text(' The stay with Old Cooney wasn’t a pleasant experience. He was too busy fucking his other slave so ');
        show(t.girlname, '_girlname');
        text(
          ' never ended up in his bed during the one-week sojourn she endured at his house. A starry night, while Cooney and his guard had their way with ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' co-worker, she sneaked out and ran away, back toward the academy. <br><br>' +
            ' Living with her friends at the boarding home at the Academy was the best years of her life, but the scholar masters refused to let the girl continue her studies since her patron had passed away.  <br>' +
            '<br> It only took two days before a guy called Nakamaro snatched ',
        );
        show(t.girlname, '_girlname');
        text(
          ' from an alley, promising her room and board in exchange for labor at his "laundry establishment". The work was terrible, as one could expect from an offer between a stranger and a gullible teenage street-girl. ',
        );
        show(t.girlname, '_girlname');
        html(
          ' had to work 12-hour shifts at his laundry, seven days a week, dressed in thin clothes that would be eye-pleasing to the guards. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more!');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(' <strong>Adrienne</strong> was a close friend to ');
        show(t.girlname, '_girlname');
        html(
          " at the Academy. You suspect they had a very intimate relationship, trusting each other with their lives as both girls came from a troubled past – that also pulled them into the school's odder clientele, for better or worse.  <br>" +
            '<br> Just a couple of weeks before ',
        );
        show(t.girlname, '_girlname');
        html(
          " lost her patron, Adrienne mysteriously disappeared. An incident that was a much talked-about subject at the Academy, whose great influence and power usually spared the institution from serious incidents. Sadly, nobody investigated what happened to Adrienne, at least not seriously. The Skyguard dismissed it as a runaway girl with a broken heart and Adrienne's patron (her uncle) didn’t demand any further probing into the matter, thinking his niece had just run off with a boy after getting tired of her life at the Academy. <br>" +
            '<br>' +
            ' Michelle has also mentioned that Adrienne was troubled about something in the week leading up to her disappearance. Almost as if she knew something bad was about to happen.  <br>' +
            '<br>',
        );
        if (s.quest_miche >= 15) {
          html(
            " All that is over now, however, after you've rescued Adrienne from The Mad Preacher. <br><br>" +
              '<strong>Michelle:</strong> ',
          );
          el('em', {}, () => {
            text('Thank you for everything, ');
            show(t.npc.callname, '_npc.callname');
            text('.');
          });
          text(' ');
        }
        text(' ');
        if (s.quest_miche === undefined) {
          text(' ');
          el('b', {}, () => {
            el('em', {}, () => {
              action('Worth checking out?', () => {
                s.tutorial = 20;
                s.quest_miche = 1;
                delete s.quest_mich;
                popup('QuestTexts');
              });
            });
          });
          text(' ');
        }
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 7) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " comes from a once sophisticated family. The Boulay's owned considerable lands and estates back in the 2300s and had some influence over the politics of Ikaanos. But that's where the fall from Ikaanos' noble halls started. The family ended up on the losing side and went down together with House Mali who opposed the mayor and led an infamous uprising in 2407 that was thwarted outside Ikaanos' town hall. <br>" +
            '<div class="tex10px"><br></div>',
        );
        show(t.girlname, '_girlname');
        html(
          " was born long after these events, but she saw the crumbling of the last remaining pillars from House Boulay's once grandiose history. When she came of age, her house's name was just a note in the history books and every remaining family member had to struggle like the rest of Ikaanos' working-class.  <br>" +
            '<div class="tex5px"><br></div>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more… ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " got her reading head from her grandmother. At the age of seven, Nicole knew almost everything about House Boulay's great legacy, which she took to heart with a sense of sorrowful pride, swearing that she would do anything to help restore her house's greatness when she grew older. <br>" +
            '<div class="tex10px"><br></div>' +
            " After struggling with her family's leather tanning business for many years, ",
        );
        show(t.girlname, '_girlname');
        html(
          " entered The Academy at age 14 on a family patron's lease. The girl was one of the brightest students in class and advanced to a lecturer's assignment when she was only 20 years old. <br>" +
            '<div class="tex10px"><br></div> But ',
        );
        show(t.girlname, '_girlname');
        html(
          " was hotheaded and unfit for the immovable structures at The Academy. She quit her job at age 23 and started working as a reporter for The White Herald. Something forced her to terminate her assignment, however, and it's been a struggle ever since, which eventually ended up in debts to people who a lonely woman shouldn’t involve herself with at all.  <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more… ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          " Geoffrey Ablon. That's the head director of The White Herald. He's a guy that mixes his cruelty and madness into a deadly cocktail that'll rid anyone who opposes him, no matter how serious it is. <br>" +
            '<div class="tex10px"><br></div>',
        );
        show(t.girlname, '_girlname');
        html(
          " and Geoffrey noticed each other right from the start. At first, Geoffrey's politeness and good looks struck the young woman like lightning, and the two entered a stormy relationship that lasted for several months. <br>" +
            '<div class="tex10px"><br></div>' +
            ' Geoffrey was abusive and, quite frankly, completely mad. He was a psychopath that knew no limits whatsoever. ',
        );
        show(t.girlname, '_girlname');
        html(
          ', startled and scared for her life, had to terminate her employment immediately after refusing Geoffrey, who went on a crusade to destroy the young woman and bury her far out at sea, as he often humorously said he would do to his opponents.    <br>' +
            '<div class="tex10px"><br></div> This was seven months ago, and ',
        );
        show(t.girlnames, '_girlnames');
        text(' been alone and unemployed ever since. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 8) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' Rachel comes from a family of performers. She loves singing and standing up on stage, which has provided her with an excellent voice that is still well-known in certain places today. The girl’s parents did shows in taverns, sang at upper-class parties, and even visited the Mastersphere on one occasion. <br>' +
            '<br>' +
            ' When Rachel was 15, her father left her mother for a younger woman and moved to New Eden, leaving his family to fend for itself. It was hard times; Rachel, her sister Eva, and their mother, starved through the monsoon seasons when performers were in low demand and lived under deplorable conditions in a derelict Westside apartment. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          ' The relationship between her mother and sister eventually went sour. Their mother, and once diligent instructor in the arts of performance, sank deeper and deeper into denaar addiction, which made the family even more destitute. Eva ran away when she turned 15 and Rachel did the same on her 16th birthday.  <br>' +
            '<br>' +
            ' Little did the young girl know about the great adventures that waited, as she headed out through the city gates, bound to find her father’s new family and live with him in New Eden. But the distance and the dangers made it an odyssey that took almost two years.  <br>' +
            '<br>' +
            ' Rachel stayed with hunters in secluded valleys, sang at religious feasts, partook in adventures to unknown ruins, and even married a cult leader. It does sound a bit theatrical, but Rachel speaks about these matters as one might speak about common everyday events.  ',
        );
        el('b', {}, () => {
          html('<br><br>');
          if (t.masterlove <= 59) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          " Rachel finally did reach New Eden, but all hopes she had about her new life there went unanswered. The father, now a scrupulous salesman, did not appreciate his lost daughter's reappearance, and she was not welcomed to stay with his new family. <br>" +
            '<div class="tex10px"><br></div>' +
            "  Rachel didn't care as much as she thought she would. The tribalist culture had assimilated her completely and the girl rejoined the group of tree-worshippers she had lived with for the past year.  <br>" +
            '<div class="tex10px"><br></div>' +
            " Unfortunately, the group's leader was a rather extravagant man with several bounties on his head. One brisk April morning, 2489, Kymanto hunters appeared from the forest edges and enslaved the entire group, bringing them back to the city in shackles. <br>" +
            '<div class="tex10px"><br></div>' +
            " By listening to how Rachel tells her life's story, you've concluded that she appreciates a fatherly figure, due to the rejection she experienced in New Eden. Maintaining this level of affection, and being 40 years or older, will boost every persuasion attempt you undertake with the girl. ",
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 9) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' Sofia belongs to the Latino population in Westside, which still has a remarkably strong sense of communion even after 200 years of isolation from Earth. The Latinos are almost as united as the Scandinavian tribes further south. <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        html(
          ' got herself involved with a troublesome boyfriend a couple of years ago, and a series of unfortunate events finally led to her enslavement by the hands of Kymanto. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 39) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 40) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 40 && s.action1 === true) {
        text(' ');
        show(t.girlnames, '_girlnames');
        html(
          " has lived like a princess for the past four years. Her boyfriend, Marcus Amber, was a powerful and handsome kingpin in the denaar resin business, making huge money on moving his wares under the government's nose – mostly by ingenious smuggling feats. Marcus also supplied over 75% of resin consumed within prison camps. <br>" +
            '<br>' +
            ' The Skyguard criminal task force finally caught him in the act of paying an undercover spy for a delivery, but Marcus chose the heroic way of ending his life – with guns blazing. <br>' +
            '<br>' +
            ' Skyguard confiscated what remained of his lush empire, including every household slave they could find. ',
        );
        show(t.girlname, '_girlname');
        html(
          ' claimed she was his girlfriend and not bound by slavery, but since no papers saying otherwise existed, she was considered confiscated property.   <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 79) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more about her past.');
          }
          text(' ');
          if (t.masterlove >= 80) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 80 && s.action2 === true) {
        text(" Considering you've taken Marcus' place in ");
        show(t.girlnames, '_girlnames');
        html(
          " heart, she's more than willing to show you a hidden stash of valuable equipment that she's sure Skyguard never found. <br>" +
            '<br> Maintaining this level of affection with ',
        );
        show(t.girlname, '_girlname');
        text(" will display a special location in The Docks that you'll be able to investigate (Still WIP!). ");
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 10) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " Averil hasn't had an easy life, despite her relatively young age. <br><br>" +
            " The girl doesn’t even know her mother's name, which might be fortunate since her caretakers said she was a denaar addict. <br>" +
            '<br>' +
            ' Those who cared for Averil was a loving, elderly couple who gave the young girl everything she needed while growing up on their farmstead just outside Ikaanos. They noticed early that Averil had a brilliant mind and sent her off to the academy to study science and mathematics. The teachers there called her a prodigy as she challenged even the brightest professors with her speedy ways of solving theoretical problems.  <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          ' Averil\'s young mind worked with an exceptional quickness, but she was still a gullible and inexperienced child. The girl became a pawn in a game of influence and mudslinging between professors, during the so called "Nadarian-Ekker controversies" in 2484. Averil ended up on the losing side and was banished from the academy together with her guardian. <br>' +
            '<br>' +
            ' With her caretakers dead after a lizard attack, Averil had to manage herself, which was hard for a 14-year-old girl in a city like Ikaanos. She doesn’t want to talk about this period in her life but you suspect that it was far from pleasant. The girl has mentioned something about a group of slavers who held her in a prison camp for several years and that she worked as a "chainer" on the great ranches outside Ikaanos.  <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          ' The prison camp, located in the Red River Basin, both strengthened and scarred Averil. The gruesome years gave her a resolute stamina and the sadistic guards bred a hatred that molded her mind enough to persevere through four agonizing years of hardship. Then suddenly, the slavers sold their wares to Kymanto, and Miss Lewis finally ended up here with you. <br>' +
            '<br>' +
            ' Averil cannot forget what happened to her out there in the jungles, however. Living, shitting and toiling in a primitive camp for so many years.  <br>' +
            '<br>',
        );
        if (s.quest_ave >= 3) {
          html(
            ' Thankfully, that part of her life is now in the past and her tormentor has been buried in the same soil that he once terrorized.  <br>' +
              '<br><strong>Averil:</strong> ',
          );
          el('em', {}, () => {
            text('I owe you for that. Thank you, ');
            show(s.callname, '$callname');
            text('. I can finally start looking forward.');
          });
          text(' ');
        } else {
          text(
            ' You understand that attacking that encampment and killing the slaver chieftain would make her eternally grateful and provide a large bonus to every persuasion attempt you undertake with the girl. ',
          );
        }
        html('<br><br>');
        if (s.quest_ave === undefined) {
          html(
            ' <strong>Averil:</strong> <em>' +
              "Yeah… I still dream about that place. Terrible nightmares. Destroying it would really put my mind at ease. Fuck. Those guards should not even belong to the world of the living – and especially not Major Yoshida. He's the licensed master slaver who founded that camp.</em>",
          );
          s.quest_ave = 1;
          html('<br><br>');
          t.questname = 'Camp Yoshida';
          include('QuestStart');
          html('<br>');
        }
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 11) {
      text('   ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " Aria, the youngest daughter of Desmond Bianchi, got to experience the last ten years of House Bianchi's golden age before her father fell in the famous Sphere Wars of 2481, when a group of noblemen tried to oust Chancellor Mordecai Adler from the throne. <br>" +
            '<br>' +
            ' Aria lived under house arrest in Ikaanos together with her family for six years before a group of soldiers came and murdered her mother and older sister, obviously ordered to clean up the last remnants of House Bianchi. But Aria narrowly escaped and swore to avenge her family that night, as she made her way into the Celior forest. <br>' +
            '<br>' +
            ' The girl, who was tremendously proficient for her age, managed to gather a crew of freedom fighters who rebuked slavery and vowed to crush the might of the Mastersphere once and for all. At the age of 17, Aria, together with her gang, succeeded in boarding a shuttle and attacked the Mastersphere at its heart, killing five Lords and another ten guards before being gunned down by a group of Space Marines.  <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text('You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text('   ');
      }
      text('       ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          " Aria was one of the few survivors and the Chancellor made sure that she wouldn't face something as easy as the death sentence. And you remember hearing about it on the news, almost a year ago, how the Chancellor declared that Aria Bianchi should be sold on the slave market, like any other bitch, to the highest bidder. No one that had any earlier dealings with the girl, or who was under suspicion of having an anti-sphere mindset, was eligible to participate in the bidding. This should guarantee that young Miss Bianchi would face a grueling life as someone's fuck toy, or work her last 40 years as a gritter slave on a far-away ranch somewhere. <br>" +
            '<br>' +
            ' Aria spent eight months in a sealed-off room aboard the Mastersphere, awaiting her fate at the slave auctions in Crystal Heights. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 69) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 70) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text('   ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 70 && s.action2 === true) {
        text(' ');
        if (s.quest_aria >= 23 && s.quest_aria <= 98) {
          html(
            ' Aria has certainly come a long way since then – from being locked up inside The Mastersphere to actually controlling it herself. <br>' +
              '<br><strong>Aria:</strong> ',
          );
          el('em', {}, () => {
            text('Thank you again, ');
            if (t.npc.status === 10) {
              text('husband');
            } else {
              text('Mr. ');
              show(s.pcLastName, '$pcLastName');
            }
            text('. I will make it worth your while, trust me.');
          });
          text(' ');
        } else if (s.quest_smr >= 10) {
          html(
            " But that's all in the past. Aria is now your devoted servant, formed not only by the history between the two of you, but also by the Mistresses of USS Seneca. <br>" +
              '<br>',
          );
          t.ran = random(1, 5);
          html('<strong>Aria:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                'Serving your cock is a thousand times more important than delving into the politics of Ikaanos. I am your humble servant.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('Thank you for showing me the way, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'My body is a vessel to use as you wish, my Lord. The only thing I want is to pleasure you, in all possible ways.',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'The only thing I really WANT is serving you, my Lord. I want you inside me, I want to wake you up with my mouth and I want to satisfy your every desire.',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                'I only worship your cock, my Lord: the "old ways" are gone, replaced by a deep desire to be of service toward my true master. ',
              );
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (t.willpower >= 5) {
            html(
              ' Aria trusts you well enough to reveal that her fight is actually far from over. There are cells in the vast Celior forest, consisting of hundreds of freedom fighters, that are just waiting for a leader to pick up the sword of war again and lead them against the Mastersphere. <br>' +
                '<br>' +
                " She's also told you about the strong opposition against the Spheremasters inside Ikaanos but that the Mastersphere Intelligence Agency has done an efficient job in striking against the leaders of these groups and managed to shatter all forms of organized resistance. <br>" +
                '<br>' +
                " She has begged you to let her go so that she can team up with her gang again and prepare for the fight that lies ahead. Aria has also invited you to the revolution, promising that she'll call on you when the time is due. ",
            );
          } else {
            html(
              ' Aria, who seems to have fully accepted her new position as your slave, has mentioned that there are still cells alive that could be contacted and used if she were to strike against the Mastersphere again. <br>' +
                '<br>' +
                " This is of no importance now, however, as Aria expresses greater concern in serving you and not fighting a war that she knows she'll probably never win. ",
            );
          }
          text('   ');
        }
        text('   ');
        s.action2 = false;
        text(' ');
      }
      text('     ');
    }
    text(' ');
    if (t.girlid === 12) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' Mai-Lynn’s father, who was a well-known florist residing in the district of Raikan, gave the girl a peaceful upbringing in a secluded house surrounded by lush, Japanese gardens. She learned at an early age to tend to a home and act as a good hostess – a title Mai-Lynn had to take on after her mother went out on an <em>' +
            'Arukima</em>' +
            ' - a post-severance phenomenon of pilgrimage, common among the tradition-bound people of Raikan. <br>' +
            '<br>' +
            " The absence of Mai-Lynn's mother and her father’s mounting problems with a Raikan street gang eventually impoverished the father-daughter duo, forcing Mai-Lynn into servitude. She worked her first years as a domestic servant but chose to sign a lucrative slave contract in order to save her father’s house from becoming auctioned off due to his spiraling debts.     <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 39) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 40) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          ' Mai-Lynn sold herself into slavery at the age of 20, to a Master calling himself Sven Horbock, a Scandinavian man residing in Watery Eyes next to Warrior’s Hall. Sven was a drunkard with a hefty inheritance that he spent on collecting young girls and drinking the finest wines he could come across.  <br>' +
            '<br>' +
            ' Mai-Lynn’s first Master paid an incredible 8,000 raanic dollars for the young woman, money that saved her father from ending up on the streets – at least for a couple of years. He was horrified over his daughter’s choice, however, and made daily visits to Sven’s mansion in Watery Eyes, not leaving until after he’d gotten a word with his beloved flower. Fortunately, Sven Horbock was a patient man, and he never seriously hurt any of his six slaves. His inclination to older women also meant that he only slept with Mai-Lynn half a dozen times during the three years she spent with him. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          ' For a couple of months in the winter of 2489, Mai-Lynn had an affair with Sven’s gardener, Jonas, with whom she spent many pleasant evenings inside the garden shed, talking, laughing and rolling around naked underneath the blankets. Mai-Lynn was happy, looking positively on her future for the first time in a decade - until her Master caught them in the act one night. Sven critically injured Jonas in a fit of rage and pulled Mai-Lynn down to his cellar where he strung her up and whipped her with his belt. This was the first time ever Mai-Lynn had to taste her Master’s fury. <br>' +
            '<br>' +
            ' Two weeks later, Sven sold Mai-Lynn to the agent at the slave market in Crystal Heights, just a month before you noticed that she was for sale. <br>' +
            '<br>' +
            ' This terrible ordeal further worsened the health of Mai-Lynn\'s father, who sold off the last of his valuable goods to a local dealer in an effort to buy out his daughter. Unfortunately, the "local dealer", who worked for a Raikan crime syndicate, hustled the aged man, leaving him completely dry. <br>' +
            '<br>' +
            ' Mai-Lynn has begged you to help her father, even promising a profit in return for your services. ',
        );
        if (s.quest_mai === undefined) {
          html('<br><br>');
          t.questname = 'My Beloved Father';
          include('QuestStart');
          s.quest_mai = 1;
          html('<br><br>');
        }
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 13) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false && s.lasttensor !== true) {
        html(
          '  <strong>Caitlin:</strong> <em>' +
            '"There isn’t much to tell, Master. I am your slave. I accept that fact. As I promised, if you treat me fairly, my effort, my knowledge and my body are all available to you, without reservation. What more is there to know?"</em>' +
            '<br><br><strong>You:</strong> <em>"What about your history? Your family?"</em><br><br><strong>' +
            'Caitlin</strong>: "<em>' +
            "The only family I care about is dead, Master. They were killed by bandits while traveling outside the city walls to provide medical aid for the people who live in a place called Remo Valley. I don’t have their skill or formal education, and it's likely that as a slave I never will, but… if you can provide me with an appropriate space and supplies, I could operate a small clinic out of your household and likely turn a profit for you. Just a humble suggestion, Master.</em>" +
            '" <br><br><strong>You:</strong> <em>"Is that all?"</em><br><br><strong>Caitlin</strong>: <em>' +
            '"Yes, Master. You own my body and may tell me what to do with it – within the limits we have negotiated – but you do not own my mind."</em>' +
            ' ',
        );
        el('b', {}, () => {
          html('<br><br>');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('Caitlin is ready to tell you more!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true && s.lasttensor !== true) {
        html(
          ' <strong>You:</strong> <em> "I\'d like to know more about you. Who was your family?"</em><br><br>' +
            '<strong>Caitlin:</strong> <em>' +
            '"Well… Alright, Master, I guess I could tell you about that. My father was a doctor and my mother a nurse. They weren’t rich, or anything – they set up their first clinic in North Marston Avenue, helping the local people. However, they were good at their jobs and over the years their reputation grew to the point that they were caring for some minor nobles, making house calls over on Emerald Island. <br>' +
            '<br>' +
            ' “When I was about 12, one of their patrons was out hunting beyond the walls when a ferocious creature attacked him. A charuck. My parents were called to his side and managed to save his life. Several members of the hunting party were also seriously injured – people from the local villages hired for a pittance as porters and guides. My parents treated them, as well, even though their patients weren’t able to pay anything for their services. <br>' +
            '<br>' +
            ' “After that, they got more and more work in the fancier parts of Ikaanos and that meant more money, of course, but instead of keeping it for themselves, they used it to fund expeditions out beyond the walls to provide medical care for the people living in the wilds. (Long sigh).” <br>' +
            '<br> </em>Caitlin falls silent, and her face turns ashen.<em> <br><br>' +
            ' “May… I return to my work, Master? I’ve fallen behind by taking this time to speak with you.” </em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 39) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 40) {
            el('em', {}, () => {
              link('Caitlin is ready to tell you more!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 40 && s.action2 === true) {
        html(
          ' <strong>You:</strong> <em>"What happened to your parents, Caitlin? I really want to know."</em><br>' +
            '<br><strong>Caitlin:</strong>  <em>' +
            '"It’s… It’s hard to talk about. But… I guess you deserve to know. Have you ever heard of Fetid blindness?"</em>' +
            '<br><br><strong>You:</strong> <em>"I don’t think so. What is it?"</em><br><br><strong>' +
            'Caitlin:</strong> <em>' +
            '"It isn’t common in the city: I would be surprised if you had heard of it. It’s a degenerative condition that causes the rapid thickening of the central cornea, leading to total blindness. In the Red River region, it seems like there is at least one person in every family who is afflicted. My parents were trying to find a cure for it when my mother went blind from it."</em>' +
            '<br><br><strong>You:</strong> <em>' +
            '"That’s terrible! So, they stopped going out into the wilderness?"</em><br><br><strong>' +
            'Caitlin:</strong> <em>' +
            '(Chuckle) "Clearly, you didn’t know them. We spent even more time outside the walls after that incident, tending to the sick and continuing a search for the cure. At the same time, my parents started losing their wealthy patrons. It turns out nobody who has a choice wants to be treated by a nurse who lost her eyesight in a swamp. So, our finances started to decline, but it didn’t matter to them. The only thing that mattered was finding a cure – for my Mom and all of the other victims."</em>' +
            '<br><br><strong>You:</strong> <em>"But you said they died? What happened?"</em><br><br><strong>' +
            'Caitlin:</strong> <em>' +
            '"Yes, they did. Master, if it’s okay with you, let’s take this up another time."</em><br><br>',
        );
        el('strong', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('Caitlin is ready to tell you more!', t.passage, () => {
                s.lasttensor = true;
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.lasttensor === true) {
        html(
          ' <strong>You:</strong> <em>"Are you up to sharing what happened to your parents, Caitlin?"</em><br>' +
            '<br><strong>Caitlin:</strong> <em>' +
            '"I think so, Master. Actually, there isn’t much to tell. We were on our way back from one of our trips to the Red River basin. By then, almost all of the money was gone so we could no longer afford an escort. Bandits attacked us on the road and killed both of my parents. The last thing my father ever did was hide me under some empty sacks we used to bring supplies to the villagers." <br>' +
            '<br>' +
            ' "I waited until dark and then sneaked back to the city. We were living with my uncle’s family at that point. I told him what happened, but he didn’t care at all. He called my father a fool who had thrown his life away, and the next day he brought me to the slave house in Crystal Heights. The last thing he ever said to me was that at least now he was going to get the back rent his brother owed, because I have a nice ass that will fetch a good price at the slave market." <br>' +
            '<br>' +
            ' "I’m sure you know better than most what happened after that… They stripped me naked, shaved me bare between my legs and made me stand on that damn pedestal for half the men in the city to gawk at. That brute who wrote me up for the sales leaflet was way more interested in my tits than the fact that I’m a fully qualified field medic. What an idiot!" </em>' +
            ' ',
        );
        if (s.quest_cat <= 1) {
          html(
            '<br><br><strong>You:</strong> <em>' +
              '"Ehm. Alright. I see… That\'s very unfortunate. But Caitlin, how close were you and your parents to finding a cure for Fetid blindness?"</em>' +
              '<br><br> Caitlin looks at you, suddenly serious: <br><br><em>' +
              '  "We were actually getting pretty close, I think. I still have all of their field notes. If I could just get back out there and visit the Red River Basin and gather some more samples, and then find a lab to do the analysis, I might have a viable treatment. Master, if you\'d… help me with that, I\'d be eternally grateful. And… fulfil my slave duties for as long as you want me to."</em>' +
              '<br><br><strong>You:</strong> <em>' +
              '"Don’t get ahead of yourself, Caitlin. I have my own responsibilities that I must attend to here in the city. But let me think on it."</em>' +
              '<br><br><br>',
          );
          include('Journal');
          text(' ');
          s.quest_cat = 2;
          text(' ');
        }
        text(' ');
        s.action1 = false;
        text(' ');
        delete s.lasttensor;
        text(' ');
        s.action3 = false;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 14) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' Before entering the ');
        show(s.pcLastName, '$pcLastName');
        text(' household as a slave, seven years ago, ');
        show(t.girlname, '_girlname');
        text(
          ' lived most of her early years at the Redhaven orphanage. The girl is truly a local – getting left on the stairs to that old house long before she could even walk. ',
        );
        show(t.girlname, '_girlname');
        html(
          ' never knew her mother but still carries a pendant that supposedly belonged to whomever dropped her off as a toddler.  <br>' +
            '<br>' +
            '   The Redhaven orphanage was in a better shape back then, ruled by the hardy but just Mrs. Keenan, who loved her children as if they were her own. ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' first eleven years were therefore relatively happy and free, which is a rare state for orphans in south Ikaanos. She had a lot of friends and roamed the streets of Redhaven and Marston Swamps knowing that there was always a warm meal and a bed waiting for her at the orphanage. <br>' +
            '<br>' +
            " It all changed with the death of Mrs. Keenan one stormy October night, right after the monsoon had started. The successor was the old matriarch's malevolent sister, Mrs. Ardbegger, who completely remodeled the way children were taken care of in Redhaven. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.action1 === true) {
        html(
          ' Mrs. Ardbegger never intended to care for 42 children, so she sold of everyone above the age of 14. Some went to the Mastersphere, while others ended up as servants in Hamilton Square, Westside or on Emerald Island. <br>' +
            '<br> Young ',
        );
        show(t.girlname, '_girlname');
        text(' found her way to the household of Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          ", your esteemed brother, after Mrs. Ardbegger lost half a dozen girls during an unfortunate poker night at Furry's. <br>" +
            '<br>',
        );
        if (s.broway >= 1 && s.broway <= 19) {
          text('Fortunately, the life ');
          show(t.girlname, '_girlname');
          html(
            ' got together with your brother far outshined her days at the orphanage. Joseph embraced the young girl like she was his long-lost daughter and gave the teenager everything she needed to live a decent life.<br>' +
              '<br>',
          );
          if (s.broway !== 14) {
            text(
              'There were no talks about sexual services and your brother protected her against all dangers that could arise from the outside world.',
            );
          } else {
            text(
              'Their relationship eventually became sexual, however, but never in any demanding or forced way. Joseph, after growing tired of Sara, his older bed maid, became ',
            );
            show(t.girlnames, '_girlnames');
            text(
              ' sexual mentor and taught the girl more about the female body’s secrets than what she knew herself, and made her embrace the arts of pleasuring a man after showing her the joyful world of sexual gratification. ',
            );
          }
          html('<br><br>');
          if (s.broway === 11) {
            text(
              'She did get drilled in the domestic arts, however, and studied the arts of cooking, tending to a home and managing your brother’s wild-grown garden.',
            );
          }
          text(' ');
          if (s.broway === 13) {
            show(t.girlnames, '_girlnames');
            text(
              ' was soon introduced to the Academy, which she would attended for three years, up until her eighteen’s birthday. Her Master’s lenient nature provided her with enough strength to pursue her dreams in the scholarly world, and she acquired several friends that enriched her social life.',
            );
          }
          text(' ');
          if (s.broway === 12) {
            text(
              'However, your brother had a rough way of showing her that love; by teaching the girl to defend against it with her own hands. Joseph was both brutal and fatherly in his ways, using encouraging words and his good social skills to make the tiresome combat sessions both fun and interesting. ',
            );
          }
          text(' ');
          if (s.broway === 15) {
            text(
              'Joseph believed that the best way to learn about Raana was to go out and explore the world on your own. Right after her 15th birthday, ',
            );
            show(t.girlname, '_girlname');
            text(' went out on her first hunting trip together with your brother – and many more followed.');
          }
          text(' ');
        }
        text(' ');
        if (s.broway >= 20 && s.broway <= 29) {
          show(t.girlnames, '_girlnames');
          text(
            " new life at your brother's household was better than what many of her friends got to experience, especially those poor girls who were sent off-planet to a fate unknown. Joseph used ",
          );
          show(t.girlname, '_girlname');
          html(
            " for various domestic chores, including massages and tending to her Master's wounds. She narrowly escaped sexual services thanks to the presence of another slave - at least for the first three years. <br>" +
              '<br>',
          );
          if (s.broway === 21) {
            text('But ');
            show(t.girlnames, '_girlnames');
            text(
              ' main task in your brother’s household involved laundry, cooking dinner for both him and his older bed maid and tending to the wild-grown garden outside. Sara, Joseph’s other slave, acted as if she was his wife sometimes, especially when Joseph was away on long business trips.',
            );
          }
          text(' ');
          if (s.broway === 23) {
            text('But your brother had other plans for ');
            show(t.girlname, '_girlname');
            text(
              ' and sent her off to the Academy on her 15th birthday. She stayed for two years in the dorms during the week, and came home for the weekends to study under Joseph’s strict supervision.',
            );
          }
          text(' ');
          if (s.broway === 22) {
            text(
              'It quickly became clear for the young teenager that she was there for one main reason – to become a shield maiden to your brother and assist him in combat. ',
            );
            show(t.girlnames, '_girlnames');
            text(
              ' blood painted the courtyard’s gravel red for two years before she was a decent melee fighter, molded under your brother’s unforgiving tutorship that left the girl with several scars – as a remembrance of all the errors that would’ve left her dead in a real fight. ',
            );
          }
          text(' ');
          if (s.broway === 24) {
            text('But then, one stormy monsoon night, Joseph decided to retire his old slave, Sara, and force young ');
            show(t.girlname, '_girlname');
            text(
              ' into his bedchamber instead. It took a while for the girl to get used to the long oral sessions at night, having to serve underneath his desk during the day, and offering her tight asshole whenever your brother felt for a quick dinner fuck. ',
            );
          }
          text(' ');
          if (s.broway === 25) {
            text('But apart from all the obvious chores one would expect from a young slave, ');
            show(t.girlname, '_girlname');
            text(
              ' was particularly trained to become a decent forager, hunter and scavenger. Your brother made it clear the she should act as a gatherer of valuables, and as a hunting partner, in addition to serve him sexually while out on adventures.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.broway >= 30 && s.broway <= 39) {
          text(
            "  Unfortunately, the girl's new life at your brother's household was cruel and demanding. It didn’t take long before ",
          );
          show(t.girlname, '_girlname');
          html(
            " had to endure Joseph's peculiar sexual fantasies, both in his bed and down in the dreaded dungeon. She persevered, however, mostly thanks to the presence of another slave that cared for her, but also your brother's skillful ways of washing away pain and shame by summoning deep orgasms in his female subjects. <br>" +
              '<br>',
          );
          if (s.broway === 31) {
            text('While having to endure hours of sexual exploitations almost every day, ');
            show(t.girlname, '_girlname');
            text(
              ' also plodded with her main duty as a house maid. She washed clothes, took care of the wild-grown garden outside and tried her best not to disappoint Joseph with her lackluster cooking skills, that often caused her to end up on the rack after the dinner was over. ',
            );
          }
          text(' ');
          if (s.broway === 33) {
            text(
              'While shaking from an uneasy lust, and with the expanding sensation of a large butt plug inside her ass, ',
            );
            show(t.girlname, '_girlname');
            text(
              " spent most of her days naked in the old school bench inside Joseph's office. That was her main duty – to broaden her knowledge in the academic arts so that she could be of use as a lecturer at the Academy once she was old enough to be employed there. But the way toward that goal was cruel.",
            );
          }
          text(' ');
          if (s.broway === 32) {
            text('And pain was something ');
            show(t.girlname, '_girlname');
            text(
              " had to endure in many other ways as well. Her main focus at Joseph's mansion was as a guard and future sidekick, and your brother dragged the girl through tough combat sessions that sometimes made her unable to stand up the day after.",
            );
          }
          text(' ');
          if (s.broway === 34) {
            text('And that was fortunate, as Joseph’s intention of procuring ');
            show(t.girlname, '_girlname');
            text(
              ' was strictly sexual. She would spend days strapped to an old dildo chair, that eventually broke from overuse, and had an exhausting eight hour schedule each day containing oral, anal and vaginal abuse that left her body shaking from exhaustion. ',
            );
          }
          text(' ');
          if (s.broway === 35) {
            text("Joseph's main reason for acquiring ");
            show(t.girlname, '_girlname');
            text(
              ' was as a hunter and scavenger, however. The girl followed her Master on week-long expeditions in the outskirts, where she served as a helper at day, and as a cum-dumpster at night. She travelled through parts of Raana that few girls have ventured – through desolated valleys, into deep forests and over ruined cities from old pre-severance colonies.',
            );
          }
          text(' ');
        }
        html('<br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' ');
        if (s.broway >= 1 && s.broway <= 19) {
          text('The years passed by and ');
          show(t.girlname, '_girlname');
          html(
            ' remembers them as the best time of her life. Joseph, being almost 20 years older than the girl, acted as both her older brother and father – being wise and parental, but also fun, relaxing and providing her with adventures that stretched all the way to New Tokyo. <br>' +
              '<br>' +
              ' She remembers dreamy pre-monsoon summers when the duo would go out on long fishing trips at Darkmere, and how they stayed at fancy taverns while travelling the roads between Ikaanos and Lake City. <br>' +
              '<br>',
          );
          if (s.broway === 11) {
            text('While not out on adventures, ');
            show(t.girlname, '_girlname');
            text(
              " continued to work as your brother's household maid. The work was far from tiresome, and she had time to meet friends, visit Amber mall and go out on her own little adventures as she grew older.",
            );
          }
          text(' ');
          if (s.broway === 13) {
            text("After finishing Master Wolf's program and graduating with decent grades, ");
            show(t.girlname, '_girlname');
            text(
              ' continued her studies at home, reading advanced books on History, Geography and other subjects that would further deepen her academical knowledge. ',
            );
          }
          text(' ');
          if (s.broway === 12) {
            text('By now, ');
            show(t.girlname, '_girlname');
            text(
              ' was a decent fighter and assisted your brother on several occasions when he was out on missions. The adventurous duo also sharpened their skills by daily sparring sessions while staying at home, always ready to jump back in if Joseph would take on another assignment from someone.',
            );
          }
          text(' ');
          if (s.broway === 14) {
            text(
              'The sexual mentorship soon gained a more passionate nature as the duo explored their bodies in a playful way that involved everything from heated twosomes to lavish orgies with other slaves and prostitutes.',
            );
          }
          text(' ');
          if (s.broway === 15) {
            text(
              'Feeling already at home out in the woodlands surrounding Ikaanos, the adventures with your brother further honed ',
            );
            show(t.girlnames, '_girlnames');
            text(' survival skills, and she was an expert marksman and scavenger before her 20th birthday.');
          }
          text(' ');
        }
        text(' ');
        if (s.broway >= 20 && s.broway <= 29) {
          text('As the years passed, ');
          show(t.girlname, '_girlname');
          html(
            ' adapted to her new life as a servant and finally started to serve Joseph sexually as he grew tired of his older slave. He was a respected patriarch, but never overly-abusive toward the young girl, even if she got to taste his belt on a few occasions. <br>' +
              '<br>',
          );
          if (s.broway === 21) {
            text('By her 20th birthday, ');
            show(t.girlname, '_girlname');
            text(
              " was given your brother's fullest focus, while Sara acted as a pantry slave and worked long hours at the Assembly plant. ",
            );
            show(t.girlnames, '_girlnames');
            text(' domestic skills were adamant and she added much-needed opulence to the ');
            show(s.pcLastName, '$pcLastName');
            text(" household, which unfortunately, due to Joseph's growing monetary problems, had begun to decay.");
          }
          text(' ');
          if (s.broway === 23) {
            text('The two years at Whitehaven had given ');
            show(t.girlname, '_girlname');
            text(
              ' a decent knowledge in the academical arts, even if it was nothing that she had any genuine interest in. Your brother continued her education in his office, slowly drilling his young slave into a fully-fledged lecturer that could pull in some much-needed cash to the crumbling ',
            );
            show(s.pcLastName, '$pcLastName');
            text(' household.');
          }
          text(' ');
          if (s.broway === 22) {
            show(t.girlname, '_girlname');
            text(
              ' soon understood that she was destined for the Arena in Crystal Hills, where she would pull in some much-needed cash to the crumbling ',
            );
            show(s.pcLastName, '$pcLastName');
            html(
              ' household. <br><br>' +
                'The combat drills continued for a couple of years, and Joseph forced the girl to follow him out on dangerous scavenger hunts in the slums of Westside. Unfortunately, the duo failed to acquire any substantial loot, and after a lost fight that required a batch of expensive tendstims, your brother had to sell his trusted Remington and rely on an old crossbow instead. ',
            );
          }
          text(' ');
          if (s.broway === 24) {
            text("However, it soon became obvious that your brother's use of ");
            show(t.girlname, '_girlname');
            text(
              " was mostly sexual, and that he'd bought her for that purpose. He also let her serve other men while throwing dinner parties at the mansion, and some clients even paid him for the privilege of using ",
            );
            show(t.girlname, '_girlname');
            text(' as a sex toy down in the basement. ');
          }
          text(' ');
          if (s.broway === 25) {
            text('Your brother also knew that he could exploit ');
            show(t.girlnames, '_girlnames');
            text(
              ' past as a street-smart orphan to get the money he so desperately needed for restoring his pre-severance mansion. He drilled the girl as a scavenger and as a hunter, forcing her to follow him out on long journeys into Darkmere Marches and the outskirts of Celior forest. ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.broway >= 30 && s.broway <= 39) {
          show(t.girlname, '_girlname');
          html(
            " has trouble remembering specific details from the last years in Master Joseph's household, as the days were rather foggy from an odd mix of abuse, degradation and awkward sensations of pleasure.  <br>" +
              '<br>',
          );
          if (s.broway === 31) {
            text(
              'The girl eventually understood her Master\'s "game" and got used to acting as his maid, fuck-hole and servant, while walking around like a quiet mouse in the big, crumbling mansion that had so viciously devoured her young soul.',
            );
          }
          text(' ');
          if (s.broway === 33) {
            text(
              'After many hundreds of naked lectures, and several thousand painful lashes, the girl had gotten a good deal of knowledge beaten into her head, and she enrolled as a part-time lecturer at the Academy right after her 20th birthday. Having a job, while also serving her Master sexually for many hours each day, was very taxing, however, and ',
            );
            show(t.girlname, '_girlname');
            text(" didn't perform well enough to keep her job for more than a couple of months.");
          }
          text(' ');
          if (s.broway === 32) {
            text('The combat lessons intensified, but ');
            show(t.girlname, '_girlname');
            text(
              ' could now defend herself pretty well, and even managed to defeat your brother a couple of times when they sparred in melee combat. Those occasions, with her cruel Master lying disgraced on the ground in the courtyard, were the only moments ',
            );
            show(t.girlname, '_girlname');
            text(' felt truly alive, and she remember them vividly.');
          }
          text(' ');
          if (s.broway === 34) {
            html(
              "And your brother, in his desperate hunt for money, used the girl for all sorts of perverted games. She worked as a floor-crawler at Furry's, acted as the main attraction in late-night orgies down in basements and were sent off for weeks to deviant noblemen. And this went on for years.  <br>" +
                "<br> There's a faint shiver of appreciation and awe in ",
            );
            show(t.girlnames, '_girlnames');
            text(
              " voice, however. Thanks to Joseph's skilled ways with his slaves, she somehow learned to appreciate parts of what he forced her to go through, despite all the twisted acts used against her.  ",
            );
          }
          text(' ');
          if (s.broway === 35) {
            text(
              'The adventure was always present, however, and the uneven duo travelled to distant parts outside Ikaanos looking for valuable loot, herbs and pelts that could be sold on the markets back home. Joseph was always strict, and demanded not only to be served sexually each night and each morning, but also a flawless performance from ',
            );
            show(t.girlname, '_girlname');
            text(' while she hunted for game and searched the woods for rare flowers.');
          }
          text(' ');
        }
        html(
          '<br><br>' +
            ' Then, not even a year before you acquired your new house from Joseph, things began to change at ',
        );
        show(s.pcLastName, '$pcLastName');
        text(' Manor. After living a straightforward life for so many years, ');
        show(t.girlname, '_girlname');
        html(
          ' says that your brother suddenly started having grandiose plans after discovering something "up north", and that he told his slaves and other acquaintances that he was being followed by something malevolent. <br>' +
            '<br>' +
            ' One month before his departure, Joseph had completely changed and told his slaves that they were being sold-off, as he could no longer support them. He brought his older slave to the Slave Agent in Hamilton Square and prepared young ',
        );
        show(t.girlname, '_girlname');
        text(' for the auction house on Emerald Island. However, in a fit of disappointment and fear, ');
        show(t.girlname, '_girlname');
        text(
          " ran away during her last night at your brother's manor and escaped into the boggy no-man's-land of Marston Swamps. And that was were the Skyguard patrol found her almost lifeless body not long ago. ",
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 15) {
      text('  ');
      if (t.masterlove >= 40 && s.action1 === false && s.action2 === false) {
        html(
          " Now that Eliana doesn’t need to count the minutes until her next customer, she's able to share <em>" +
            "deeper</em> anecdotes and events about her life before ending up at Furry's Tavern. <br><br>" +
            ' Eliana was born to Mr. Rancar Nichols and his wife, ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          ", farmers living outside the township of Kingsport. Neither of the two showed much care or love toward little Eli, who grew up crawling around mostly alone on the hay-covered floor in the family's cottage.  <br>" +
            '<br>' +
            ' Fortunately, the girl had a big brother who stepped in as her helper and guardian. John, nine years older than his little sister, was mentally challenged with little hope of ever reaching the maturity needed to form a family of his own. The boy worked as a gritter at the neighboring farm, at least ten hours a day, but still took the time to cradle Eli to sleep and make sure she got properly fed.  <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.action1 === true) {
        html(
          " About the time Eliana became a teenager, things started to fall apart at home. Her brother was sent off to the infamous Fuller's ranch, over a hundred miles west from Kingsport, which prompted her alcoholic asshole of a father to start abusing her. Eliana could take a slap across the face or a spanking on her ass, but when he started making sexual advances, the girl severed the last ties she had with her family and fled – in a completely random direction, hoping that the Moons would guide her out of her misery. <br>" +
            '<br>' +
            " And The Moons answered her prayers. Just three days after running away, a gang of adventurers, led by the charismatic Dexter Cox and his girlfriend Abbey Dawn, scooped up the exhausted girl from a ditch and made her a part of their crew. The gang, now six in total, also consisted of another pair, Daniel and Annie, and a boy two years older than Eliana, Russel, who eventually became Eliana's boyfriend. <br>" +
            '<br>' +
            " This was the first time Eliana was truly happy and the following three years formed her into the lax and very special woman she is today. Not only did the crew have a relaxed attitude towards sex, which gave Eliana those important tools that kept her sane through the year at Furry's, they were also extremely devoted to each other, in ways that sound really unique for a place as hostile as the Raanic wilderness. <br>" +
            '<br>' +
            ' As mentioned during your sessions at Furry\'s, that gang met a grim fate when an armed group of slavers caught them in one of the "restricted" areas set up after The Border Wars. With a $100 bribe to the right kind of border captain, such a felony, sprinkled with a couple of other accusations, means an immediate slavery sentence of twenty-five years. The men were sent off to labor camps while various entertainment establishments made sure the women would regret their crimes every waking second.  <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 79) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 80) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 80 && s.action2 === true) {
        text(
          ' Eliana has also shared her ultimate secret. A secret that she says puts herself in the same position as the famous Aria Bianchi, which in fact Eliana secretly admires. ',
        );
        if (s.ownaria === 1) {
          text("Lucky her, by the way, as they're now sharing the same household.");
        }
        html(
          '<br><br>' +
            " After recounting those days she spent up at the Mastersphere, which Eliana told you about while you were screwing her at Furry's, she returns to those gruesome hours together with high-councilman Eric Nordin, the sadistic Spheremaster who had a thing for petite teenagers. The same Spheremaster who died of a heart-attack during one of his sessions together with Eliana.  <br>" +
            '<br> While ',
        );
        if (t.npc.status === 10) {
          text('your wife');
        } else {
          text('your ');
          show(t.callit, '_callit');
        }
        html(
          ' can endure extreme levels of sexual degradation, Mr. Nordin passed a limit that was even too bold for Eliana. After hanging from the ceiling for three long hours, with her belly full of spunk coming in endless streams from the genetically engineered prostate of her abuser, the onset of yet another session, this time even more sinister; featuring double dildos, whips and anal beads larger than chicken eggs, Eliana launched out against Mr. Nordin in such a way that it lead to his death. <br>' +
            '<br>' +
            " Being the murderer of one of the seven most powerful Spheremasters on the Mastersphere would probably mean a fate worse than what Eli could imagine. Fortunately, her cute innocent looks made the guards believe her story and the aging councilman's death was seen as natural.  <br>" +
            '<br>' +
            " Eliana begs you not to tell her story to anyone, as it would most certainly lead to a painful death – but only after enduring years of the worst kind of sexual slavery to those who now sit on Mr. Nordin's post. ",
        );
        s.action2 = false;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 16) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          '<br><br><strong>You:</strong> <em>' +
            "So, Dakota, please tell me more about your family. I'd like to know about your father and mother. That includes how it was growing up down in Stokke Hills. You must've had a pretty tough life.</em>" +
            '<br><br><strong>Dakota:</strong> <em>' +
            "Oh, ehm. Yeah. I've gone through quite a lot during my few years here on Raana. That's for sure. Anyway, here it goes. If you really wanna know. I… I have plenty of memories of my parents. Mother was such a sweetheart, caring for everything. She even domesticated these two wrool kittens who became the family's trusted companions. My dad, he was, well, he had many strings to his bow. For once, he played the lute, or the guitar. When he wasn't busy tending to the store.  <br>" +
            '<br>' +
            " They… got themselves killed when I was about nine or ten, leaving my almost-20-something older sister in charge. We lived with our uncle at first, but he was a real perv so we moved to a sod house in Kasey's Park, stayed there for a couple of years before heading back to Stokke Hills. Our uncle… That's a long story I won't get into right now. <br>" +
            '<br>' +
            " Anyway. I guess I was around 15 or something when we settled back in our parents' old house. Aimee, my older sister, worked tirelessly renovating the place. I helped too, but mostly did the cleaning and cooking, even if it was never enough in her eyes. </em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            'Alright. It seems you have, or had, a pretty tough time with Aimee. How was your relationship before… everything happened and you ended up here?</em>' +
            '<br><br><strong>Dakota:</strong> <em>' +
            "Well. For once, she just couldn’t stop sticking her nose into every little thing I did. Like… Like this grumpy old bitch who believes she's my mother or something. Come on. Most girls are adults by the age of 15, at least in a place like Stokke Hills. <br>" +
            '<br>' +
            ' It became really, really bad after I did a runaway tour a few years back. I just couldn’t stand her anymore. I spent some time with a group of friends, living in an abandoned house north of Westside. It was me and three other girls, Lucy, Amanda and Charlie. I was gone for a week or so, before… this incident happened. Amanda had a boyfriend, who invited a couple of older boys to our camp one night. Turns out they were all slavers, grooming us so that they could sell us and make a good heap of gold. It went so far that they drugged us one night, prepping to haul us away to some nasty destiny in a far-away town or something. <br>' +
            '<br>' +
            ' Anyway, I was feeling sick that night so I didn’t take very much of the drink we all shared so I woke up, started screaming and a fight broke out. I managed to get away with one of my friends but we never saw the other two again. Awful. <br>' +
            '<br>' +
            " Anyway, it made me think, but also made me more determined to not let this shitty world decide your fate. I am in control. No fucking asshole's gonna tell me what to do. </em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          ' <strong>You:</strong> <em>How did your parents die? And what was the deal with your uncle?</em><br>' +
            '<br><strong>Dakota:</strong> ',
        );
        el('em', {}, () => {
          html(
            'oh, honey… Straight questions here. You want it all? Haha. Okay… <br><br>' +
              " My parents' death was nothing heroic. They died in a raider attack, that also left two dozen other Stokke Hills citizens dead. Our little family met an abrupt end. Nothing overly-fancy or unnecessarily tragic happened. <br>" +
              '<br>' +
              ' Our… uncle… was a special story. Occupying himself with all this boondoggle crap that never took him anywhere. He also had a thing for us girls, especially Aimee, who didn’t sleep one good night in those two years we stayed at his place (long silence). <br>' +
              '<br> I… You have to promise not to tell anyone about this, okay?  <br><br>' +
              ' The reason we left… Was that… One night… Our uncle came home, drunk, as always, and he was determined to ',
          );
          if (t.likesadist <= 29) {
            text('"take advantage" of Aimee');
          } else {
            text('stuff Aimee full of his jizm');
          }
          html(
            ', if you know what I mean. <br><br>' +
              ' She… Killed him. Using one of her own hair needles. Straight through his eye. Like this (…). <br>' +
              '<br>' +
              " His house burned down after a lamp got knocked over in the turmoil. Everything we owned was consumed in the fire. Our papers, the store ownership document. Our entire life. That's why we are… deemed as squatters today, getting hustled by raiders, having to sign slave documents and all that other shit. Our dear uncle didn't take Aimee's dignity, but he took our entire past with him into the hell I hope he ended up in. <br>" +
              '<br>' +
              " We could only run that store down in Stokke because no one else wanted that ramshackle shithole, until Aimee and I had repaired it, of course. That's when all the trouble started.  ",
          );
        });
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 17) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " Aisha's upbringing, which you’ve either been told by the girl or heard elsewhere, is exactly what you'd expect from growing up at a nobleman's household. Her father, the renowned scientist Amir Hasan, had a three-story town house in the palace district, where his daughter and beautiful wife bathed in luxury.  <br>" +
            '<br>' +
            " Mr. Hasan was employed by House Teresto for his rare knowledge about cybernetics and somehow got himself involved in the pseudo-scientific experiments that you encountered during the events leading up to Aisha's enslavement. <br>" +
            '<br>' +
            " Aisha's mother, Amani, was on a family business trip in Lake City when these events occurred and she's obviously not returned to Ikaanos due to the high probability of being arrested and enslaved, just like her young daughter. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Now that we've broken the ice, I'd like to know more about who you are. Did anything interesting happen during your childhood?</em>" +
            '<br><br><strong>Aisha:</strong> ',
        );
        el('em', {}, () => {
          text(
            '(Smile) I don’t think you can imagine the life I used to live before… everything came crashing down on me. People from outside Em City could probably never fathom the glory, the excess, the availability… We take it for granted. We so called "Em kids". Being enslaved like some, ehm, animal was indeed a good lesson for someone like me. I\'ve become humbled in a way. Knowing that all those boons are not something you should get used to. ',
          );
          if (t.masterlove <= 59) {
            text(
              "Now I just need to wake up from this fucking nightmare… I'm innocent. I don’t understand why I have to be punished!",
            );
          }
          html(
            '<br><br>' +
              " So… To answer your question. Yes. A lot of interesting things happened during my childhood. But I don’t know where I should start. How my dad had to constantly dodge marriage proposals from other families, all the lavish birthday parties with hundreds of guests, how I played with other Spheremaster kids, trips to The Mastersphere. Yeah. I've done it all. I've lived the life of the highborns. Now, I'm just a rat. ",
          );
          if (t.masterlove <= 59) {
            text("Someone's little toy (faint sobbing).");
          }
          text('   ');
        });
        html('<br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "We're good friends, right? Please, tell me something… special about you. An incident. A secret!</em>" +
            '<br><br><strong>Aisha:</strong> ',
        );
        el('em', {}, () => {
          html(
            "(Laughter) I'm not a person who says no to an interesting conversation. But promise me you'll give something in return, okay? Your inner secret! <br>" +
              '<br> So, ehm, this is ',
          );
          if (t.likesadist >= 40) {
            text("something I know you'll like (smile).");
          } else {
            text('rather embarrassing, but…');
          }
          html(
            ' You probably knew I was a virgin before we met. That didn’t mean I didn’t have a sex life. We Em kids are rather open. The Church would call it "Corrupted" <br>' +
              '<br>' +
              "I guess. I experimented. A lot. With other girls. I actually believed I was more inclined towards the un-dicked sex before we met but I guess I'm really open to, eh, well, everything! Having sex with another girl is a very clean experience. It's gentle, like swimming in a warm summer stream. Doing it with a guy is more like running a marathon. You sweat, you pant, you're pushed to the limit of your physical self. So… I guess that's my \"inner secret\" – I'm very, very open-minded to all sorts of carnal adventures.  ",
          );
        });
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 18 || t.girlid === 19) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " You've managed to gather the following information about the two tribalist kids: <br><br>" + ' Laika, age ',
        );
        show(s.npc.av18.age, '$npc.av18.age');
        text(', and her brother Loden, age ');
        show(s.npc.av19.age, '$npc.av19.age');
        text(', belong to the ');
        action('northern tribes', () => {
          s.history = 13;
          popup('History');
        });
        text(
          ' living in the foothills of the Beryll mountain range. They are mostly unaffected by the urbanization of their kin in New Eden and shun Second Wavers like the plague. That is understandable, since over 70% of their tribesmen have been enslaved by the Ikaanians since after the ',
        );
        action('Severance', () => {
          s.history = 2;
          popup('History');
        });
        html(
          '. <br><br>' +
            " Slave hunters attacked their tribe some months ago, and the siblings were forced to work as gritter slaves for several weeks before they had a chance to run away. By then, the children's parents had been sold to the slave ranches and disappeared into the gray masses of workers, hundreds of miles away from the ruins their daughter and son now call their home. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          " The kids' brief bout with slavery and the following months of traversing Ikaanos feel like a classic fantasy novel. <br>" +
            '<br>' +
            ' While having to perform the lowliest tasks gritters could do during their trip into civilization, the slave hunters threatened the children with an even worse fate once they got to Ikaanos, saying that tribalists were a valuable commodity and that any attempt at escaping would result in severe punishment. Fortunately, a wife to one of the slavers took a liking to the two kids and helped them escape one night during a storm. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          " After running their lungs out for over five hours, Laika and Loden ended up at Red River and followed the marshy shores southwards – aiming for a mysterious glowing light at the horizon. This light was Ikaanos – a place they've never visited before; and after a week of traversing the wilderness and avoiding all sorts of dangers, the massive walls surrounding south Westside appeared before them. <br>" +
            '<br>' +
            ' It was relatively easy to find a way through the cracked wall, and after doing some exploration, which included befriending a vile salesman who tried to sell them, getting some gold and food from a kind mercenary of German descent, and living in the cellar of a tavern, the two kids took shelter in the abandoned Yidhra temple, which was surprisingly silent (and shunned) by the locals. It seemed like the perfect refuge… ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 20) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' Loren is a pure-blood tribalist, born into a small migrating clan living under The Connor Tribe in the foothills of northern Beryll Mountains. Her people were peaceful, living from what the forest gave them, and they had mastered the art of hiding in caverns and deep gorges to avoid larger predators. <br>' +
            '<br>' +
            " Life was good for the first 17 years before Loren's summer home was brutally confronted by a warband of swamper degenerates belonging to the ruling parts of The Connor Tribe. They needed conscripts for The Border Wars and made use of Loren's excellent hunting skills, while she wasn't forced to empty their latrines. About a year into the campaign, Loren had caught the eye of the swamper leader, who used her as a concubine in his tent during nights. Fortunately, that also gave the young woman some benefits – like escaping the tedious job of digging shit all day. <br>" +
            '<br>' +
            " The vanguard troops allied to the Kingdom of David lived a dangerous life, however, and Loren's warband was soon exterminated by the marine kill squads that The Chancellor ordered into the conflict during its last year. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          " However, Loren obviously survived, spared by the Space Marines as she looked both innocent and tremendously beautiful. That also made her the centerpiece of the squad's victory celebrations – and they used her body for several days before breaking up and returning to base. <br>" +
            '<br>' +
            " But Loren didn't disapprove of what the marines did to her. In fact, the smell of gun oil and clean leather was a break from the rancidness of the swamper tribe she'd belonged to for over a year; in fact, she actually enjoyed the party, as well as the violent pleasure her captors exposed her to. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 69) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 70) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 70 && s.action2 === true) {
        text(
          ' One of the high-ranking officers later took her home to his mansion, where she served as his pleasure slave for several years before the old coot committed suicide due to the onset of Fetid Blindness. It was a good time, while it lasted, and Loren now lives as a free woman in Ikaanos, selling her skills to those who pay well, as well as renting out her body to whomever she finds either good or powerful enough. ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 21) {
      text(' ');
      if (t.masterlove >= 30 && s.action1 === false && s.action2 === false) {
        html(
          ' Armand comes from a distinguished household on Emerald Island, his father being the late Fremen Blackgord, an economist often employed by The Republic Treasury and other high-ranking bodies of power. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.action1 === true) {
        html(
          " Your servant's teenage and early adult days were rather wild, until Armand had a quick but eye-opening encounter with death, deenar and tantalizing noblewomen. This led to a more secluded existence for the young man, who delved into books, roleplaying games and old ENSYS games. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 69) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 70) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 70 && s.action2 === true) {
        html(
          " Armand's fall was more dire than that, however. During your pleasant afternoons in the posh cafés of Hamilton Square, the recently-turned 40 economist has told you about his father's reaction to all this, the ascent of his younger brother to the throne of taking over \"the family business\" and how Armand eventually became disinherited and shunned, as some of his early wrong steps left irreparable holes in his family's reputation. <br>" +
            '<br>' +
            " The thing that saved Armand from falling deeper into despair was his sharp mind and excellent accountant skills. After taking a couple of complimentary courses at the Academy, Armand signed up as a freelance economist at The Bank of Ikaanos, who's technically his employer. ",
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 22) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>Enya:</strong> <em>' +
            "You wanna know about me? Fine. Here's the important shit: I spent time as an arena fighter. I'm damn good with a sword. Let me get up close and I'll dice our enemies to ribbons. I'll stick with you as long as the pay keeps coming.  <br>" +
            '<br>' +
            " Oh, and no, just because you're paying me does not mean I'll sleep with you. You're paying for my sword, not my body. I've had to teach that lesson to more than one client. You gotta earn that privilege.</em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 39) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 40) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 40 && s.action1 === true) {
        html(
          ' <strong>Enya:</strong> <em>' +
            "We've put a few bodies in the ground together, I guess you've earned the right to know a little more about me. I told you I used to be an arena fighter, right? Everything before that is your typical merc sob story. Struggling family, lots of debt, et cetera. You've heard it all before, no need to get into it. They sold me as a slave to a minor noble. I hated them for that for a while. Eventually though, I made my peace with it. I know how the world works, I can't blame them for being desperate.  <br>" +
            '<br>' +
            ' Anyway, I was pretty good at the whole "arena fighter" thing. My master paid for close combat training and I started winning fights. After my tenth victory, he took me to Imperial Arms and let me pick out my own weapon. That\'s where I got my katana. Life was good! Then I fucked it up. Some dumbass kid got matched up against me. I was way out of his league; I still don\'t know how or why the organizers put him up against me.  <br>' +
            '<br>' +
            " Anyway, we were dancing around, trying to test each other's defenses. I threw a pretty easy slash at him and he mistimed his block. What should have been a completely ineffectual strike ended up opening his throat.  <br>" +
            '<br>' +
            " Turned out the guy was the son of a noble who was higher up the pecking order than my master. The death was ruled as legal, just part of the risks you assume when you fight, but the father was still pissed and determined to ruin my life. My master wasn't willing to go to bat for me. Can't blame the guy.  <br>" +
            '<br>' +
            " Like I said, I know how the world works. My career was done. So I took my savings from the fights and bought out my slave contract before the father could get his hands on me. He couldn't touch me once I was free. I ended up as a sword for hire and here we are.</em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          ' <strong>Enya:</strong> <em>' +
            " Hey, we've been together for a while and you've been good to me. So, I guess I owe you an apology. Remember how I said that my arena career ended after I accidentally killed a noble's son? It... wasn't really an accident. I, ah, lied to you about some things, and I'm sorry for that.  <br>" +
            '<br>' +
            " My master was a genuinely good man. As long as I was winning fights, he was happy. He never touched me, he gave me gifts, and he even gave me a decent share of the winnings.  That's how I was able to buy my freedom. <br>" +
            '<br>' +
            " But not everyone was like him. When I wasn't fighting, my master liked to take me to parties to show me off. I'm slim, fit, and pretty damn good looking if I do say so myself. I know you agree, I've seen you looking. Perv. Not that I mind.  <br>" +
            '<br>' +
            " Anyway, the guy I killed? He was at plenty of those parties. He fancied himself the next great arena fighter, and he couldn't get over the fact that a mere slave like me was more skilled than him. He harassed me whenever my master wasn't around to stop him. He tried to force himself on me a couple times. He never succeeded, but he tried. <br>" +
            '<br>' +
            " I really don't know how or why he was matched up against me. I think he bribed the arena organizers so he could finally take a shot at proving he was better than me. I don't know.  <br>" +
            '<br>' +
            " Either way, he was being his usual insufferably cocky self and I finally had enough. Here was a chance to finally put an end to this fucker's constant harassment. He thought he was better than me? Fuck that. I knew he was weak. It was easy to make the killing blow look like a simple probing strike. He misjudged the block, as I knew he would, and he was finally no longer my problem. Everything after that played out exactly as I said. The father was pissed, I bought my freedom to keep him from coming after me or my master.  <br>" +
            '<br>' +
            " After that, I floated around from contract to contract as a merc. It's not quite as glamorous as gladiatorial combat, but it's not bad. I get to indulge my love of violence, and every so often I get to work for someone I actually respect. Someone like you.  </em>" +
            ' ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 23) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          ' is ready to tell you more about his past, now that the two of you have gotten to know each other through both deadly combat encounters and common socialization. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'What do you know about the Black Guard? Really? Do you know who we are? And what they demand of us? We get handpicked from the space corps, and serve directly under either the Spheremasters or the Lord Commanders as their most trusted body guards. They stuff us full with implants and put us through rigorous training sessions in off-city facilities that are more grueling than prison camps.</em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.action1 === true) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            " (Long pause) The worst part is that they take your family as hostage. To… guarantee their soldiers' undying loyalty.  <br>" +
              '<br> Alright. I lied, ',
          );
          show(s.pcFirstName, '$pcFirstName');
          html(
            ". My squad was never dismissed. I'm a rogue soldier. I took my chances after an incident at Fort Terra and I'm now branded as a deserter. But I didn’t do it because I'm a coward. I got word some tough-son-of-a-bitch at the Vishnu holding facility was beating up my wife and trying to… do things with my daughter. I had to rescue them. <br>" +
              '<br>' +
              " It turned out I just dug a deeper hole for myself. I'm now officially a convict, at least my civilian identity is, and I'm further away from reaching my family than ever before. I know they were transported away from Fort Vishnu a couple of weeks after I escaped but the trail goes cold after that. ",
          );
          if (s.quest_black === undefined) {
            html('<br><br> Please, ');
            show(s.pcFirstName, '$pcFirstName');
            html(
              "… You're a dear friend of mine. If you have any connections, anything, really, that could reveal where they are, I'd be in debt to you. For eternity. Please, I need your help.  <br>" +
                '<br>',
            );
            t.questname = 'The Sunderlands';
            include('QuestStart');
            text(' ');
            s.quest_black = 1;
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 24) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('There must be something interesting you can tell me, ');
          show(s.girlname, '$girlname');
          text(". I mean, we've been fighting together for many days now. We are like friends.");
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Haha, like friends? Mr. ');
          show(s.pcLastName, '$pcLastName');
          html(
            ', yer more like a brother to me. You should come to my home someday, or maybe I can show you if we ever travel further up north. <br>' +
              '<br>' +
              " What's you wanna know more about? I have nine kids, Rebeccah, Jeziah, Trimblim, Malory, oh sweet Malory, the twins, who're almost seven, Todd, who's five and a half, Lepper, who's four, and the newest one, Michaela, who's closin' in on two. Ikka population's growin', and I'm part of making that happen. All the priests say that we should copulate and increase the number of feet walkin' Raana.  <br>" +
              '<br>' +
              " I dunno why but I sure like the kid-makin' act! And my missus, Charlotte, she was damn fine when we started doin' it. She does pack a rather impressive upper rack still though! So, we dunno if there's gonna be a tenth child comin' further down the road. <br>" +
              '<br>' +
              " We live close to a small village called Clough, that's where my parents were born. About two miles west is our farm. Seven good acres. That's not its name, it's called Meadow Hill. We have seven acres to grow. Well enough for when we were five but after the twins came, things started to get tough. Too many mouths to feed with that small plot o' land.  <br>" +
              '<br>' +
              " And that new law sheriff in Clough is really strict with us farmers not imposin' on the ranches' territory, even if they dun use their lands. Now, how sick is that? I wanna let my cows graze on them unused meadows? No, Sir, that's a $50 dollar fine. (",
          );
          show(s.girlname, '$girlname');
          text(' spits on the ground). Damn capitalists.  ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(' More about XXX here. <br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 25) {
      text(' ');
      if (t.masterlove >= 40 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hey, brother. We've seen everything. Fights, parties… We've laughed, cried and trained together. Please. I want to know who my wingman is. Tell me about your background.</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>(Laughter) Yeah. Alright. You deserve to know.  <br><br>' +
            " I was there. As you might've suspected already. On the Haalu plateau. Or we were there, the Spartan company. My squad.  <br>" +
            '<br>' +
            ' And it was… A slaughter. Just like the rumors say. But it was worse. It wasn’t just bodies getting ripped to shreds. That thing we saw got to our minds. Those who were weak turned against us, immediately, or just shot themselves in the head. They couldn’t stand the madness. … What makes a decent and stable man, with wife and kids back home, capable of pulling the trigger on himself? Just like that? <br>' +
            '<br>' +
            " I have so many horrible images glued to my eyes. I'll bear them alone, or together with the others who survived.  <br>" +
            '<br>' +
            ' The thing we saw was that black mass… With a million eyes. Those eyes had seen the universe when it was young. They were so full of knowledge and power. I felt like a cockroach being observed by the sun. It was… unreal. <br>' +
            '<br>' +
            ' We lost 40 men in the first wave. The commander ordered a tactical retreat and then another assault. But my captain, Reece, refused. He didn’t want his squad to get killed. A death worse than a thousand normal deaths. <br>' +
            '<br>' +
            ' After they lost another 50 or so capable soldiers, the commander ordered a final retreat. My squad, who refused to join in the second attack, were put in shackles, ready to be sent off to a court martial for disobeying orders. However, that same night, with my company of eight remaining men chained liked dogs to a tree, the "changed ones" came. Those who the Mass from Beyond hadn’t killed off. And it was another slaughter. We Spartans escaped, headed south, into a place called Kenji Gardens, where you first found me. </em>' +
            '<br><br>',
        );
        if (t.masterlove <= 59) {
          text(' You need to raise ');
          show(t.girlnames, '_girlnames');
          text(' Disposition if you want to learn more! ');
        }
        text(' ');
        if (t.masterlove >= 60) {
          el('em', {}, () => {
            link('More information available!', t.passage, () => {
              s.action1 = true;
            });
          });
        }
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            ' Months passed. It felt like years. Like centuries… I stayed at Kahill outpost for a very long time, first working as a guard for the local commander and then as a freelancer in larger hunting expeditions. <br>' +
              '<br>' +
              " I tried to find more information about my squad and did a couple of tours back to the outskirts of Celior forest, attempting to track them down. I also investigated some rumors but I couldn't find any real clues to where they went. The jungle seemed to have swallowed them. <br>" +
              '<br>',
          );
          if (s.quest_space === undefined) {
            text(
              " If you're heading back up there anytime soon, and feel you want to help a brother out, I'd be in your debt, ",
            );
            show(s.pcFirstName, '$pcFirstName');
            text('. I got a few leads where we could start.  ');
          } else if (s.quest_space >= 5) {
            text(
              " That's all in the past now, however. Thanks again for helping me. I owe you my undying loyalty, commander. ",
            );
          } else {
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.quest_space === undefined) {
          html('<br><br>');
          t.questname = 'The Lost Squadron';
          include('QuestStart');
          text(' ');
          s.quest_space = 1;
          text(' ');
        }
        html('<br><br>');
        s.action1 = false;
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 26) {
      text(' ');
      if (t.masterlove >= 30 && s.action1 === false && s.action2 === false) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text("I know we've shared so much in the past. Ten years ago, or what was it? ");
          if (s.masterage <= 25) {
            text(
              'It was rather strange that a grown man wanted to hang out with a boy in his early teens but hey, at least we had fun!',
            );
          }
          text(" Anyway, tell me what's happened after we split up.");
        });
        html(
          '<br><br><strong>Ansel:</strong> <em>What can I say? Things have <strong>not</strong>' +
            " been going downhill. Feels more like a free fall. And it's not my fault. I dunno how many restless nights I've had trouble sleeping. Fuck. Thankfully, the denaar has helped to calm my nerves after getting booted from my old group. You know, that adventure party, Celion Prospectors? Damn, we dug so many holes looking for gold. More holes than I've filled with my juices. Haha. And that's a lot! <br>" +
            '<br>' +
            " Anyway, they kicked me out about eight years ago after I fell in love with the leader's daughter. She was so cute. Love spares no one, right? We had a thing going, for sure, even if she had trouble showing it. Our heated moments in the bushes when the others slept in camp… Wow… I tell ya, she was like a wild cat fleeing from a fire. … Finally, her dad caught us and there was no mercy for poor Ansel. Beaten and humiliated, I had to walk back alone. Two weeks through bushlands and bogs. Lost everything I owned. I fucking walked into Ikaanos naked! I got robbed four times! <br>" +
            '<br>' +
            " What are you laughing at? That's not funny. Anyway, I tried to get back on my feet. Did some prospecting on my own. Unfortunately, my net gain was negative after several failed attempts. Down to maybe 5,000 dollars in debts. Fuck. But that wasn’t my fault! I mean, what the fuck. Monsoons, storms and raiders came just as I was about to put the shovel in the ground. It feels like the Two Moons are playing games with me, laughing as they see my misery gettin' deeper and deeper. <br>" +
            '<br>' +
            " Had to start sellin' deenar to my old buddies in order to pay back my debts. I worked Westside Assembly Plant for several years, down at the CPP. Got some bad burns but I was able to clear most of what I owed people.  <br>" +
            '<br>' +
            " Last two years, I've been living in Chateau Ansel – my glorious tent. Haha. Enough room for five people. And yeah, as a handsome kingpin-dealer in Reddy, I've scored some hot chicks in there. I'm telling you the truth, man. Things are finally improving for this old geezer, yes Sir. I also did a great prospecting run in December -88. Got up to a thousand dollars' worth of gold. Fucking impressive, right? Then, a teenage whore from Marston Avenue robbed me of everything, again! If I sum it up, I think I've been robbed at least fifty times for the past ten years. Haha. Fucking Moons messin' with my life. <br>" +
            '<br>' +
            " Anyway, now that you're back, Ansel is ready to rise from the ashes and show everyone just how fucking badass he can be.  </em>" +
            ' ',
        );
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(' More about XXX here. <br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 27) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>Ayden:</strong> <em>' +
            "What do you want to know? About my armor? My skin? Well. Alright. During one of my many fights someone threw a grenade right next to a cannister of high-pressurized ethanol that blew right up in my face... now I look like this... Sucks, don't it? <br>" +
            '<br>' +
            " My armor is a REICON T-72B, first batch came out in 2277. Mine is second generation. While the urine filtration and AC work flawlessly, the healing foam is down to 10% capacity. It's still better than poultices and modified stimpacks. <br>" +
            '<br> Alright, I should return to my post. </em><br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(' <strong>Ayden:</strong> ');
        el('em', {}, () => {
          text(" Yeah. We've seen a few fights together now, have we not? ");
          if (t.masterlove <= 70) {
            text("It's still not enough to call you brother. We're… associates, haha!");
          } else {
            text("We're technically brothers by now.");
          }
          html(
            '<br><br>' +
              " Anyway, you want to know my full story? It's not pleasant. It doesn’t have a happy ending. I mean, look at me? <br>" +
              '<br>' +
              ' My parents were the very definition of bastards. Or, actually I don’t know if I can blame them. I was born in the borderlands – the lawless outskirts between Ikaanos and a hundred other "nations" declared independent by warlords and cult leaders. Out there, we find the very definition of "post-apocalypse" – the breeding ground for all those raiders and bandits we\'ve bagged in and around Ikaanos.  <br>' +
              '<br>' +
              " That might've been like a fairy-tale, a strong family fending for themselves, gathering around the fire at night, telling stories, while keeping a watchful eye past their palisades. IF the children's parents would've been decent folks. In my case, they weren’t. As we kids came of age, and an occasional urchin picked up from the streets, we were sold as either mercenaries or sex slaves. Fun, right? <br>" +
              '<br>' +
              ' I ended up at a crew of raiders in need of cannon-fodder. Six months later, I was the only one still alive. Turns out I was pretty good at fighting. And staying alive. <br>' +
              '<br>' +
              " I can go on, telling you about how I've stormed fortresses in the borderlands, killed raider kings in single combat, survived charuck attacks, and how I've managed to take out an entire team of marines. But it's not interesting. You can get that from any story-teller at a tavern, who'll tell you about \"his days of glory\".  <br>" +
              '<br>' +
              " The big change came when I met someone who actually cared about me. I'll save the hows, whys and where's for another time. It's also nothing out-of-the-ordinary. The one who saved me was an older woman, well, older for me, back when I was 25 at least. She was a story-teller, a traveler, and she awoke something in me. A lust. A lust for knowledge. <br>" +
              '<br>' +
              " I retired my coil-gun. Started living as a common civilian. Tending to my caretaker's garden, while studying at the Academy. I had such a craving for knowledge – our old world, Earth, almost completely unknown among the borderlanders, and the political turmoil following The Severance. It was amazing. <br>" +
              '<br>' +
              " Then, one day, I got word of my little sister. How she'd been sold by our parents as a pleasure slave up in New Tokyo. I dusted off my old coil gun and headed out – focused on freeing her after over a decade of living as a floor crawler. But they got word of me and set a trap – a trap that did this to me. Burned my body. They left me for dead. <br>" +
              '<br>' +
              ' I returned six months later, reinforced by this REICON armor gifted to me by my caretaker. My sister had been sold. Gone, like a leaf driven by the wind. I burned that place to the ground and killed her tormentors… <br>' +
              '<br>' +
              " Today, my life's quest is to find her, as well as my other brothers and sisters. Maybe use all the money I've collected and build a farm. Where we can live. Where we can gather at the fireplace at night, telling stories, while throwing a watchful eye above our palisades. This time, we'll be doin' the watching as a real family. Invulnerable thanks to the love we'll be feeling for each other.    ",
          );
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 28) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " There's not much to add to Adrienne's background now that you've read all the newspaper articles about the Raikan fire, which killed her parents when she was a newborn baby, then how the Kellers adopted her and the unfortunate events leading up to her getting sold to The Mad Preacher.  <br>" +
            '<br><strong>Adrienne:</strong> ',
        );
        el('em', {}, () => {
          if (s.npc.av6.state >= 1) {
            text(
              "I'm eternally grateful, Mister. And thanks for letting me live here together with Michelle. That… That bull at Preacher's Pond was just a day or two away from merging me with the rest of his household. I guess I'm lucky those twins were hard to break.",
            );
          } else {
            text("I'm grateful… But I miss Michelle. I miss her so much… Where is she?");
          }
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 29) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>Doyle:</strong> <em>' +
            "Okay, I've invested myself with you. But that doesn't mean we should act like dear old friends, okay? It's nothing personal. I've just learned that you're better off not talking about your past in a place like this. <br>" +
            '<br>' +
            " I'll tell you the short story. I've been fighting since the Empress wars back in the 60s. But I could shoot a dog from 500 feet when I was just 12 years old. How? Through discipline and hard training. A man's gotta keep himself trimmed and alert, and stay away from booze, tobacco and women. Keeping yerself clean will turn you into an efficient killing machine. Sadly, I'm a sucker for all three sins. The unholy B-T-W. Haha. <br>" +
            '<br>' +
            " Sure, a man deserves a treat every now and then. But that doesn't mean I've stopped chasing infinity. I'm so fucking determined that not even death will be able to defeat me. I'm gonna shoot him down just as I've killed everyone else standing in my way. Come on fucker! Take me! I'm ready for you! </em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          ' <strong>Doyle:</strong> <em>' +
            "I'm gonna tell you a secret. Something I've witnessed during my adventures.  <br><br>" +
            ' In my younger years, back in the mid-60s, my platoon got assigned with guarding two artillery squads in the jungles surrounding that rebel stronghold, you know, run by that bitch Molly Paine. Nothing special about that. We launched about 80 rounds of 150mm shells each day until she surrendered. <br>' +
            '<br>' +
            ' But I saw something. In the jungles. Movements, sounds and glimpses of non-human… creatures. Yeah. It was those apes. They had been observing us for days, standing quietly in the clearings. Looking at us with their intelligent eyes. It creeped us out, so we fired a few warning shots and they ran away. But they came back a day later, with reinforcements. And something… strange leading them. A white ape, larger than the rest.  <br>' +
            '<br>' +
            " He spoke some alien language and his words they… drilled into our heads. Like a chant or something. And he moved around, speaking, gesturing, like he was at least as intelligent as a Homo Sapiens. Like us! Anyway… We ran. Far away from that place. We'd already won the war and nobody took our words seriously during the days of celebration that followed. But some of my comrades went insane from that incident. They never recovered. They got infected by some form of… madness. <br>" +
            "<br> I'm okay though. That fucking monkey wasn't badass enough to take me down. </em> ",
        );
        if (s.occu1 === undefined) {
          html('<br><br> Your <strong>Occult skill (+1)</strong> has increased! ');
          s.occu1 = true;
          text(' ');
          s.occult += 1;
          text(' ');
        }
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 30) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>Bud:</strong> <em>' +
            "My background? Dude, you know everything there is to know about me. We've been bros even before you got hold of that party mansion you're sitting in right now. Haha, lucky bastard.  <br>" +
            '<br>' +
            " Anyway, let me fill in all the boring details you might have missed. I'm happy you wanna know about the Budmeister and all his adventures! <br>" +
            '<br>' +
            ' My dad, Brantley Walton, was a computer repairman for house Teresto before he died. And my mother… Well, didn’t see much of her. She followed some fancy-looking merchant up to New Eden and started a new life there. So, ehm, I grew up with my six sisters, all older than me. Haha. I remember how they used to dress me up in th…. Ehm, never mind that. Anyway, it was a pretty cool upbringing. They treated me like a prince. When I became 15 or 16, they made me part of their "gang" and took me out on parties and other excursions. I had to act a little too much as a runner boy but it was cool. People used to think I had six girlfriends. Haha! <br>' +
            '<br>' +
            ' Ehm. Anyway. Then dad got himself killed. Our household broke up, as no one could support it; my sisters went into marriage, except Elsa, who tried her luck as a merchant, and I, the only grandson of our late grandfather Jedediah Walton, entered service at House Walton, Redhaven. </em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 31) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>Rifle Savant:</strong> <em>' +
            "Background, what's that, Sir? Oh, you mean what happen to me yesterday, and all the days before that? That's so many things I don’t know where to begin. <br>" +
            '<br>' +
            " Okay. I'll try. My father, Moe Butcher Scantell the second, has been around Marston Avenue for ages. I think he is one of the founders of that city. At least that's what people call him. He's about 70 I guess. No! 73! Or 74? He's as old as a Golden Spheremaster. <br>" +
            '<br>' +
            ' I have four sisters – three little ones and one big. The big one is in Promtheieu… Promethus Lake? Yeah. Not as in drowned but living there. In a house. Not in the lake, though. Haha. <br>' +
            '<br>' +
            "My small sisters are working at the tavern. One is married to a scrapper further south, so… so she's no longer working with us. But LUCKY HER! Her husband's scrapyard is the coolest place in Ikka. I gotta show it to you sometime. I'm allowed in when the dog is sleeping. But that dog has bitten me three times despite that! But it won't bite you! I promise. <br>" +
            '<br>' +
            " Mom's been dead for a long time. She was the sweetest woman I ever knew but she still visits me in my dreams. Speaking of the other side and all that; and \"The Song\" or something she calls it. If I listen carefully to that noise, it'll guide me into where she lives so we can be together. I can hear it if I'm really quiet! <br>" +
            "<br> So. That's me. The story of me, Kyle Butcher Scantell. </em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 32) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          '<em>' +
            " Oh, my lord, what do you want to know? I… I, ehm, I am still very young, but I've seen as much stuff as a hundred of those pudgy Crystal-haven-Amber-mall kids combined. <br>" +
            '<br>' +
            " I've guarded hunter groups that visit the desolated plains of Haalu. I help academy professors that walk past Kingdom of David. I've seen the ocean on the other side of Irendor. If you ever want to make another expedition outside of The Colony. I am your girl. <br>" +
            "<br> That's what I can say about me. I am professional mercenary. </em><br><br>",
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          '<em>' +
            " Okay. Sensei wants to know full story? I am Aiko Hayashi. My father is Asuka Hayashi. The great trainer at Marston Avenue. You might've heard of him?  <br>" +
            '<br>' +
            " He has shunned me for five years. But don’t be alarmed. It's a custom in my family. I've been a very obedient little girl all my life. But my father wants me to learn the hardships of life. I have become a <strong>" +
            'Burakumin.</strong>  <br><br>' +
            " So, when I was just a teenager, he threw me out on the streets, only with this shotgun and a bag of rice. He will permanently shun me from my family if I return before the time is up. I have two more years remaining as a Burakumin. Then I'll start helping him with his teachings. <br>" +
            '<br>' +
            " As I might have told you, I've experienced every part of Ikaanos. After my father threw me out, I spent almost a year as a slave to this group of terrible men. The leader was called Mr. Headkiller. They finally grew tired and threw me out on the streets – just like my father did.  <br>" +
            '<br>' +
            " Then, after walking the streets for weeks, I found work at factory, while living in an upside-down container for a year together with some younger urchins. My salary was just enough to pay for my and those urchin's food. They became like family to me.  <br>" +
            '<br>' +
            " Then, one day, I saw my father's shotgun at a market stall in Redhaven. Mr. Headkiller had stolen my precious artifact and then sold it to a fat, ugly man with white hair. I thought it was a sign, so I buy back shotgun and started my professional career as mercenary.  <br>" +
            '<br> Now, I am here with you. </em> ',
        );
        s.action1 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 33) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(
          ' <em>' +
            " Hmm… My background? Yeah. What can I say? I've had a shitty life, but I've accepted it. There's no use in walkin' around regretting my choices or bein' mad because things didn't turn out the way you thought they would. <br>" +
            '<br>' +
            ' I used to be a Private Investigator. Mostly did work for the Mastersphere. All legal stuff, so nothing to worry about. No bounty hunters gonna ask around for me. And you can imagine the fucking terror working for those lardasses, week after week, year after year. Nothing I wanna go back to. <br>' +
            '<br> That pretty much sums up my story. </em><br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            " You wanna know why I stopped working for the Mastersphere? Alright. I'll tell you why. My last mission didn’t exactly go… according to plan. And yeah, it contains all those clichés you might expect from an old Earth movie – a missing girl that ran away, an upset father, and a certain stupid Private Investigator who got himself too deeply involved. <br>" +
            '<br>' +
            " It didn’t help that the girl's father was a Spheremaster, who understood that I kept her location secret after finding her.  <br>" +
            '<br>' +
            ' Her name was Kiara. The prettiest brown-haired girl in Ikaanos. Yeah, in fact, she was the prettiest human alive. Probably in the entire universe. And she was mine for six months before her father found out about us. <br>' +
            '<br>' +
            " My life's been a downward spiral ever since. And here I am today. Once a thousand-bucks-a-day-PI, now a sorry excuse of a man, whose best friends are a bottle of beer and an old dog. <br>" +
            '<br> Haha. I told you. Just like a stupid, fucking movie. </em> ',
        );
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 34) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' Haha! ');
          show(s.pcFirstName, '$pcFirstName');
          html(' was it, right?  <br><br> Okay. ');
          show(s.pcFirstName, '$pcFirstName');
          html(
            ", It would take weeks to tell you everything I've experienced.  <br><br>" +
              " I'll give you the short story. I, ehm, started my so-called adventure career as a seven-year-old Junge. Did caravan runs to New Eden, New Tokyo, and Fort Terra. I could hunt beasts on my own by the time I was 13. Did my first girl when I was 16. I know, a bit late for a guy like me, but I was busy, okay (smile). <br>" +
              '<br>' +
              " I know every glade in the forest of Celior. I've seen the Beryll monkeys and lived in their villages. They are fantastic beasts. Calling them monkeys is in fact wrong. They are… true aliens.  <br>" +
              '<br>' +
              " Don’t get me wrong. Some Beryllians are sinister. I've heard border villagers saying Alpha Monkeys take young girls and use them for mating; but trust me, Nothing will come out the poor Mädchen, we humans are not compatible with alien races. Sadly, for the girl, Alpha Males seem attached to hair-less girls and use them as a sexual plaything. Imagine taking a 400-pound gorilla manhood three times a day! Not a nice life. Haha. Unless the girl's already seriously corrupted. Then I guess she's in Heaven! <br>" +
              '<br>',
          );
          el('b', {}, () => {
            text(' ');
            if (t.masterlove <= 59) {
              text(' You need to raise ');
              show(t.girlnames, '_girlnames');
              text(' Disposition if you want to learn more! ');
            }
            text(' ');
            if (t.masterlove >= 60) {
              el('em', {}, () => {
                link('More information available!', t.passage, () => {
                  s.action1 = true;
                });
              });
            }
            text(' ');
          });
          text(' ');
        });
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            " Okay. We are almost like brothers. Now, most of my life is already known if you ask around in taverns and in Kasey's Park – but let me fill in some details.<br>" +
            '<br>' +
            " The Border Wars, that made me famous, was in fact a tragic incident. We suffered severe casualties and the government is hiding the real numbers. I'd say we lost over 15,000 men, with another 20,000 wounded. At least! And we won nothing. Those Davidians are sharper than one might think. They could never take Ikaanos, but they have enough men to defend against any future attacks. And The Mastersphere knows this. <br>" +
            '<br>' +
            'With the prosperous lands up there too… Hah, Scheishe! They could be as mighty and big as Ikaanos in 150 years if we let them grow. <br>' +
            '<br> Enough about sad stories. <br><br>' +
            " Hmm… My greatest feat ever. When it comes to how much I was paid, at least. Ah! Yes. It must be the Gloomeluck Incident. 2486. Heard of it? When I saved a Spheremaster's daughter from that crazy Academy Professor. He and his men, oh… must've been at least eight guards I shot to death, they strapped her down in that cellar and had orgies with her. For months.  <br>" +
            '<br>' +
            " When I saved her, she was strangely hesitant to leave the place. Like she's come to enjoy what they did to her. But at least I got my 50 grand. </em>" +
            ' ',
        );
        s.action1 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 35) {
      text('  ');
      if (t.masterlove >= 30 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>You:</strong> <em>' +
            'So… Tell me about the fantastic adventures of Kelly McTierney. They must be great enough to fill at least three books.</em>' +
            '<br><br><strong>Kelly:</strong> <em>' +
            'Eh, I don’t know about that, Sir. I rather keep all that to myself. I hope you can accept that. <br>' +
            '<br>' +
            "I'm one of those girls who had it all but lost everything and had to start from scratch. Fill in the rest yourself.</em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.action1 === true) {
        html(
          ' <strong>Kelly:</strong> <em> Alright. If you really want to know.  <br><br>' +
            ' I was born in one of the few Irish neighborhoods that still remain in Ikaanos. Kilrea. It\'s in northern Procoms, made up of about two dozen houses or something. Looks like a ghetto but it\'s actually a pretty nice place. We have two pubs – "The Lonely Ranger" and "Tom\'s Dungeon". My uncle was the caretaker of The Lonely Ranger before the Finnegans bought it. The Finnegan Empire. Lovely people. Not. <br>' +
            '<br>' +
            " And while we're on the topic of family, my father, Cillian McTierney, was actually the captain of the Irish militia that kept our place safe. There were maybe ten people at most, only three of them being real warriors, including my dad. <br>" +
            '<br> Mom played the role of a good housewife, taking care of me and my two brothers. <br><br>' +
            'Dad… he… sadly died when reavers attacked our district one night, a long time ago. I was fifteen and… That event completely crushed our family. My big brother, Liam, sought revenge and actually took it, killing the reaver chieftain. He continued working as a bounty hunter after that, finding comfort in taking down bad guys, I guess. Last I heard of him, he was up chasing Red Tiders in The Hakusan.  <br>' +
            '<br>' +
            " Mom is alive, in Kilrea, living with her sister. Her heart's still broken, however, and I guess it'll never really heal after losing the love of her life. </em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 69) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 70) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 70 && s.action2 === true) {
        text(' ');
        t.rcc = true;
        text(' ');
        if (s.ownrrcnote !== 1) {
          html(
            ' <strong>You:</strong> <em>' +
              'Sound like an Irish ballad. So… Why did you come here? What were you really looking for?</em><br>' +
              '<br><strong>Kelly:</strong> <em>' +
              '(Long sigh) Ever heard of "The Red River Circlet"? It\'s an ancient piece of jewelry, stolen from the church in Kilrea. I\'ve traced it to this place – the Lembar Wizard I mentioned when you captured me – your, ehm, ancestor. He was a dark-age adventurer who scavenged the ruins of Ikaanos from Redhaven up to Procoms. </em>' +
              '<br><br>',
          );
        }
        text(' ');
        if (s.ownrrc === undefined || s.ownrrc === 1) {
          html(" <em>It's probably gone forever or hidden away in a dark corner in this big house. </em> ");
        }
        text(' ');
        if (s.ownrrc === 2) {
          html(
            ' <em>' +
              'In either case, that priceless artifact is now resting in the holy chambers of Kilrea church.</em> ',
          );
        }
        text(' ');
        if (s.ownrrc === 0) {
          text(' ');
          delete s.ownrrcnote;
          html(
            " <strong>You present The Red River Circlet found in your brother's old scrap heap.</strong><br><br>" +
              '<strong>Kelly:</strong> ',
          );
          el('em', {}, () => {
            text(
              "Oh, by all the saints! Thank you! This is fantastic. I'll return it to the church in Kilrea immediately. I and they will be forever in your debt, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('.');
          });
          s.ownrrc = 2;
          html('<br><br>');
          s.take = 1;
          s.masterlove += 20;
          s.respect += 5;
          s.faction.christian.standing += 3;
          html(
            " Kelly's <strong>Affection (+20)</strong> and <strong>Respect (+5)</strong>" +
              ' toward you have increased!<br><strong>Standing (Catholic Church):</strong><div class="green">' +
              '+3.</div>',
          );
        }
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 38) {
      text('  ');
      if (s.back_sold >= 3) {
        text(
          "You know everything there is to know about Lt. Corso. The two of you have shared everything there is to know about each other while squatting in the trenches at Brookman's Cove. Still, your friend never says now to a good talk.",
        );
      } else {
      }
      html('<br><br><strong>Lt. Corso:</strong> ');
      el('em', {}, () => {
        if (s.back_sold >= 3) {
          text("Alright, Captain. Let me just light up my pipe and I'll start.");
        } else {
          text("Okay, let's see. My background you say? I don’t know where to start.");
        }
        html(
          '<br><br>' +
            ' I was orphaned at age twelve when my parents got killed during a raid. Not by raiders but when they themselves raided the bandit fortresses on Harrow Island.  <br>' +
            '<br>' +
            ' I could actually handle their deaths pretty well, for being a young boy. Where I grew up, north of Watery Eyes, everyone was a family member and I had "bought" the hard and chiseled culture around the Aesir faith, especially if you were a man. No tears!   <br>' +
            '<br>' +
            " The Corso family, to which I belong, is pretty interesting. We date back to the First Wavers, who crashed here on Raana a century before the big colony ships arrived. That's right. My ancestors have waged war on this planet for about 300 years. But despite our eon-long history, I have everything written down. My sister, Agnes, collects all information, deeds, adventures, titles and names, from or related to our family. My sister took that role after our parents died. I believe she collects our heritage as a way of honoring them.  <br>" +
            '<br>' +
            ' The first of our kind to set foot on Raana was James Corso, aged 19. His father, Richard, worked as a daytrader back on Earth in the gargantuan metropolis of New York. I have no idea what "daytrader" means. The Earthians probably had a way of giving days to people for money. Somehow. It feels and sounds like a respectable profession. <br>' +
            '<br>' +
            ' Anyway. The Corsos have been watered out by the Aesir blood after we joined their ranks three generations ago. We only have the name left as a reminder of our ancient past as first wavers. ',
        );
      });
      text(' ');
    }
    text('  ');
    if (t.girlid === 39) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' <strong>You:</strong> <em>' +
            'Tell me about your background and your religious community. I barely knew it existed before I met you.</em>' +
            '<br><br><strong>Clea:</strong> ',
        );
        el('em', {}, () => {
          text('Well, okay. If that amuses you, Mr. ');
          show(s.pcLastName, '$pcLastName');
          html(
            '.  <br><br>' +
              ' I grew up with my father. My mother died when I was very young and I barely remember her. She sometimes appears as a faint face in my dreams but I have no emotions that connect me with that figure.  <br>' +
              '<br>' +
              ' My dad on the other hand was a ruthless and cunning man. He, Cyril Vallas, was also very strict – he believed that life on Ikaanos was based on survival of the fittest. But he was never a bad person, focused solely on preparing me for what awaited out there, in a world filled with degenerated dengis, raiders and cruel Spheremasters. He was harsh with me but I knew he did it out of necessity. <br>' +
              '<br>' +
              ' I wasn’t only taught to fight, however. There are more skills you need if you want to be truly successful. Father hired a personal tutor that taught me about acting, playing instruments and how to manipulate everything from nobles at the court to a lowborn fisherman. <br>' +
              '<br>' +
              ' We were also very… alone, if you understand what I mean. That was his way of protecting us. Family ties can be used for blackmailing, kidnapping and issuing other threats. My father saw that as a weakness that had to be dealt with.    <br>' +
              '<br>' +
              " Well, apart from Agnes. That's my aunt. My mother's twin sister. She and my father had a short but intense romance, which produced a son, Xander, my half-brother. That setup complicated things and disturbed my dad's \"sacred\" focus. But that's another story. ",
          );
        });
        html('<br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.action1 === true) {
        html(
          ' <strong>Clea:</strong> <em>' +
            'After my half-brother was born, things turned bad. Fast. My father\'s "disturbed" focus was not only to blame, however. <br>' +
            '<br>' +
            " Around this time, my dad had enlisted me at The Arena, where I accidentally killed another young woman during my first fight. That woman's father was a high-ranking scientist at Hunt Labs, who screamed revenge. <br>" +
            '<br>' +
            " A revenge that was forcefully executed after less than a year. The daughter-less scientist, named Delon Ashworth, killed my dad and took me as his slave. He was able to get away with it thanks to his influential contacts and I had no other option than to accept my position in his household. A household that was very depraved and corrupted. Despite this, I blended in well, acting like a submissive and remorseful girl who obeyed her Master's every command. This was the moment a hidden rage awakened in me. The fact that he could take me away just like that, made me vow to destroy everything this man stood for. I told myself I would destroy the entire institution of slavery for this alone. <br>" +
            '<br>' +
            ' It was strange, however. Dr. Ashworth never touched me, despite my good looks and chiseled body. I did however find out why after spying on Dr. Ashworth, which I often did, in my bleak attempt at gathering information in preparation for my escape. <br>' +
            '<br>' +
            ' Dr. Ashworth was actually preparing me for a special project at Hunt Laboratories that required peak physical condition and a body that remained untouched and uncorrupted. I caught him discussing this, along with several gruesome details, with another scientist at Hunt Labs, who often visited Dr. Ashworth\'s home to take part in his lavish accommodations.  I eventually confronted him about his plans for me. He talked about some "innocent" training program but I knew from what I\'ve heard that it would involve terrible, body-intruding actions. </em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 74) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 75) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 75 && s.action2 === true) {
        html(
          ' <strong>Clea:</strong> <em>' +
            'I finally decided to make my escape, after weeks of preparations. Being a docile, obedient servant, it wasn’t hard getting an assignment in the kitchen one day when Dr. Ashworth and his scientist friend had a scheduled business dinner. I added a tincture of poison to their food, dorndrake root to be more precise, which knocked them out by causing acute cardiac arrest. I stuck a knife in their eyes and it gave me a rush. I was finally able to get things off my chest. And that was the end of House Ashworth. <br>' +
            '<br>' +
            ' Before I made it out, I headed to his lab and grabbed a strange high-tech sword that the scientist had given to Dr. Ashworth. I still have it today. <br>' +
            '<br>' +
            " My father had planned for contingencies like this and I immediately headed to a secret bunker that was still intact, where he'd stored gold, gear and food. <br>" +
            '<br>' +
            " Unfortunately, the deed was tracked back to me, and I was now a fugitive. Thankfully, my dad's training gave me enough tools to avoid capture. I blended in with society, taking on different identities. I actually enjoyed, flying around Ikaanos like an invisible bird. <br>" +
            '<br>' +
            ' About two years later, I hooked up with a Mastersphere contact who needed a high-target taken out in New Eden. This was during The Border Wars. The reward involved an unconditional pardon. I killed the target, a high-ranking commander, and claimed my reward, which meant I was now free. <br>' +
            '<br>' +
            ' Now that I could "establish" myself as a free person, I begun investigating Dr. Ashworth and the project he talked about. What I discovered was… gruesome. The virginity and peak physical condition requirements… I won\'t go into any details but it would’ve been a fate worse than death.  <br>' +
            '<br>' +
            " That day, I remembered the pill my father gave me. I didn't have it anymore, but it represented something to me. That I would end my own life before entering indentured servanthood again.   </em>" +
            ' ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 40) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(' <strong>Lt. Skye:</strong> ');
        el('em', {}, () => {
          html(
            'Wanna hear more about the good stuff? Didn’t we share all our dirty little secrets at the bar off-planet (smile)? <br>' +
              "<br> I can give you some boring details if you're desperate. <br><br>" +
              " I'm the daughter of Wilhelm and ",
          );
          show(t.npc.mother, '_npc.mother');
          html(
            ' Skye. Carpenters. Dad did these fantastic medieval furniture items that sold pretty well to the nobility on Em City. So, we were pretty well-off. Nothing odd to report regarding my upbringing. I did the usual stuff – broke some noses on guys who couldn’t hold their hands where they belong, stole some sweets from the candy wagons and ran away a couple of times. <br>' +
              '<br>' +
              " My sister and I joined the Skyguard milita when we were teenagers. Her name was Charlotte. Yeah. WAS. But that's another story. ",
          );
        });
        html('<br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(' <strong>Lt. Skye:</strong>');
        el('em', {}, () => {
          html(
            ' You wanna know the sad parts of my life? Alright. <br><br>' +
              ' My dad died from pneumonia when he was 59. About five years ago. At least he saw me take the pilot banners. God, he was so proud. Mom fell ill with Fetid Blindness a couple of years after that and died from brain-rot. Not pretty. (Long pause). Good thing USS Seneca served strong whiskey back then. Just as they do now too, of course.  <br>' +
              '<br>' +
              " And my dear sister… Miss Charlotte Skye. It's a pretty name. I always hated Milou. I mean, what the frakk were my parents thinking? <br>" +
              '<br>' +
              " Charlotte was killed a couple of years ago. On a Skyguard mission in the outskirts. From what I've heard, she was too proud to accept freebooter's holding from this perverted warlord outside Darkmere. The bastard shot her right in the chest. And her captain did nothing. He values $1,000 per month more than my sister's honor. The fucker. ",
          );
          if (s.quest_skye <= 4) {
            html(
              '<br><br>' +
                " If you ever wanna team up and strike against that warlord, I'm willing to discuss my deal with you. Okay? I'll cut out a substantial part of my salary. ",
            );
            el('em', {}, () => {
              html('<br><br>');
              t.questname = 'Revenge!';
              include('QuestStart');
              text(' ');
              s.quest_skye = 5;
              text(' ');
            });
          }
          html('<br><br>');
          el('b', {}, () => {
            text(' ');
            if (t.masterlove <= 74) {
              text(' You need to raise ');
              show(t.girlnames, '_girlnames');
              text(' Disposition if you want to learn more! ');
            }
            text(' ');
            if (t.masterlove >= 75) {
              el('em', {}, () => {
                link('More information available!', t.passage, () => {
                  s.action2 = true;
                });
              });
            }
            text(' ');
          });
          text(' ');
          s.action1 = false;
          text(' ');
        });
      }
      text(' ');
      if (t.masterlove >= 75 && s.action2 === true) {
        html(' <strong>Lt. Skye:</strong> ');
        el('em', {}, () => {
          html(
            " Okay, love. My inner-most secret. It's nothing kinky or anything. Just very illegal. I… I made sure that Aria Bianchi could make it up to the sphere when she did her rebellion thing. It was all about money. Mostly. And a small belief that things would be better with her controlling things. <br>" +
              '<br>',
          );
          if (s.faction.ikaanos.state === 2) {
            text(
              "It doesn’t matter now when she's The Chancellor but Mordecai would've turned me into his personal sex slave if he knew what I did.",
            );
          } else {
            html(
              " I instructed one of her guys how to pilot a shuttle. I had an entire course with him. And I gave them a list with guard details, where they could find extra fusion cores… et cetera. 50 K's can be very convincing. <br>" +
                '<br>' +
                "  Fuck. (long pause) Why did I tell you that? Now I have to kill the only witness that's still alive (ironic? smile). <br>" +
                '<br>',
            );
            if (s.quest_aria === 11 && s.quest_aria3 === 0) {
              html(
                '<div class="blink_me"><center><strong>New Interaction options unlocked (Talk &gt; Ask)!</strong>' +
                  '</center></div>',
              );
              s.quest_aria3 = 1;
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.girlid === 41) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text('So, Miss Borsow, or is it okay if I call you ');
          show(t.girlname, '_girlname');
          text("? Who were you before joining Furry's? What's your background?");
        });
        html(
          '<br><br><strong>Valerie:</strong> <em>' +
            "Either is fine. (long pause). So. Yeah, the story is that I am actually from a very far-away place, and my memories from that place are fading more and more. You know about Ferosi Valley? You probably don’t. It's a rather secluded place. My parents belonged, or belong, to a group of pure-blooded tribalists that refused to join the second wavers, you know, the sky-bearer event, when the other colony ships came. My tribe sheltered in the jungles around Ferosi for generations, trying to avoid the corruption of the cities that arose in the shadows of those huge ships that orbited our world. <br>" +
            '<br>' +
            ' It was a very dull place for an adolescent girl like me though. Especially a girl with an adventurous spirit. I sometimes met up with these younglings belonging to a group of Hedami travelers that traded with our village. The Hedamis were one of the few "city corrupted" groups that we allowed inside our walls. One day, I decided to secretly join them on one of their trips. <br>' +
            '<br>' +
            " This adventure took me to New Eden, down to Lake City, to Feeder's Valley and lastly to the great demon of Ikaanos. I was… awestruck. It was like nothing I could ever imagine. One thing led to the other and I eventually ended up as a servant to this middle-aged man, Mr. Foseley, who turned out to be quite a creep, which <strong>" +
            'led</strong>' +
            ' to another group of tribalist kids that I joined in Marston Swamps. There, I started to plan my way back to Ferosi. I was fed up with the sexualized, corrupted and utterly selfish culture, for the use of a better word, that had Ika in its grip. <br>' +
            "<br> But I was still naive. I had no idea what awaited me. But that's another story.  </em><br><br>",
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "You have to tell me how you ended up at Furry's Tavern and what really happened in Marston Swamps.</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            'Okay. We know each other well enough by now. While living in Marston Swamps, I was maybe 16 or 17 around that time, I came under the control of an outcast tribal warlord, Lord Vuccari, who had a crew of maybe a dozen other younglings. He favored me, said I was his "carrier". His vessel. I\'d gotten my first ',
          );
          action('Arawa Tattoos', () => {
            s.tutorial = 254;
            popup('QuestTexts');
          });
          html(
            ' back in Ferosi but Vuccari added another set of symbols to my back that contained "his secret". A secret that only I was allowed to carry. He said it was a sort of… inheritance that should be used to reclaim the old lands of Sawaki. I dunno what that was, who he really was or why he did it. Lord Vuccari died after falling from The Boardwalks in South Redhaven, piss-drunk. <br>' +
              '<br>' +
              ' Facing starvation, or an even worse destiny, most kids ended up as domestic slaves to local Redhavenites. The really young ones were saved by the orphanage, thank the Gods, while the older of us, like myself, had to survive by "other means". I ended up at Furry\'s and he eventually got the same sort of obsession as Lord Vuccari, shielding me from other men and the grim fate of his prostitutes, especially after he was tricked by that Irish girl of his.  <br>' +
              '<br>' +
              " Unfortunately, his obsession eventually faded and he forced me to dance naked several days a week in front of a cheering crowd. I felt it was only a matter of time before he'd sell me off, especially as it got worse for each passing year.  ",
          );
        });
        text(' ');
        t.looktat = true;
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 42) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          '<br><br> You’ve managed to gather the following information so far: <br><br>' +
            ' Tori grew up together with her parents and twin sister, Lovisa, in the Erenor projects, a large housing district wedged between The Docks and Procoms in East Ikaanos.  <br>' +
            '<br>' +
            ' Despite the crumbling conditions of that area, the Helm family lived a happy life in their own little bubble, with a caring and kind father that taught his daughters, especially Tori, about computer hardware, science and the dying art of finer mechanics. Their mother was also tremendously kind and a safe harbor for the girls when they needed comfort. <br>' +
            '<br>' +
            " A series of unfortunate events – a city-wide famine, poor investments and a Skyguard incident that Tori doesn't want to speak about, eventually led the family into domestic slavery at a Timberlord's mansion. The Timberlord, Mr. Charles Robárt is <em>" +
            'also</em> something Tori doesn’t want to discuss in detail. <br><br><strong>Tori:</strong> <em>' +
            "He was… special. Let's leave it at that.</em><br><br>",
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          " You've earned Tori's respect well enough for her to give you some information about what happened prior to the family ending up as slaves at Mr. Robert's mansion. <br>" +
            '<br><strong>Tori:</strong> ',
        );
        el('em', {}, () => {
          html(
            'I feel so stupid. I\'m heavy with guilt about this. Anyway… When we were around ten or eleven, dad made a really bad investment. A hustler sold him some fake gold for a big project he had coming. It turned out to be polished brass. … Father is so gullible. He believes everyone is a kind Moon-saint below the surface. He used to say "Spread kindness and trust, and you shall receive kindness and trust".<br>' +
              '<br>' +
              'Look what that led us. Ranch work. A few years after that, one of his daughters ended up naked on display at Kymanto Hall while the other was forced to rub smelly old men at Virax Springs. <br>' +
              '<br>' +
              " But yeah. Dad's not only to blame. The guilt I talked about. I took an active part in the fall of the Helm family. <br>" +
              '<br>' +
              " After the gold incident, we were barely scraping by. Gregory, that's my father, had put us in serious debt after a $25,000 loan – money that were supposed to be spent on that pure gold for his computer connector project. Mom and dad took extra shifts at the Cyker Loading Facility down in The Docks, while their eleven-year-old daughters had to tend to themselves up at Erenor.  <br>" +
              '<br>' +
              ' That\'s when I met Carlor Panche. A budding, 13-something Dockyard Punk who was the most charming boy in the world. While Lovisa, my sister, took care of the household, I went down to the docks "shopping groceries". What I actually did was hanging out with Carlor and his other punk friends. <br>' +
              '<br>' +
              ' But it was all just an act. They lured me into doing stuff for them – like taking merchandise from salesmen in The Docks and other "punk kid activities". I caused a lot of trouble and eventually my parents had to bail me out after I got arrested. I was THIS close to getting sold of as a child slave by the Skyguard Magistrate. <br>' +
              '<br>' +
              " Anyway. I more or less doubled the family's debt and we had very few choices after that. The only way to get rid of such a large credit was to sell ourselves into slavery. And that was the beginning of the story of Mr. Charles Robárt. ",
          );
          if (s.masterlove <= 99) {
            text("A chapter I don't wish to discuss right now. Sorry.");
          }
          text(' ');
        });
        html('<br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 89) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 90) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 90 && s.action2 === true) {
        html(
          " Tori has described in detail how life was at The Timberlord's mansion. While her mother, Valeria, and sister, Lovisa, naturally took part in the house's domestic chores, Tori had a more \"wide-grasping\" commitment; taking care of the mansion's great gardens and the surrounding woodlands together with a crew of greenskeepers. <br>" +
            '<br>' +
            " Tori, now in her early teens, eventually developed something of a spiritual connection to the old-growth forests surrounding her new home. She secretly abandoned The Moon faith in favor for the Raana-worshipping Cult of The Elder and embarked on long journeys into Mr. Robert's domains. <br>" +
            '<br><strong>Tori:</strong> ',
        );
        el('em', {}, () => {
          html(
            'Mr. Robert was also an adventurer and he took both me and Lovisa out on long treks in the wilderness, far beyond his own territories. We were never together, though. Always alone with him. Mr. Robert was a manipulative bastard and I saw through his attempts at grooming and controlling us. We had a big fight one day while we were out on one of those treks, when I firmly told him to stop what he was doing. <br>' +
              '<br>' +
              ' He got really angry, and as a punishment, he decided to cut down the groves back home, the forests that had become my spiritual sanctuary. He knew they were important for me. 1,200 acres, mowed down by those smelly, ethanol-propelled Cyker harvesters. <br>' +
              '<br>' +
              ' But Raana punished him. In a way. Those logs cost more to take down than what he got for them. He was never a real businessman. Now, he was heavily in debt while his lands had lost most of its value. <br>' +
              '<br> He never took me out again after that. His focus was now solely on Lovisa. ',
          );
          if (s.quest_lovi >= 8) {
            text(
              'But he still had plans for the both of us. Sinister plans involving mind-bending paraphernalia. Like those statues in the apartment! I know they were part of some… unnatural voodoo magic scheme that would turn us into his cock-worshipping sluts. ',
            );
            if (t.npc.likesadist <= 39) {
              text("Excuse my language, Sir. But I know it's the truth.");
            }
            text(' ');
          }
          html('<br><br>');
        });
        text('  ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 43) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('So, tell me your background and how and why you ended up in the collection of Mordecai Adler. ');
          if (s.hawaii >= 3) {
            text("And now he's gone missing. Which somehow made you end up with me.");
          }
        });
        html('<br><br><strong>Eve:</strong> ');
        el('em', {}, () => {
          html(
            'Well, okay. I was a nobody before all of that. My parents were shoemakers in Stokke Hills, clinging desperately to the old stories about a thriving community, hoping that their effort would pave the way for another golden era. I always thought that was foolish so I went to The Academy on a scholarship. Yeah. I was a very bright, young girl, who got noticed by an industrial magnate, Ro Cyker. He was friends with Texas Adler, another industrial magnate and son of The Chancellor himself. They were all over me with money, kind words… and other stuff. <br>' +
              '<br> I went to The Academy for a couple of years. As a top student. ',
          );
          if (s.days >= 1000 && s.aca_disp >= 50) {
            text(
              "… I think I remember you. You were one of my teachers a few years back. I'm certain of it. We used to duel about stuff. (laughter) I believe I bested you once or twice.",
            );
          }
          html(
            ' My main subjects were English Literature and Ancient History. I had a boyfriend for three months and lived the life of an ordinary student with parties, occult rites and a little bit too much alcohol.   <br>' +
              '<br>' +
              " Little did I know that plans were made for me to get a permanent seat in the harem of Chancellor Mordecai. And… I don’t know what to say but… It was… not as one would imagine it. But that's another story. ",
          );
        });
        html('<br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 74) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 75) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 75 && s.action1 === true) {
        html(' <strong>Eve:</strong> ');
        el('em', {}, () => {
          text('Okay. ');
          if (s.hawaii >= 3) {
            text('The High');
          } else {
            text('The former');
          }
          html(
            ' Chancellor Mordecai\'s harem. It\'s a special place, but you probably knew that already. Lord Mordecai uses, or used, various drugs and techniques to get his girls into a "permanent" mood, if you know what I mean. <br>' +
              '<br>' +
              " He could raise our affection toward him and our own sexual arousal by just talking to us. It was like magic. While a lot of Spheremasters were cruel and enjoyed gangbanging young, innocent girls, Mordecai was more sophisticated. He was nice, in a way, but demanded total submission and one hundred percent devotion. If an ordinary Spheremaster wanted to spray his load down a coughing, crying woman's throat, Mordecai didn’t accept anything other than total willingness to take his load down our gullets. <br>" +
              '<br>' +
              ' His harem, one of the rooms you stormed and plundered, was like being in a fairyland; calm music, billowing smoke from incense sticks, strange decorations and naked young bodies writhing in pleasure on cushioned mattresses.  <br>' +
              '<br>' +
              ' I was a "youngling" as Lord Mordecai called us. We were getting groomed into becoming his <strong>' +
              'favorites</strong>' +
              ". Another older woman taught me about oral sex and Mordecai's honey-laced words corrupted me; in such a way that I was desperately looking forward to the day he scheduled for my penetration rite. It was just two weeks away before the rebels came. <br>" +
              '<br> Here I am, like spoils of war, offering my ',
          );
          if (t.age <= 26) {
            text('young');
          }
          text(' body to my new Master. I couldn’t be happier, ');
          show(t.callname, '_callname');
          text(' (smile). ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 44) {
      text('  ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " <strong>You:</strong> <em>You're a mystery to me. Please, tell me about your background.</em><br>" +
            '<br><strong>Iona:</strong> <em>' +
            "(Long pause) There's not much to tell. I'm just your typical Irish woman, born and raised in the southern parts of Ikaanos. <br>" +
            '<br>' +
            ' I got "scammed" into serfdom. Whatever you\'ve read or heard about me. It ain\'t true. I never tried to hustle that Spheremaster. It was just an excuse to imprison and use me sexually. All hail the great Second Republic! Good riddance.   </em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Your name's oddly familiar somehow. Weren't you one of Furry's girls?</em><br><br><strong>" +
            'Iona:</strong> <em>' +
            "Eh. I used to work there as a maid back in the days. That's it. Maybe he had a crush on me. Happened to all girls. (chuckle) Like that poor Rosie. A skinny thing, forced to take all those angry loads of his. </em>" +
            ' ',
        );
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.girlid === 45) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html('<br><br> Stacey is the child of Arth McClung and his First Wife, ');
        show(t.npc.mother, '_npc.mother');
        html(
          ". While her father Arth was a prominent academist tied to Whitehaven Academy and The Historical Society, Stacey's mother belonged to a First Wave tribe that never assimilated to the civilization that came with the arrival of USS Seneca. <br>" +
            '<br> Arth met ',
        );
        show(t.npc.mother, '_npc.mother');
        text(
          " on one of his many expeditions to the north, while investigating an artifact that was supposedly of alien origin. Unfortunately, the search was a failure and Arth almost lost his life after getting swarmed by Chanoga Wasps. If it wasn't for ",
        );
        show(t.npc.mother, '_npc.mother');
        html(
          "'s tribe, he would've died out there, his remains swallowed by the lush undergrowth. <br><br>" +
            ' The young pair quickly found each other and ',
        );
        show(t.npc.mother, '_npc.mother');
        text(
          ' decided to follow Arth back to Ikaanos after he had recovered, a city neither she nor her tribal friends had actually seen. It is said that ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          " became pregnant with Stacey during the three-week trek back to Crow's End. <br><br>" +
            " Stacey later grew up with two loving parents who taught her everything she knows today; her naturally keen mind quickly absorbing both Arth's academical knowledge and ",
        );
        show(t.npc.mother, '_npc.mother');
        html(
          "'s survival skills, providing an excellent foundation for becoming a fully-fletched relic hunter. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          ' Arth McClung allowed Stacey to follow him on his expeditions after she\'d turned 16 and the first adventure was one of his grandest yet, investigating a rumor of a "crashed star" that tribalists in Celior had reported to travelling merchants a few years earlier. <br>' +
            '<br>' +
            " Stacey sees this expedition as her first real adventure; two full months trekking through the Greater Celior jungles, investigating clues about the mysterious object and where it might've landed. <br>" +
            '<br>' +
            " While there's no solid proof of what Stacey claims, mostly due to the father-daughter duo getting captured by slavers and forced to give up their possessions, the crash site, which they <em>" +
            'actually</em>' +
            ' found, was concluded by Arth to be a derelict master satellite from the Astarox 4 solar system, a small space station that had drifted for 200 years before crashing on the surface of Raana. <br>' +
            '<br>' +
            " Arth also concluded that the space station must've had Raana as a pre-set destination. To what purpose is still a mystery, however.   <br>" +
            '<br> Upon returning home, ',
        );
        show(t.npc.mother, '_npc.mother');
        text(
          ' scolded Arth and Stacey, saying they had brought back "bad forces" that could potentially corrupt not only the family, but also the city of Ikaanos with its presence. ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          " had always shunned everything tech-related but the horrid look in her face was something special and it made a deep impact on Stacey. The fact that her mother died two years later from an exploding energy cell further enhanced Stacey's aversion toward high-tech machinery and appliances. <br>" +
            '<br><strong>Stacey:</strong> <em>' +
            'Why should we rely on objects that are close to a quarter of a millennia old? They could explode or rupture at any moment. We have to start anew, trusting things that our instincts tell us are safe.</em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 74) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 75) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 75 && s.action2 === true) {
        html(
          ' Stacey had very little experience with men prior to becoming a part of your household. She had a boyfriend in her late teens who she said betrayed her, an incident that made her choose to become self-reliant and free from the bonds of family. <br>' +
            '<br> Her mother miscarried a child when Stacey was 17, something that ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          ' blamed the unfortunate expedition a year earlier for. Stacey sees this incident as the end of her "good childhood years" and the beginning of a new age of unfortunate events. <br>' +
            '<br>' +
            ' Arth McClung went missing when Stacey was 21, leaving her alone to tend to the huge collection of relics, books and other odd objects in the McClung Household. The reason for his disappearance is still held in mystery; Arth was last seen travelling by horse on the Great Northern Road to New Eden, investigating a First Wave lead regarding an alien language, similar to the one you presented to Stacey before she became enslaved. <br>' +
            '<br>' +
            ' Stacey took the mantle of her absent father and quickly became a relatively well-known relic hunter in Ikaanos, acquiring and selling goods to various institutes or collectors. She admits that her expenditures were sometimes greater than her incomes, but never to such an extent that it would warrant for an asset seizure. ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 46) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html('<br><br>');
        show(t.girlname, '_girlname');
        text(
          " grew up as a farmer's son outside a small town called Retford, about two days north of Ikaanos City. Unfortunately, he had a pretty rough start in life as his father, Fredrik ",
        );
        show(t.lastname, '_lastname');
        text(', was a sadistic drunkard who regularly abused his children, especially ');
        show(t.girlnames, '_girlnames');
        html(
          ' youngest sister Bianca, who was "daddy\'s favorite".  <br><br>' +
            ' One day, when Fredrik had one of his usual maddened outbursts, that culminated when he tried to drown Bianca in a nearby pond, ',
        );
        show(t.girlname, '_girlname');
        html(" snapped and broke his father's neck. <br><br> The local court apprehended ");
        show(t.girlname, '_girlname');
        html(
          " who pleaded guilty to committing patricide. He had an almost proud face when acknowledging the court's accusations and didn’t even flinch when they sentenced him to twenty-five years of hard labor in the infamous Tarnazok Mine.  <br>" +
            '<br> Only the most hardened men survive longer than three years in that place. ',
        );
        show(t.girlname, '_girlname');
        html(
          ' managed to endure nine years before he was given the chance to join a newly established Skyguard military battalion – who later saw action in The Border Wars against New Eden. <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        html(
          ' excelled within the military and quickly rose in rank after exhibiting many marvelous and brave feats that caught the attention of The Lord Commander himself. <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        text(' After The Border Wars, ');
        show(t.girlname, '_girlname');
        text(' ');
        show(t.lastname, '_lastname');
        html(
          ' became the captain of his own squadron, called The Spartan Company. Under his command, The Spartans performed many successful military expeditions; they cleared Stokke Hills Fortress from raiders over half-a-dozen times, defeated several raider groups in the outskirts and crushed the insidious Fernec cult that had occupied and forcibly converted the hamlet of Rotte in 2486.    <br>' +
            '<br>' +
            ' The Spartans were a formidable force welded together by an almost spiritual bond of brotherhood. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'A few guys even changed their last names to "Spartan". Like Samuel. I think his old surname was "Johansen" or something. I eventually put a stop to it – couldn\'t have five Lt. Spartans running around. Imagine the confusion! <br>' +
            '<br>' +
            " We did seven tours to the front lines during The Border Wars. Those tours were our peak – The Spartans had become one of the most experienced teams outside The Black Guard and we had so much fun doing what we did. I remember the summer of 86. Those were the days. Year '87 was good too. And the beginning of '88, before we were hauled off on that damned expedition that killed over 90 percent of my guys. </em>" +
            '<br><br> Captain ',
        );
        show(t.lastname, '_lastname');
        html(
          ' recounts in detail about the horrors The Spartan Company faced during the so called "Haalu Incident" when his squadron was reduced from 62 to only eight barely-alive soldiers. He still has nightmares of The Dagosa Tar Snake who ravaged through the army of Space Marines sent to secure the oil-rich fields of Haalu. The snake was somehow able to neutralize the soldiers by uttering a terrible shriek that infected their minds – transforming them into mindless drones that later turned against their brothers. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "That thing had a thousand eyes mounted on a sphere-shaped excrescence on top of its head. The eyes were black, like dark wells; a blackness that it somehow transferred to its captives. I killed at least a dozen transformed Space Marines, some of which were once Spartans. They fought with a savagery that I'd never seen in a human before.<br>" +
            '<br>' +
            "If that enormous thing would make it into Ikaanos, humanity is doomed. It would mean the end of us all. It's a terrible insight to live with. Worse than the thought of my lost brothers. <br>" +
            '<br>' +
            " I refused to participate in the second assault that our Commander planned when we'd secured a cave three clicks away from the snake's holdout. I demanded an orbital strike but the Commander said it would destroy the oil deposits, and I guess he was right, although everyone understood that the monstrous being we'd assaulted could never be taken down by small-arms fire. (Long pause) And I guess you know the rest. </em>" +
            ' ',
        );
        s.action1 = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 47) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html('<br><br>');
        show(t.girlnames, '_girlnames');
        html(
          " parents were denar addicts and she grew up at Redhaven Orphanage after being abandoned at the age of nine. She recalls her time under the yoke of Mrs. Ardbegger, the orphanage's caretaker, with mixed emotions. <br>" +
            '<br><strong>Evelyn:</strong> <em>' +
            'If you did what she said, if you were a "good girl", things weren’t that bad. You\'d get a glass of milk at night, with extra raisins in your oat meal. It came with having to work hard, out in the orchards and down in "the basement", where we produced goods for Westside Assembly Plant. I remember fearing those towering chimneys in the far distance. Mrs. Ardbegger said that we were fortunate not to work there, that the air inside could melt your throat. <br>' +
            '<br>' +
            " The thing that good girls had to watch out for were the other kids. Some could be really nasty, bullying the weaklings… I managed to avoid that too. I'm very good at blending in, if you know what I mean. </em>" +
            '<br><br>',
        );
        show(t.girlname, '_girlname');
        html(
          ' was eventually transferred to an Academist household at the age of 14, but she couldn’t stand the houselord who was a brutal man, demanding too much of his servants.  <br>' +
            '<br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " eventually ran away and met up with her older brother Alvin who'd served in The Border Wars.  <br>" +
            '<br>' +
            ' The duo toured the outskirts of Ikaanos for two years before teaming up with The Headkiller\'s Crew, who consisted of five infamous raiders at the time – Jekky, Tom "Christ" Bokker, "Robber Mike", Danton and Fredrik Barre. The latter, Fredrik Barre, was their leader, a towering wannabe Aesir warrior who took a liking for ',
        );
        show(t.girlname, '_girlname');
        html(
          '. <br><br><strong>Evelyn:</strong> <em>' +
            "My brother changed after we ganged up with The Headkiller's. He turned brutal. The last strains of kindness disappeared and he became Fredrik Barre's Captain after promising I'd become his… his girlfriend. Barre was a devout Christian and Alvin honored his promise by giving me a tattoo that I'm still carrying.</em>" +
            '<br><br>' +
            ' Things turned sour after a fight against a Rogue Space Marine in Watery Eyes, leaving three Headkillers dead and a once-powerful team of raiders reduced to a group of scavvie extortionists.  <br>' +
            '<br>' +
            ' The gang eventually started working for Abbot Roo, hauling suspicious goods through the smuggler routes along The Red River Basin. It was tough work and ',
        );
        show(t.girlname, '_girlname');
        html(' was left alone in their temporary camps for weeks at a time. <br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 74) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 75) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 75 && s.action2 === true) {
        html(
          ' It was during one of those "missions" that Abbot Roo made contact with Evelyn, while she was living in the raider\'s den in Westside, which the Headkillers had secured through a $500-a-month freebooters\' holding deal with the local Skyguard captain. <br>' +
            '<br><strong>Evelyn:</strong> <em>' +
            "He was so sweet, all dressed up, soaked in perfume. Abbot gave me gifts and took me to see movies at The Great Cinematic House. I had never felt that appreciated before. I've never had anyone see me in the way Abbot did. But it was all a charade. I was a stupid, 18-year-old girl who was in desperate need of protection and attention. I took the bait. An easy catch for an experienced man like Mr. Roo.</em>" +
            '<br><br>' +
            ' Abbot kept Evelyn locked up in a small apartment room, waiting for things to settle with The Headkillers before making his move. Then, you stepped in and "rescued" her from that prison. ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 48) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          " Kansas Adler, the 23rd child of Mordecai Adler, is a legendary soldier and self-proclaimed adventurer who's been a constant a thorn in his father's side. <br>" +
            '<br>' +
            " The stories surrounding this man are many; he's been involved in numerous feats ranging from fierce battles to shady dealings with the underworld. Some say he detests his imperial status, wanting a simpler life where every day is a new adventure, while still maintaining the flair and luxury he's been brought up with. <br>" +
            '<br><strong>Kansas Adler:</strong> <em>' +
            'The life of an adventurer is where my heart is. A simple pavilion, a comfortable bed warmed by a young woman, with nothing but a fireplace and the stars as my other companions. Of course, that life would be even more gold-crested with a pair of camp servants and a band of brothers who can share their stories over the fire.</em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          " Kansas Adler's relationship to The Chancellor is of a very complicated nature. After a series of mishaps involving prostitution, denaar production and the killing of a group of Skyguard officers, Mordecai Adler officially declared his son <em>" +
            'unwanted</em> at The Senate, following a six-month house arrest. <br><br><strong>' +
            'Kansas Adler:</strong> <em>' +
            'That was during my younger years. A long time ago. I had this… obsession about living the life of a high-status kingpin. It was my first true love with the, what should I call it, "the atmosphere" surrounding the planet-dwellers. Again, it was a phase, and I\'m over it now. Those Skyguard soldiers didn’t even die on my watch so I don’t know what the fuzz was all about. <br>' +
            '<br>' +
            ' Too bad I never got the chance to fully indulge myself in that experience. I miss it sometimes. </em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 74) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 75) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 75 && s.action2 === true) {
        html(
          ' Kansas Adler has entrusted you with some very special information regarding Mordecai Adler and his other children, information that could get a man killed. <br>' +
            '<br><strong>Kansas Adler:</strong> ',
        );
        el('em', {}, () => {
          text(' Arizona is one of his favorites. ');
          if (s.quest_smr >= 63) {
            text("Ohio was. Now it's probably Hawaii and Utah who're on the top");
          } else {
            text('And Ohio');
          }
          text(
            ". They're caught up in the intrigues of the court, living a life far away from what I'd even consider calling a satisfying livelihood. They are swaying for power in the background, looking for each opportunity that could add to their influence over the court and the senate. ",
          );
          if (s.quest_smr >= 63) {
            text(
              "The Ohio debacle is a perfect example of that. Ehm, perfect, I mean, a 'horrible' example. Hawaii's cruising the waves though. Yeah, he likes his new position of power at The Adler council.",
            );
          } else {
            text(
              "I think Ohio even wants my father dead. He's too weak to muster any real attempt at committing patricide but I KNOW he'd do it if he gets the chance.",
            );
          }
          html(
            '<br><br>' +
              ' Mordy has also been too occupied with "the other side" lately, which makes him weak and an easier target for his enemies. He never leaves The Mastersphere, sitting in deep meditation on the observation deck, humming, calling for things that he believes exist in other dimensions. It\'s a sad sight. A fantasy not tied to any reality at all.  <br>' +
              '<br>' +
              ' It started long ago, before I was born, but it got worse after The Swallow incident. I remember how he swore that nothing like that would ever happen again, that he "knew ways to control the planet", ways that would permanently cement his power as the true leader of humanity.  <br>' +
              '<br>' +
              " I do share some personality traits with my father, however. We both appreciate frankness and honesty over political correctness and we don't like it when people try to crawl for us, showing mindless obedience. Too bad we're each other's enemies (sad smile). ",
          );
        });
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 50) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html('<br><br>');
        show(t.girlname, '_girlname');
        html(
          " grew up in a middle-class household that lived in upper Westside, father working as a police officer and later detective in SGPD's Hamilton district, while her mother was a formidable tracker and survivalist that made a living as an expedition guide before giving birth to Ellen. <br>" +
            '<br><strong>Ellen:</strong> ',
        );
        el('em', {}, () => {
          text('My parents met when my dad, Elijah ');
          show(t.npc.last, '_npc.last');
          text(
            ', was part of a team that were chasing down a group of kidnappers working out of the New Vetlanda kingdom. He said he was mesmerized by my mother – her great looks, her self-confidence and her professionalism. She was really, really good at what she was doing. ',
          );
          if (t.npc.willpower >= 30) {
            text(
              "Too bad I only inherited her self-confidence. And I guess that has put me into more trouble than what it's worth (laughter).",
            );
          }
        });
        html(
          '<br><br>' +
            ' Ellen was their only child. Elijah always wanted a son but for some reason his wife refused to put more kids into a world she at many levels despised, seeing Raana as a place unsuited for humankind. <br>' +
            '<br><strong>Ellen:</strong> <em>' +
            'My mom always got this… shadow over her face when talking about that. At one occasion she said that humans were doomed and that there\'s no point in "prolonging the misery". Don’t get me wrong. She was happy, she laughed, and she loved me dearly. I guess she was an expert at keeping her philosophical side to herself.</em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          " Ellen, who walked in her father's footsteps, joined the Skyguard militia at aged 15. A year later, she was enrolled in the Skyguard Police School in upper Westside and completed the six-month training program with excellence.  <br>" +
            '<br><strong>Ellen:</strong> <em>' +
            'I worked alongside my father for two years. The SGPD is a close-knit family and many younglings are there because of their parents. We often patrolled in teams with two senior officers and their apprentices; in most cases those apprentices were either directly related to the senior POs or had some connection that went beyond a professional relationship.  <br>' +
            '<br>' +
            ' When I was about to turn 18, my father got promoted to detective. He was so happy about that. Finally, he got some REAL power to push his adamant beliefs in order and liberty into action. (Long pause) Sadly, that power eventually led to his demise. </em>' +
            '<br><br> Elijah ',
        );
        show(t.npc.last, '_npc.last');
        text(
          ' had a knack for routing out corruption and managed to investigate and reveal several society-hostile constellations during his short time as a detective. He often enlisted his wife, ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          ', as either an official or unofficial aide in his investigations.  <br><br>' +
            ' While looking into a syndicate that dealt with forged slavery documents, the ',
        );
        show(t.npc.last, '_npc.last');
        html(
          "'s stepped into a hole that was too deep, even for a decorated police detective. <br><br><strong>" +
            'Ellen:</strong> <em>' +
            " Then, one dark November night a fire broke out in Westside. I was on a patrol in Marston Avenue and I could see the fire as a red halo in the horizon but I didn’t realize it was actually MY home that had been targeted until I got back to the police station. Yes, I say 'targeted' because I know it wasn't an accident. My parents had been murdered, and their house deliberately set on fire. <br>" +
            '<br>' +
            ' (Long pause). Damn. Sorry, I don’t want to talk about it. The memories are still like an open wound. </em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 74) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 75) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 75 && s.action2 === true) {
        html(' <strong>Ellen:</strong> ');
        el('em', {}, () => {
          html(
            "Alright. I'll say this because I love you and I trust you. <br><br>" +
              " First six months after the fire were… difficult. I managed to get a new place, a small apartment at The Bellemme Estate, where I could stay, and I later resumed my job as a police officer, honoring my father's legacy and focused on hunting down whomever killed my parents. <br>" +
              '<br>' +
              ' I worked for about a year, did some investigations and managed to track a couple of clues that pointed toward a subsidiary to one of Ikaanos Greatest Houses. I even got help from a good friend of my father, Lt. Heyes, although he warned me not to dig deeper into this matter, saying it was "above our heads". Maybe I should\'ve listened to him considering it led to me losing my job. <br>' +
              '<br>' +
              ' I was sloppy. I didn’t cover my own tracks, believing in the righteousness of the SGPD. But Skyguard is just like any other militia; with many stronger hands that control the higher spheres of influence. <br>' +
              '<br>' +
              " Maybe I was lucky. I could've been killed, or worse, captured by these… glorified slavers.  <br>" +
              '<br>',
          );
          if (s.quest_ellen >= 10) {
            text(" But that's all in the past now (smile). Thanks for helping me solve this case, ");
            show(s.callname, '$callname');
            text('.  ');
          } else {
            text(
              " Still, I'm very keen on getting my job back. I like it here, living with you, but actually working at the force again would be a victory. I'd honor my dad. I don't want a made-up \"misconduct termination\" hanging over my head. I WANT the ",
            );
            show(t.npc.last, '_npc.last');
            html(
              ' name to be respected again. <br><br>' +
                " Destroying the forgery ring and collecting enough evidence would without a doubt convince the chief of police to actually get me back into the ranks. That requires both muscle and skills. I don't have their updated location but we could ask around, if you ever feel you're up for some action (smile). <br>" +
                '<br>',
            );
            if (s.mcpower >= 100) {
              text(
                "You're a very powerful man and could accomplish something great for the republic if you want to act upon this. Just sayin'. It's up to you.",
              );
            } else {
              text(
                "Sorry. I'm just so angry about all that's happened. Lots of emotions. While you're an established local power in Redhaven, getting involved with this would probably not end well for either of us.",
              );
            }
            html(
              '<br><br>' +
                " Look, I am in no way asking you to do this. I'm fine with how things are but I know I'll carry my mother's shadow forever if these people are allowed get away with this. ",
            );
          }
          text(' ');
        });
        text(' ');
        if (s.quest_ellen === 0) {
          html('<br><br>');
          s.quest_ellen = 1;
          t.questname = 'The Detective';
          include('QuestStart');
          text(' ');
        }
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 51) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          '<br><br>' +
            ' Louisiana and Mordecai were born into a farming family living in poverty, their father also a fervent patriot who despised the fact that his homeland, the United States of America, had been absorbed into the United Earth Government. <br>' +
            '<br><strong>Louisiana:</strong> <em>' +
            'My name actually reflects our ancestral home. Louisiana was a small state within the nation of USA, where my father and our descendants had farmed the lands in old-fashioned ways since the 19th century. (Long pause) I remember him like a distant dream – only photographs can summon those memoires today, and sometimes they don\'t feel like a part of me. Centuries can do that to a memory. It\'s hard to explain. I do however remember how devoted he was to The Old World, before Earth became a "united" oligarchy ruled by unimaginably powerful corporations. Before we discovered The Stargates.</em>' +
            '<br><br>' +
            " Louisiana's family was also very religious, belonging to a Catholic community outside the city of Baton Rouge.  <br>" +
            '<br><strong>Louisiana:</strong> <em>' +
            "I identify myself as Christian but I can't say my faith is very strong. That's also something centuries do, dampening one's religious zeal. It is however an important connection to my ancestors, and I honor it by staying affiliated to their faith. Our little town, Belle River, shared my family's ideas and it was a very closely-knit community. </em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action1 === true) {
        html(
          " Louisiana's brother, Mordecai, named after their grandfather, was the oldest child and the obvious heir to the Adler farm. Growing up with Mordecai was a special experience, colored by his fascination for history, culture and space exploration.  <br>" +
            '<br><strong>Louisiana:</strong> <em>' +
            'Mord was really into the Roman Empire and he even formed a small senate with his younger siblings and neighborhood kids. One could see that his destiny was to become a leader – the way he talked, the way he organized things. No wonder he was father\'s favorite child. He also despised "brain-rotting" activities such as video games and neuralink escapades – preferring old tabletop RPGs and real-world adventures over the digital experiences that otherwise had infected our age. <br>' +
            '<br>' +
            ' I have to admit I admired my brother back then, I still do, but perhaps not in the same fascinating way.  </em>' +
            '<br><br>' +
            " Mordecai's father invested a great deal of money into his son's education, sending him off to the university of New Orleans to study agriculture and economics. Mordecai was more interested in archology, astronomy and planetary studies, however, also growing a strong fascination for the many newly discovered planets, especially Raana and Atlantica.  <br>" +
            '<br><strong>Louisiana:</strong> <em>' +
            'I was drawn to the same subjects that fascinated Mordecai. He was my hero, and everything my brother said or did captivated me. <br>' +
            '<br>' +
            '  He eventually got an assignment as an assistant researcher to a Raanic SWG engineer and decided to abandon the Adler farm for good – heading out to the stars. And he took me with him. I was about 20 when I travelled through the gates to my new home, an adventure I knew my destiny had prepared for me since I was born.</em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 74) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 75) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 75 && s.action2 === true) {
        html(
          ' <strong>Louisiana:</strong> <em>' +
            "I was young, as I said, and didn’t at first realize the scope of Mordecai's and his commander's research. It was not about planetary geography and First Wave culture, it delved into other things like Alien technology, radionic waves and the newly discovered elements that had made Revital possible a few decades back. Their main goal was however to trace the stargates back to their original star system, with the hope of making contact and absorb the knowledge of the gate builders – something Mordecai said could advance humanity's technology by 100,000 years in a heartbeat.  <br>" +
            '<br>' +
            " But we all know what happened next. Mordecai's boss had just welcomed the president of the SWG department to Raana when The Severance happened. We've been stuck here ever since.  </em>" +
            '<br><br>' +
            ' The Adlers had a hard time adjusting to the anarchy that followed. They stayed true to the SWG corporation, who tried desperately to create an army of mercenaries that could protect their laboratories and stave off the chaos until the gates would be restored. <br>' +
            '<br><strong>Louisiana:</strong> <em>' +
            "About five years after The Severance, a group of Scandi low-lifes decided to raid our home. I was almost raped but Mordecai killed the assailants and saved me. It was the first time he'd taken another person's life and it changed him, from the loving nerd I grew up with into a person that was more of a ruthless warlord. He even formed his own gang, like the senate games back in Belle River, only it was for REAL this time.</em>" +
            '<br><br>' +
            " Years passed. Louisiana can't really recall the timeframe for all the events that followed, most of them being lost in the fog of decades that saw Ikaanos plunge into an even deeper state of desperation. <br>" +
            '<br><strong>Louisiana:</strong> <em>' +
            'Mordecai now aimed for power. That had become his sole purpose. To organize things so he could continue his research, which became more and more obscure as the years passed. We distanced ourselves during that time. I was doing my own research, while he tried to get access to USS Seneca while building up his power in Ikaanos.  <br>' +
            '<br>' +
            " After another decade or two, I eventually became involved with Hansor – your great grandfather. His name has come up during our meetings with Mordecai, so it's no longer a secret. Hansor was part of the SWG security department so I knew him from work, if you could call it that. He purchased the very same house you live in today and I stayed here for, I don't know, months, years… It's foggy. Sorry about that. I'm at the end of the Revital plateau.   </em>" +
            '<br><br>' +
            " Many more years followed, of which Louisiana speaks little of. After Hansor's death, she became more involved with the Adler family, who was now a real power in Ikaanos, boosted by Mordecai's offsprings and allies. <br>" +
            '<br>' +
            ' While Mordecai was consolidating his final attack, a surge of actions that would make him Chancellor of Ikaanos, Louisiana agreed to marry Mr. Weber, a marriage that would form an alliance with House Teresto, the guardians of the long-lost technology of SWG. <br>' +
            '<br><strong>Louisiana:</strong> <em>' +
            "I fully consented to marry Karl. It was a ghastly experience, however, and I'm glad I'm now finally free from the yoke of his deranged household.</em>" +
            ' ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 52) {
      html("<br><br> Arizona's mother, ");
      show(t.npc.mother, '_npc.mother');
      text(
        ", was one of Mordecai's many wives but she shares a full blood lineage with Kansas, Ohio, Texas and Virginia. ",
      );
      show(t.npc.mother, '_npc.mother');
      html(
        ' was very young when she gave birth to her first child and she was <em>kept</em>' +
          ' young with the use of Revital, obtaining a very teenage-like personality that unfortunately made it hard to bond with her children on a deeper level. <br>' +
          '<br>' +
          ' After Mordecai lost interest in his young bride, the girl was sent to Lake City where she quickly faded into obscurity.  <br>' +
          '<br><strong>Arizona:</strong> <em>' +
          "I always saw Louisiana as my real mother. She still is, in a way, acting like a pillar to lean upon during times when I needed it. Lui was also there to calm down our sibling rivalry, which could get pretty heated at times. I envied Ohio, especially after father more or less made him his heir. (Sad laughter) Listen. An heir. But he couldn't wait for Mord to die. He had to accelerate his ascension to the throne by killing off any obstacle that stood in his way.</em>" +
          '<br><br>' +
          ' During most of her adolescence, Arizona despised being a girl, due to her father favoring his sons when it came to important titles and responsibilities. She finally surrendered and decided to become an "obedient daughter" – hoping it would offer an alternative route into her father\'s approval. That all changed when she got engaged to Telmin, a story that you\'ve heard about many times before. <br>' +
          '<br><strong>Arizona:</strong> <em>' +
          "As a teenager, I really bonded with Kansas. He's a fantastic brother, even if we sometimes argue about stuff. Deep down, we really respect each other. I'm also very protective about my autistic sister, Virginia, who wouldn't have been alive today if it wasn't for me. When Virginia was a child, well, she still is in many ways, she was so fragile. The court almost made her go insane. She never got to experience Louisiana's grace, considering Lui was more or less imprisoned at House Weber when Virgina grew up.</em>" +
          ' ',
      );
    }
    text('   ');
    if (t.girlid === 53) {
      html('<br><br>');
      show(t.girlname, '_girlname');
      html(
        ' Arwent was raised in New Paris, a city nestled within a small, sheltered bay along the Prometheus coastline. For centuries, New Paris has stood as a steadfast Christian stronghold in the Ikaanos region, established by settlers from southern France that came to Raana onboard the USS Vega around 2250 AD. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "It was… No, it still is, a very proud fortress. I say fortress because the entire city is surrounded by a strong concrete wall that was built some years after The Severance event. The pride lies in New Paris' unique culture and ties with the motherland back on Earth. Its citizens continue those traditions like scribes in a monastery, giving great… what do you call it… reverence to everything from Earth relics to their language.   <br>" +
          '<br>' +
          ' A large part of the community still speak French as their native language you see, even I grew up knowing only French as a boy. It was after getting assigned as a novice to the bishop that I started to learn the common tongue, which was greatly put to test when I first came to Ikaanos as a teenager. <br>' +
          '<br>' +
          ' Even if I have to say the greatest test was against the hedonic distractions – a test I admit I failed many times.  </em>' +
          '<br><br>',
      );
      show(t.girlname, '_girlname');
      html(
        ' goes on describing his family as hard-working fishermen. They made an honest and relatively good living smoking native Raanic fish, which was even shipped to Ikaanos on a few occasions.  <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          'I believe some restaurants even had "Arwent Fish" on their menus for a couple of years before my father decided to hand over the business to my older brother Rhys. (Sighs) And Rhys has destroyed our family name ever since by using too much salt and thyme. (Laughs) Idiot!  </em>' +
          '<br><br>',
      );
      show(t.girlname, '_girlname');
      html(
        ' continues telling how he eventually joined the militia of New Paris, where he quickly became famous for his strength and swordsmanship. That led him to the personal guard of the bishop, and later as an aspiring knight of The Iron Order in Ikaanos. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          'It was Sir Drake himself who requested my service. He traveled by motorized boat to New Paris soon after resuming his duties as Knight Commander. I had prayed to God for an adventure - and my prayers were answered in ways I could never have imagined. <br>' +
          "<br> Here I am, God's humble servant, ready to see what The Lord has in store for me. </em> ",
      );
    }
    text('   ');
    if (t.girlid === 54) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          '<br><br>' +
            " Rhea was born into a rather troubled family situation. Her mother, a native of the small village of Caelond, about one mile north of Arvannis, was already pregnant when she married Rhea's father - a kind but timid man who accepted her despite the circumstances. Because her mother had no memory of who impregnated her, rumors spread quickly throughout the village. Many understood the man raising her was not her real father. <br>" +
            '<br>' +
            ' As Rhea grew up, the whispers never stopped. Other children mocked her as a bastard, and though she tried to ignore them, the doubts eventually settled in her mind and she became increasingly curious about who her true father might be. <br>' +
            '<br>' +
            " Despite the drama and all the rumors, Rhea lived a simple and relatively sheltered childhood. She helped her parents on their small farm and was known for being devoted to the Catholic Church from a very young age. She became one of the local priest's favorite helpers - something that made the other village children resent her even more. <br>" +
            '<br><strong>Rhea:</strong> ',
        );
        el('em', {}, () => {
          if (t.npc.likesadist <= 59) {
            text(
              'They used to call me vile things, things that shouldn\'t be uttered by Christian lips. "The Priest\'s bitch", "The Chapel Goldwalker"… Eh, the list of terrible names goes on…',
            );
          } else {
            text(
              'They called me all sorts of things, "The Priest\'s bitch", "The cross-lover"… List goes on. (Laughs) The last call name made me happy but I was too young to realize what they truly meant by calling me that. Kids can be so cruel, even Christian ones.',
            );
          }
        });
        html(
          '<br><br>' +
            ' When she turned thirteen, Rhea was given into the care of the local priest, who taught rural children in place of a proper school. The village of Caelond had no real education system so her academic and scientific knowledge remained limited as she grew up. <br>' +
            '<br>' +
            " This didn't make her stupid - in fact, Rhea was naturally bright. She absorbed new knowledge quickly, read constantly and memorized the entire Bible during the summer of 2487. Whenever the priest returned from Ikaanos with books, Rhea quickly devoured them. <br>" +
            '<br>' +
            " Yet even with her intelligence and piety, she felt like an outsider in Caelond. The other children found her odd, too religious, too quiet and too different. Rhea often imagined that perhaps her real father was someone important, maybe a noble, maybe even royalty, and that this explained why she didn't fit in. <br>" +
            '<br>' +
            ' Unfortunately, her mother was strict to the point of cruelty. To her, Rhea was a living reminder of her own shame and she punished the young girl harshly and often. Over time, Rhea somehow internalized this. In her young mind, purity came through pain.  <br>' +
            '<br><strong>Rhea:</strong> <em>' +
            'My mother taught me something important. Sin required punishment. Suffering meant cleansing.</em>' +
            '<br><br>' +
            ' As she reached her teenage years, Rhea attended the village dances like the other youths. But most boys saw her as plain, strange or simply uninteresting. She spent those nights standing alone while others paired off, though a few awkward suitors occasionally invited her to dance in a quiet attempt to spare her the embarrassment of being left out. <br>' +
            '<br>' +
            ' As the years went by, her loneliness pushed her deeper into a sort of religious masochism. When she felt unloved or sinful, she punished herself. At first, she cut her hands or hit the walls until she bled. That eventually evolved into self-flagellation, something she performed in secret when praying. Every strike brought her a sense of relief, purity and control. <br>' +
            '<br>' +
            ' Her life continued this way, isolated, devout and quietly suffering, until everything changed. <br>' +
            '<br><strong>Rhea:</strong> <em>' +
            'One day I began to feel… different. My body was brimming with energy. I was no longer tired, no matter how hard I worked or how little I slept. It was… fantastic. (Long pause) Then came the voices.</em>' +
            '<br><br>' +
            ' At first, she believed she was going mad. But the whispers were persistent, powerful and strangely comforting. They told her she was chosen by God. They spoke of a great unseen war. <br>' +
            '<br><strong>Rhea:</strong> <em>' +
            ' On one side, the Devil and his followers. On the other, the Moon Church, servants of false alien gods. And humanity was caught between them. They said I was destined to lead the faithful through the coming apocalypse.</em>' +
            '<br><br>' +
            ' Whenever she obeyed the voices, by praying, preaching or chastising sin, they went silent. Through her rigid religious worldview, she somehow concluded they must be angels guiding her mission to save the humanity of Raana. <br>' +
            '<br><strong>Rhea:</strong> <em>' +
            'We all know what happened next. I came into the focus of The Three Wise at The Holy Virgin. The war started. I met you. Then, The Church of The Two Moons took me, unclothed me, probed me… Now, the voices are dimmer than ever. But instead, I have a new voice, a new guide. You.</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 55) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html("<br><br> As you've already come to learn, ");
        show(s.girlnames, '$girlnames');
        text(
          " parents were killed during a hunt deep in the Corazon jungles when she was only thirteen years old. What was meant to be a routine expedition turned into a blood-soaked tragedy, leaving her orphaned overnight. In the aftermath, she was taken in by her uncle, the Hersir of Odensborg, a man bound by duty, tradition and expectations that didn't merge well with the free-spirited mind of ",
        );
        show(s.girlnames, '$girlnames');
        html(' family. <br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('My father, Anders Eklund, and my mother, ');
          show(t.npc.mother, '_npc.mother');
          html(
            ', were proud warriors - not just in title, but also in spirit. They sought glory, yes… but more than that, they believed in protecting and expanding the Aesir domination over Ikaanos, they worked like… ants, mindlessly and selflessly protecting their anthill. The Corazon jungles were unforgiving, yet they walked into them without hesitation. That was the kind of people they were. <br>' +
              '<br>' +
              " My uncle was a good man, and comforted me, becoming a father-figure that I desperately needed at that time of despair. But his traditions, his views on who I should become, wasn't how I felt in my heart. While he'd at most throw a grunt my way when I expressed my ideas, his bitch-of-a-wife made sure I'd fall in line with any means necessary. I was a very pretty young girl and marrying me off to a prominent Aesir warlord was her main goal, using me as an asset.  ",
          );
        });
        html('<br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 49) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 50) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 50 && s.action1 === true) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          " provides you with more disturbing information about how it was living under Sonja Eklund's yoke: <br>" +
            '<br><em>' +
            " She could slap me across the face for a simple thing such as looking in the wrong way or speaking when I wasn't supposed to speak. <br>" +
            '<br>' +
            ' Sometimes, when I defied her house rules, like staying out late, or shouting back at her, she could, on a bad day, rip my clothes off and cane me across my ass and my back until I begged for her forgiveness. Unfortunately, she had more bad days than good ones. <br>' +
            '<br>' +
            " I remember another occasion, when I've been in a fight with one of her daughters, oh, I hated them too, spoiled little brats who enjoyed tormenting me together with their mother. Sonja ripped my clothes off, just to embarrass me, and marched me across the square of Odensborg, throwing me into one of the animal pens, where I had to stay until the next day. Her daughters came and insulted me, calling me a filthy whore, a filthy animal, who deserved living with the pigs.  <br>" +
            '<br> I could go on… <br><br>' +
            " (Laughs) But I eventually got my revenge. I was set on Sonja's oldest daughter, Emma, who was the princess of bitches, to pay for her crimes. One day, while she was trying to bait me into breaking yet another of Sonja's precious house rules, I snapped. I drove a fork into her face, leaving her screaming and blinded in one eye. <br>" +
            '<br> It felt… so right. <br><br>' +
            " Of course, that sealed my fate. There was no coming back from that - not with Sonja. If she'd caught me, she wouldn't have killed me quickly. So I ran. And I ran hard. <br>" +
            '<br>' +
            " My new adventure eventually made me end up with Bjorn and Daniel. But that's another story. </em>" +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' After escaping Odensborg, ');
        show(s.girlname, '$girlname');
        html(
          ' lived as a "fredlös", even if her fight with Emma wasn\'t formally brought to the Allting. She roamed the Greater Westside Slums area for a couple of years, occasionally living together with another group of young females in Imogen\'s Barrow, making a living by stealing food, money and other merchandise from traders and farmers. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Some of those girls also made money as goldwalkers, but that never interested me. I was finally free, my body and my fate belonged to me alone, and I refused to give up my freedom.</em>' +
            '<br><br>' +
            ' One life-changing event, which occurred roughly two years before ending up at your household, was when ',
        );
        show(s.girlname, '$girlname');
        text(
          ' ran into Bjorn and Daniel, two other Aesir outcasts who lived in the Stokke Hills area. Their first encounter was pretty violent, when ',
        );
        show(s.girlname, '$girlname');
        html(
          " tried to steal Bjorn's automatic rifle as they were resting close to the Stokke Hills pond. <br>" + '<br>',
        );
        show(s.girlname, '$girlname');
        html(
          ' was detected and caught by the raiders, who at first decided to sell their captive in Watery Eyes, but later changed their mind when the fiery girl persuaded them that the trio could work together. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            "It's a pretty long story. The boys had me shackled for a week before they finally decided they could trust me.  <br>" +
            '<br>' +
            ' A couple of very prosperous years followed, when I used my charm and wits to lure traders into traps, where we skinned them of every valuable possession they had. We moved around a lot, never getting too comfortable, never settling down. <br>' +
            '<br>' +
            ' Those years were hard, but be formed a trusty bond that worked surprisingly well. We survived and we had enough gold to feed our bellies. I even began to like the guys, feeling they were my new family. <br>' +
            '<br>' +
            ' That all changed a couple of months before you attacked us. I overheard one of the guys speaking to a Watery Eyes trader, saying that they were looking for a new girl for their "business", and that they wanted to sell me off.  <br>' +
            '<br>' +
            " I understood then and there that they'd only used my youth for their honey traps, and that they now were in need of a younger, more innocent girl that wasn't a well-known face. I was so mad… I felt so betrayed. I plotted my escape, listening carefully for any signs that they'd shackle me again and sell me off. I'd given them a good fight, and they probably knew that, so the weeks passed… Until you came. <br>" +
            '<br>' +
            ' But those weeks… I felt so tormented… About my choices in life. There was no glory in the path of the raider. I knew I had failed my parents; I had failed myself. And I had failed the gods. <br>' +
            '<br> May they have mercy on me. <br><br>' +
            " At that time, the only one still alive who'd ever cared for me was my uncle, the man I had dishonored. </em>" +
            ' ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.girlid === 56) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(
          ' Kateryna Wernadska was born into the fallen noble House of Wernadskiy, but she remembers almost nothing of her close family before its downfall. She was only two or three years old when her parents were removed from power, leaving her with little more than fragments of memory and stories told by others. <br>' +
            '<br> Her mother ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          ", in particular, became more legend than person. Kateryna remembers almost nothing of the woman she truly was. Instead, she grew up with an idealized image created from her father's stories: graceful, intelligent and almost impossibly perfect. <br>" +
            '<br> According to what she was told, ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          ' worked as a slave maid at the Wernadskiy household, with whom Myroslav, her father, became romantically involved.  <br>' +
            '<br>' +
            ' Her memories of her father are more shrouded and stranger. She mostly remembers him blindfolded, or otherwise deprived of his sight, usually under the influence of strong narcotics. <br>' +
            '<br><strong>Kateryna:</strong> <em>' +
            'One rainy night, the carriage my parents were traveling in was attacked by raiders. They came out of the darkness and surrounded them before the guards had time to react. Mother was killed. Father survived, but they blinded him before leaving him there. I was too young to remember any of it myself. Everything I know comes from what Father and Iryna told me later. <br>' +
            '<br>' +
            ' Father always said Mother was incredibly brave that night. That she never begged them, never lost her composure… I used to imagine it all when I was little. The rain, the nanite lamps, the horses screaming… Mother standing there without fear while Father tried to protect her. <br>' +
            '<br> Awful… But also… comforting…  </em><br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(
          " After her parent's death, Kateryna was raised almost entirely by Iryna and a few select nannies. <br>" +
            '<br>' +
            ' Iryna spared no expense on her education. Kateryna was taught by private tutors, scholars, instructors and specialists chosen from among the best available. She received lessons in history, etiquette, languages, politics, acrobatics and the surviving knowledge of the old world.  <br>' +
            '<br><strong>Kateryna:</strong> <em>' +
            " From an early age, I was also basically taught that I didn't belong only to myself. I belonged to House Wernadskiy. I saw nothing wrong with it. It's a… concept of Family Duty, a concept that Iryna believes strongly in. <br>" +
            '<br>' +
            ' She says that names survive longer than people. Bloodlines carry certain obligations. Let me quote her… "Personal desires are secondary to the restoration and preservation of the greater family." </em>' +
            '<br><br>' +
            ' Iryna also filled her childhood with stories of Earth, the SWG, Roman Wernadsky and the origins of the Great Houses. She taught Kateryna how the old SWG order had collapsed and how powerful families had seized its technology, wealth and infrastructure to carve out their own domains across Raana. <br>' +
            '<br>' +
            ' To Kateryna, these were not just simple history lessons; they were the "mythology" of her bloodline. <br>' +
            '<br>' +
            ' Iryna repeatedly told her that one day she would marry a powerful man, and through that marriage help restore House Wernadskiy to its rightful place. Kateryna grew up accepting this almost as destiny. Love, marriage, children and even her own body were never presented to her as entirely private matters. They were assets belonging, at least in part, to the House. <br>' +
            '<br><strong>Kateryna:</strong> <em>' +
            'I was a perfect little girl. Cute, smiling, glowing like a sun. But there was a small incident that somehow changed things. </em>' +
            '<br><br>' +
            ' When Kateryna was around 11 years old, Iryna gave her a cat. Kateryna adored it. When the animal eventually died, Iryna could not bring herself to tell her granddaughter the truth. Instead, she claimed that the cat had run away to a wonderful place where cats lived together in endless comfort and safety. <br>' +
            '<br> Kateryna believed her, but years later, she realized what had really happened. <br><br>' +
            " The incident became strangely representative of their relationship. Iryna protected Kateryna through carefully chosen lies, often convincing herself that deception was justified if the truth would hurt or distract her. Kateryna, in turn, learned to accept Iryna's explanations almost without question, even if she knew there was often more to it. <br>" +
            '<br><strong>Kateryna:</strong> <em>' +
            'I know many would define grandmother as utterly false. But… Her constant "modifications of the truth" had a greater purpose. It was love, in a way, even if I knew I could never really trust her.</em>' +
            '<br><br>',
        );
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        html(
          ' For most of her childhood, Kateryna had no real friends. <br><br>' +
            ' She was surrounded by teachers, servants, guards and adults who treated her according to her name and position, but very few people who treated her simply as little Kateryna. She grew up sheltered, more or less completely isolated from ordinary childhood experiences. <br>' +
            '<br> Books became her refuge. <br><br>' +
            ' Kateryna read constantly and developed into an obsessive reader, devouring history, travel accounts, old Earth literature, biographies and whatever fiction she could obtain. Books gave her companions when she had none and allowed her to experience lives far beyond the walls surrounding her. <br>' +
            '<br>' +
            ' Her rare excursions outside were usually made under the protection of Yuriy, who guarded her when she was still small. These brief journeys left a lasting impression. Forests, open fields, strange ruins, distant roads, wild animals and even ordinary travelers fascinated her. <br>' +
            '<br> For a girl raised like a bird in a golden cage, the outside world became irresistible. <br><br>' +
            ' She developed a quiet love of nature and an intense curiosity about distant places. Beneath the discipline, noble manners and devotion to House Wernadskiy lies a deeply suppressed desire to travel Raana simply for the sake of seeing it. <br>' +
            '<br>' +
            ' It is one of the few desires Kateryna considers entirely her own. Something that nobody can touch. ',
        );
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.girlid === 57) {
      spyderBackground();
    }
    text('  ');
    if (t.girlid === 99) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        html(' XXX story here. <br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 29) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 30) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 30 && s.action1 === true) {
        html(' More about XXX here. <br><br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' Last XXX. ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid >= 100 && t.npc.newrandie !== true) {
      text(' ');
      if (t.masterlove >= 20 && s.action1 === false && s.action2 === false) {
        text(' ');
        t.level = 1;
        text(' ');
        include('RanHistory');
        html('<br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 34) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 35) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action1 = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 35 && s.action1 === true) {
        text(' ');
        t.level = 2;
        text(' ');
        include('RanHistory');
        html('<br>');
        el('b', {}, () => {
          text(' ');
          if (t.masterlove <= 59) {
            text(' You need to raise ');
            show(t.girlnames, '_girlnames');
            text(' Disposition if you want to learn more! ');
          }
          text(' ');
          if (t.masterlove >= 60) {
            el('em', {}, () => {
              link('More information available!', t.passage, () => {
                s.action2 = true;
                s.hideme = true;
              });
            });
          }
          text(' ');
        });
        text(' ');
        s.action1 = false;
        text(' ');
      }
      text(' ');
      if (t.masterlove >= 60 && s.action2 === true) {
        text(' ');
        t.level = 3;
        text(' ');
        include('RanHistory');
        text(' ');
        delete s.hideme;
        text(' ');
        s.action2 = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.newrandie === true && t.masterlove >= 20) {
      text(' ');
      include('NewRanHistory');
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.action === 3 && s.event2 === true) {
    text(' ');
    if (t.girlid === 1) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(
        ': <br><br>' +
          ' The girl really wants a fatherly figure to look after her, and she dreams about living in a big mansion outside the city one day, taking the role as wife or as a distinguished noblewoman in some way. ',
      );
      if (t.npc.status === 10) {
        text(
          'Right now, she expresses deep gratitude for being your wife. She hopes the future has much in store for the two of you.',
        );
      }
      html('<br><br> It’s also obvious that ');
      show(t.girlname, '_girlname');
      html(
        " wishes to return to the roots of her childhood happiness, which must've formed during her years under Mr. Robert. <br>" +
          '<br>',
      );
      if (t.masterlove <= 79) {
        el('b', {}, () => {
          text(' There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition! ');
        });
      } else {
        text('It’s also obvious that ');
        show(t.girlname, '_girlname');
        html(
          " could imagine the two of you living together in your mansion and that she'd like nothing more than to bear your children and let them grow up in the safety of that distinguished household.  <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            '(Smiles) Having children, preferably with you, and watching them grow, learn and find their own paths is my greatest dream.</em>' +
            ' ',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 2) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent meanness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(
        ': <br><br>' +
          ' Your servant is eager to start up some kind of business in Ikaanos. She obviously wants to become a free woman first, childishly unaware of what her life-time servitude sentence really means. She’s talked openly about profit margins and how important it is to create contacts and bribe the right people to increase yield from shady business ventures. <br>' +
          '<br>',
      );
      if (t.masterlove <= 49) {
        el('b', {}, () => {
          text(' There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition! ');
        });
      } else {
        text(' ');
        if (s.rebbus2 === undefined) {
          html(
            ' Rebecca has offered her knowledge if you wish to indulge yourself in the business of trading. Her participation will greatly increase the profits from any trades or businesses you choose to invest in. <br>' +
              '<br><div class="blink_me"> <center> <strong>New Title assignment available (Skulduggerist)!</strong>' +
              ' </center> </div>',
          );
          s.rebbus = 1;
        } else {
          html(
            ' <strong><em>' +
              'Rebecca is currently providing you with advice. Her bonus will immediately cease if her Affection for you drops below "Friendly".</em>' +
              '</strong> ',
          );
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 3) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(': <br><br>');
      show(t.girlname, '_girlname');
      text(
        ' has a hunger for learning. She spent her teenage years and early adulthood as a sex slave and domestic servant, meaning that academics, science and other subjects were out of her reach. Your ',
      );
      show(t.callit, '_callit');
      html(
        ' now feels ready to absorb as much information as possible; she appreciates homeschooling and a course at the Academy would fulfill a dream that she’s had since childhood. <br>' +
          '<br><center><strong>INSIGHT REACHED</strong>!</center> Every homeschooling session conducted with ',
      );
      show(t.girlname, '_girlname');
      html(
        ' involves a <strong>unique bonus (+15)</strong>' +
          " that'll increase her chance of successfully learning something.  <br><br>" +
          ' She also receives a small <strong>chance boost (+15-20%)</strong>' +
          ' to all her skill increasing rolls if assigned to The Academy, either as a student or a teacher. An Academy assignment also boosts her <strong>' +
          'Happiness (cap: 75)</strong> and <strong>Affection toward you (cap: Loving)</strong>' +
          ' by one point each per day.  <br><br>' +
          ' These effects are only active if her Affection toward you is Amiable+ and her Happiness is 25+. Her WILLPOWER must also be 20+. ',
      );
    }
    text(' ');
    if (t.girlid === 4) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(
        ': <br><br>' +
          ' Juno wants to return home to New Eden, and it’s something she regularly talks about. You’re uncertain about whether it’s something she just says to get what she wants, but the girl has promised you a reward from her father if she’s taken back in one piece. <br>' +
          '<br>',
      );
      if (t.masterlove <= 79) {
        el('b', {}, () => {
          text('There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition.');
        });
      } else {
        text(
          'But Juno is genuinely fond of her master, and would very much like it if you’d come with her so that the two of you could live together in New Eden.',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 5) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it right now)');
        s.hopesmean = false;
      }
      html(
        ': <br><br>' +
          ' Piper is very devoted to whoever she serves, but she’d like to expand further on her servitude by refining and adding more opulence to your household.  <br>' +
          '<br>' +
          ' Assigning Piper as a maid adds an additional +3 Influence each day, if her Domestic skill is above 70 and Affection toward you is Amiable+. ',
      );
    }
    text(' ');
    if (t.girlid === 6) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(': <br><br>');
      show(t.girlname, '_girlname');
      html(
        ' just wants to live a normal life. Taking walks, playing games, visiting the mall, and signing up for an occasional course at the Academy. <br>' +
          '<br>The girl is a bit <strong>restless</strong>' +
          ' and will become unhappy if not tended to properly. She gains a somewhat larger <strong>' +
          'Happiness</strong>' +
          ' increase from taking walks and visiting the movies but will also slowly lose <strong>' +
          'Happiness</strong> if you never activate her. <br><br>',
      );
      if (t.masterlove <= 79) {
        el('b', {}, () => {
          text(' There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition! ');
        });
      } else {
        text('The best thing ');
        show(t.girlname, '_girlname');
        text(
          " knows is romantic dinners and walks by the river. You're also a hundred percent sure that she's bisexual.",
        );
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 7) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        " has a hunger for knowledge and to reveal the truth about corruption and how things play out behind the scenes in Ikaanos political spheres. She's a rebel, in a scholarly way, who wants to create a utopia where everyone is equal. <br>" +
          '<br>',
      );
      if (t.masterlove <= 59) {
        el('b', {}, () => {
          text('There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition!');
        });
      } else {
        text(' ');
        if (s.nicpower === undefined) {
          text(
            " She dreams about running her own newspaper that'll compete with The White Herald and Crystal News. If you'd invest in ",
          );
          show(t.girlnames, '_girlnames');
          text(
            " business, she'd be eternally grateful in a way that'd make her your lover, soul mate, and family partner. Letting ",
          );
          show(t.girlname, '_girlname');
          html(
            ' work as a news reporter from your house will give a tremendous <strong>Happiness</strong>' +
              ' and <strong>Affection</strong> bonus. <br><br>',
          );
          el('div', { class: 'blink_me' }, () => {
            text('You can invest in a news office from your Manage>Home menu as long as ');
            show(t.girlnames, '_girlnames');
            text(' Affection is Amiable+.');
          });
          s.officetime = true;
        } else {
          text(
            " You have fulfilled Nicole's dreams of becoming a news reporter by building her an office. The woman's life is complete and there's not much more you can do to make the her situation better. ",
          );
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 8) {
      text(' Your standing with the girl is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(': <br><br>');
      show(t.girlname, '_girlname');
      html(
        " wants to perform again and stand on the stages of Bianchi's and the theatre in North Crow's End. She needs to show her parents and sister that she made it, despite the many years of hardship.  <br>" +
          '<br>',
      );
      if (t.masterlove <= 79) {
        el('b', {}, () => {
          text('There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition!');
        });
      } else {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " would appreciate if you'd allow her to work as a performer at a respectable establishment such as the Golden Dragon or an owned Tavern (Reputation 900+). <br>" +
            '<br> Appointing ',
        );
        show(t.girlname, '_girlname');
        text(
          ' to a location that meets either of those prerequisites will increase her Happiness (+2/day) and Affection (+1/day, up to Soulmate) toward you. ',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 9) {
      text(' Your standing with the woman is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(': <br><br>');
      show(t.girlname, '_girlname');
      text(
        ' is a very simple girl. She likes shopping, eating snacks, and entertaining herself with TV-games and other similar activities. Providing her with treats and owning an ENSYS unit will boost ',
      );
      show(t.girlnames, '_girlnames');
      html(' <strong>Happiness</strong> a bit more than with other girls. <br><br>');
      if (t.masterlove <= 79) {
        el('b', {}, () => {
          text('There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition.');
        });
      } else {
        text('Considering ');
        show(t.girlname, '_girlname');
        text(
          ' sees you as her boyfriend and lover, she also sees it as your duty to provide her with fancy jewelry and clothes',
        );
        if (t.willpower <= 3 || s.likesadist >= 50) {
          text(" - even if she's an obedient sex slave");
        }
        html(
          '. Letting the girl carry perfumes, piercings, jewelry and a <strong>formal</strong>' +
            ' attire will provide a slight <strong>Happiness</strong>' +
            ' bonus as well. Letting her walk around in undies, strings, harnesses, or casual clothes or without jewelry will however slowly decrease her <strong>' +
            'Happiness</strong> instead.',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 10) {
      text(' Your standing with the girl is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' (although your recent unkindness makes her somewhat reluctant to talk about it again)');
        s.hopesmean = false;
      }
      html(': <br><br>');
      show(t.girlname, '_girlname');
      html(
        ' needs to stimulate her sharp mind with chores that go beyond household duties. She dreams about the academy and desperately wants to work as a teacher when she comes of age, despite being involved in a scandal that left her expelled.  <br>' +
          '<br>',
      );
      if (t.masterlove <= 69) {
        el('b', {}, () => {
          text('There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition! ');
        });
      } else {
        if (t.npc.teacher >= 1) {
          text(
            "Averil's dream is currently fulfilled as you've assigned her to the academy. This adds a noticeable bonus to all persuasion rolls (+30), as well as a daily Happiness (+1) increase. ",
          );
          t.noscold = true;
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          if (t.npc.masterlove >= 60 && t.npc.scarefactor <= 0) {
            html('<br><br><strong>Averil:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(
                  "I'm teaching history in one of my classes at the moment. I'm shocked at how unfamiliar IC kids are with their legacy. To them, Earth is like an old store that shut down decades ago – just a pale anecdote. It's frightening.",
                );
              }
              text(' ');
              if (t.ran === 2) {
                text('Thanks for everything, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(". I didn’t expect this. There's still good in the world I guess.");
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Those kids over at The Academy. Wow, they're hilarious. I love every second of it. Thanks for everything, Sir.",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "Thanks for letting me teach at The Academy. If you don’t mind, I have to prepare tomorrow's class. (smile)",
                );
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  "Thanks. Yeah, things are well over at The Academy. Except for that Mr. Lavigne guy. The Frenchman. He's a bit too much. All over me, wants to include me as an aid in his projects. But I know his type. He has other thoughts in mind.",
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        } else {
          text("You'll fulfill ");
          show(t.girlnames, '_girlnames');
          text(
            ' dream the moment you assign her as either a professor or lecturer at The Academy in Whitehaven. Doing so will make her eternally grateful and boost all persuasion attempts by a considerable amount.',
          );
        }
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 11) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' - although your recent unkindness makes her somewhat reluctant to talk about it again');
        s.hopesmean = false;
      }
      html(': <br><br>');
      if (s.quest_aria <= 19) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          ' wants nothing more than to see the old ways of justice return to Raana, as it was before the Severance, and she regards this as her most sacred vow. <br>' +
            '<br>',
        );
        if (t.masterlove <= 79) {
          el('b', {}, () => {
            text(' There’s more information to read if you increase ');
            show(t.girlnames, '_girlnames');
            text(' Disposition! ');
          });
        } else {
          text(
            'She also sees you as a potential wingman in this fight, and that you could become her husband once the yoke of The Spheremasters has perished.  ',
          );
        }
        text('  ');
      } else if (s.quest_aria <= 98) {
        text(
          " Now that Aria has assumed power – her deepest wish is that you'll continue supporting her and her young regime. ",
        );
        t.noscold = true;
        text(' ');
      } else {
        html(' <strong>Aria:</strong> ');
        el('em', {}, () => {
          if (t.npc.willpower <= 29) {
            text('My wish is to serve you, my Lord, and the will of Miss Arizona Adler.');
          } else {
            text('My only wish is to live here with you, ');
            show(s.callname, '$callname');
            text('. My past life is history.');
          }
        });
        text(' ');
        t.noscold = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 12) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      text(' is high enough for her to tell you this');
      if (s.hopesmean === true) {
        text(' - although your recent unkindness makes her somewhat reluctant to talk about it again');
        s.hopesmean = false;
      }
      html(': <br><br>');
      show(t.girlname, '_girlname');
      html(
        " deepest wish is to recreate her father's past glory by starting up his business and save her family name. Unfortunately, due to Raikan customs, a bound slave can never hold any form of economical endeavors. If you would invest in her father's business, however, both Mai-Lynn's and your own income would benefit greatly.   <br>" +
          '<br>',
      );
      if (t.masterlove <= 59) {
        el('b', {}, () => {
          text(' There’s more information to read if you increase ');
          show(t.girlnames, '_girlnames');
          text(' Disposition! ');
        });
      } else {
        if (s.raien1 >= 1) {
          html(
            'Mai-Lynn has also expressed her hatred for <strong>The Black Scorpion</strong>' +
              ", a street gang that lives in the eastern industrial areas of Raikan. Killing them off will raise Mai-Lynn's Affection by a considerable amount and increase the yield from potential business POI's in that area.",
          );
        } else {
          text(
            "Now that you've helped the people of Raikan with the Black Scorpion menace, there's not much else that's bothering Mai-Lynn except her father's deteriorating health.",
          );
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (t.girlid === 13) {
      html(' Your standing with the young woman is high enough for her to tell you this: <br><br>');
      show(t.girlname, '_girlname');
      html(' is a very focused person who needs a calling in life to feel good about herself.  <br><br>');
      if (s.inve.cat === undefined) {
        html(
          ' <strong>Caitlin:</strong> <em>' +
            "Alright, tell you what. In the future, when I've settled my \"debt\" with you, my dream would be that you'd break my slave contract and release me from your household. In that case, I'll venture to Westside and start up my own clinic. If you offer me financial help, I'll make it worth your while. <br>" +
            '<br>' +
            "Also, when I have enough helpers, I'd be more than interested to join your ranks again and venture Raana just like we did in the past. What do you say?</em>" +
            '<br><br><strong><em>' +
            'Dismissing Caitlin from your household will open up a new Investment Location in Westside. Her Affection needs to be Friendly or higher before you release her.</em>' +
            '</strong><br><br><center> <div class="red">NOTE!</div> <strong>' +
            'You have to finish Caitlin\'s quest ("The Blind Hunt") before releasing her!</strong> </center><br>',
        );
      } else {
        text(
          " Right now, she's very content with her life, allowed to continue her parent's calling by working as a doctor at the clinic in Westside.  ",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 15) {
      html(
        ' Your standing with the young woman is high enough for her to tell you this: <br><br><strong>' +
          'Eliana:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Hopes and dreams? Well, I have a very simple background and very simple demands, Sir. I want to live a safe and happy life. I'm ready to do that with you ",
        );
        if (s.masterage >= 40) {
          text(
            "- sexually, emotionally. Even if you're old enough to be my father. Haha. But I've dealt with much older guys. Trust me.",
          );
        } else {
          text('- actually, I think the two of us could become the perfect team.');
        }
        html(
          " It all boils down to survival and helping each other make it through this dark eternal night we're living on Raana. <br>" +
            '<br>' +
            ' I want the two of us to see ourselves as a real couple. Maybe even marry one day. Who knows (smile)? ',
        );
      });
      text(' ');
    }
    text(' ');
    if (t.girlid === 16) {
      html(
        ' Your standing with the girl is high enough for her to tell you this: <br><br><strong>' + 'Dakota:</strong> ',
      );
      el('em', {}, () => {
        text(
          " Hopes and dreams? I don’t know. I'm a restless soul. I guess the only thing that really interests me is… knowledge. I wanna know more about the world around me. I have this… thirst. ",
        );
        if (t.likesadist >= 50) {
          text('Not only for your cum, Master, but for information about what makes everything the way it is.');
        } else {
          text('A thirst for… information!');
        }
        text(' ');
      });
      html('<br><br><br>');
      el('center', {}, () => {
        html('<strong>INSIGHT REACHED!</strong><br>');
        el('em', {}, () => {
          text('When ');
          show(t.girlname, '_girlname');
          text(' has 60+ in Academics and 60+ in Science, her Happiness will increase by one extra point per day.');
        });
      });
    }
    text(' ');
    if (t.girlid === 17) {
      text(' Your standing with ');
      show(t.girlname, '_girlname');
      html(' is high enough for her to tell you this: <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('Hopes and dreams? Other than living like a palace queen? No, nothing, really. I miss my old life');
        if (t.willpower <= 9) {
          text(', even if I also enjoy my current situation, ');
          show(t.callname, '_callname');
          text(',');
        }
        text(' and I miss my parents, but I just have to face the ugly truth that ');
        if (t.traitrel === 8) {
          text('Allah');
        } else {
          text('The Godhead');
        }
        html(' has other plans for me. <br><br> A little trickle of luxury wouldn’t hurt me, however. ');
      });
      html(
        '<br><br><br><center><strong>INSIGHT REACHED!</strong><br> <em>' +
          'Having at least 2,000 Palace Rating, 100,000 Influence, or $10,000,000 in cash reserves will give Aisha a Happiness boost up to a maximum of 100 if her Affection toward you is Friendly+.</em>' +
          ' </center>',
      );
    }
    text(' ');
    if (t.girlid === 18 || t.girlid === 19) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
        t.noscold = true;
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          "You're serious, Tuwa? You don’t know? I have no dreams other than to find my parents again. And visit my old village. But I don’t know the way. ",
        );
        if (s.masterlove >= 60) {
          text(
            "And now The Eye has been stupid and made so that I like you. It's a pretty good life we're living here. But still, finding my parents is of great importance.",
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (t.girlid === 20) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "I dunno, man, that's a tricky question. I've learned not to hope for too much in this world. I choose not to respond right now.</em>" +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 21) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "My dreams? I guess running a successful business empire. Preferably for a client. I flourish when I'm in the background, pulling the str… I mean, helping out. <br>" +
          '<br>' +
          "You know, despite my good looks, I'm not very keen on being the frontman. I respond well to strong leadership and I'm at my best under the wing of a powerful house lord.</em>" +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 22) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "My hopes and dreams? … I… I'm almost embarrassed to say it but my greatest wish in life is to become a successful gladiatrix. The cheering crowd… The fame… I love it.</em>" +
          '<br><br><br><center><strong>INSIGHT REACHED!</strong><br> <em>' +
          'Enya receives a +15 bonus to all combat rolls while assigned at The Arena in Crystal Hills.</em>' +
          ' </center>',
      );
      t.noscold = true;
    }
    text(' ');
    if (t.girlid === 23) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          'Haha, you sound like we\'re a couple. I just want my family back, okay? That\'s my only "dream" in life.</em>' +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 24) {
      text(' ');
      show(s.girlname, '$girlname');
      html(' looks at you, puzzled, before responding with his broad, southern accent: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(' <em>What are you on ding-donging about? I don’t even understand the question.</em> ');
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 25) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Hopes and dreams? Come on, brother. You probably know what I want. Party, women and dangerous fights. As long as I'm the winner in those fights.</em>" +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 26) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Oh. Well. My dream, brother, is that you and I form a holy union of friendship. Not… Not like that. I mean only friends! Okay? We are destined to create greatness in Ikaanos. I need you and you need Ansie boy. The thing that drives us, however, is sex. And lots of it. Give me free pussy and I promise I'll give you the underbelly of Ikaanos.</em>" +
          '<br><br><br><center><strong>INSIGHT REACHED!</strong><br> <em>' +
          "Assigning at least one Floor Crawler to your household will greatly increase Ansel's Happiness and Affection toward you.</em>" +
          ' </center>',
      );
    }
    text(' ');
    if (t.girlid === 27) {
      html(' Ayden looks at you with a strange smile and responds: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "That's… An awkward question, Sir. I believe I got my life just where I want it. I've done pretty much anything a man could ask for – if we're talking about adventures and experiences – both inner and outer ones. </em>" +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 28) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Oh… Oh, that's so much. I wanna live a fantastic life, filled with luxury, and I wanna learn to sing, just like Leslie Winnipeg. And then I want… (A five-minute-tirade of want's and have's follow before Adrienne finally turns silent and smile at you, like a puppy begging for food).</em>" +
          '<br><br><br><center><strong>INSIGHT REACHED!</strong><br> <em>' +
          "Having your Luxury setting set to Max will greatly increase Adrienne's Happiness and Affection toward you. </em>" +
          ' </center>',
      );
    }
    text(' ');
    if (t.girlid === 29) {
      text(' ');
      show(s.girlname, '$girlname');
      html(' looks at you with a broad, confident smile and responds: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "My hopes and dreams? (Laughter) I've pretty much done all there is to do for a guy with my status – and with the tools the gods have given me.</em>" +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 30) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Yam, money and hussies, as my cousin used to say. (Laughter) Oh, he was a fine fella before getting ambushed by those raiders in Imogen's. Well, that speaks for itself maybe cuz' a bro ain't very fine with fifteen bullet holes in his chest, right?<br>" +
          '<br>' +
          ' Anyways, that pretty much sums it up for me. I want rock and roll all my life – and I believe you and me together would be the most awesome team. Hey! Are we homies? … I said, ARE WE HOMIES? (confident smile) </em>' +
          ' ',
      );
    }
    text(' ');
    if (t.girlid === 31) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Oh, Sir, I dunno what to answer such advanced of a question. My hopes is that all good people are saved on Raana and that all the bad ones get eaten up by the demon in Haalu. Yepp! That's a pretty good answer don’t you think?</em>" +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 32) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          'Oh, Sensei, I don’t know if you want to hear my inner most personal dreams. They are either too childish or too hard to understand. I just want peace. In mind, body and among my ancestors. Their spirits are upset. House Shigou ',
        );
        show(s.last, '$last');
        text(' has lost very much.');
      });
      text(' ');
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 33) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(" <em>Oh, that's a very spiritual question. I (WIP).</em> ");
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 34) {
      html(' Felix looks at you with an awkward gaze and responds: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          'Mein Herr, despite our relatively good Kameradschaft, I do not want to dive into matters with you that would be the play of wife and husband. I am, when it comes to everything, your humble servant. Nothing more. ',
        );
        if (s.masterlove >= 70) {
          text('And of course a great friend. But line has been passed.');
        }
      });
      html('<br><br> His <strong>Affection (-1)</strong> toward you has decreased! ');
      s.masterlove -= 1;
      text(' ');
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 35) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          'Plans for the future? To live a dazzling, adventurous life, take in Raana with every breath I have and live life to the fullest. I can\'t really say I have a "master plan" other than to eat this bowl of delicious treats that God has given me. <br>' +
          '<br>' +
          "I have my health. I can run, walk, climb and laugh. I'm grateful for every second my heart beats.  </em>" +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 39) {
      html(
        ' <strong>Clea:</strong> <em>' +
          "Dreams? Yeah. I guess we're all allowed to dream (smile). I’ve actually been planning on opening my own tavern, The Bronze Helm. which will also serve as a sanctuary for slaves and the headquarters of a mercenary guild that I’ll form with my connections. <br>" +
          '<br>' +
          ' I remember what I vowed to do the day I got enslaved, and this tavern would be the vehicle for the realization of my plan. <br>' +
          '<br>' +
          ' Though I despise the institution, I’ve actually gotten my hands on a slaver’s license, issued by House Cyker. Once my plan is in motion, I’ll buy the contracts of slaves who come to me, and in exchange for protection and food, they’ll either join me as soldiers or serve in my tavern. I’ll then free them once they’ve paid off their contracts. <br>' +
          '<br>' +
          ' But I know my life as a mercenary will not end there. Once you enter the cycle of violence, you cannot leave it. I need my own band of loyal fighters, who answer to no one else—this ‘enterprise’ of mine will provide just that. <br>' +
          '<br>' +
          ' Anyway, I used to hang around some upscale taverns and later, wine bars when I got established. If you let me run yours, I know some socialites who would be down for a good party. </em>' +
          ' ',
      );
      if (s.cleatav === undefined && s.aasdadasdas === true) {
        html(
          '<br><br><center> <strong>INSIGHT REACHED!</strong><br> <em>' +
            'Assigning Clea as a barkeeper will increase her Affection (+1/day) toward you!</em> </center><br>' +
            '<br>',
        );
        s.missiontake = true;
        s.cleatav = 1;
      }
      text(' ');
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 42) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.quest_tori <= 12) {
          text(' ');
          if (s.npc.av1.state >= 1) {
            text(
              "I've spoken about this with Lovisa and… my dream would be if our parents could come back and live with us here. At House ",
            );
            show(s.pcLastName, '$pcLastName');
            text('. You think you could track them down somehow? I have no idea where they are. ');
          } else {
            text("I've thought about this and my dream would be if my parents could come live with us. At House ");
            show(s.pcLastName, '$pcLastName');
            text('. You think you could track them down somehow? I have no idea where they are. ');
            if (s.npc.av1.state === 0) {
              text(
                "And Lovisa should be here too, of course. I don't know what she's doing over at the Tillingasts. Why won't you let her stay here?",
              );
            }
          }
          text(' ');
        } else {
          text(" Now that my old family is back together, there's nothing more I really want (smile). ");
          if (t.masterlove >= 90) {
            text(' I have them. I have you. ');
            if (s.likesadist >= 60) {
              text("And your wonderful cock that I've grown accustomed to serve.");
            }
            text(' ');
          } else {
            text(' ');
            if (s.likesadist >= 60) {
              text(
                "And I really love what you've been doing to me. All the avenues I never knew existed inside my little head. I hope we'll explore that more thoroughly, ",
              );
              show(s.callname, '$callname');
              text(' (wink).');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br><br>');
      if (s.quest_tori === 2) {
        text(' ');
        t.questname = 'The Helm Family';
        text(' ');
        include('QuestStart');
        text(' ');
        s.quest_tori = 3;
        text(' ');
      }
      text(' ');
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.girlid === 99) {
      text(' Your standing with ');
      show(s.girlname, '$girlname');
      text(' is high enough for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(' to tell you this: <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>XXXX</em><br><br><br><center><strong>INSIGHT REACHED!</strong><br> <em>' +
          'Boosting at least 2,000 Palace Rating, 100,000 Influence of having $10,000,000 in cash reserves, will give Aisha a Happiness boost up to a maximum of 100, if her Affection toward you is Friendly+.</em>' +
          ' </center>',
      );
      t.noscold = true;
    }
    text(' ');
    if (t.girlid === 14) {
      html(
        " The girl's Disposition toward you is high enough to for her to reveal the following information: <br>" +
          '<br>',
      );
      if (s.broway === 11) {
        show(t.girlname, '_girlname');
        text(' would like nothing more than to continue serving as a maid in the ');
        show(s.pcLastName, '$pcLastName');
        html(
          ' household. She remembers her teenage days as the best years of her life, and re-experiencing that time puts her mind at ease. <br>' +
            '<br><br>',
        );
        el('center', {}, () => {
          html('<strong>INSIGHT REACHED!</strong><br>');
          el('em', {}, () => {
            text('Assigning ');
            show(t.girlname, '_girlname');
            html(
              ' as a maid has a chance (15%) to raise her <strong>Happiness</strong>' +
                ', as long as her Anger toward you is 0.',
            );
          });
        });
      }
      text(' ');
      if (s.broway === 13) {
        show(t.girlname, '_girlname');
        html(
          ' still feels an attraction toward the scholarly world, especially if someone gives her a homeschooling class.  <br>' +
            '<br><br>',
        );
        el('center', {}, () => {
          html('<strong>INSIGHT REACHED!</strong><br>');
          el('em', {}, () => {
            text('Teaching ');
            show(t.girlname, '_girlname');
            text(
              ' at home provides a +20 success bonus, as long as her Anger is 0, her Happiness is 20+ and her Affection toward you is Uninterested+ .',
            );
          });
        });
      }
      text(' ');
      if (s.broway === 12) {
        text(' ');
        show(t.girlnames, '_girlnames');
        text(' dream is to become a better fighter, to honor the memory of her first Master and to honor the ');
        show(s.pcLastName, '$pcLastName');
        text(
          ' family name. Her loyalty toward your household is very impressive and you feel that the girl is willing to die defending the name of ',
        );
        if (t.masterlove >= 70) {
          text('both her old and new Master, should such a situation appear.');
        } else {
          text('at least her old Master, which she seems to hold in even higher regard than you right now.');
        }
        html('<br><br><br>');
        if (t.masterlove <= 69) {
          html("Raise the girl's <strong>Disposition</strong> to gain more insight! ");
        } else {
          el('center', {}, () => {
            html('<strong>INSIGHT REACHED!</strong><br>');
            el('em', {}, () => {
              show(t.girlname, '_girlname');
              html(
                ' gains a <strong>Damage bonus (+5)</strong> and a <strong>Melee/Ranged success bonus (+10)</strong>' +
                  " if her Master's Health is below 50 in a combat situation.",
              );
            });
          });
        }
        text(' ');
      }
      text(' ');
      if (s.broway === 14) {
        show(t.girlname, '_girlname');
        html(
          ' feels comfortable with serving (a preferably older) man sexually, and have no other wishes than to satisfy and be satisfied by a sexual partner that call the ropes and tell her what to do with her life. <br>' +
            '<br>' +
            " The girl's Happiness is very fragile, however. Having an Affection that's Neutral or lower means her Happiness could decrease by one point per day. ",
        );
      }
      text(' ');
      if (s.broway === 15) {
        show(t.girlnames, '_girlnames');
        text(
          " deepest wish is to live a free life in the outskirts together with someone that she trusts. She's a simple girl who had a good upbringing – first at the orphanage, and later with Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        html(', her kind Master.  <br><br><br>');
        el('center', {}, () => {
          html('<strong>INSIGHT REACHED!</strong><br>');
          el('em', {}, () => {
            show(t.girlname, '_girlname');
            text(' gains one Happiness point every night you spend camping in the outskirts.');
          });
        });
      }
      text(' ');
      if (s.broway >= 21 && s.broway <= 25) {
        text(' Despite the demanding time she spent together with your brother, ');
        show(t.girlname, '_girlname');
        html(
          ' still had time to think about other issues as well. One of them was the sight of her old home, the Orphanage, that lies in the borderlands between Redhaven and Marston Swamps. <br>' +
            '<br>' +
            " The dreaded Mrs. Ardbegger, who's still the matriarch there, tormented the young children by using them as night cats, scavengers and Assembly plant workers. ",
        );
        show(t.girlname, '_girlname');
        html(
          " swore that she one day would do something about that and restore the peace she once felt while growing up under her old matriarch's loving tenderness. <br>" +
            '<br><br>',
        );
        el('center', {}, () => {
          html('<strong>INSIGHT REACHED!</strong><br>');
          el('em', {}, () => {
            text('Finishing the Redhaven Orphanage questline will boost ');
            show(t.girlnames, '_girlnames');
            text(' Affection toward you!');
          });
        });
      }
      text(' ');
      if (s.broway >= 31 && s.broway <= 35) {
        text(' Your brother absolutely shattered any form of self-esteem or thoughts about the future for ');
        show(t.girlname, '_girlname');
        html(
          ', who had to endure under his sadistic rod for over eight gruesome years. <br><br>' +
            " There was just one thing that kept the girl's mind occupied elsewhere – the sight of her old, crumbling orphanage in the borderlands between Redhaven and Marston Swamps.   <br>" +
            '<br>' +
            " The dreaded Mrs. Ardbegger, who's still the institution's matriarch, torments the young children by using them as night cats, scavengers and Assembly plant workers. ",
        );
        show(t.girlname, '_girlname');
        html(
          " swore that she one day would do something about that and restore the peace she once felt while growing up under her old matriarch's loving tenderness. <br>" +
            '<br><br>',
        );
        el('center', {}, () => {
          html('<strong>INSIGHT REACHED!</strong><br>');
          el('em', {}, () => {
            text('Finishing the Redhaven Orphanage questline will boost ');
            show(t.girlnames, '_girlnames');
            text(' Affection toward you!');
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 45) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        ' wants nothing more than to continue <em>the hunt</em>' +
          " for Raana's lost relics, just like she did before ending up at the slave gallery in Crystal Heights. <br>" +
          '<br><strong>Stacey:</strong> <em>' +
          "That's who I am. A tool for… no, an arrow's head for pinning down historical objects and the knowledge they can provide the citizens of Ikaanos.</em>" +
          '<br><br><br><center><strong>INSIGHT REACHED!</strong></center>' +
          ' Having Stacey assigned to a profession other than <strong>Relic Hunter</strong>' +
          ' will decrease her <strong>Happiness (-2/day)</strong> down to a minimum of 20. ',
      );
    }
    text(' ');
    if (t.npc.girlid === 46) {
      text(' ');
      t.noscold = true;
      text(' ');
      if (s.quest_space === 7) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>Commander! The Spartan Company is at your service!</em><br><br> You have already fulfilled ');
        show(t.girlnames, '_girlnames');
        text(' Hopes and Dreams. ');
      } else {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          ' would like nothing more than to have The Spartan Company reestablished as an officially acknowledged mercenary squadron, all crimes cleared and with a letter of honorable discharge from the Skyguard army. <br>' +
            '<br><br>',
        );
        if (s.quest_space === 5 || s.quest_space === 6) {
          html('<center><strong>INSIGHT REACHED!</strong></center>');
          s.missiontake = true;
          text(
            " By spending 25,000 Influence at Town Hall, you're able to reinstate The Spartan Company and grant them an official Colonial Corps Letter, which would make ",
          );
          show(t.girlnames, '_girlnames');
          html(
            ' squadron a recognized military unit within The Republic. <br><br>' +
              ' This action will immediately add <strong>Undying Affection</strong> and the <strong>' +
              'Loyalty</strong> trait to all Spartans in your household.  ',
          );
          s.quest_space = 6;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 47) {
      text(' ');
      show(t.girlname, '_girlname');
      html(
        " doesn’t have any expectations or high hopes for her future. All she wants is to live a peaceful life and become a confident woman who's able to tackle the dangers of Raana by herself.  <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "If you allow me to grow and develop my confidence, I'll give you my loyalty in return. You'll be my true savior, the one who brought me out of a lifetime of misery. </em>" +
          '<br><br><br><center><strong>INSIGHT REACHED!</strong></center>',
      );
      show(t.girlname, '_girlname');
      text(
        ' will immediately gain the Undying Loyalty trait if her Affection toward you is Friendly+ and her WILLPOWER is 60+. The trait becomes dormant if either attribute falls below those thresholds.  ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 48) {
      text(' ');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Hopes and dreams? I'm already living my dream. Give me my trusted sword, a machine gun, a comfortable pavilion and an exciting adventure and I'll be the happiest guy on Raana.</em>" +
          '<br><br><br><center><strong>INSIGHT REACHED!</strong></center>',
      );
      show(t.girlname, '_girlname');
      html(
        "'s Happiness (+3) and Affection (+2) toward you will increase each time you: <br><br><strong>" +
          '-</strong> Have him as a Follower during a relic hunt.<br><strong>-</strong>' +
          ' Fight a Level 100+ Enemy Group.<br>',
      );
      t.noscold = true;
    }
    text(' ');
    if (t.npc.girlid === 50) {
      text(' ');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          "Hmm… Well, my dream is to work as a police officer and climb the ranks of the SGPD. That's all I ever wanted. ",
        );
        if (s.quest_ellen >= 10 && t.npc.traitsky >= 1) {
          text('Thank you for giving that dream back to me, Sir.');
        } else {
          text("Too bad I can't do that right now.");
        }
      });
      html(
        '<br><br><br><center><strong>INSIGHT REACHED!</strong></center>' +
          ' Having Ellen assigned as a SGPD Officer will increase her <strong>' +
          'Happiness (+1/day, cap: 90)</strong> and <strong>Affection (+1/day, cap: Soulmate)</strong>' +
          ' toward you.  ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 51) {
      html(' <strong>Louisiana:</strong> ');
      el('em', {}, () => {
        html(
          "Hopes and dreams? I've had time to think about that question, trust me. I'd like nothing more than to continue my anthropological studies – and I also love to teach. I'll be more than happy as an Academics professor at Whitehaven Academy. I have many other dreams too but that's probably the only one that's reasonably easy to grant. <br>" +
            '<br>',
        );
        if (t.npc.masterlove >= 75) {
          html(
            "I… also have a strong urge to bring children into this world. That sounds naïve, I know, but I can't really help it. I haven't felt these emotions in a very long time. (Long pause) Not since I lived with Hansor. But it never happened, for various reasons.  <br>" +
              '<br>' +
              ' Having a child with you would somehow fulfill that primal drive and complete the circle. I speak like The Red Tide Oracle, sorry. But it means a lot to me.  ',
          );
        } else {
          html('<strong>Reach Affection Loving+ to reveal more information!</strong>');
        }
        text(' ');
      });
      text(' ');
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 52) {
      html(
        ' <strong>Arizona:</strong> <em>' +
          'You already know that, dear. My dream is to transform Ikaanos into a strong Empire, with us as its rulers. Maybe not today, maybe not until the next decade, but eventually, things must change. We have to grab Raana by the throat and start expanding our influence. Make humans the rulers of this world. One day, our offspring will have conquered Raana, I am sure of it.  </em>' +
          ' ',
      );
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 54) {
      text(' ');
      if (t.npc.traitrel === 5) {
        html(
          ' <strong>Rhea:</strong> <em>' +
            "My only wish is to bring myself closer to God… and to help others do the same. My heart feels most at peace when I'm learning and spreading His words to others – that is my solemn dream.</em>" +
            '<br><br><br><center><strong>INSIGHT REACHED!</strong></center> Assigning ',
        );
        show(t.girlname, '_girlname');
        html(
          ' as a Preacher will boost her <strong>Happiness (+1/day)</strong>' +
            '. Having her assigned to another job will however decrease her <strong>Happiness (-2/day)</strong>' +
            ' down to a minimum of 30. <br><br>' +
            ' She will also boost all your Chance rolls if assigned as a Follower during City Preacher sessions <strong>' +
            '(+15)</strong> and gain a <strong>+1 Happiness boost</strong> per session held. ',
        );
      } else {
        html(
          ' <strong>Rhea:</strong> <em>' +
            "Now that I follow a different path, I feel terribly lost. What I thought was the voice of God is just an echo in the dark. I'm unsure how my journey will unfold, but I hope you'll be there with me, guiding me as I step into this new world.</em>" +
            ' ',
        );
      }
      text(' ');
      t.noscold = true;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 55) {
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(
        ' <em>' +
          'My dreams are frequently tormented by the VERY real monstrosities that roam the outskirts of human civilization. Not just because they killed my parents – my people have talked about them since the beginning of time; draugr, jättar… Evil beings that want nothing else but the destruction of humanity. <br>' +
          '<br>' +
          ' Facing them in battle would be an honor and a way to face my nightmares. Should you ever head out on a monster hunt, I beg you to include me.  </em>' +
          '<br><br><br><center><strong>INSIGHT REACHED!</strong></center>' +
          ' Successfully defeating charucks, baneclaws, noxipedes or tar snakes with ',
      );
      show(s.girlname, '$girlname');
      html(
        ' as an assigned Follower will increase her <strong>Warrior Trait Value</strong>' +
          ' with 5 points per fight. <br><br>',
      );
      t.noscold = true;
    }
    text(' ');
    if (t.npc.girlid === 56) {
      html(' <strong>Kateryna:</strong> ');
      el('em', {}, () => {
        html(
          "I suppose my greatest dream is still the same one I had when I was little: to see the world beyond the walls of our 'great city'. <br>" +
            '<br> I would rather not do it alone, however. <br><br>' +
            " My wish is to travel Raana together with you and Stacey, if she would come with us. The three of us could explore old SWG facilities, visit distant settlements uncover forgotten pieces of history... perhaps even find something that Iryna's books never mentioned. <br>" +
            '<br>' +
            ' I know it sounds terribly romantic, but I would love to have a little group of our own. Not an expedition organized for the benefit of House Wernadskiy, with guards and servants and a dozen instructions about every little thing. It should be just us, choosing where to go and discovering things together. <br>' +
            '<br>' +
            ' Of course, I would probably spend half the journey reading maps and arguing with Stacey about which ruin we should investigate next. (Laughs) And you would have to make sure neither of us got carried away. <br>' +
            '<br>' +
            ' As for Stacey... Well, I have grown rather fond of her. More than I expected, if I am being honest. ',
        );
        if (t.npc.likesadist >= 80 || t.npc.lesbian >= 40) {
          html(
            '<br><br>' +
              " (Lustful smile) And… I'm not entirely opposed to involve myself romantically… or sexually with her. I like the way she commands me. It's a big turn on. Though I should probably confess that, between the two of you, I am rather more taken with you, Sir (winks). ",
          );
        }
        text(' ');
      });
      html(
        '<br><br><center><strong>INSIGHT REACHED!</strong></center>' +
          " Spending a night in a camp with only Stacey and Kateryna as assigned Followers will increase Kateryna's <strong>" +
          'Happiness (+3)</strong>.  <br><br>',
      );
      t.noscold = true;
    }
    if (t.npc.girlid === 57) {
      spyderHopes();
    }
    text('  ');
  }
}
