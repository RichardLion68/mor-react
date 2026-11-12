// Migrated from Twine passage "HorseText".
import { html, s, show, text } from '../../api';

export const meta = { name: 'HorseText', tags: [] };

export default function p_HorseText() {
  if (s.stable <= 9) {
    text(' ');
    if (s.event1 === true) {
      text(' ');
      show(s.girlname, '$girlname');
      html(
        " is now a member of White Stables! She'll be unavailable during her <em>activity block</em>" +
          ' between 6 pm and 8 pm each day. ',
      );
      s.event1 = false;
      text(' ');
    }
    text(' ');
    if (s.action === 1) {
      text(' ');
      if (s.action1 === false) {
        text(
          " Giving a girl a horse of her own is a great gift that'll bring much joy and appreciation. Instead of turning to the current available companion horses, ",
        );
        show(s.girlname, '$girlname');
        html(' now tends to her own animal and has the ultimate responsibility for its well-being. <br><br><br>');
      }
      text(' ');
      if (s.action1 === true) {
        text(' Horse (Standard) added to your personal stable! ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      if (s.action1 === false) {
        html(
          ' A pure-bred is but a mere dream for many teenage girls at the school. This is a documented Romanov horse, trained since an early age and capable of pristine gallop and advanced dressage. <br>' +
            '<br> Price below includes trade-in of current horse (standard). ',
        );
      }
      text(' ');
      if (s.action1 === true) {
        text(' Horse (pure-bred) added to your personal stable! ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      if (s.action1 === false) {
        html(
          ' Champion horses are reserved for just a few lucky girls. A winner of several competitions, the champion stands shining and tall – impressing everyone who pass it on the streets. <br>' +
            '<br> Price below includes trade-in of current horse (pure-bred). ',
        );
      }
      text(' ');
      if (s.action1 === true) {
        text(' Horse (champion) added to your personal stable! ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 4) {
      text(' ');
      if (s.action1 === false) {
        text(
          ' Upgrading the girl’s gear to a decorated leather saddle, with a set of gold-crested bridles, will remove any lingering doubts that ',
        );
        show(s.girlname, '$girlname');
        text(' hails from a poor background. ');
      }
      text(' ');
      if (s.action1 === true) {
        text(' Gear added to saddle chamber! ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 5) {
      text(' ');
      if (s.action1 === false) {
        text(' Buy your slave a set of sexy, tight pants and a matching vest with a brown shirt. A sign that ');
        show(s.girlname, '$girlname');
        text(' and her guardian take riding seriously. ');
      }
      text(' ');
      if (s.action1 === true) {
        text(' "Riding clothes" added to slave inventory! ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.stable >= 10) {
    text(' ');
    if (s.event1 === true) {
      text(' ');
      show(s.girlname, '$girlname');
      html(
        " is now active at Muller's barn! She'll be unavailable for interaction during her <em>" +
          'activity block</em> between 6 pm and 8 pm each day. ',
      );
      s.event1 = false;
      text(' ');
    }
    text(' ');
    if (s.action === 1) {
      text(' ');
      if (s.action1 === false) {
        text(
          " Buying a girl her own horse is something really special that'll bring much joy and appreciation. Instead of turning to the current available companion horses, ",
        );
        show(s.girlname, '$girlname');
        html(' will tend to her own animal and have responsibility for its well-being. <br><br><br>');
      }
      text(' ');
      if (s.action1 === true) {
        text(' Horse (Standard) added to your personal stable! ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      if (s.action1 === false) {
        html(
          " Muller's barn is known for its fantastic racing horses that compete with White stable's Romanov champions. Lean, proud, and often grayish animals, measuring up to 5.9' in withers height, the thoroughbreds are a ghostly and impressive beast that'll make everyone turn their heads.  <br>" +
            '<br> Price below includes trade-in of current horse (standard). ',
        );
      }
      text(' ');
      if (s.action1 === true) {
        text(' Horse (thoroughbred) added to your personal stable! ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 4) {
      text(' ');
      if (s.action1 === false) {
        text(
          ' Upgrading the girl’s gear to a decorated leather saddle, with a set of gold-crested bridles, removes any lingering doubts that ',
        );
        show(s.girlname, '$girlname');
        text(' hails from a poor background. ');
      }
      text(' ');
      if (s.action1 === true) {
        text(' Gear added to saddle chamber! ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 5) {
      text(' ');
      if (s.action1 === false) {
        text(' Buy your slave a set of sexy tights and a matching vest with a brown shirt. A sign that ');
        show(s.girlname, '$girlname');
        text(' and her guardian take riding seriously. ');
      }
      text(' ');
      if (s.action1 === true) {
        text(' "Riding clothes" added to slave inventory! ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action1 === true) {
    s.action = 0;
  }
  text(' ');
  s.action1 = false;
}
