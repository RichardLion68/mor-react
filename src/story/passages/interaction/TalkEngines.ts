// Migrated from Twine passage "TalkEngines".
import { html, include, link, s, t, text } from '../../api';

export const meta = { name: 'TalkEngines', tags: [] };

export default function p_TalkEngines() {
  include('GirlCheck');
  text(' ');
  if (s.wopos === 21) {
    text('  ');
    if (s.mq === 0) {
      text(' ');
      link('Yes, I am!', 'Kymanto', () => {
        s.mq = 1;
        s.br1talk = 1;
        s.derpic = true;
      });
      text(' ');
      link('Who wants to know?', 'Kymanto', () => {
        s.mq = 1;
        s.br1talk = 2;
        s.event2b = true;
        s.derpic = true;
      });
      text(' ');
    }
    text(' ');
    if (s.mq === 1) {
      text(' ');
      link('Yeah, what about work?', 'Kymanto', () => {
        s.mq = 2;
        s.br1talk = 1;
      });
      text(' ');
      if (s.event1b === false) {
        link("I heard you're losing", 'Kymanto', () => {
          s.br1talk = 3;
          s.event1b = true;
        });
      } else {
        html('<p class="usedpass">I heard you\'re losing</p>');
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 2 && s.br2talk === 0) {
      text(' ');
      link("Alright, I'll do it", 'Kymanto', () => {
        s.br2talk = 1;
        s.mq = 3;
      });
      text(' ');
      link("We'll see when I have time", 'Kymanto', () => {
        s.br2talk = 2;
        s.disp_kym = 2;
      });
      text(' ');
    }
    text(' ');
    if (s.mq === 3) {
      text(' ');
      link('Take satchel', 'Kymanto', () => {
        s.disp_kym = 3;
        s.mq = 4;
      });
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.wopos === 31) {
    text('  ');
    if (s.mq === 0 && s.disp_devi >= 0) {
      text(' ');
      link('General talk', 'Devious', () => {
        s.mq = 1;
        s.pic = 0;
      });
      text(' ');
      link('Slaves and work', 'Devious', () => {
        s.mq = 2;
        s.pic = 0;
      });
      text(' ');
      if (s.cash >= 6000 && s.disp_devi >= 2 && s.disp_devi <= 4) {
        link('Give cash', 'Devious', () => {
          s.mq = 3;
        });
      }
      text(' ');
      if (s.disp_devi === 5 && s.ownpiper === 0) {
        if (t.okadd === true) {
          link('Add piper to household', 'Devious', () => {
            s.mq = 6;
          });
        } else {
          html('<p class="usedpass">add piper to household</p>');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 1) {
      text(' ');
      if (s.br1talk === 0) {
        text(' ');
        if (s.event1b === false && s.disp_devi <= 1) {
          link("How's business?", 'Devious', () => {
            s.br1talk = 1;
            s.event1b = true;
            s.pic = 0;
          });
        } else {
          html('<p class="usedpass">How\'s business?</p>');
        }
        text(' ');
        if (s.event2b === false) {
          link('Ask about establishment', 'Devious', () => {
            s.br1talk = 2;
            s.event2b = true;
            s.pic = 0;
          });
        } else {
          html('<p class="usedpass">Ask about establishment</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.br1talk === 1) {
        text(' ');
        link('You deserve it!', 'Devious', () => {
          s.br2talk = 1;
        });
        text(' ');
        if (s.event7b === false && s.disp_devi <= 1) {
          link('I hope business will improve', 'Devious', () => {
            s.br2talk = 2;
            s.event7b = true;
          });
        } else {
          html('<p class="usedpass">I hope they improve</p>');
        }
        text(' ');
        if (s.event3b === false) {
          link('You need monetary help?', 'Devious', () => {
            s.br2talk = 3;
            s.event3b = true;
          });
        } else {
          html('<p class="usedpass">You need monetary help?</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.br1talk === 2) {
        text(' ');
        if (s.event4b === false) {
          link('How many girls do you have?', 'Devious', () => {
            s.br2talk = 4;
            s.event4b = true;
          });
        } else {
          html('<p class="usedpass">How many girls work here?</p>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 2) {
      text(' ');
      if (s.br1talk === 0) {
        text(' ');
        if (s.disp_devi2 === 0) {
          link('You need slaves?', 'Devious', () => {
            s.br1talk = 1;
          });
        }
        text(' ');
        if (s.event8b === false) {
          link('You need help?', 'Devious', () => {
            s.br1talk = 2;
            s.event8b = true;
          });
        } else {
          html('<p class="usedpass">You need help?</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.br1talk === 1) {
        text(' ');
        if (s.event6b === false) {
          link('What do you demand of them?', 'Devious', () => {
            s.br2talk = 1;
            s.event6b = true;
          });
        } else {
          html('<p class="usedpass">What do demand of them?</p>');
        }
        text(' ');
        if (t.yes === true) {
          link('Might have something', 'Devious', () => {
            s.br2talk = 2;
          });
        } else {
          html('<p class="usedpass">Might have something</p>');
        }
        text(' ');
        if (t.yes === false) {
          link('Wish I had something', 'Devious', () => {
            s.br2talk = 3;
          });
        }
        text(' ');
      }
      text(' ');
      if (s.br1talk === 2) {
        text(' ');
        link('Alright!', 'Devious', () => {
          s.mq = 0;
          s.comesfromchange = true;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 3) {
      text(' ');
      if (s.br1talk === 0) {
        text(' ');
        link('Continue', 'Devious', () => {
          s.br1talk = 1;
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 6) {
      text(' ');
      link('Continue', 'Devious', () => {
        s.mq = 7;
      });
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.wopos === 32) {
    text(' ');
    if (s.mq === 0 && s.disp_book >= -10 && s.saidbondlady !== true) {
      text(' ');
      link('General talk', 'Book', () => {
        s.mq = 1;
      });
      text(' ');
      link('Slaves and work', 'Book', () => {
        s.mq = 2;
      });
      text(' ');
      if (s.quest_book === 3) {
        link("Alright, Diana, I know what you're up to!", 'M2Scaving', () => {
          s.m2scaving = 23;
          s.adpos = 0;
          s.adpos2 = 0;
          s.adpos3 = 0;
        });
      }
      text(' ');
      if (s.sawbook === true && s.disp_book2 >= 1 && s.quest_book === undefined) {
        link('Regarding The art of paine book', 'Book', () => {
          s.mq = 2;
          s.br1talk = 3;
        });
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 1) {
      text(' ');
      if (s.br1talk === 0) {
        text(' ');
        link("How's business?", 'Book', () => {
          s.br1talk = 1;
        });
        text(' ');
      }
      text(' ');
      if (s.br1talk === 1) {
        text(' ');
        link('Glad to hear it!', 'Book', () => {
          s.br2talk = 1;
        });
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (s.mq === 2) {
      text(' ');
      if (s.br1talk === 0) {
        text(' ');
        if (s.disp_book2 <= 2 && s.dayblock !== 3 && s.avIn_dayblock !== 3) {
          link('Need slaves?', 'Book', () => {
            s.br1talk = 1;
          });
        }
        text(' ');
        link('Need help?', 'Book', () => {
          s.br1talk = 2;
        });
        text(' ');
      }
      text(' ');
      if (s.br1talk === 1 && s.disp_book2 <= 1) {
        text(' ');
        link('What do you demand of them?', 'Book', () => {
          s.br2talk = 1;
        });
        text(' ');
      }
      text(' ');
      if (s.br1talk === 2) {
        text(' ');
        link('Alright!', 'Book', () => {
          s.br2talk = 2;
        });
        text(' ');
      }
      text(' ');
      if (s.br1talk === 3 && s.br2talk === 0) {
        text('  ');
        link('Might give the wrong impression?', 'Book', () => {
          s.br2talk = 4;
        });
        text(' ');
      }
      text(' ');
      if (s.br2talk === 4) {
        text(' ');
        link('No, I guess not', 'Book', () => {
          s.br2talk = 5;
        });
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
}
