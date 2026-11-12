// Migrated from Twine passage "Gset" (tags: nobr).
import { action, el, goto, html, image, include, link, popup, s, text } from '../../api';

export const meta = { name: 'Gset', tags: ['nobr'] };

export default function p_Gset() {
  el('div', { class: 'socialholder' }, () => {
    image(s.imgpath + 'social.png');
  });
  el('div', { class: 'socialholder2' }, () => {
    el('div', { class: 'padd20right' }, () => {
      html(
        '<center> <div class="tex17px uppernocut"><strong>- THE WORLD -</strong></div>' +
          ' <div class="padd80left padd80right"><hr></div> </center>',
      );
      el('div', { class: 'padd20left' }, () => {
        if (s.diff === 1 || s.diff === 3) {
          text(' ');
          if (s.worldstart >= 1) {
            el('div', { class: 'tex13px' }, () => {
              include('Difftexts');
            });
          } else {
            text(' ');
            include('Difftexts');
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          include('Difftexts');
          text(' ');
        }
      });
    });
  });
  el('div', { class: 'socialholder3 padd40left' }, () => {
    html('<br>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'introrightchoice' }, () => {
        el('div', { class: 'ulsmall' }, () => {
          html('<div class="signvendor">DIFFICULTY</div><div class="tex12px"><br></div>');
          if (s.diff !== 1) {
            link('Sandbox', 'Ntrait', () => {
              s.diff = 1;
            });
          } else {
            html('<p class="ulsmallselect">Sandbox</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.diff !== 2) {
            link('Normal', 'Ntrait', () => {
              s.diff = 2;
            });
          } else {
            html('<p class="ulsmallselect">Normal</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.diff !== 3) {
            link('Grimdark', 'Ntrait', () => {
              s.diff = 3;
            });
          } else {
            html('<p class="ulsmallselect">Grimdark</p>');
          }
        });
        html(
          '<br><br><div class="signvendor">WORLD SETTINGS</div><div class="tex8px"><br></div><strong>' +
            'A Dying World</strong><br>',
        );
        el('div', { class: 'padd20left padd20right' }, () => {
          if (s.worldstart !== 1) {
            el('div', { class: 'row ulexsmall' }, () => {
              action('on', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                s.worldstart = 1;
                text(' ');
              });
              html('<p class="ulexsmallselect">off</p>');
            });
          }
          text(' ');
          if (s.worldstart === 1) {
            el('div', { class: 'row ulexsmall' }, () => {
              html('<p class="ulexsmallselect">on</p>');
              action('off', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                delete s.worldstart;
                text(' ');
              });
            });
          }
        });
        html('<br><strong>Ironman</strong><br>');
        el('div', { class: 'padd20left padd20right' }, () => {
          if (s.ironman !== 1) {
            el('div', { class: 'row ulexsmall' }, () => {
              action('on', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                s.ironman = 1;
                text(' ');
              });
              html('<p class="ulexsmallselect">off</p>');
            });
          }
          text(' ');
          if (s.ironman === 1) {
            el('div', { class: 'row ulexsmall' }, () => {
              html('<p class="ulexsmallselect">on</p>');
              action('off', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                delete s.ironman;
                text(' ');
              });
            });
          }
        });
        html('<br>');
        el('strong', {}, () => {
          if (s.dengi_days >= 1) {
            action('Dengi invasion', () => {
              text(' ');
              s.tutorial = 301;
              text(' ');
              popup('QuestTexts');
            });
          } else {
            text('Dengi invasion');
          }
          text(' ');
        });
        html('<br>');
        el('div', { class: 'padd20left padd20right' }, () => {
          if (s.dengi_days === undefined) {
            el('div', { class: 'row ulexsmall' }, () => {
              action('on', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                s.dengi_days = 1000;
                text(' ');
              });
              html('<p class="ulexsmallselect">off</p>');
            });
          }
          text(' ');
          if (s.dengi_days >= 1) {
            el('div', { class: 'row ulexsmall' }, () => {
              html('<p class="ulexsmallselect">on</p>');
              action('off', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                delete s.dengi_days;
                text(' ');
              });
            });
          }
        });
      });
      el('div', { class: 'introrightchoice padd50left' }, () => {
        html('<div class="signvendor">Dice rolls</div>');
        el('div', { class: 'ulsmall' }, () => {
          html('<div class="tex12px"><br></div>');
          if (s.dice !== 1) {
            link('1D100', 'Ntrait', () => {
              s.dice = 1;
            });
          } else {
            html('<p class="ulsmallselect">1D100</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.dice !== 2) {
            link('2D50', 'Ntrait', () => {
              s.dice = 2;
            });
          } else {
            html('<p class="ulsmallselect">2D50</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.dice !== 3) {
            link('5D20', 'Ntrait', () => {
              s.dice = 3;
            });
          } else {
            html('<p class="ulsmallselect">5D20</p>');
          }
        });
        html(
          '<br><br><div class="signvendor">OTHER SETTINGS</div><div class="tex8px"><br></div><strong>' +
            'NSFW pics</strong><br>',
        );
        el('div', { class: 'padd20left padd20right' }, () => {
          if (s.nsfw === 1) {
            el('div', { class: 'row ulexsmall' }, () => {
              action('on', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                delete s.nsfw;
                text(' ');
              });
              html('<p class="ulexsmallselect">off</p>');
            });
          }
          text(' ');
          if (s.nsfw === undefined) {
            el('div', { class: 'row ulexsmall' }, () => {
              html('<p class="ulexsmallselect">on</p>');
              action('off', () => {
                text(' ');
                goto('Ntrait');
                text(' ');
                s.nsfw = 1;
                text(' ');
              });
            });
          }
        });
      });
    });
  });
}
