// Migrated from Twine passage "FinishDescs".
import { s, show, t, text } from '../../api';

export const meta = { name: 'FinishDescs', tags: [] };

export default function p_FinishDescs() {
  if (s.mouthcum) {
    s.scene = 'in the girl’s mouth';
  }
  text(' ');
  if (s.throatcum) {
    s.scene = 'down the girl’s throat';
  }
  text(' ');
  if (s.facecum) {
    s.scene = 'over the girl’s face';
  }
  text(' ');
  if (s.pussycum) {
    s.scene = 'inside the girl’s pussy';
  }
  text(' ');
  if (s.asscum) {
    s.scene = 'in the girl’s ass';
  }
  text(' ');
  if (s.buttcum) {
    s.scene = 'over the girl’s buttocks';
  }
  text(' ');
  if (s.cancelact === true) {
    s.scene = 'outside the girl';
  }
  text('  ');
  if (
    s.girlid === 7 ||
    s.girlid === 9 ||
    s.girlid === 35 ||
    s.girlid === 17 ||
    s.girlid === 45 ||
    s.girlid === 43 ||
    s.girlid === 44 ||
    s.girlid === 50 ||
    s.girlid === 105 ||
    s.girlid === 211 ||
    s.girlid === 212 ||
    s.girlid === 213
  ) {
    s.sexscene = 5;
  }
  text(' ');
  if (s.hadoral) {
    text(' ');
    if (s.sexscene === 1) {
      text(' ');
      if (s.bedroom === 1) {
        text(' After squirting your semen ');
        show(s.scene, '$scene');
        text(', you move to the side of your bed and make room for her to lay next to you on the dirty sheets. ');
      }
      text(' ');
      if (s.bedroom === 2) {
        text('After ejaculating ');
        show(s.scene, '$scene');
        text(', you place yourself on the side of your bed and let out a long, satisfied sigh.');
      }
      text(' ');
      if (s.bedroom >= 3) {
        text(
          'You stretch yourself out over your luxurious bed and invite the girl to lay beside you on the soft, expensive bed-sheets. You’ve just ejaculated ',
        );
        show(s.scene, '$scene');
        text(' and feel great!');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text('  ');
      if (s.liveroom === 1) {
        text('After dumping your sticky spunk ');
        show(s.scene, '$scene');
        text(
          ", you lean yourself back on your filthy couch and gaze at her. You're feeling very relaxed and satisfied.",
        );
      }
      text(' ');
      if (s.liveroom === 2) {
        text('After ejaculating your semen ');
        show(s.scene, '$scene');
        text(', you spread your legs wide apart and relax as you lean back over your couch.');
      }
      text(' ');
      if (s.liveroom >= 3) {
        text(
          "You're leaning back in your comfortable couch, feeling relaxed and satisfied. You’ve just sprayed your cum ",
        );
        show(s.scene, '$scene');
        text('.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text(' You feel ');
      show(s.girlnames, '$girlnames');
      text(" panting motions under the table as you lean back on the kitchen chair. You've just dumped your semen ");
      show(s.scene, '$scene');
      text(' and feel tremendously satisfied. ');
    }
    text(' ');
    if (s.sexscene === 4) {
      text("  You're leaning against the wall in the hallway, with ");
      show(s.girlname, '$girlname');
      text(' on her knees in front of you. You’ve just cummed ');
      show(s.scene, '$scene');
      text(' and feel great! She’s resting against your left thigh, panting heavily. ');
    }
    text(' ');
    if (s.sexscene === 5) {
      text(' After dumping your load ');
      show(s.scene, '$scene');
      text(', you head over to the bar cabinet and help yourself with some refreshments, while your ');
      show(t.callit, '_callit');
      text(' remains at the office desk. ');
    }
    text(' ');
    if (s.sexscene === 4) {
      text(' After dumping your load ');
      show(s.scene, '$scene');
      text(
        ', you place yourself on one of the library armchairs and look out across the room with a confident smile. ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.hadanal) {
    text(' ');
    if (s.sexscene === 1) {
      text('  ');
      if (s.bedroom === 1) {
        text("You've just laid yourself down on the filthy bunk inside your bedroom after having dumped your semen ");
        show(s.scene, '$scene');
        text('. You try to make some room for ');
        show(s.girlname, '$girlname');
        text(' beside you, but the smallness of your bed will probably cause ');
        if (s.sexfeel <= -2) {
          text('even more discomfort for her.');
        } else {
          text('her more discomfort than the coziness you hope for.');
        }
      }
      text(' ');
      if (s.bedroom === 2) {
        text('You stretch out over the bedsheets and feel very relaxed after just having ejaculated ');
        show(s.scene, '$scene');
        text('. ');
      }
      text(' ');
      if (s.bedroom >= 3) {
        text('After dumping your load ');
        show(s.scene, '$scene');
        text(', you stretch yourself out over your luxurious bedsheets, feeling very relaxed and satisfied.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text('  ');
      if (s.liveroom === 1) {
        text('You’re leaning back over your filthy couch after just having ejaculated ');
        show(s.scene, '$scene');
        text('.');
      }
      text(' ');
      if (s.liveroom === 2) {
        text('You lean back in your comfortable couch after having dumped your load ');
        show(s.scene, '$scene');
        text(
          '. You feel relaxed and at ease, ready and invigorated enough to take on other chores with greater focus.',
        );
      }
      text(' ');
      if (s.liveroom === 3) {
        text("You're leaning back over your luxurious sofa. You’ve just sprayed your semen ");
        show(s.scene, '$scene');
        text(' and feel great!');
      }
      text(' ');
      if (s.liveroom === 4) {
        text(
          'You enjoy the soft feeling from the white fish scales in your luxurious sofa as you lean back and let out a sigh, having just ejaculated ',
        );
        show(s.scene, '$scene');
        text('. You make some room for her to lay down beside you, like an obedient pussycat.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text('  You’re standing in the kitchen, having just dropped a large load ');
      show(s.scene, '$scene');
      text('. ');
    }
    text(' ');
    if (s.sexscene === 4) {
      text(' After dumping your load ');
      show(s.scene, '$scene');
      text(', you place yourself next to the old RPG table and utter a sigh of content. ');
    }
    text(' ');
    if (s.sexscene === 5) {
      text(' After dumping your load in ');
      show(s.scene, '$scene');
      text(', you walk over to the great window overlooking Ikaanos, while your ');
      show(t.callit, '_callit');
      text(' remains at the office desk. ');
    }
    text(' ');
  }
  text(' ');
  if (s.hadpussy) {
    text(' ');
    if (s.sexscene === 1) {
      text('  ');
      if (s.bedroom === 1) {
        text('You lay yourself down on your small bed, after having ejaculated ');
        show(s.scene, '$scene');
        text('. You try to make some room for her on the dirty bedsheets beside you.');
      }
      text(' ');
      if (s.bedroom === 2) {
        text('You’re stretching out over your bed, feeling very relaxed after having ejaculated ');
        show(s.scene, '$scene');
        text('. ');
      }
      text(' ');
      if (s.bedroom >= 3) {
        text("You've just fallen over your soft, luxurious bed-sheets. You feel very relaxed after having ejaculated ");
        show(s.scene, '$scene');
        text('.  ');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text('  ');
      if (s.liveroom === 1) {
        text('After dumping your load ');
        show(s.scene, '$scene');
        text(', you lean back over your old couch and relax for a while.');
      }
      text(' ');
      if (s.liveroom === 2) {
        text(
          'The intercourse has concluded and you’re leaning back over your couch in the living room. You’re feeling great, having just sprayed your load ',
        );
        show(s.scene, '$scene');
        text('.');
      }
      text(' ');
      if (s.liveroom === 3) {
        text("You're leaning back over your luxurious delver sofa. You’ve just sprayed your semen ");
        show(s.scene, '$scene');
        text(' and feel great!');
      }
      text(' ');
      if (s.liveroom === 4) {
        text(
          'You enjoy the soft feeling from the exotic fish scales in your sofa as you lean back and let out a sigh, having just ejaculated ',
        );
        show(s.scene, '$scene');
        text('. You make some room for her to cradle up beside you.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text('  You’re in your kitchen, where you’ve just dropped a large load ');
      show(s.scene, '$scene');
      text(' after having fucked her vaginally.  ');
    }
    text(' ');
    if (s.sexscene === 4) {
      text(' After dumping your load ');
      show(s.scene, '$scene');
      text(", you lay down on one of the narrow sofas that's standing next to the sacred RPG table.  ");
    }
    text(' ');
    if (s.sexscene === 5) {
      text(' After dumping your load ');
      show(s.scene, '$scene');
      text(
        ', you take a small walk around the office, attempting to loosen the stiffness in your legs. The girl remains at the desk, obviously exhausted after the intense session. ',
      );
    }
    text(' ');
  }
}
