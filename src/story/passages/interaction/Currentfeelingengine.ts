// Migrated from Twine passage "Currentfeelingengine".
import { s, t, text } from '../../api';

export const meta = { name: 'Currentfeelingengine', tags: [] };

export default function p_Currentfeelingengine() {
  s.like = false;
  text(' ');
  s.likechance = 0;
  text('  ');
  s.likechance += s.skillroll;
  text(' ');
  if (s.afraid >= 6 && s.likesadist <= 39) {
    s.likechance -= 15;
  }
  text(' ');
  if (s.gotoanal) {
    s.like_factor = s.likeanal;
    if (t.npc.traitanal >= 51) {
      s.like_factor += 30;
    }
  }
  text(' ');
  if (s.gotooral) {
    s.like_factor = s.likeoral;
  }
  text(' ');
  if (s.gotopussy) {
    s.like_factor = s.likepussy;
  }
  text(' ');
  if (s.scarefactor >= 1) {
    s.likechance -= 5;
  }
  text(' ');
  if (s.scarefactor >= 3) {
    s.likechance -= 5;
  }
  text(' ');
  if (s.arousal <= -3) {
    s.likechance -= 15;
  }
  text(' ');
  if (s.arousal <= -1) {
    s.likechance -= 10;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.likechance += 5;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.likechance += 5;
  }
  text(' ');
  if (s.arousal >= 5) {
    s.likechance += 5;
  }
  text(' ');
  if (s.arousal >= 10) {
    s.likechance += 5;
  }
  text(' ');
  if (s.masterbeauty <= 10) {
    s.likechance -= 15;
  }
  text(' ');
  if (s.masterbeauty <= 20) {
    s.likechance -= 10;
  }
  text(' ');
  if (s.masterbeauty <= 40) {
    s.likechance -= 10;
  }
  text(' ');
  if (s.masterbeauty >= 70) {
    s.likechance += 5;
  }
  text(' ');
  if (s.masterbeauty >= 120) {
    s.likechance += 15;
  }
  text(' ');
  if (t.npc.traitsu >= 75 && s.mctraitugly >= 100) {
    text(' ');
    s.likechance -= 20;
    text(' ');
  }
  text(' ');
  if (s.traitnymfo >= 51) {
    s.likechance += 30;
  }
  text(' ');
  if (s.mastercharm >= 80) {
    s.likechance += 5;
  }
  text(' ');
  if (s.gotooral === true && s.likesadist <= 49) {
    text(' ');
    if (s.masterfilth <= 9) {
      s.likechance -= 10;
    }
    text(' ');
    if (s.masterfilth <= 19) {
      s.likechance -= 10;
    }
    text(' ');
    if (s.masterfilth <= 29) {
      s.likechance -= 10;
    }
    text(' ');
  }
  text(' ');
  s.suggest_factor = 0;
  text(' ');
  if (s.actsugg) {
    text(' ');
    s.suggestsuccess = s.manipulate;
    text(' ');
    s.suggestsuccess -= s.skillroll2;
    text(' ');
    if (s.likesadist <= 9 && s.domsuggest === true && s.masterlove <= 59) {
      text(' ');
      s.suggest_factor -= 5;
      text(' ');
      s.likechance -= 5;
      text(' ');
    }
    text(' ');
    if (s.likesadist <= 19 && s.domsuggest === true && s.masterlove <= 59) {
      text(' ');
      s.suggest_factor -= 10;
      text(' ');
      s.likechance -= 10;
      text(' ');
    }
    text(' ');
    if (s.likesadist >= 50 && s.domsuggest === true) {
      text(' ');
      s.suggest_factor += 30;
      text(' ');
      s.likechance += 30;
      text(' ');
    }
    text(' ');
    if (s.likesadist >= 50 && s.sadisuggest === true) {
      text(' ');
      s.suggest_factor += 40;
      text(' ');
      s.likechance += 40;
      text(' ');
    }
    text(' ');
    if (s.normsuggest === false && s.likesadist >= 40) {
      text(' ');
      s.likechance += 20;
      text(' ');
    }
    text(' ');
    if (s.traitperv >= 60) {
      s.likechance += 25;
    }
    text(' ');
    if (s.traitnymfo >= 60) {
      s.likechance += 25;
    }
    text(' ');
    if (s.willpower <= 0) {
      text(' ');
      if (s.domsuggest) {
        s.suggestsuccess += 25;
      }
      text(' ');
      if (s.sadisuggest) {
        s.suggestsuccess += 35;
      }
      text(' ');
      if (s.likesadist <= 39) {
        text(' ');
        if (s.sadisuggest === true || s.domsuggest === true) {
          text(' ');
          if (s.suggestsuccess <= 0) {
            s.masterlove -= 3;
            if (s.willpower >= 1) {
              s.willpower = 0;
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.willpower <= 39) {
      text(' ');
      if (s.domsuggest === true && s.likesadist <= 39) {
        text(' ');
        s.suggestsuccess -= 3;
        text(' ');
        if (s.masterlove < 50) {
          s.suggestsuccess -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.sadisuggest === true && s.likesadist <= 39) {
        text(' ');
        s.suggestsuccess -= 7;
        text(' ');
        if (s.masterlove < 50) {
          s.suggestsuccess -= 3;
        }
        text(' ');
      }
      text(' ');
      if (s.likesadist <= 39) {
        text(' ');
        if (s.sadisuggest === true || s.domsuggest === true) {
          text(' ');
          if (s.suggestsuccess >= 1) {
            s.masterlove -= 1;
            s.happiness -= 1;
            s.suggest_factor += 15;
            s.afraid += 3;
          }
          text(' ');
          if (s.suggestsuccess <= 0) {
            s.masterlove -= 2;
            s.suggest_factor -= 10;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.willpower <= 79) {
      text(' ');
      if (s.domsuggest === true && s.likesadist <= 39) {
        text(' ');
        s.suggestsuccess -= 5;
        text(' ');
        if (s.masterlove <= 49) {
          s.suggestsuccess -= 3;
          text(' ');
        }
      }
      text(' ');
      if (s.sadisuggest === true && s.likesadist <= 39) {
        text(' ');
        s.suggestsuccess -= 10;
        text(' ');
        if (s.masterlove <= 49) {
          s.suggestsuccess -= 5;
          text(' ');
        }
      }
      text(' ');
      if (s.likesadist <= 39) {
        text(' ');
        if (s.sadisuggest === true || s.domsuggest === true) {
          text(' ');
          if (s.suggestsuccess >= 1) {
            s.masterlove -= 2;
            s.happiness -= 1;
            s.suggest_factor += 15;
            s.afraid += 3;
          }
          text(' ');
          if (s.suggestsuccess <= 0) {
            s.masterlove -= 3;
            s.suggest_factor -= 10;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 80) {
      text(' ');
      if (s.domsuggest === true && s.likesadist <= 39) {
        text(' ');
        if (s.masterlove < 50) {
          s.suggestsuccess -= 5;
        }
        text(' ');
        s.suggestsuccess -= 10;
        text(' ');
      }
      text(' ');
      if (s.sadisuggest === true && s.likesadist <= 39) {
        text(' ');
        if (s.masterlove < 50) {
          s.suggestsuccess -= 8;
        }
        text(' ');
        s.suggestsuccess -= 15;
        text(' ');
      }
      text(' ');
      if (s.likesadist <= 39) {
        text(' ');
        if (s.sadisuggest === true || s.domsuggest === true) {
          text(' ');
          if (s.suggestsuccess >= 1) {
            s.happiness -= 1;
            s.suggest_factor += 15;
          }
          text(' ');
          if (s.suggestsuccess <= 0) {
            s.masterlove -= 3;
            s.suggest_factor -= 10;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.like_factor <= 0) {
    if (s.likechance < 100) {
      s.like = false;
    }
    if (s.likechance > 99) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor >= 1 && s.like_factor <= 5) {
    if (s.likechance < 98) {
      s.like = false;
    }
    if (s.likechance > 97) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor >= 6 && s.like_factor < 16) {
    if (s.likechance < 95) {
      s.like = false;
    }
    if (s.likechance > 94) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 15 && s.like_factor < 26) {
    if (s.likechance < 91) {
      s.like = false;
    }
    if (s.likechance > 90) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 25 && s.like_factor < 36) {
    if (s.likechance < 84) {
      s.like = false;
    }
    if (s.likechance > 83) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 35 && s.like_factor < 46) {
    if (s.likechance < 79) {
      s.like = false;
    }
    if (s.likechance > 78) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 45 && s.like_factor < 56) {
    if (s.likechance < 61) {
      s.like = false;
    }
    if (s.likechance > 60) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 55 && s.like_factor < 66) {
    if (s.likechance < 56) {
      s.like = false;
    }
    if (s.likechance > 55) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 65 && s.like_factor < 76) {
    if (s.likechance < 41) {
      s.like = false;
    }
    if (s.likechance > 40) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 75 && s.like_factor < 86) {
    if (s.likechance < 31) {
      s.like = false;
    }
    if (s.likechance > 30) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 85 && s.like_factor < 96) {
    if (s.likechance < 11) {
      s.like = false;
    }
    if (s.likechance > 10) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 95 && s.like_factor < 106) {
    if (s.likechance < 4) {
      s.like = false;
    }
    if (s.likechance > 3) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like_factor > 105) {
    if (s.likechance < 2) {
      s.like = false;
    }
    if (s.likechance > 1) {
      s.like = true;
    }
  }
  text(' ');
  if (s.like === true) {
    s.arousal += 2;
  }
  text(' ');
  if (s.like === false) {
    s.arousal -= 1;
  }
}
