// Migrated from Twine passage "NewSay" (tags: nobr).
import { el, random, s, show, t, text } from '../../api';

export const meta = { name: 'NewSay', tags: ['nobr'] };

export default function p_NewSay() {
  if (t.newsay === 1) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.cumaddict === true && t.npc.likesadist >= 30) {
        text(' ');
        if (t.ran === 1) {
          text('This is all very nice... But... You know what I need as a... last treat, right? ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "(Looks down at your groin) Thank you for taking me out like this. I'll leave some room in my belly for the final desert. I... Feel I really need it.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "This was nice. Thank you. I've left some room for dessert. I was thinking... maybe... (looks down at your groin)... I crave it... almost too much.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Thank you. This was really nice. (Whispers) When we get back, could you... please... satisfy my other need? I'm really desperate for another load. You know what I mean.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Mmh. This was good. Although I'm still hungry for something else. You know what I mean, Sir (looks down at your groin). Maybe when we get back?",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.willpower <= 4) {
          text(' ');
          if (t.ran === 1) {
            text('You spoil me, ');
            show(s.callname, '$callname');
            text('. Thank you.');
          }
          text(' ');
          if (t.ran === 2) {
            text('You... treat me like a princess, ');
            show(s.callname, '$callname');
            text('. I am thankful.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I am certainly a lucky girl, getting treated like this. Thank you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text('. I will not eat all of it. I have to keep myself in shape.');
          }
          text(' ');
          if (t.ran === 5) {
            text("This wasn't necessary, ");
            show(s.callname, '$callname');
            text('. But I am very glad you took me out like this.');
          }
          text(' ');
        } else if (t.npc.status <= 3) {
          text(' ');
          if (t.ran === 1) {
            text('MMh... I really needed this. Nice getting out of the house every now and then.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Mh! I'm full. Got anything else planned for tonight, ");
            show(s.callname, '$callname');
            text('? ');
            if (s.likesadist >= 90) {
              text('(Smiles) A long session in the dungeon, perhaps?');
            }
          }
          text(' ');
          if (t.ran === 3) {
            text("Look over there. Freebooters. I didn't know they served their kind here.");
          }
          text(' ');
          if (t.ran === 4) {
            text("It was a bit over-cooked but tasted pretty good. What's happening next?");
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "(Tells an anecdote from her past)... so, that's all there is to it. (Laughs) No wonder I turned out the way I did.",
            );
          }
          text(' ');
        } else if (t.npc.status === 10) {
          text(' ');
          if (t.ran === 1) {
            text("Alright, dear husband, what's our next plan? A walk? Going back home?");
          }
          text(' ');
          if (t.ran === 2) {
            text('Husband, can you pass the salt, please?');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'I like this joint but I would never dream of actually working here. Look, the waitresses are completely exhausted.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("I like this. (Smiles) Feels like we're dating, even if we're now officially married.");
          }
          text(' ');
          if (t.ran === 5) {
            text('What are your plans for tonight, husband? Please, surprise me. An adventure? A long walk?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('This place is really rustic. I like it.');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Tells a story from her childhood) ...yeah. What can you say. Things just happens.');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "(Tells an anecdote from her earlier life) ...so that's why I am the girl I am today. Anyway. Should we get going?",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'I like the atmosphere in here. I really do. They even got candles on the tables. Like at The Golden Dragon.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text('Not exactly The Golden Dragon but I did like the food.');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    });
    text(' ');
  }
}
