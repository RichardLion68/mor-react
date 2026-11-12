// Migrated from Twine passage "HomeReturn".
import { html, s, show, t, text } from '../../api';

export const meta = { name: 'HomeReturn', tags: [] };

export default function p_HomeReturn() {
  if (s.ver >= 10830) {
    text(' ');
    if (t.noblow === true) {
      text(' ');
      s.noshow = true;
      html(
        " Despite your instructions to awake you with a blowjob, there's no interest from your servant to fulfill her commitment. <br>" +
          '<br>' +
          " You're left alone in your bed, pondering upon techniques to enhance the obedience of your bed slave. <br>" +
          '<br>',
      );
    }
    text(' ');
    if (s.moblow >= 0) {
      text(' ');
      s.nodel = true;
      text(' ');
      s.noshow = true;
      text(' ');
      if (s.moblow === 0) {
        html(" You've decided to cancel the blowjob offered by your diligent servant. <br><br>");
      }
      text(' ');
      if (s.moblow === 1) {
        text(" You've decided to end the blowjob before ejaculating, saving your load for another occasion.  ");
      }
      text(' ');
      if (s.moblow === 2) {
        text(" You're left alone in your bed, bathing in a cloud of sexual gratification. ");
      }
      html('<br><br>');
      delete s.blowngirl;
      delete s.avIn_blowngirl;
      delete s.moblow;
    }
    text(' ');
  } else {
    text(' ');
    if (t.noblow === true && s.avatars >= 1) {
      text(' ');
      s.noshow = true;
      text(' Despite your instructions to awake ');
      if (s.morningblow === true && s.avIn_morningblow === true) {
        text('their');
      } else {
        text('her');
      }
      text(" master with a blowjob, there's no interest ");
      if (s.morningblow === true && s.avIn_morningblow === true) {
        text('from either of your slaves to perform their duties');
      } else {
        text('from your slave to fulfill her commitment');
      }
      html(
        '. <br><br>' + " You're left alone in your bed, pondering upon techniques to enhance the obedience of your ",
      );
      if (s.avatars >= 2) {
        text(' slaves');
      } else {
        text('slave');
      }
      html('. <br><br>');
      if (s.morningblow === true && s.blowgirl === 0 && s.bondage <= 0) {
        text(' ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Defiance (+1)</strong> has increased! ');
        s.defcount += 2;
        html('<br><br>');
      }
      text(' ');
      if (s.morningblow === true && s.blowgirl === 0 && s.bondage >= 1 && s.avatars >= 1) {
        text(' It takes a couple of minutes before you remember - you left ');
        show(s.girlname, '$girlname');
        text(" in your basement over the night, where she's still ");
        if (s.bondage !== 3) {
          text('tied up');
        } else {
          text('strapped to the chair');
        }
        html('. <br><br>');
      }
      text(' ');
      if (s.avIn_morningblow === true && s.avIn_blowgirl === 0 && s.avIn_bondage <= 0 && s.avatars >= 2) {
        text(' ');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(' <strong>Defiance (+1)</strong> has increased! ');
        s.avIn_defcount += 2;
        html('<br><br>');
      }
      text(' ');
      if (s.avIn_morningblow === true && s.avIn_blowgirl === 0 && s.avIn_bondage >= 1 && s.avatars >= 2) {
        text(" Ah, that's right. You left ");
        show(s.avIn_girlname, '$avIn_girlname');
        html(" in your basement over the night, where she's still involved in a bondage session. <br><br>");
      }
      text(' ');
    }
    text(' ');
    if (s.moblow >= 0) {
      text(' ');
      s.noshow = true;
      text(' ');
      if (s.moblow === 0) {
        text(" You've decided to cancel the blowjob offered by ");
        if (s.blowngirl === 1 && s.avIn_blowngirl !== 1) {
          text('your slave');
        } else {
          text('your diligent slaves');
        }
        html('. <br><br>');
        if (s.blowngirl === 1 && s.avIn_blowngirl !== 1) {
          text('She leaves');
        } else {
          text('They leave');
        }
        text(' you alone in your bed, where you ponder about other more important matters for now. ');
      }
      text(' ');
      if (s.moblow === 1) {
        text(" You've decided to end the blowjob before ejaculating, saving your load for another occasion.  ");
      }
      text(' ');
      if (s.moblow === 2) {
        text(" You're left alone in your bed, bathing in a cloud of sexual gratification. ");
      }
      html('<br><br>');
      delete s.blowngirl;
      delete s.avIn_blowngirl;
      delete s.moblow;
    }
    text('  ');
  }
}
