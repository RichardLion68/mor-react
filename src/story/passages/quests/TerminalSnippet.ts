// Migrated from Twine passage "TerminalSnippet".
import { audio, el, html, include, s, show, t, text } from '../../api';

export const meta = { name: 'TerminalSnippet', tags: [] };

export default function p_TerminalSnippet() {
  include('Terminal');
  html('<br><br><br>');
  if (s.execute === false) {
    html('<br><b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENT TO EXECUTE.</center></b><br><br>');
  }
  html('<br><br>');
  if (s.execute === true) {
    html('<br><br>');
    if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
      html('<br><br><br><br>');
      if (s.string1 === 4 && s.string2 === 4 && s.string3 === 1 && s.string4 === 1) {
        html('<br><br><b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b><br>');
        s.open = true;
        html('<br>');
        t.opendoor = true;
        html('<br>');
      } else {
        html('<br><b><center><br>ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN.<br></center></b><br><br>');
        s.string1 = -1;
        html('<br>');
        s.string2 = -1;
        html('<br>');
        s.string3 = -1;
        html('<br>');
        s.string4 = -1;
        html('<br>');
        s.execute = false;
        html('<br><br><br>');
        audio('denied', 'play');
        html('<br><br><br>');
      }
      html('<br>');
    }
    html('<br><br><br>');
    if (s.execute === true) {
      html('<br>');
      if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
        html('<br><b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b><br><br>');
        s.string1 = -1;
        html('<br>');
        s.string2 = -1;
        html('<br>');
        s.string3 = -1;
        html('<br>');
        s.string4 = -1;
        html('<br>');
        s.execute = false;
        html('<br>');
      }
      html('<br>');
    }
    html('<br>');
  }
  html('<br><br><br><br><br><br><br>');
  el('center', {}, () => {
    el('h3', {}, () => {
      el('b', {}, () => {
        html('<br>');
        if (s.string1 >= 0) {
          show(s.string1, '$string1');
        } else {
          text('_');
        }
        text(' - ');
        if (s.string2 >= 0) {
          show(s.string2, '$string2');
        } else {
          text('_');
        }
        text(' - ');
        if (s.string3 >= 0) {
          show(s.string3, '$string3');
        } else {
          text('_');
        }
        text(' - ');
        if (s.string4 >= 0) {
          show(s.string4, '$string4');
        } else {
          text('_');
        }
        html('<br>');
      });
    });
  });
  html('<br>');
}
