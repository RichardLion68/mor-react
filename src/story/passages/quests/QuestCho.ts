// Migrated from Twine passage "QuestCho".
import { action, goto, html, link, s, t, text } from '../../api';

export const meta = { name: 'QuestCho', tags: [] };

export default function p_QuestCho() {
  if (s.questgo === 1) {
    text(' ');
    if (s.disp_kym === 3) {
      text(' ');
      link('Enter building', 'QuestRoom', () => {
        s.disp_kym = 4;
        s.inside = true;
        s.break = true;
        s.music = 5;
      });
      text(' ');
      if (s.action1b === false) {
        link('Survey building', 'QuestRoom', () => {
          s.action1b = true;
        });
      } else {
        html('<p class="usedpass">Survey building</p>');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 4) {
      text(' ');
      if (s.adpos !== 1 && s.adpos !== 2 && s.cellardoor !== 5) {
        text(' ');
        if (s.adpos3 !== 1) {
          text(' ');
          if (s.disp_kym === 4 && s.action8b === false && s.action9b === false) {
            text(' ');
            if (s.action4b === false) {
              link('Search 1st floor', 'QuestRoom', () => {
                s.action4b = true;
              });
            } else {
              html('<p class="usedpass">Search 1st floor</p>');
            }
            text(' ');
            if (s.action5b === false) {
              link('Search 2nd floor', 'QuestRoom', () => {
                s.action5b = true;
                s.action8b = true;
                s.merchtaking = true;
              });
            } else {
              html('<p class="usedpass">Search 2nd floor</p>');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.merchtaking !== true) {
          text(' ');
          if (s.cellardoor === 0) {
            text(' ');
            link('Inspect door', 'QuestRoom', () => {
              s.adpos3 = 1;
              s.cellardoor += 1;
              s.picking = true;
              s.pic = 0;
            });
            text(' ');
          }
          text(' ');
          if (s.cellardoor <= 4 && s.adpos3 === 1) {
            link('Pick lock', 'QuestRoom', () => {
              s.cellardoor += 1;
            });
          }
          text(' ');
          if (s.cellardoor === 10 && s.adpos !== 3 && s.adpos !== 4) {
            link('Enter cellar', 'QuestRoom', () => {
              s.adpos = 2;
              s.adpos2 = 0;
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.cellardoor === 5) {
        text(' ');
        link('Surrender', 'QuestRoom', () => {
          s.action3 = true;
          s.disp_kym = 5;
        });
        text(' ');
        link('Flee', 'QuestRoom', () => {
          s.action4 = true;
          s.disp_kym = 5;
        });
        text(' ');
        link('Attack', 'CombatRoom', () => {
          s.combat = 9;
          s.disp_kym = 5;
        });
        text(' ');
      }
      text(' ');
      if (s.action7b === false && s.action5b === true && s.action8b === true) {
        text(' ');
        link('Take merchandise', 'QuestRoom', () => {
          s.action7b = true;
          s.action8b = false;
          s.merchtaking = false;
        });
        text(' ');
        link('Leave it', 'QuestRoom', () => {
          s.action7b = true;
          s.action7 = true;
          s.action8b = false;
          s.merchtaking = false;
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        text(' ');
        if (s.action13 !== true) {
          link('Search cell', 'QuestRoom', () => {
            s.adpos2 = 2;
            s.action13 = true;
          });
        }
        text(' ');
        link('Search room', 'QuestRoom', () => {
          s.adpos = 3;
        });
        text(' ');
        if (s.action15 !== true && s.adpos2 <= 1) {
          link('Take shotgun', 'QuestRoom', () => {
            s.action15 = true;
          });
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        text(' ');
        link('Fight!', 'CombatRoom', () => {
          s.combat = 9;
          s.disp_kym = 5;
          s.adpos = 0;
          s.adpos2 = 0;
        });
        text(' ');
        link('Surrender', 'QuestRoom', () => {
          s.action3 = true;
          s.disp_kym = 5;
          s.adpos2 = 0;
          s.action4 = false;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 5 && s.action4 === true) {
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        link('Attack!', 'CombatRoom', () => {
          s.combat = 9;
        });
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        link('Continue', 'QuestRoom', () => {
          s.disp_kym = 6;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 5 && s.action3 === true) {
      text(' ');
      if (s.action5 === false) {
        link('Survey room', 'QuestRoom', () => {
          s.action5 = true;
          s.action = 0;
        });
      }
      text(' ');
      if (s.action5 === true && s.action === 0) {
        text(' ');
        if (s.action8b === false) {
          link('Hail guard', 'QuestRoom', () => {
            s.action = 1;
          });
        } else {
          html('<p class="usedpass">Hail guard</p>');
        }
        text(' ');
        link('Strike door', 'QuestRoom', () => {
          s.action = 2;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 1 || s.action === 3) {
        text(' ');
        if (s.action8b === false) {
          link('Attempt persuasion', 'QuestRoom', () => {
            s.action = 3;
            s.action8b = true;
          });
        } else {
          html('<p class="usedpass">Attempt persuasion</p>');
        }
        text(' ');
        link('Leave him', 'QuestRoom', () => {
          s.action = 0;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        link('Attempt to grab pistol', 'QuestRoom', () => {
          s.action = 4;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        link('Attack!', 'CombatRoom', () => {
          s.combat = 10;
          s.disp_kym = 6;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 6) {
      text(' ');
      link('Return', 'Whitehaven', () => {
        s.disp_kym = 7;
        s.break = true;
        s.music = 1;
      });
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 8) {
      text(' ');
      link('End mission', 'Kymanto', () => {
        s.questgo = 0;
        s.intalk = false;
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 2) {
    text(' ');
    if (s.quest1 === 8) {
      text(' ');
      link('Attack again', 'CombatRoom', () => {
        s.combat = 41;
        s.action10 = true;
      });
      text(' ');
      link('LEave', 'West', () => {
        s.break = true;
        s.music = 1;
      });
      text(' ');
    }
    text(' ');
    if (s.disp_hk >= 1 && s.quest1 >= 9) {
      text(' ');
      link('Clear building', 'CombatRoom', () => {
        s.combat = 41;
      });
      text(' ');
      link('Leave', 'West', () => {
        s.music = 1;
        s.break = true;
      });
      text(' ');
    }
    text(' ');
    if (s.quest1 === 3) {
      text(' ');
      link('Enter Warehouse', 'QuestRoom', () => {
        s.quest1 = 4;
        s.dooropen2 = true;
      });
      text(' ');
      if (s.action2b === false) {
        link('Survey building', 'QuestRoom', () => {
          s.action2 = true;
          s.action2b = true;
        });
      } else {
        html('<p class="usedpass">Survey building</p>');
      }
      text(' ');
      link('Leave', 'West', () => {
        s.music = 1;
        s.break = true;
      });
      text(' ');
    }
    text(' ');
    if (s.quest1 === 4) {
      html('<p class="usedpass">enter warehouse</p>');
      link('Hail crew', 'QuestRoom', () => {
        s.quest1 = 5;
      });
      text(' ');
    }
    text(' ');
    if (s.quest1 === 5) {
      text(' ');
      link('Threaten', 'QuestRoom', () => {
        s.quest1 = 6;
      });
      text(' ');
      if (s.action3b === false) {
        link('Who are you guys?', 'QuestRoom', () => {
          s.action3b = true;
          s.action3 = true;
        });
      } else {
        html('<p class="usedpass">Who are you guys?</p>');
      }
      text(' ');
    }
    text(' ');
    if (s.quest1 === 6 && s.chance >= 1) {
      text(' ');
      link('Please enlighten me', 'QuestRoom', () => {
        s.action4 = true;
        s.quest1 = 7;
      });
      text('  ');
    }
    text(' ');
    if (s.quest1 === 7) {
      html('<p class="usedpass">Please enlighten me</p>');
      link('Attack anyway', 'CombatRoom', () => {
        s.combat = 41;
        s.action8 = true;
      });
      text(' ');
      link('Leave building', 'West', () => {
        s.quest1 = 9;
        s.music = 1;
        s.break = true;
      });
      text(' ');
    }
    text(' ');
    if (s.quest1 === 6 && s.chance <= 0) {
      text(' ');
      link('Fight!', 'CombatRoom', () => {
        s.combat = 41;
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 3) {
    text(' ');
    if (s.action === 0) {
      text(' ');
      link('Present yourself to the woman', 'QuestRoom', () => {
        s.action = 1;
      });
      text(' ');
      link('Ask for Mr. Derwin', 'QuestRoom', () => {
        s.action = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 1 || s.action === 4 || s.action === 3) {
      text(' ');
      if (s.action3b === false) {
        link('Praise good looks', 'QuestRoom', () => {
          s.action = 3;
          s.action3b = true;
        });
      } else {
        html('<p class="usedpass">Praise good looks</p>');
      }
      text(' ');
      if (s.action4b === false) {
        link('Ask for sex', 'QuestRoom', () => {
          s.action = 4;
          s.action4b = true;
        });
      } else {
        html('<p class="usedpass">Ask for sex</p>');
      }
      text(' ');
      link('Ask for Mr. Derwin', 'QuestRoom', () => {
        s.action = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      if (s.action5b === false) {
        link('What happened to Mr. Grandwell?', 'QuestRoom', () => {
          s.action5b = true;
        });
      } else {
        html('<p class="usedpass">What happened to Mr. Grandwell?</p>');
      }
      text(' ');
      link('Got any work?', 'QuestRoom', () => {
        s.action = 6;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 6) {
      text(' ');
      link("I'm a natural born slaver", 'QuestRoom', () => {
        s.action6b = true;
        s.action = 7;
      });
      text(' ');
      link("Haven't given it much thought", 'QuestRoom', () => {
        s.action6 = true;
        s.action = 7;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 7) {
      text(' ');
      link('Go on', 'QuestRoom', () => {
        s.action = 8;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 8) {
      text(' ');
      link("I won't let you down", 'QuestRoom', () => {
        s.action8b = true;
        s.action = 9;
      });
      text(' ');
      link("We'll see", 'QuestRoom', () => {
        s.action = 9;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 9) {
      text(' ');
      link('So, got anything else?', 'QuestRoom', () => {
        s.action = 10;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 10) {
      text(' ');
      link("Alright, I'll check it out", 'QuestRoom', () => {
        s.action = 11;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 11) {
      text(' ');
      link('Exit building', 'Hamilton', () => {
        s.break = true;
        s.music = 1;
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 4) {
    text('  ');
    if (s.disp_walton === 26 && s.tempfem !== true) {
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('Hail man', 'QuestRoom', () => {
          s.action = 2;
          s.action1 = true;
        });
        text(' ');
      }
      text(' ');
      if (s.action1 === true) {
        text(' ');
        if (s.action3 !== true) {
          link('Persuade politely', 'QuestRoom', () => {
            s.action = 3;
            s.action3 = true;
          });
        } else {
          html('<p class="usedpass">Persuade politely</p>');
        }
        text(' ');
        if (s.action4 !== true) {
          link('Threaten', 'QuestRoom', () => {
            s.action = 4;
            s.action4 = true;
          });
        } else {
          html('<p class="usedpass">Threaten</p>');
        }
        text(' ');
        if (s.cash >= 100) {
          link('Bribe (100$)', 'QuestRoom', () => {
            s.action = 5;
            s.cash -= 100;
          });
        } else {
          html('<p class="usedpass">Bribe (100$)</p>');
        }
        text(' ');
      }
      text(' ');
      link('Leave', 'Hamilton');
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 26 && s.tempfem === true) {
      text(' ');
      action('continue', () => {
        text(' ');
        goto('QuestRoom');
        text(' ');
        s.disp_walton = 27;
        text(' ');
        delete s.tempfem;
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.tempfem !== true) {
      text(' ');
      if (s.disp_walton === 27 || s.disp_walton === 29) {
        text(' ');
        link('Leave', 'Hamilton', () => {
          s.disp_walton = 30;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 30) {
      text(' ');
      if (s.action1 !== true) {
        link('Survey building', 'QuestRoom', () => {
          s.action1 = true;
          s.action = 1;
        });
      } else {
        html('<p class="usedpass">Survey building</p>');
      }
      text(' ');
      link('Enter building', 'QuestRoom', () => {
        s.action = 2;
        s.disp_walton = 31;
      });
      text(' ');
      link('Leave', 'West');
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 31) {
      text(' ');
      if (s.action2 !== true && s.action3 !== true) {
        text(' ');
        if (s.action1 === true) {
          if (s.action1b !== true) {
            link('Ask about screams', 'QuestRoom', () => {
              s.action = 1;
            });
          } else {
            html('<p class="usedpass">Ask about screams</p>');
          }
        }
        text(' ');
        link('Ask about gunstocks', 'QuestRoom', () => {
          s.action3 = true;
          s.action = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.action3 === true) {
        text(' ');
        if (s.action4 !== true) {
          link('Persuade politely', 'QuestRoom', () => {
            s.action = 4;
            s.action4 = true;
          });
        } else {
          html('<p class="usedpass">Persuade politely</p>');
        }
        text(' ');
        if (s.action5 !== true) {
          link('Threaten', 'QuestRoom', () => {
            s.action = 5;
            s.action5 = true;
          });
        } else {
          html('<p class="usedpass">Threaten</p>');
        }
        text(' ');
        link('Beat him up', 'CombatRoom', () => {
          s.combat = 55;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 32 || s.disp_walton === 33 || s.disp_walton === 35) {
      text(' ');
      if (s.action6 !== true) {
        link('Thanks for the info', 'QuestRoom', () => {
          s.action6 = true;
          s.disp_walton = 32;
        });
      } else {
        html('<p class="usedpass">Thanks for the info</p>');
      }
      text(' ');
      link('Leave', 'West', () => {
        s.disp_walton = 36;
      });
      text(' ');
    }
    text('  ');
    if (s.disp_walton === 34) {
      text(' ');
      link('Try another beating', 'CombatRoom', () => {
        s.combat = 55;
      });
      text(' ');
      link('Leave', 'West');
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 36) {
      text(' ');
      if (s.action <= 2) {
        text(' ');
        if (s.action1b !== true) {
          link('Survey building', 'QuestRoom', () => {
            s.action1b = true;
            s.action = 2;
          });
        } else {
          html('<p class="usedpass">Survey building</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.action <= 2) {
        text(' ');
        link('Enter building', 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.action >= 3 && s.action <= 5 && s.action3b !== true) {
        text(' ');
        if (s.action11 !== true && s.action9b !== true) {
          text(' ');
          link('Approach men', 'QuestRoom', () => {
            s.action11 = true;
            s.action = 4;
          });
          text(' ');
          link('Leave', 'Whitehaven');
          text(' ');
        }
        text(' ');
        if (s.action11 === true && s.action9b !== true) {
          text(' ');
          if (s.action3b !== true) {
            link('Ask discreetly', 'QuestRoom', () => {
              s.action = 4;
              s.action3b = true;
              s.action11 = false;
              s.action12 = true;
            });
          } else {
            html('<p class="usedpass">Ask discretely</p>');
          }
          text(' ');
          if (s.action4b !== true) {
            link('Threaten', 'QuestRoom', () => {
              s.action = 5;
              s.action4b = true;
              s.action11 = false;
              s.action12 = true;
            });
          } else {
            html('<p class="usedpass">Threaten</p>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3b === true && s.action8b !== true) {
        text(' ');
        if (s.action6 === false) {
          link("It's the word on the street", 'QuestRoom', () => {
            s.action = 6;
            s.action6 = true;
          });
        } else {
          html('<p class="usedpass">It\'s the word on the street</p>');
        }
        text(' ');
        link('Threaten', 'QuestRoom', () => {
          s.action = 5;
          s.action8b = true;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 5 && s.action10b === false) {
        text(' ');
        if (s.cash >= 300) {
          link('Alright, hand them over (-300$)', 'QuestRoom', () => {
            s.action10b = true;
            s.action7 = true;
            s.cash -= 300;
          });
        } else {
          html('<p class="usedpass">Alright, hand them over (-300$)</p>');
        }
        text(' ');
        link('Fuck you! Hand them over!', 'QuestRoom', () => {
          s.action10b = true;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 37 && s.combat === 56) {
      text(' ');
      link('Fuck!', 'CombatRoom');
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 37 && s.combat !== 56) {
      text(' ');
      if (s.action5b !== true) {
        link('Confront sad girl', 'QuestRoom', () => {
          s.action = 1;
          s.action5b = true;
        });
      }
      text(' ');
      if (s.action5b === true) {
        text(' ');
        if (s.action !== 10) {
          text('  ');
        }
        text(' ');
        if (s.action !== 4) {
          text(' ');
          if (s.action !== 10) {
            link("I'll help you", 'QuestRoom', () => {
              s.action = 10;
              s.sawmichy = true;
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.sawmichy === true) {
        link('Leave', 'Whitehaven', () => {
          s.disp_walton = 39;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 38) {
      text(' ');
      if (s.action5b !== true) {
        link("Who's that girl?", 'QuestRoom', () => {
          s.action = 1;
          s.action5b = true;
        });
      }
      text(' ');
      if (s.action5b === true) {
        text('  ');
        if (s.action !== 10) {
          link("I'll help you", 'QuestRoom', () => {
            s.action = 10;
            s.sawmichy = true;
          });
        }
        text(' ');
      }
      text(' ');
      if (s.sawmichy === true) {
        link('Leave', 'Whitehaven', () => {
          s.disp_walton = 39;
          s.break = true;
          s.music = 1;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 101) {
      text(' ');
      link('Attack!', 'CombatRoom', () => {
        s.combat = 56;
      });
      text(' ');
      link('Flee!', 'Whitehaven');
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 5) {
    text(' ');
    if (s.action === 1) {
      text(' ');
      link('No way!', 'QuestRoom', () => {
        s.action = 2;
      });
      text(' ');
      link('Here you go', 'QuestRoom', () => {
        s.action = 3;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      link('Fight!', 'CombatRoom', () => {
        s.combat = 57;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      link('Leave', 'West');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 6) {
    text(' ');
    if (s.action1 === true) {
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('Attempt theft', 'QuestRoom', () => {
          s.action = 2;
        });
        text(' ');
        if (s.charming !== 1 && s.charming !== 0) {
          link('Socialize', 'QuestRoom', () => {
            s.action = 6;
          });
        }
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        link('Leave', 'Whitehaven', () => {
          s.delivery2 = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        if (s.cash >= 50) {
          link('Bribe (-$50)', 'QuestRoom', () => {
            s.action = 5;
          });
        } else {
          html('<p class="usedpass">Bribe (-$50)</p>');
        }
        text(' ');
        link('Drop it and run', 'Whitehaven', () => {
          s.delivery2 = 3;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action2 === true) {
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('Persuade', 'QuestRoom', () => {
          s.action = 2;
        });
        text(' ');
        link('Leave', 'Whitehaven');
        text(' ');
      }
      text(' ');
      if (s.action === 2 && s.chance >= 1) {
        text(' ');
        link('Enter tunnels', 'QuestRoom', () => {
          s.action = 3;
          s.break = true;
          s.music = 7;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2 && s.chance <= 0) {
        text(' ');
        link('Leave', 'Whitehaven');
        text(' ');
      }
      text(' ');
      if (s.action === 3 || s.action === 4 || s.action === 5) {
        text('  ');
        if (s.action5 !== true) {
          link('Take mushrooms', 'QuestRoom', () => {
            s.action = 5;
            s.action5 = true;
          });
        } else {
          html('<p class="usedpass">Take mushrooms</p>');
        }
        text(' ');
        if (s.action5 === true) {
          text(' ');
          link('Leave', 'Whitehaven', () => {
            s.delivery2 = 4;
            s.break = true;
            s.music = 1;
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
  if (s.questgo === 7) {
    text(' ');
    if (s.action === 1) {
      text(' ');
      if (s.ownkey === true && s.event3 !== true) {
        text(' ');
        link('Enter front door', 'QuestRoom', () => {
          s.action = 2;
          s.break = true;
          s.music = 5;
          s.lock = true;
          s.thump = true;
        });
        text(' ');
      }
      text(' ');
      if (s.event1 === true && s.event3 !== true) {
        text(' ');
        link('Enter cellar', 'QuestRoom', () => {
          s.event3 = true;
          s.dooropen1 = true;
        });
        text(' ');
      }
      text(' ');
      if (s.event3 === true) {
        text(' ');
        if (s.ownkey !== true) {
          link('Search cellar', 'AdLoot', () => {
            s.looting = 2;
          });
        } else {
          html('<p class="usedpass">Search cellar</p>');
        }
        text(' ');
        link('Leave cellar', 'QuestRoom', () => {
          s.event3 = false;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      if (s.action1 !== true) {
        link('Search library', 'QuestRoom', () => {
          s.action1 = true;
        });
      } else {
        html('<p class="usedpass">Search library</p>');
      }
      text(' ');
      if (s.action2 !== true) {
        link('Search upper floor', 'QuestRoom', () => {
          s.action2 = true;
        });
      } else {
        html('<p class="usedpass">Search upper floor</p>');
      }
      text(' ');
      if (s.action3 !== true) {
        link('Search office', 'QuestRoom', () => {
          s.action3 = true;
        });
      } else {
        html('<p class="usedpass">Search office</p>');
      }
      text(' ');
      if (s.action3 === true) {
        text(' ');
        link('Enter trap door', 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      link('Continue', 'QuestRoom', () => {
        s.action = 4;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 4 || s.action === 6) {
      text(' ');
      link('Fight!', 'CombatRoom', () => {
        s.combat = 58;
      });
      text(' ');
    }
    text(' ');
    if (s.action === 5) {
      text(' ');
      link('Leave house', 'Crows');
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 8) {
    text(' ');
    if (s.quest_nic === 1) {
      text(' ');
      link("Enter Nicole's apartment", 'QuestRoom', () => {
        s.quest_nic = 2;
        s.dooropen1 = true;
      });
      text(' ');
      link('Exit', 'Crows');
      text(' ');
    }
    text(' ');
    if (s.quest_nic === 2) {
      text(' ');
      if (s.action1 !== true) {
        link('Are you doing alright?', 'QuestRoom', () => {
          s.action1 = true;
          s.quest_nic = 3;
        });
      } else {
        html('<p class="usedpass">Are you doing alright?</p>');
      }
      text(' ');
      if (s.action2 !== true) {
        link('What a dump!', 'QuestRoom', () => {
          s.action2 = true;
        });
      } else {
        html('<p class="usedpass">What a dump!</p>');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_nic === 3) {
      text(' ');
      link('What if I help?', 'QuestRoom', () => {
        s.quest_nic = 4;
      });
      text(' ');
    }
    text(' ');
    if (s.quest_nic === 4) {
      text(' ');
      link("You'll love my place", 'QuestRoom', () => {
        s.quest_nic = 5;
      });
      text(' ');
      link('Okay, but hardships await', 'QuestRoom', () => {
        s.quest_nic = 6;
      });
      text(' ');
      link("I don't wanna get involved", 'QuestRoom', () => {
        s.quest_nic = 10;
      });
      text(' ');
    }
    text(' ');
    if (s.quest_nic !== 7 && s.quest_nic !== 8 && s.quest_nic !== 9) {
      text(' ');
      if (s.quest_nic >= 5 || t.goout === true) {
        text(' ');
        link('Exit', 'Crows');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_nic === 9) {
      text(' ');
      if (s.action !== 1) {
        text(' ');
        if (t.okadd === true) {
          link('Talk to Nicole', 'QuestRoom', () => {
            s.action = 1;
          });
        } else {
          html('<p class="usedpass">Talk to nicole</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 1 && t.okadd === true) {
        text(' ');
        link('Add Nicole to household', 'QuestRoom', () => {
          s.action = 2;
        });
        text(' ');
      }
      text(' ');
      link('Leave', 'Crows');
      text(' ');
    }
    text(' ');
    if (t.leave === true) {
      text(' ');
      link('Leave', 'Crows');
      text(' ');
    }
    text('  ');
    if (s.quest_nic === 7) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        link('ask About Nicole BOULAY', 'QuestRoom', () => {
          s.action = 1;
        });
        text(' ');
        link('Leave', 'Docks');
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        if (s.cash >= 3200) {
          link("I'm here to pay her debt (-3200$)", 'QuestRoom', () => {
            s.action = 2;
          });
        } else {
          html('<p class="usedpass">I\'m here to pay her debt (-3200$)</p>');
        }
        text(' ');
        link("You'll leave her alone!", 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        link('Enlighten me', 'QuestRoom', () => {
          s.action = 4;
        });
        text(' ');
        link("I don't care", 'QuestRoom', () => {
          s.action = 5;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        link("I'll destroy you", 'QuestRoom', () => {
          s.action = 6;
        });
        text(' ');
        link('Do you know who I am?', 'QuestRoom', () => {
          s.action = 7;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 6 || s.action === 7) {
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          link('Fight!', 'CombatRoom', () => {
            s.combat = 59;
          });
          text(' ');
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          link('Remember me', 'QuestRoom', () => {
            s.action = 10;
          });
          text(' ');
          link('Leave', 'Docks', () => {
            s.quest_nic = 9;
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2 || s.action === 10 || s.action === 5 || s.action === 4) {
        text(' ');
        link('Leave', 'Docks', () => {
          s.quest_nic = 9;
        });
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 9) {
    text(' ');
    if (s.insideware !== true) {
      text(' ');
      if (s.action === 0 && t.fighttime !== true) {
        text(' ');
        if (s.action3b === true) {
          text(' ');
          link('Inspect door', 'QuestRoom', () => {
            s.action = 1;
          });
          text(' ');
          if (s.cykerguard >= 1) {
            link('Inspect guard', 'QuestRoom', () => {
              s.action = 2;
            });
          }
          text(' ');
          if (s.govent === true) {
            link('Enter through vent', 'QuestRoom', () => {
              s.action = 3;
            });
          }
          text(' ');
        } else {
          text(' ');
          link('Survey building', 'QuestRoom', () => {
            s.action3b = true;
          });
          text(' ');
          link('Leave', 'Watery');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('Use keypad', 'QuestRoom', () => {
          s.action = 11;
        });
        text(' ');
      }
      text(' ');
      if (t.fighttime === true || s.action === 2) {
        text(' ');
        link('Fight!', 'CombatRoom', () => {
          s.combat = 60;
        });
        text(' ');
      }
      text(' ');
      if (s.action !== 0 && t.fighttime !== true && s.open !== true) {
        text(' ');
        link('Back', 'QuestRoom', () => {
          s.action = 0;
        });
        text(' ');
      }
      text(' ');
      if (s.open === true) {
        text(' ');
        link('Enter', 'QuestRoom', () => {
          s.break = true;
          s.music = 7;
          s.action = 3;
          s.insideware = true;
        });
        text(' ');
      }
      text(' ');
      if (s.cykerguard === 0 && s.action !== 10 && s.action !== 1 && s.open !== true) {
        text(' ');
        link("Read guard's papers", 'QuestRoom', () => {
          s.action = 10;
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.insideware === true) {
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('Crawl through vent', 'QuestRoom', () => {
          s.action = 2;
          s.break = true;
          s.music = 7;
        });
        text(' ');
        link('Back', 'QuestRoom', () => {
          s.action = 0;
          s.insideware = false;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        link('Enter storage room', 'QuestRoom', () => {
          s.action = 6;
        });
        text(' ');
        if (s.tried <= 2 || s.tried === 99) {
          link('Enter small room', 'QuestRoom', () => {
            s.action = 7;
          });
        }
        text(' ');
        link('Enter office', 'QuestRoom', () => {
          s.action = 8;
        });
        text(' ');
        if (s.ownledger >= 1) {
          text(' ');
          action('Leave', () => {
            text(' ');
            goto('Watery');
            text(' ');
            s.disp_kym = 13;
            text(' ');
            s.break = true;
            text(' ');
            s.music = 2;
            text(' ');
            delete s.insideware;
            text(' ');
            delete s.cykerguard;
            text(' ');
            delete s.wentair;
            text(' ');
            delete s.govent;
            text(' ');
            delete s.tried;
            text(' ');
            delete s.lootedoffice;
            text(' ');
            delete s.tookledger;
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action >= 6) {
        text(' ');
        if (s.action === 6) {
          text(' ');
          if (s.lootedstore !== true) {
            link('Look for loot', 'AdLoot', () => {
              s.looting = 3;
              s.lootedstore = true;
            });
          }
          text(' ');
        }
        text(' ');
        if (s.action === 7) {
          text(' ');
          if (s.tried <= 2) {
            text(' ');
            link('Attempt lockpicking', 'QuestRoom', () => {
              s.event = 1;
              s.action10b = false;
            });
            text(' ');
          }
          text(' ');
          if (s.event === 99) {
            text(' ');
            link('Enter', 'QuestRoom', () => {
              s.event = 100;
            });
            text(' ');
          }
          text(' ');
          if (s.event === 100 && s.lootedsmall !== true) {
            text(' ');
            link('Take ammo', 'QuestRoom', () => {
              s.lootedsmall = true;
              s.a556 += 25;
              s.a306 += 40;
              s.a9mm += 40;
              s.showloot = true;
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 8) {
          text(' ');
          if (s.lootedoffice !== true) {
            link('Look for loot', 'AdLoot', () => {
              s.looting = 4;
              s.lootedoffice = true;
            });
          }
          text(' ');
        }
        text(' ');
        link('Back', 'QuestRoom', () => {
          s.action = 4;
        });
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 10) {
    text(' ');
    if (s.disp_kym === 13) {
      text(' ');
      if (s.action === 0) {
        link('Hand over ledger', 'QuestRoom', () => {
          s.action = 1;
        });
      }
      text(' ');
      if (s.action === 1) {
        link('Wait for Mr. Derwin', 'QuestRoom', () => {
          s.action = 2;
        });
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        link('Count me in!', 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
        link("I'm out...", 'QuestRoom', () => {
          s.action = 4;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3 && s.event7b !== true) {
        text(' ');
        link('Continue', 'QuestRoom', () => {
          s.event7b = true;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        link("No wait, I'm in!", 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
        link('Terminate quest line (Kymanto)', 'QuestRoom', () => {
          s.action = 6;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3 && s.event7b === true) {
        text(' ');
        link('Leave', 'Hamilton', () => {
          s.disp_kym = 14;
          s.break = true;
          s.music = 1;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 6) {
        text(' ');
        link('Leave', 'Hamilton', () => {
          s.disp_kym = -1;
          s.break = true;
          s.music = 1;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 15) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        link("I'm sorry...", 'QuestRoom', () => {
          s.action = 1;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('View outcome', 'QuestRoom', () => {
          s.action = 2;
          s.debref = true;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        link('Continue', 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        link('Leave', 'Hamilton', () => {
          s.break = true;
          s.music = 1;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 16 || s.disp_kym === 17) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        link('Debrief', 'QuestRoom', () => {
          s.action = 1;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('View outcome', 'QuestRoom', () => {
          s.action = 2;
          s.debref = true;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        link('Continue', 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        link('Leave', 'Hamilton', () => {
          s.break = true;
          s.music = 1;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 11) {
    text(' ');
    if (s.disp_nika === 7) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        link('Knock on door', 'QuestRoom', () => {
          s.action = 1;
          s.knock = true;
        });
        text(' ');
        link('Leave', 'Docks');
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('Nikolai sent me', 'QuestRoom', () => {
          s.action = 2;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        link('Tell the whole story', 'QuestRoom', () => {
          s.action = 3;
        });
        text(' ');
        link('Ask discreetly', 'QuestRoom', () => {
          s.action = 4;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3 || s.action === 4) {
        text(' ');
        link('What are my options?', 'QuestRoom', () => {
          s.action = 5;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 5) {
        text(' ');
        link('Okay, thanks', 'QuestRoom', () => {
          s.action = 6;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 6) {
        text(' ');
        link('Leave', 'Docks', () => {
          s.disp_nika = 8;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_nika === 8) {
      text(' ');
      if (s.action1 === true) {
        text(' ');
        link('Enter tower', 'QuestRoom', () => {
          s.action3 = true;
          s.action1 = false;
          s.action = 0;
          s.event5 = false;
          s.event6 = false;
          s.music = 5;
          s.break = true;
          s.dooropen2 = true;
        });
        text(' ');
      }
      text(' ');
      if (s.action2 === true) {
        text(' ');
        if (s.action === 0) {
          text(' ');
          if (s.tunnelhealth >= 1) {
            text(' ');
            link('Use force!', 'QuestRoom', () => {
              s.event1 = true;
            });
            text(' ');
            link('Leave', 'Docks');
            text(' ');
          }
          text(' ');
          if (s.tunnelhealth <= 0) {
            text(' ');
            link('Enter tunnel', 'QuestRoom', () => {
              s.action = 1;
              s.music = 6;
              s.break = true;
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 1) {
          html('<p class="usedpass">Stealth mode</p>');
          if (s.event2 !== true) {
            link('Investigate room', 'QuestRoom', () => {
              s.event2 = true;
            });
          } else {
            html('<p class="usedpass">Investigate room</p>');
          }
          text(' ');
          if (s.action10 !== true && s.event2 === true) {
            link('Take stuff', 'QuestRoom', () => {
              s.action10 = true;
            });
          }
          text(' ');
          link('Continue', 'QuestRoom', () => {
            s.action = 2;
          });
          text(' ');
        }
        text(' ');
        if (s.action === 2) {
          text(' ');
          if (s.event3b !== true) {
            link('Hold and listen', 'QuestRoom', () => {
              s.event3 = true;
            });
          } else {
            html('<p class="usedpass">Hold and listen</p>');
          }
          text(' ');
          link('Open manhole', 'QuestRoom', () => {
            s.action3 = true;
            s.action2 = false;
            s.action = 0;
            s.break = true;
            s.music = 5;
            s.manhole = true;
          });
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.action3 === true) {
        text(' ');
        if (s.event5 !== true) {
          link('Search first floor', 'AdLoot', () => {
            s.action = 1;
            s.event5 = true;
            s.looting = 5;
          });
        } else {
          html('<p class="usedpass">Search first floor</p>');
        }
        text(' ');
        if (s.event6 !== true) {
          link('Search second floor', 'AdLoot', () => {
            s.action = 2;
            s.event6 = true;
            s.looting = 6;
          });
        } else {
          html('<p class="usedpass">Search second floor</p>');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.disp_nika === 9) {
      text(' ');
      if (s.event5 !== true) {
        link('Search first floor', 'AdLoot', () => {
          s.action = 1;
          s.event5 = true;
          s.looting = 5;
        });
      } else {
        html('<p class="usedpass">Search first floor</p>');
      }
      text(' ');
      link('Leave building', 'Docks', () => {
        s.break = true;
        s.music = 1;
        s.weatherroll = 2;
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 12) {
    text(' ');
    if (s.knowmurder !== 2 && s.knowmurder !== 3) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        link('I have your book', 'QuestRoom', () => {
          s.action = 1;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        if (s.knowmurder >= 1) {
          text(' ');
          link("I know you're a murderer!", 'QuestRoom', () => {
            s.action = 2;
            s.knowmurder = 2;
          });
          text(' ');
        }
        text(' ');
        link('Thanks. Good bye!', 'Crows', () => {
          s.wateryspec4 = 99;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.knowmurder === 2 && s.action !== 3) {
      text(' ');
      link('Understandable', 'QuestRoom', () => {
        s.action = 3;
      });
      text(' ');
      link('Extort', 'BusinessEngine', () => {
        s.invest = 4;
        s.action = 0;
      });
      text(' ');
      link('Leave', 'Crows');
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      link('Leave', 'Crows', () => {
        s.wateryspec4 = 99;
      });
      text(' ');
    }
    text(' ');
    if (s.knowmurder === 3) {
      text(' ');
      if (s.wateryspec4 !== 99) {
        link('End extortion', 'QuestRoom', () => {
          s.wateryspec4 = 99;
        });
      }
      text(' ');
      link('Leave', 'Crows');
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 13) {
    text(' ');
    if (s.action !== 5) {
      text(' ');
      if (s.action !== 9) {
        text(' ');
        if (s.action !== 4) {
          text(' ');
          if (s.ver >= 10830) {
            html('<p class="usedpass">Cum</p>');
            link('Return', 'RoamAdd', () => {
              s.descroll = 4;
            });
            text(' ');
          } else {
            text(' ');
            if (s.action !== 1) {
              link('Upgrade room', 'QuestRoom', () => {
                s.action = 1;
              });
            } else {
              html('<p class="usedpass">Upgrade room</p>');
            }
            text(' ');
            if (s.action !== 3) {
              text(' ');
              if (s.action !== 2) {
                link('are you okay?', 'QuestRoom', () => {
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">are you okay?</p>');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.action === 3) {
            text(' ');
            if (s.hascummed !== true && s.nomichsex !== true) {
              link('Demand sex', 'QuestRoom', () => {
                s.action = 4;
                s.event = 1;
              });
            } else {
              html('<p class="usedpass">Demand sex</p>');
            }
            text(' ');
            if (s.hascummed !== true && s.nomichsex !== true) {
              link('Suggest sex', 'QuestRoom', () => {
                s.action = 4;
                s.event = 2;
              });
            } else {
              html('<p class="usedpass">Suggest sex</p>');
            }
            text(' ');
          }
          text(' ');
          if (s.avatars <= 1) {
            t.okadd = true;
          }
          text(' ');
          if (s.ownannex >= 1 && s.apavatars <= 3) {
            t.okadd = true;
          }
          text(' ');
          if (s.ver >= 10830) {
            text(' ');
          } else {
            text(' ');
            if (t.okadd === true) {
              link('Add to household', 'QuestRoom', () => {
                s.action = 9;
              });
            } else {
              html('<p class="usedpass">Add to household</p>');
            }
            text(' ');
            link('Leave', 'West');
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.nomichsex !== true) {
            text(' ');
            link('Continue', 'QuestRoom', () => {
              s.action = 5;
            });
            text(' ');
          } else {
            text(' ');
            link('Never mind', 'QuestRoom', () => {
              s.action = 0;
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        link('Leave', 'West');
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      link('Cum', 'QuestRoom', () => {
        s.action = 6;
        s.femaleorg1 = true;
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 14) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      link('What about that waitress?', 'QuestRoom', () => {
        s.adpos = 1;
        s.adpos2 = 1;
      });
      text(' ');
      link('Make no comments and continue', 'QuestRoom', () => {
        s.adpos = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 1) {
        link("I've seen her at Furry's", 'QuestRoom', () => {
          s.adpos2 = 2;
        });
      } else {
        html('<p class="usedpass">I\'ve seen her at Furry\'s</p>');
      }
      text(' ');
      link('Continue', 'QuestRoom', () => {
        s.adpos = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      link("How come you're so perfect?", 'QuestRoom', () => {
        s.adpos = 3;
        s.adpos3 = 1;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3 || s.adpos === 2) {
      text(' ');
      if (s.adpos3 === 1) {
        text(' ');
        link("I'm interested", 'QuestRoom', () => {
          s.adpos3 = 2;
        });
        text(' ');
        link("Nah, I'm fine", 'QuestRoom', () => {
          s.adpos3 = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.adpos3 !== 1) {
        link('End session', 'Academy', () => {
          s.wolf2first = true;
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 15 && s.oldone2 <= 8) {
    text(' ');
    if (s.adpos === 0 && t.helpy !== true) {
      text(' ');
      link('continue', 'QuestRoom', () => {
        s.adpos = 1;
        s.inside = true;
      });
      text(' ');
    }
    text(' ');
    if (t.helpy === true && t.nohelp !== true) {
      text(' ');
      link("Okay, I'll help", 'QuestRoom', () => {
        s.adpos = 3;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      link("Okay, I'll help", 'QuestRoom', () => {
        s.adpos = 3;
      });
      text(' ');
      link('Not right now', 'QuestRoom', () => {
        s.adpos = 99;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      link("It's fine", 'QuestRoom', () => {
        s.adpos = 5;
      });
      text(' ');
      link('Maybe other ways to pay?', 'QuestRoom', () => {
        s.adpos = 6;
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.oldone2 >= 9 && s.questgo === 15) {
    text('  ');
    if (s.oldone2 === 9) {
      text(' ');
      if (s.adpos === 0) {
        link("He's dead", 'QuestRoom', () => {
          s.adpos = 1;
        });
      }
      text(' ');
      if (s.adpos === 1) {
        link('Can I help in any way?', 'QuestRoom', () => {
          s.adpos = 2;
          s.adpos2 = 0;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.oldone2 === 10 && s.wintonsex >= 1 && t.stoppy !== true) {
      text(' ');
      if (s.adpos2 === 0 && s.hascummed !== true) {
        link('Initiate sex', 'QuestRoom', () => {
          s.adpos2 = 1;
        });
      }
      text(' ');
      if (s.adpos2 === 1 && t.mercready === true) {
        link('Fuck miss Winton', 'QuestRoom', () => {
          s.adpos2 = 2;
        });
      }
      text(' ');
      if (s.adpos2 === 2) {
        link('Cum!', 'QuestRoom', () => {
          s.adpos2 = 3;
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 16) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      link('Enter house', 'QuestRoom', () => {
        s.adpos = 1;
        s.music = 14;
        s.break = true;
      });
      text(' ');
    }
    text(' ');
    if (s.oldone2 >= 5 && s.adpos === 1) {
      s.adpos = 2;
    }
    text(' ');
    if (s.oldone2 === 4 && s.adpos === 1) {
      text(' ');
      link('Explore bottom floor', 'QuestRoom', () => {
        s.adpos = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.oldone2 >= 5 && s.adpos >= 2 && s.action11 !== true && s.adpos2 === 0) {
      text('  ');
      if (s.adpos !== 4) {
        link('Search library', 'QuestRoom', () => {
          s.adpos = 4;
        });
      } else {
        html('<p class="usedpass">search library</p>');
      }
      text(' ');
      if (s.adpos !== 5) {
        link('Search great hall', 'QuestRoom', () => {
          s.adpos = 5;
        });
      } else {
        html('<p class="usedpass">search great hall</p>');
      }
      text(' ');
      if (s.adpos !== 6) {
        link('Search office', 'QuestRoom', () => {
          s.adpos = 6;
          s.action15 = true;
        });
      } else {
        html('<p class="usedpass">search office</p>');
      }
      text(' ');
      if (s.action15 === true) {
        text(' ');
        link('Inspect door', 'QuestRoom', () => {
          s.adpos2 = 1;
          s.adpos = 99;
        });
        text(' ');
      }
      text(' ');
      link('Go upstairs', 'QuestRoom', () => {
        s.action11 = true;
        s.action10 = true;
        s.adpos = 2;
        s.softstair = true;
      });
      text(' ');
    }
    text(' ');
    if (s.action11 === true && s.adpos3 <= 0) {
      text('  ');
      if (s.adpos !== 7 && s.oldone2 <= 6) {
        link('Search laboratory', 'QuestRoom', () => {
          s.adpos = 7;
          s.oldone2 = 7;
        });
      } else {
        html('<p class="usedpass">search laboratory</p>');
      }
      text(' ');
      if (s.oldone2 === 7) {
        text(' ');
        if (s.adpos !== 8) {
          link('Inspect fireplace', 'QuestRoom', () => {
            s.adpos = 8;
            s.oldone2 = 8;
          });
        } else {
          html('<p class="usedpass">search fireplace</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.oldone2 === 8 && s.adpos === 8) {
        text(' ');
        if (s.adpos !== 9) {
          link('Pull bag', 'QuestRoom', () => {
            s.adpos = 9;
            s.adpos3 = 1;
          });
        } else {
          html('<p class="usedpass">Pull</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.oldone2 !== 8) {
        text(' ');
        link('Bottom floor', 'QuestRoom', () => {
          s.action11 = false;
          s.action9 = true;
          s.adpos = 2;
          s.softstair = true;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos3 >= 1) {
      text('  ');
      if (s.oldone2 <= 8) {
        link('Search corpse (?)', 'QuestRoom', () => {
          s.adpos3 = 2;
          s.oldone2 = 9;
        });
      } else {
        html('<p class="usedpass">search corpse</p>');
      }
      text(' ');
      if (s.oldone2 === 9) {
        link('Back', 'QuestRoom', () => {
          s.action11 = true;
          s.adpos3 = 0;
          s.adpos = 7;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1 || s.adpos2 === 2) {
      text('  ');
      if (s.adpos2 !== 2 && s.open !== true) {
        link('Use keypad', 'QuestRoom', () => {
          s.adpos2 = 2;
        });
      }
      text(' ');
      if (s.open !== true) {
        if (s.complevel >= 1) {
          link('Attempt hacking', 'HackEngine', () => {
            s.termlevel = 3;
            s.hacking = 0;
            s.string1b = 2;
            s.string2b = 3;
            s.string3b = 0;
            s.string4b = 6;
          });
        }
      }
      text(' ');
      if (s.open === true) {
        link('Enter', 'QuestRoom', () => {
          s.adpos2 = 3;
        });
      }
      text(' ');
      link('Back', 'QuestRoom', () => {
        s.adpos2 = 0;
        s.action8 = true;
        s.adpos = 6;
        s.action15 = false;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 3 && s.oldone3 === undefined) {
      text(' ');
      link('Take loot', 'AdLoot', () => {
        s.looting = 13;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 3 && s.oldone3 >= 1) {
      text(' ');
      link('Return', 'QuestRoom', () => {
        s.adpos = 6;
        s.adpos2 = 0;
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 17) {
    text(' ');
    if (s.adpos !== 1) {
      link('Read plaque', 'QuestRoom', () => {
        s.adpos = 1;
      });
    } else {
      html('<p class="usedpass">Read plaque</p>');
    }
    text(' ');
    if (s.isloot !== true) {
      link('Take loot', 'AdLoot', () => {
        s.looting = 12;
        s.isloot = true;
      });
    } else {
      html('<p class="usedpass">Take loot</p>');
    }
    text(' ');
    link('Return', 'Maps');
    text(' ');
  }
  text(' ');
  if (s.questgo === 18) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.open !== true) {
        text(' ');
        if (s.adpos2 !== 1 && s.action5 !== true) {
          link('Knock on door', 'QuestRoom', () => {
            s.adpos2 = 1;
            s.action5 = true;
          });
        } else {
          html('<p class="usedpass">Knock on door</p>');
        }
        text(' ');
        if (s.adpos2 !== 2 && s.action6 !== true) {
          link('Survey building', 'QuestRoom', () => {
            s.adpos2 = 2;
            s.action6 = true;
          });
        } else {
          html('<p class="usedpass">Survey building</p>');
        }
        text(' ');
        if (s.action5 === true && s.open !== true) {
          link('Attempt lockpicking', 'QuestRoom', () => {
            s.adpos2 = 3;
          });
        }
        text(' ');
      }
      text(' ');
      if (s.action5 === true && s.open === true) {
        link('Enter house', 'QuestRoom', () => {
          s.adpos = 1;
          s.dooropen1 = true;
          s.music = 5;
          s.break = true;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text('  ');
      if (s.adpos !== 2) {
        link('Search workroom', 'QuestRoom', () => {
          s.adpos = 2;
        });
      } else {
        html('<p class="usedpass">Search workroom</p>');
      }
      text(' ');
      link('Enter cellar', 'QuestRoom', () => {
        s.adpos = 3;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text('  ');
      if (s.action1 !== true && s.oldone3 !== 5) {
        link('Read papers', 'QuestRoom', () => {
          s.action1 = true;
        });
      } else {
        html('<p class="usedpass">read papers</p>');
      }
      text(' ');
      link('Back', 'QuestRoom', () => {
        s.adpos = 1;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3 || s.adpos === 4) {
      text('  ');
      if (s.adpos === 3) {
        text(' ');
        if (s.prowkill !== true) {
          link('Look into opening', 'QuestRoom', () => {
            s.adpos = 4;
          });
        }
        text(' ');
      } else {
        text(' ');
        if (s.action9 !== true && s.prowkill !== true) {
          link('Open door', 'CombatRoom', () => {
            s.combat = 113;
          });
        }
        text(' ');
        s.adpos = 3;
        text(' ');
      }
      text(' ');
      link('Back', 'QuestRoom', () => {
        s.adpos = 1;
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 19) {
    text(' ');
    if (s.masterlove >= 75) {
      t.ok = true;
    }
    text(' ');
    if (s.willpower <= 4) {
      t.ok = true;
    }
    text(' ');
    if (s.cash >= 500 && t.ok === true) {
      t.ok = true;
    } else {
      t.ok = false;
    }
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (t.quest !== true) {
        text(' ');
        link('Loving', 'QuestRoom', () => {
          s.adpos = 1;
        });
        text(' ');
        link('Manipulative', 'QuestRoom', () => {
          s.adpos = 2;
        });
        text(' ');
      }
      text(' ');
      link('Cancel', 'Interact');
      text(' ');
    }
    text(' ');
    if (s.adpos >= 1 && s.adpos <= 2) {
      text(' ');
      if (t.nomar !== true) {
        text(' ');
        link('continue', 'QuestRoom', () => {
          s.adpos = 3;
          s.adpos2 = 0;
        });
        text(' ');
      } else {
        text(' ');
        link('Cancel', 'Interact');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3 && s.adpos2 === 0) {
      text(' ');
      if (s.cash >= 500) {
        link('Cheap ($500)', 'QuestRoom', () => {
          s.adpos2 = 1;
        });
      }
      text(' ');
      if (s.cash >= 2500) {
        link('Ordinary ($2500)', 'QuestRoom', () => {
          s.adpos2 = 2;
        });
      } else {
        html('<p class="usedpass">Irdinary ($2500)</p>');
      }
      text(' ');
      if (s.cash >= 7000) {
        link('Luxurious ($7000)', 'QuestRoom', () => {
          s.adpos2 = 3;
        });
      } else {
        html('<p class="usedpass">Luxurious ($7000)</p>');
      }
      text(' ');
      if (s.cash >= 25000) {
        link('Epic ($25000)', 'QuestRoom', () => {
          s.adpos2 = 4;
        });
      } else {
        html('<p class="usedpass">Epic ($25000)</p>');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 >= 1) {
      text(' ');
      link('Start ceremony', 'QuestRoom', () => {
        s.adpos = 4;
        s.adpos2 = 0;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      link('Start festivities', 'QuestRoom', () => {
        s.adpos = 5;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      link('Continue', 'QuestRoom', () => {
        s.adpos = 6;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      link('REturn', 'Home');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 20) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.childnr >= 1) {
        text(' ');
        if (t.onlyboy === true) {
          link("It's a boy!", 'QuestRoom', () => {
            s.adpos = 1;
          });
        }
        text(' ');
        if (t.onlygirl === true) {
          link("It's a baby girl!", 'QuestRoom', () => {
            s.adpos = 2;
          });
        }
        text(' ');
      } else {
        text(' ');
        link("It's a boy!", 'QuestRoom', () => {
          s.adpos = 1;
        });
        text(' ');
        link("It's a baby girl!", 'QuestRoom', () => {
          s.adpos = 2;
        });
        text(' ');
        link('Let the Moons decide', 'QuestRoom', () => {
          s.adpos = 3;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos >= 1 && s.adpos <= 3) {
      text(' ');
      link('Continue', 'QuestRoom', () => {
        s.adpos = 4;
        s.inputname = true;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos >= 5) {
      text(' ');
      link('Return', 'Home');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 21) {
    text(' ');
    if (s.quest_lovi === 2) {
      text('  ');
      if (s.adpos <= 0 || s.adpos >= 3) {
        text(' ');
        link('Continue', 'QuestRoom', () => {
          s.quest_lovi = 3;
          s.adpos = 0;
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 0) {
        link('So Mr. Robert actually brought you back here?', 'QuestRoom', () => {
          s.adpos = 1;
        });
      }
      text(' ');
      if (s.adpos === 1) {
        link('How did you manage losing your family?', 'QuestRoom', () => {
          s.adpos = 2;
        });
      }
      text(' ');
      if (s.adpos === 2) {
        link("Well, now you're here!", 'QuestRoom', () => {
          s.adpos = 3;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 3) {
      text(' ');
      link('Ignore and continue', 'QuestRoom', () => {
        s.quest_lovi = 5;
      });
      text(' ');
      link('Attack punks!', 'CombatRoom', () => {
        s.combat = 125;
        s.quest_lovi = 4;
      });
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 4) {
      text(' ');
      if (s.lovfight === 1) {
        text(' ');
        if (s.adpos === 0) {
          text(' ');
          if (s.cash >= 200) {
            link('Give cash ($200) and respond kindly', 'QuestRoom', () => {
              s.adpos = 1;
            });
          } else {
            html('<p class="usedpass">Give cash ($200) and respond kindly</p>');
          }
          text(' ');
          link('Respond kindly', 'QuestRoom', () => {
            s.adpos = 2;
          });
          text(' ');
          link('Brag', 'QuestRoom', () => {
            s.adpos = 3;
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        link('Continue', 'QuestRoom', () => {
          s.quest_lovi = 5;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 5) {
      text(' ');
      link('Enter door', 'QuestRoom', () => {
        s.quest_lovi = 6;
        s.adpos = 0;
        s.adpos2 = 0;
      });
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 6) {
      text(' ');
      if (s.adpos === 0) {
        link('Investigate living room', 'QuestRoom', () => {
          s.adpos = 1;
        });
      } else {
        html('<p class="usedpass">Investigate living room</p>');
      }
      text(' ');
      if (s.adpos2 === 0) {
        link('Investigate bedroom', 'QuestRoom', () => {
          s.adpos2 = 1;
        });
      } else {
        html('<p class="usedpass">Investigate bedroom</p>');
      }
      text(' ');
      if (s.adpos2 === 2) {
        link('Take bedroom loot', 'QuestRoom', () => {
          s.adpos2 = 3;
        });
      }
      text(' ');
      if (s.adpos === 2 && s.action12 !== true) {
        link('Look at picture labeled "Sweet 16"', 'QuestRoom', () => {
          s.adpos = 3;
        });
      }
      text(' ');
      if (s.adpos >= 3 && s.adpos2 >= 3) {
        text(' ');
        link('Check on Lovisa', 'QuestRoom', () => {
          s.quest_lovi = 7;
          s.adpos = 0;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 7) {
      text(' ');
      if (s.adpos === 0) {
        link('Investigate door', 'QuestRoom', () => {
          s.adpos = 1;
        });
      }
      text(' ');
      if (s.adpos === 1) {
        link('Use keypad', 'QuestRoom', () => {
          s.adpos = 2;
        });
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        if (s.open !== true) {
          if (s.complevel >= 1) {
            link('Attempt hacking', 'HackEngine', () => {
              s.termlevel = 2;
              s.hacking = 0;
              s.string1b = 8;
              s.string2b = 8;
              s.string3b = 1;
              s.string4b = 2;
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos >= 1 && s.open !== true) {
        link('Return to living room', 'QuestRoom', () => {
          s.quest_lovi = 8;
          s.adpos = 0;
          s.adpos2 = 0;
        });
      }
      text(' ');
      if (s.open === true) {
        link('Enter chamber', 'QuestRoom', () => {
          s.quest_lovi = 9;
          s.adpos = 0;
          s.adpos2 = 0;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 8) {
      text(' ');
      if (s.adpos === 0) {
        link('Investigate door', 'QuestRoom', () => {
          s.adpos = 1;
          s.quest_lovi = 7;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 9) {
      text(' ');
      if (s.adpos === 0) {
        link('Investigate chamber', 'QuestRoom', () => {
          s.adpos = 1;
        });
      } else {
        html('<p class="usedpass">Investigate chamber</p>');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        if (s.adpos2 === 0) {
          link('Take loot', 'QuestRoom', () => {
            s.adpos2 = 1;
            s.event = 0;
          });
        } else {
          html('<p class="usedpass">Take loot</p>');
        }
        text(' ');
        link('Enter passage', 'QuestRoom', () => {
          s.quest_lovi = 10;
          s.adpos = 0;
          s.adpos2 = 0;
          s.event = 0;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 10) {
      text(' ');
      if (s.adpos === 0) {
        link('Walk through corridor', 'QuestRoom', () => {
          s.adpos = 1;
        });
      } else {
        html('<p class="usedpass">Walk through corridor</p>');
      }
      text(' ');
      if (s.adpos === 1) {
        link('Open door', 'QuestRoom', () => {
          s.quest_lovi = 11;
          s.adpos = 0;
          s.adpos2 = 0;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 11) {
      text(' ');
      link('Hail squatters', 'QuestRoom', () => {
        s.quest_lovi = 12;
      });
      text(' ');
      link('Attack squatters', 'CombatRoom', () => {
        s.combat = 126;
      });
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 12) {
      text(' ');
      if (s.adpos === 0 && s.adpos2 === 0) {
        link('What are you doing here?', 'QuestRoom', () => {
          s.adpos = 1;
        });
      } else {
        html('<p class="usedpass">What are you doing here?</p>');
      }
      text(' ');
      if (s.adpos2 === 0) {
        link('Who are you?', 'QuestRoom', () => {
          s.adpos2 = 1;
        });
      } else {
        html('<p class="usedpass">Who are you?</p>');
      }
      text(' ');
      if (s.adpos2 === 1) {
        if (s.adpos3 !== 1) {
          link('You know Mr. Robert?', 'QuestRoom', () => {
            s.adpos3 = 1;
            s.adpos = 1;
          });
        } else {
          html('<p class="usedpass">You know MR. Roert?</p>');
        }
      }
      text(' ');
      if (s.adpos2 === 1 && s.adpos === 1 && s.adpos3 === 1) {
        link("Don't mind if we look around?", 'QuestRoom', () => {
          s.quest_lovi = 13;
          s.adpos = 0;
          s.adpos2 = 0;
          s.event = 0;
          s.action4 = true;
          s.adpos3 = 0;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 13) {
      text(' ');
      if (s.adpos === 0) {
        link('Investigate statues', 'QuestRoom', () => {
          s.adpos = 1;
          s.adpos3 = 0;
        });
      } else {
        html('<p class="usedpass">Investigate statues</p>');
      }
      text(' ');
      if (s.adpos >= 1) {
        if (s.adpos === 1) {
          link('Take a Closer look', 'QuestRoom', () => {
            s.adpos = 2;
          });
        } else {
          html('<p class="usedpass">Take a Closer look</p>');
        }
      }
      text(' ');
      if (s.adpos >= 1) {
        text(' ');
        if (s.adpos3 === 0) {
          text(' ');
          link('Talk to Lovisa', 'QuestRoom', () => {
            s.adpos3 = 1;
            s.adpos = 1;
          });
          text(' ');
        } else {
          html('<p class="usedpass">Talk to Lovisa</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos4 === undefined && s.action14 === true) {
        link('Take statues', 'QuestRoom', () => {
          s.adpos4 = 1;
        });
      }
      text(' ');
      if (s.adpos2 === 0) {
        link('Take loot', 'QuestRoom', () => {
          s.adpos2 = 1;
        });
      }
      text(' ');
      if (s.adpos3 === 1) {
        link('Leave', 'QuestRoom', () => {
          s.quest_lovi = 14;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 14) {
      text(' ');
      if (s.talk1 !== true && s.talk2 !== true) {
        text(' ');
        link('You got an admirer', 'QuestRoom', () => {
          s.talk2 = true;
        });
        text(' ');
        link('This is so fucked-up!', 'QuestRoom', () => {
          s.talk1 = true;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 22) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      link('Enter catacombs', 'QuestRoom', () => {
        s.adpos = 1;
        s.pic = 2;
        s.music = 15;
        s.break = true;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 0 && s.enstart === 4) {
        link('Take loot', 'QuestRoom', () => {
          s.adpos2 = 1;
          s.enstart = 5;
        });
      }
      text(' ');
      link('Use keypad', 'QuestRoom', () => {
        s.pic = 99;
        s.adpos = 2;
      });
      text(' ');
      if (s.open !== true) {
        if (s.complevel >= 1) {
          link('Attempt hacking', 'HackEngine', () => {
            s.termlevel = 4;
            s.hacking = 0;
            s.string1b = 1;
            s.string2b = 7;
            s.string3b = 7;
            s.string4b = 6;
          });
        }
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.open === true) {
        link('Enter cellar', 'QuestRoom', () => {
          s.adpos = 3;
          s.pic = 3;
          s.dooropen2 = true;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      t.lastroom = true;
      text(' ');
      if (s.action2 !== true) {
        link('Take loot', 'QuestRoom', () => {
          s.action2 = true;
        });
      } else {
        html('<p class="usedpass">Take loot</p>');
      }
      text(' ');
      if (s.action3 !== true) {
        link('Take gold', 'QuestRoom', () => {
          s.action3 = true;
        });
      } else {
        html('<p class="usedpass">Take gold</p>');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 23) {
    text(' ');
    if (s.adpos === 0 || s.adpos2 === 0 || s.adpos3 === 0) {
      text(' ');
      if (s.adpos !== 1) {
        link('Do you have any idea where he is?', 'QuestRoom', () => {
          s.adpos = 1;
        });
      } else {
        html('<p class="usedpass">Do you know where he is?</p>');
      }
      text(' ');
      if (s.adpos2 !== 1) {
        link('Did he have any strange visitors?', 'QuestRoom', () => {
          s.adpos2 = 1;
        });
      } else {
        html('<p class="usedpass">Did he have any strange visitors?</p>');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        if (s.adpos3 !== 1) {
          link('What about the orphanage?', 'QuestRoom', () => {
            s.adpos3 = 1;
          });
        } else {
          html('<p class="usedpass">What about the orphanage?</p>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 === 1 && s.adpos3 === 1 && s.action8 !== true) {
      text(' ');
      link('Dismiss (kind)', 'QuestRoom', () => {
        s.action8 = true;
        s.event = 1;
      });
      text(' ');
      link('Dismiss (dominant)', 'QuestRoom', () => {
        s.action8 = true;
        s.event = 2;
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 24) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      link('Present yourself', 'QuestRoom', () => {
        s.adpos = 1;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 !== 1) {
        link('Ask about slaves', 'QuestRoom', () => {
          s.adpos2 = 1;
        });
      } else {
        html('<p class="usedpass">Ask about slaves</p>');
      }
      text(' ');
      link('Continue', 'QuestRoom', () => {
        s.adpos = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      link('Go on', 'QuestRoom', () => {
        s.adpos = 3;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      link('Sounds good!', 'QuestRoom', () => {
        s.adpos = 4;
      });
      text(' ');
      link("I think I'll pass", 'QuestRoom', () => {
        s.adpos = 5;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      link('Sure!', 'QuestRoom', () => {
        s.adpos = 6;
      });
      text(' ');
      link('No blowjob', 'QuestRoom', () => {
        s.adpos = 7;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      link('Cum!', 'QuestRoom', () => {
        s.adpos = 8;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 8 || s.adpos === 5 || s.adpos === 7) {
      text(' ');
      link('Leave', 'Swamps', () => {
        s.wopos = 55;
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 25 || s.questgo === 26) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      link('Continue', 'QuestRoom', () => {
        s.adpos = 1;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      link('Alright!', 'QuestRoom', () => {
        s.adpos = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html('<p class="usedpass">Alright!</p>');
      link('Leave', 'Swamps', () => {
        s.wopos = 55;
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 27) {
    text(' ');
    if (s.adpos === 0) {
      link('Open door', 'QuestRoom', () => {
        s.adpos = 1;
      });
    }
    text(' ');
    if (s.adpos === 1) {
      html('<p class="usedpass">Open door</p>');
      link('Fuck!', 'Swamps', () => {
        s.wopos = 55;
        s.break = true;
        s.music = 1;
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 28) {
    text(' ');
    if (s.adpos === 0) {
      link('Continue', 'QuestRoom', () => {
        s.adpos = 1;
      });
    }
    text(' ');
    if (s.adpos === 1) {
      link('Take baton', 'QuestRoom', () => {
        s.adpos = 2;
      });
    }
    text(' ');
    if (s.adpos === 2) {
      link('Follow Major Valkess', 'QuestRoom', () => {
        s.adpos = 3;
        s.break = true;
        s.music = 14;
      });
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      link('Yes!', 'QuestRoom', () => {
        s.adpos = 4;
      });
      text(' ');
      link('No thanks', 'QuestRoom', () => {
        s.adpos = 6;
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html('<p class="usedpass">Yes!</p>');
      link('End!', 'QuestRoom', () => {
        s.adpos = 5;
      });
      text(' ');
    }
    text(' ');
  }
}
