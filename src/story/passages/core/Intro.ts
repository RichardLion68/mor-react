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
            el('div', { class: 'padd10side' }, () => {
              el('b', {}, () => {
                text(' ');
                fadeIn('2s', () => {
                  text(
                    " Three centuries ago, the planet of Raana harbored one of humanity's greatest hopes - the prosperous ",
                  );
                  action('Ikaanos Colony', () => {
                    s.history = 26;
                    popup('History');
                  });
                  text(' - a long-sought solution to the soaring overpopulation of ');
                  action('Earth', () => {
                    s.history = 19;
                    popup('History');
                  });
                  html(
                    ". But an incident abruptly severed the gateway into Raana's solar system after a few decades, forcing the colony to fend for itself, oblivious to what caused the separation from its home planet. <br>" +
                      '<div class="smalltex"><br></div> Despite Ikaanos\' ability to construct a ',
                  );
                  action('glorious city', () => {
                    s.history = 1;
                    popup('History');
                  });
                  text(' and populate a large area, ');
                  action('The Severance', () => {
                    s.history = 2;
                    popup('History');
                  });
                  html(
                    " from Earth was nothing but a cataclysmic catastrophe that spiraled Raana's promising civilization into violence and poverty. Of course, humanity, as it always does, eventually adapted to the new ways and transformed chaos into a working feudal-like society over the following decades. But the new world was nothing like the prosperous planet from where the Ikaanians hailed. Gone were the times of quantum space travel and equality; Raana's new warlords now counted their might in slaves, loyal mercenaries and firepower. <br>" +
                      '<div class="smalltex"><br></div>',
                  );
                  el('div', { class: 'lowbottom4' }, () => {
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
