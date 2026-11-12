// Migrated from Twine passage "SexScene".
import { s, show, text } from '../../api';

export const meta = { name: 'SexScene', tags: [] };

export default function p_SexScene() {
  if (s.oralnow && s.isjerking <= 0) {
    text(' ');
    if (s.sexscene === 1) {
      text(' ');
      if (s.bedroom === 1) {
        text("You're lying in your filthy bed");
      }
      text(' ');
      if (s.bedroom === 2) {
        text('You have placed yourself in your bed');
      }
      text(' ');
      if (s.bedroom === 3) {
        text("You're lying down in your luxurious bed");
      }
      text(' ');
      if (s.bedroom === 4) {
        text("You're lying in the middle of your great imperial bed");
      }
      text(' with ');
      show(s.girlname, '$girlname');
      text(' bent down over your lap. ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text('  ');
      if (s.liveroom === 1) {
        text("You're sitting on your old couch.");
      }
      text(' ');
      if (s.liveroom === 2) {
        text("You're sitting on your couch.");
      }
      text(' ');
      if (s.liveroom === 3) {
        text("You're sitting in your comfortable leather couch.");
      }
      text(' ');
      if (s.liveroom === 4) {
        text("You're sitting in your luxurious fish-scale couch.");
      }
      text(' ');
      if (s.jumpup === 0) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' is crammed between your legs, taking your penis in her mouth. ');
      } else {
        text(' ');
        show(s.girlname, '$girlname');
        text(' is kneeling beside you, taking your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(' penis in her mouth. ');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text(" You're sitting on a kitchen chair with ");
      show(s.girlname, '$girlname');
      text(' placed underneath the table. ');
    }
    text(' ');
    if (s.sexscene === 4) {
      text("  You're standing in the hallway between the kitchen and the living room, with ");
      show(s.girlname, '$girlname');
      text(' on her knees in front of you, where she is giving you a blowjob. ');
    }
    text(' ');
  }
  text(' ');
  if (s.analnow) {
    text(' ');
    if (s.sexscene === 1) {
      text('  ');
      if (s.bedroom === 1) {
        text("You're kneeling on your old bed, taking ");
        show(s.girlname, '$girlname');
        text(' in the ass.');
      }
      text(' ');
      if (s.bedroom === 2) {
        text("You're kneeling in your bed, taking ");
        show(s.girlname, '$girlname');
        text(' in her butt.');
      }
      text(' ');
      if (s.bedroom === 3) {
        text("You're kneeling in your luxurious bed, taking ");
        show(s.girlname, '$girlname');
        text(' in the ass.');
      }
      text(' ');
      if (s.bedroom === 4) {
        text("You're kneeling in the middle of your fantastic imperial bed, where you fuck ");
        show(s.girlname, '$girlname');
        text(' anally.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text('  ');
      if (s.liveroom === 1) {
        text("You're lying on top of ");
        show(s.girlname, '$girlname');
        text(', with your cock pressed between her buttocks.');
      }
      text(' ');
      if (s.liveroom === 2) {
        text("You're taking ");
        show(s.girlname, '$girlname');
        text(' anally in your sofa, pressing her down in the comfortable cushions.');
      }
      text(' ');
      if (s.liveroom === 3) {
        text("You're lying on top of ");
        show(s.girlname, '$girlname');
        text(', taking her anally in your luxurious delver sofa.');
      }
      text(' ');
      if (s.liveroom === 4) {
        text("You're lying on top of ");
        show(s.girlname, '$girlname');
        text(', taking her ass in your white, luxurious sofa.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text('  ');
      show(s.girlname, '$girlname');
      text(" is leaning against the kitchen sink, while you're fucking her anally. ");
    }
    text(' ');
  }
  text(' ');
  if (s.pussynow) {
    text(' ');
    if (s.sexscene === 1) {
      text('  ');
      if (s.pussyscene1 === true) {
        text("You're fucking ");
        show(s.girlnames, '$girlnames');
        text(' pussy in your bed, lying on top of her.');
      }
      text(' ');
      if (s.pussyscene3 === true) {
        show(s.girlname, '$girlname');
        text(' is sitting on top of you in the bed - riding your cock with her pussy.');
      }
      text(' ');
      if (s.pussyscene2 === true) {
        text("You're kneeling in your bed, fucking ");
        show(s.girlname, '$girlname');
        text(' vaginally from behind.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text('  ');
      if (s.pussyscene1 === true) {
        show(s.girlname, '$girlname');
        text(" is on her back in the sofa and you're lying between her legs, fucking her pussy.");
      }
      text(' ');
      if (s.pussyscene3 === true) {
        show(s.girlname, '$girlname');
        text(' is riding your cock in the sofa.');
      }
      text(' ');
      if (s.pussyscene2 === true) {
        text("You're taking ");
        show(s.girlname, '$girlname');
        text(' from behind in your sofa.');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text('  ');
      if (s.pussyscene1 === true) {
        show(s.girlname, '$girlname');
        text(" is lying on the kitchen table, while you're fucking her pussy.");
      }
      text(' ');
      if (s.pussyscene2 === true) {
        show(s.girlname, '$girlname');
        text(" is holding the kitchen table with her hands, as you're pounding her pussy from behind.");
      }
      text(' ');
      if (s.pussyscene3 === true) {
        show(s.girlname, '$girlname');
        text(' is riding your cock on the hard floor in the kitchen.');
      }
      text(' ');
    }
    text(' ');
  }
}
