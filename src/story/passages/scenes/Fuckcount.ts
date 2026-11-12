// Migrated from Twine passage "Fuckcount".
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'Fuckcount', tags: [] };

export default function p_Fuckcount() {
  if (s.cumbuild <= 0) {
    text(' You are sexually depleted.');
  }
  text(' ');
  if (s.cumbuild >= 1 && s.cumbuild <= 2) {
    text(' You are sexually exhausted.');
  }
  text(' ');
  if (s.cumbuild >= 3 && s.cumbuild <= 4) {
    text(' You have a normal sexual craving right now.');
  }
  text(' ');
  if (s.cumbuild >= 5 && s.cumbuild <= 6) {
    text(' You have a strong sexual craving.');
  }
  text(' ');
  if (s.cumbuild >= 7 && s.cumbuild <= 8) {
    text(' You have an enormous sexual craving!');
  }
  text(' ');
  if (s.cumbuild >= 9 && s.cumbuild <= 10) {
    text(' Your sexual craving is so immense that all non-physical skills are slightly (-2) impaired!');
  }
  text(' ');
  if (s.cumbuild >= 11 && s.cumbuild <= 12) {
    text(" You're only thinking about sex! Mental skills are negatively affected (-8) until you've ejaculated.");
  }
  text(' ');
  if (s.cumbuild >= 13) {
    text(" Empty your load now! All mental skills are negatively affected (-10) until you've ejaculated.");
  }
  html('<br><br>');
  if (s.arousal <= -1) {
    text(' ');
    if (s.cumbuild <= 2) {
      text('Thankfully, neither ');
      show(s.girlname, '$girlname');
      text(" looks like she's up for anything passionate right now.");
    }
    text(' ');
    if (s.cumbuild >= 3 && s.cumbuild <= 6) {
      show(s.girlname, '$girlname');
      text(' looks disgusted, obviously not interested in anything physical right now.');
    }
    text(' ');
    if (s.cumbuild >= 7) {
      text('Unfortunately, ');
      show(s.girlname, '$girlname');
      text(
        ' doesn’t seem to share your lustful desire to engage in sex right now. In fact, she looks disgusted and turned-off by everything that reminds her of physical contact.',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.arousal === 0) {
    text(' ');
    if (s.cumbuild <= 6) {
      show(s.girlname, '$girlname');
      text(' looks neither aroused or turned-off right now. ');
    }
    text(' ');
    if (s.cumbuild >= 7) {
      text('Unfortunately, ');
      show(s.girlname, '$girlname');
      text(' doesn’t seem to share your lust for physical contact right now. ');
      if (s.likesadist >= 40) {
        text("You know she's easily turned on, however, thanks to her high Corruption.");
      }
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= 1 && s.arousal <= 3) {
    text(' ');
    if (s.cumbuild <= 6) {
      show(s.girlname, '$girlname');
      text(' looks excited but not overly aroused.');
    }
    text(' ');
    if (s.cumbuild >= 7) {
      text('Thankfully, ');
      show(s.girlname, '$girlname');
      text(' looks like she would be an easy target – at least if you give her a short warmup.');
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= 4 && s.arousal <= 5) {
    text(' ');
    if (s.cumbuild <= 6) {
      show(s.girlname, '$girlname');
      text(' seems genuinely aroused and wouldn’t be that hard to convey into having sex. ');
      if (s.scarefactor >= 2 || s.masterlove <= 29) {
        text('She looks a bit stiff, however, either because of Anger or a lacking Affection toward you. ');
      }
    }
    text(' ');
    if (s.cumbuild >= 7) {
      text('Fortunately, ');
      show(s.girlname, '$girlname');
      text(' looks almost as aroused as you are and would most likely be a willing subject to your lustful desires. ');
    }
    text(' ');
  }
  text(' ');
  if (s.arousal === 6) {
    text(' ');
    if (s.cumbuild <= 6) {
      show(s.girlname, '$girlname');
      text(' is obviously aroused and any suggestions from you would receive a large persuasion bonus.');
    }
    text(' ');
    if (s.cumbuild >= 7) {
      text('Thankfully, ');
      show(s.girlname, '$girlname');
      text(' looks as aroused as you are. Any persuasion attempts you make would receive a large chance bonus.');
    }
    text(' ');
  }
  text(' ');
  if (s.arousal === 7) {
    text(' ');
    if (s.cumbuild <= 6) {
      show(s.girlname, '$girlname');
      text(
        " looks very aroused. She's constantly caressing herself, obviously keen on getting a release as soon as possible. ",
      );
    }
    text(' ');
    if (s.cumbuild >= 7) {
      text('Fortunately, ');
      show(s.girlname, '$girlname');
      text(
        " seems to share your lustful state. She's constantly caressing herself, hoping that someone or something will make her orgasm as soon as possible.",
      );
    }
    text(' ');
    if (s.scarefactor >= 3 || s.masterlove <= 29) {
      html(
        '<br><br>' +
          "Unfortunately, the stiffness she's feeling toward you, either due to Anger or low Affection, might hinder any advances if you're not careful.",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= 8) {
    text(' ');
    if (s.cumbuild <= 2) {
      show(s.girlname, '$girlname');
      text(", on the other hand, looks extremely aroused, shivering like she's close to an orgasm.");
    }
    text(' ');
    if (s.cumbuild >= 3 && s.cumbuild <= 6) {
      text("There's no question ");
      show(s.girlname, '$girlname');
      text(' would be easy to persuade into having sex. She looks very aroused, almost close to having an orgasm. ');
      if (s.girlid === 1 && s.weatherroll <= 5 && s.likesadist <= 39) {
        html(
          '<br><br>' +
            "It's cute how she's trying to hide it from you, obviously feeling ashamed of having such perverted thoughts.",
        );
      }
    }
    text(' ');
    if (s.cumbuild >= 7) {
      show(s.girlname, '$girlname');
      text(
        " also looks like she's ready to burst. She's constantly shivering, caressing her sensitive parts like she's petting a wrool kitten. ",
      );
      if (s.girlid === 16 || s.girlid === 1) {
        html("<br><br>You're able to spot drops of pussy juice trailing down the insides of her slender thighs.");
      }
    }
    text(' ');
  }
  text(' ');
  t.rane = random(1, 20);
  text(' ');
  if (s.arousal >= 15 && s.likesadist >= 50 && t.rane <= 5 && s.cumbuild >= 7) {
    text(' ');
    el('strong', {}, () => {
      el('em', {}, () => {
        text('Just the presence of a throbbing stallion contemplating on ravaging her body is enough to give ');
        show(s.girlname, '$girlname');
        text(' a spontaneous orgasm!');
      });
    });
    html('<br><br>');
    if (s.happiness <= 99 && s.masterlove <= 109 && t.rane <= 2) {
      html(' Her <strong>Happiness (+3)</strong>');
      if (s.likesadist <= 79) {
        html(', <strong>Corruption (+2)</strong>');
        s.likesadist += 2;
      }
      html(' and <strong>Affection (+1)</strong> toward you have increased! ');
      s.happiness += 3;
      text(' ');
      s.masterlove += 1;
      text(' ');
    }
    text(' ');
    s.arousal = 4;
    text(' ');
  }
}
