// Migrated from Twine passage "Intro" (tags: gray).
import { action, audio, el, fadeIn, html, link, popup, s, text, timed } from '../../api';

export const meta = { name: 'Intro', tags: ['gray'] };

export default function p_Intro() {
  if (s.epic === true) {
    text(' ');
    audio('epicbutt2', 'volume', 1.2, 'play');
    text(' ');
    delete s.epic;
    text(' ');
  }
  text(' ');
  timed('1s', () => {
    el('div', { class: 'fade-in2s' }, () => {
      el('div', { id: 'borderwrapem' }, () => {
        el('div', { id: 'introwrapper' }, () => {
          el('div', { class: 'intropics' }, () => {
            if (s.state === 0) {
              html('<img src="Pics/raana.png">');
            }
            text(' ');
            if (s.state === 1) {
              html('<img src="Pics/raana.png">');
            }
          });
          delete s.release;
          delete s.break;
          el('div', { class: 'bottomtext' }, () => {
            html('<div class="tex7px"><br></div><center><h3>- INTRODUCTION - </h3></center>');
            el('div', { class: 'padd100side' }, () => {
              el('b', {}, () => {
                text(' ');
                fadeIn('2s', () => {
                  text(
                    " Three centuries ago, the planet of Raana represented one of humanity's greatest hopes - the prosperous ",
                  );
                  action('Ikaanos Colony', () => {
                    s.history = 26;
                    popup('History');
                  });
                  text(' - founded as a long-awaited solution to the crippling overpopulation of ');
                  action('Earth', () => {
                    s.history = 19;
                    popup('History');
                  });
                  html(
                    ". But after only a few decades, a mysterious incident severed the gateway to Raana's solar system, leaving the colony isolated and forced to survive on its own, unaware of what had caused its sudden separation from the homeworld. <br>" +
                      '<div class="smalltex"><br></div> Despite Ikaanos\' success in building a ',
                  );
                  action('glorious city', () => {
                    s.history = 1;
                    popup('History');
                  });
                  text(' and settling vast stretches of land, ');
                  action('The Severance', () => {
                    s.history = 2;
                    popup('History');
                  });
                  html(
                    " proved catastrophic, plunging Raana's once-promising civilization into violence, poverty and despair. Yet humanity, as it so often does, eventually adapted. Over the following decades, the chaos gradually gave way to a functioning, feudal-like society. But this new world bore little resemblance to the prosperous civilization from which the Ikaanians had come. The age of quantum space travel and equality was gone, replaced by ruthless warlords who measured their power in slaves, loyal mercenaries and firepower. <br>" +
                      '<div class="smalltex"><br></div>',
                  );
                  el('div', { class: 'lowbottom4' }, () => {
                    html('<br>');
                    el('div', { class: 'ulsmall' }, () => {
                      link('Continue', 'Creation1', () => {
                        s.pic = 1;
                      });
                    });
                  });
                });
                text(' ');
              });
            });
          });
        });
      });
    });
  });
}
