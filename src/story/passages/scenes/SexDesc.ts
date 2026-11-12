// Migrated from Twine passage "SexDesc" (tags: nobr).
import { el, html, s, show, t, text } from '../../api';

export const meta = { name: 'SexDesc', tags: ['nobr'] };

export default function p_SexDesc() {
  text(' ');
  if (t.isinmenu !== true) {
    text(' ');
    t.nipplewear = s.nipplewear;
    text(' ');
    t.pussywear = s.pussywear;
    text(' ');
    t.analwear = s.analwear;
    text(' ');
    t.oralwear = s.oralwear;
    text(' ');
  }
  text(' ');
  if (t.in === 1) {
    text(' ');
    if (t.nipplewear <= 2) {
      html('<div class="green"> Soft and fresh.</div>');
    }
    text(' ');
    if (t.nipplewear >= 3 && t.nipplewear <= 14) {
      text('Slightly sore. ');
    }
    text(' ');
    if (t.nipplewear >= 15 && t.nipplewear <= 29) {
      text('Noticeably sore.');
    }
    text(' ');
    if (t.nipplewear >= 30 && t.nipplewear <= 49) {
      html('<div class="red">Very sore!</div>');
    }
    text(' ');
    if (t.nipplewear >= 50 && t.nipplewear <= 79) {
      html('<div class="red">Bruised!</div>');
    }
    text(' ');
    if (t.nipplewear >= 80) {
      html('<div class="red">Very bruised!</div>');
    }
    text(' ');
  }
  text(' ');
  if (t.in === 2) {
    text(' ');
    if (t.oralwear <= 4) {
      html('<div class="green">Fresh.</div>');
    }
    text(' ');
    if (t.oralwear >= 5 && t.oralwear <= 14) {
      text(' Slightly sore. ');
    }
    text(' ');
    if (t.oralwear >= 15 && t.oralwear <= 39) {
      text(' Reddish lips. Aching jaws.  ');
    }
    text(' ');
    if (t.oralwear >= 40 && t.oralwear <= 69) {
      html('<div class="red">Sore!</div>');
    }
    text(' ');
    if (t.oralwear >= 70 && t.oralwear <= 79) {
      html('<div class="red">Very sore!</div>');
    }
    text(' ');
    if (t.oralwear >= 80) {
      html('<div class="red">Extremely sore!</div>');
    }
    text(' ');
  }
  text(' ');
  if (t.in === 3) {
    text(' ');
    if (t.pussywear <= 6) {
      html('<div class="green">Tight and unaffected.</div>');
    }
    text(' ');
    if (t.pussywear >= 7 && t.pussywear <= 14) {
      text(' Tender. ');
    }
    text(' ');
    if (t.pussywear >= 15 && t.pussywear <= 29) {
      text(' Slightly sore. ');
    }
    text(' ');
    if (t.pussywear >= 30 && t.pussywear <= 49) {
      html('<div class="red">Well-fucked.</div>');
    }
    text(' ');
    if (t.pussywear >= 50 && t.pussywear <= 79) {
      html('<div class="red">Sore!</div>');
    }
    text(' ');
    if (t.pussywear >= 80) {
      html('<div class="red">Gaping!</div>');
    }
    text(' ');
  }
  text(' ');
  if (t.in === 4) {
    text(' ');
    if (t.analwear <= 4) {
      html('<div class="green">Tight and unaffected.</div>');
    }
    text(' ');
    if (t.analwear >= 5 && t.analwear <= 14) {
      text(' Slightly sore. ');
    }
    text(' ');
    if (t.analwear >= 15 && t.analwear <= 29) {
      text(' Sore and tender. ');
    }
    text(' ');
    if (t.analwear >= 30 && t.analwear <= 49) {
      html('<div class="red">Very sore!</div>');
    }
    text(' ');
    if (t.analwear >= 50 && t.analwear <= 79) {
      html('<div class="red">Bruised!</div>');
    }
    text(' ');
    if (t.analwear >= 80) {
      html('<div class="red">Gaping!</div>');
    }
    text(' ');
  }
  text(' ');
  if (t.in === 5 && t.nobody !== true && t.plugged !== true) {
    if (s.body === 1) {
      text(' ');
      if (s.aw <= 35) {
        t.desc = 1;
      }
      text(' ');
      if (s.aw >= 36 && s.aw <= 39) {
        t.desc = 2;
      }
      text(' ');
      if (s.aw >= 40 && s.aw <= 50) {
        t.desc = 3;
      }
      text(' ');
      if (s.aw >= 51 && s.aw <= 60) {
        t.desc = 4;
      }
      text(' ');
      if (s.aw >= 61 && s.aw <= 69) {
        t.desc = 5;
      }
      text(' ');
      if (s.aw >= 70 && s.aw <= 84) {
        t.desc = 6;
      }
      text(' ');
      if (s.aw >= 85) {
        t.desc = 7;
      }
      text(' ');
      if (t.npc.str >= 60 && s.aw <= 69 && s.aw >= 40) {
        t.musc = 1;
        t.desc = 4;
        text(' ');
      }
      text(' ');
    }
    if (s.body >= 2 && s.body <= 4) {
      text(' ');
      if (s.aw <= 39) {
        t.desc = 1;
      }
      text(' ');
      if (s.aw >= 40 && s.aw <= 46) {
        t.desc = 2;
      }
      text(' ');
      if (s.aw >= 47 && s.aw <= 59) {
        t.desc = 3;
      }
      text(' ');
      if (s.aw >= 60 && s.aw <= 68) {
        t.desc = 4;
      }
      text(' ');
      if (s.aw >= 69 && s.aw <= 72) {
        t.desc = 5;
      }
      text(' ');
      if (s.aw >= 73 && s.aw <= 89) {
        t.desc = 6;
      }
      text(' ');
      if (s.aw >= 90) {
        t.desc = 7;
      }
      text(' ');
      if (t.npc.str >= 70 && s.aw <= 79 && s.aw >= 47) {
        t.musc = 1;
        t.desc = 4;
        text(' ');
      }
      text(' ');
    }
    if (s.body === 5) {
      text(' ');
      if (s.aw <= 49) {
        t.desc = 1;
      }
      text(' ');
      if (s.aw >= 50 && s.aw <= 59) {
        t.desc = 2;
      }
      text(' ');
      if (s.aw >= 60 && s.aw <= 69) {
        t.desc = 3;
      }
      text(' ');
      if (s.aw >= 70 && s.aw <= 79) {
        t.desc = 4;
      }
      text(' ');
      if (s.aw >= 80 && s.aw <= 89) {
        t.desc = 5;
      }
      text(' ');
      if (s.aw >= 90 && s.aw <= 99) {
        t.desc = 6;
      }
      text(' ');
      if (s.aw >= 100) {
        t.desc = 7;
      }
      text(' ');
      if (t.npc.str >= 80 && s.aw <= 89 && s.aw >= 69) {
        t.musc = 1;
        text(' ');
        t.desc = 4;
        text(' ');
      }
      text(' ');
    }
    if (t.desc === 1) {
      text(' ');
      t.call = 'ANOREXIC';
      text(' ');
    }
    if (t.desc === 2) {
      t.call = 'VERY SKINNY';
    }
    if (t.desc === 3) {
      t.call = 'SKINNY';
    }
    if (t.desc === 4) {
      t.call = 'NORMAL';
    }
    if (t.desc === 5) {
      t.call = 'CURVY';
    }
    if (t.desc === 6) {
      t.call = 'OVERWEIGHT';
    }
    if (t.desc === 7) {
      t.call = 'OBESE';
    }
    if (t.desc === 99) {
      t.call = 'GROWING';
    }
    if (s.body >= 6) {
      text(' ');
      if (s.aw <= 49) {
        text(' ');
        t.call = 'ANOREXIC';
        text(' ');
        t.desc = 8;
      }
      text(' ');
      if (s.aw >= 50 && s.aw <= 59) {
        text(' ');
        t.call = 'VERY SKINNY';
        text(' ');
        t.desc = 9;
      }
      text(' ');
      if (s.aw >= 60 && s.aw <= 69) {
        text(' ');
        t.call = 'LEAN';
        text(' ');
        t.desc = 10;
      }
      text(' ');
      if (s.aw >= 70 && s.aw <= 89) {
        text(' ');
        t.call = 'NORMAL';
        text(' ');
        t.desc = 11;
      }
      text(' ');
      if (s.aw >= 80 && s.aw <= 99) {
        text(' ');
        t.call = 'STOCKY';
        text(' ');
        t.desc = 12;
      }
      text(' ');
      if (s.aw >= 100) {
        text(' ');
        t.call = 'MASSIVE';
        text(' ');
        t.desc = 13;
      }
      text(' ');
    }
    if (t.age <= 14) {
      t.desc = 99;
    }
    el('div', { class: 'padd20side' }, () => {
      if (t.desc === 1) {
        show(s.girlname, '$girlname');
        html(
          ' is dangerously underweight. She needs more nutrition and more body fat to function properly. <br>' +
            "<br>The girl's current state impairs her <strong>STRENGTH</strong> and her <strong>STAMINA</strong>" +
            ' regeneration, which will have a negative impact in combat situations.',
        );
      }
      text(' ');
      if (t.desc === 2) {
        show(s.girlname, '$girlname');
        html(
          ' is underweight. She has a nicely chiseled body, almost devoid of body fat. <br><br>' +
            "The girl's currently not suffering any penalties because of her weight, but losing a few more pounds might impair her physical attributes.",
        );
      }
      text(' ');
      if (t.desc === 3) {
        show(s.girlname, '$girlname');
        html(
          ' is slender, looking like a chiseled statue with all her muscle groups visible. <br><br>' +
            'She has very little body fat.<br><br>' +
            "The girl's maintaining a healthy weight right now and doesn’t suffer any penalties.",
        );
      }
      text(' ');
      if (t.desc === 4) {
        text(' ');
        if (t.musc === 1) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' has a normal body weight considering how physically fit she is. Her abdominal muscles are clearly visible and any extra pounds she might be carrying is 90% muscle mass.  ',
          );
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' has a normal and healthy body weight. <br><br>' +
              'She might have a couple of extra pounds around the waist and buttocks, but it doesn’t look misplaced. <br>' +
              '<br>' +
              "This is a very good weight to maintain, especially if you're planning expeditions or if hard times are coming. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.desc === 5) {
        show(s.girlname, '$girlname');
        html(
          ' is curvy, with a few extra pounds here and there. <br><br>' +
            'She still has her feminine features visible and doesn’t suffer any penalties to her physical skills. <br>' +
            '<br>' +
            "However, if the girl's weight continues to increase, she will become impaired in melee combat situations.",
        );
      }
      text(' ');
      if (t.desc === 6) {
        show(s.girlname, '$girlname');
        html(
          " has many extra pounds, showing that she's well off and belongs to a household that can support her. <br>" +
            '<br>' +
            "She's not dangerously overweight and can maintain herself in most physical situations. There's a slight penalty when engaging in melee combat, however.",
        );
      }
      text(' ');
      if (t.desc === 7) {
        show(s.girlname, '$girlname');
        html(
          ' is dangerously overweight. It shows that she belongs to a seemingly wealthy household that can satisfy her every desire.<br>' +
            '<br>' +
            "The girl's physical skills are noticeably impaired and she receives a penalty to all training attempts when trying to raise her <strong>" +
            'DEXTERITY</strong> and <strong>STAMINA</strong>.',
        );
      }
    });
    if (t.desc === 8) {
      show(s.girlname, '$girlname');
      text(
        ' is dangerously underweight. He needs to gain at least ten pounds in order to avoid hit penalties in combat.',
      );
    }
    text(' ');
    if (t.desc === 9) {
      show(s.girlname, '$girlname');
      text(' is a very skinny guy who would look much better if he gained a couple of pounds.');
    }
    text(' ');
    if (t.desc === 10) {
      show(s.girlname, '$girlname');
      text(
        " is a sleek guy with more bones than muscles. He's not dangerously underweight and won't suffer any physical penalties during combat.",
      );
    }
    text(' ');
    if (t.desc === 11) {
      show(s.girlname, '$girlname');
      text(' is a normal guy with a healthy weight.');
    }
    text(' ');
    if (t.desc === 12) {
      show(s.girlname, '$girlname');
      text(' is a sturdy guy – ');
      if (s.av_str >= 80) {
        text('mostly because of his impressive muscle mass.');
      } else {
        text("sporting a couple of extra kilos that he'd probably benefit from losing.");
      }
    }
    text(' ');
    if (t.desc === 13) {
      show(s.girlname, '$girlname');
      text(' sports an impressive body figure ');
      if (s.av_str >= 80) {
        text('with his swelling muscles and impressive core structure.');
      } else {
        text(
          'with a stomach that almost acts like an extra layer of armor. He would benefit greatly from losing at least ten pounds.',
        );
      }
    }
    text(' ');
    if (t.desc === 99) {
      show(s.girlname, '$girlname');
      html(' is still growing and might fluctuate in weight. <br><br>At the moment, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text('  ');
      if (s.aw <= 29) {
        text('is a rather skinny child that would benefit from gaining a couple of extra pounds.');
      }
      text('  ');
      if (s.aw <= 54 && s.aw >= 30) {
        text('is a perfectly healthy ');
        if (t.sex === 0) {
          text('girl');
        } else {
          text('boy');
        }
        text(' that doesn’t need any immediate attention.   ');
      }
      text('  ');
      if (s.aw >= 55 && s.aw <= 69) {
        text('has a relatively normal weight. There are some extra pounds around ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' waist but nothing overly dangerous. ');
      }
      text('  ');
      if (s.aw >= 70) {
        text('should be considered as slightly obese, however.');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
}
