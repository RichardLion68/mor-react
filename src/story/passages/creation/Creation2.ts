// Migrated from Twine passage "Creation2" (tags: gray).
import { action, el, goto, html, include, replace, s, text, textbox } from '../../api';

export const meta = { name: 'Creation2', tags: ['gray'] };

export default function p_Creation2() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      include('StatsFromSex');
      el('div', { class: 'intropics' }, () => {
        if (s.state === 0) {
          html('<img src="Pics/intro1.png">');
        }
        text(' ');
        if (s.state === 1) {
          html('<img src="Pics/intro1.png">');
        }
      });
      el('div', { class: 'bottomtext' }, () => {
        html('<center><h3>- CHARACTER NAME - </h3></center><br>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'nametext' }, () => {
            el('b', {}, () => {
              html(' <strong>FIRST NAME</strong><br>');
              textbox('$pcFirstName', '');
              html('<br><br><strong>LAST NAME</strong><br>');
              textbox('$pcLastName', '');
              html('<br><br><br>');
              el('div', { class: 'ulsmall' }, () => {
                action('Continue', () => {
                  text(' \t');
                  s.pcFirstName = s.pcFirstName.trim();
                  text(' \t');
                  s.pcLastName = s.pcLastName.trim();
                  text(' \t');
                  if (s.pcFirstName === '') {
                    text(' \t\t');
                    replace('#input-error', () => {
                      html('<center>Please enter a first name.</center>');
                    });
                    text(' \t');
                  } else if (s.pcLastName === '') {
                    text(' \t\t');
                    replace('#input-error', () => {
                      html('<center>Please enter a last name.</center>');
                    });
                    text(' \t');
                  } else {
                    text(' \t\t');
                    goto('Review');
                    text(' \t');
                  }
                  text(' ');
                });
              });
              html('<span id="input-error"></span> ');
            });
          });
        });
      });
    });
  });
}
