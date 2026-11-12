// Migrated from Twine passage "AgeCho1" (tags: gray).
import { el, html, imageLink, link, s, text, timed } from '../../api';

export const meta = { name: 'AgeCho1', tags: ['gray'] };

export default function p_AgeCho1() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      html('<center><h2>- CHARACTER AGE - </h2></center><br><div class="toptext"> <br> </div>');
      el('div', { class: 'row' }, () => {
        html('<div class="sidebox"> </div>');
        el('div', { class: 'introbox' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'agecho' }, () => {
              timed('1s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  if (s.state === 0) {
                    html(' <img src="C:Telsior/Pics/Player/age1.jpg"> ');
                  } else {
                    html(' <img src="Pics/Player/age1.jpg"> ');
                  }
                  html(
                    '<div class="vsmalltex"><br></div><center><b>YOUNG</b></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>WILLPOWER -3</li> <li>INTELLIGENCE -3</li> <li>DEXTERITY +5</li>' +
                      ' </ul>',
                  );
                  el('div', { class: 'padd5' }, () => {
                    html(
                      ' Small bonus when persuading or seducing the opposite sex.  <br><br><div class="vsmalltex"><br>' +
                        '</div>',
                    );
                    if (s.event1 === false) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'AgeCho', () => {
                          s.event1 = true;
                          s.event2 = false;
                          s.event3 = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event1 === true) {
                      html('<p class="ulsmallselect">Select</p>');
                    }
                  });
                });
              });
            });
            el('div', { class: 'agecho' }, () => {
              timed('1.5s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  if (s.state === 0) {
                    html(' <img src="C:/Telsior/Pics/Player/age2.jpg" class="center"> ');
                  } else {
                    html(' <img src="Pics/Player/age2.jpg" class="center"> ');
                  }
                  html(
                    '<div class="vsmalltex"><br></div><center><b>PRIME</b></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>WILLPOWER +1</li> <li>INTELLIGENCE +1</li> <li>DEXTERITY -1</li>' +
                      ' </ul>',
                  );
                  el('div', { class: 'padd5' }, () => {
                    html(
                      ' No special seduction bonuses or penalties applied. <br><br><div class="vsmalltex"><br></div>',
                    );
                    if (s.event2 === false) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'AgeCho', () => {
                          s.event2 = true;
                          s.event1 = false;
                          s.event3 = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event2 === true) {
                      html('<p class="ulsmallselect">Select</p>');
                    }
                  });
                });
              });
            });
            el('div', { class: 'agecho' }, () => {
              timed('2s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  if (s.state === 0) {
                    html(' <img src="C:/Telsior/Pics/Player/age3.jpg" class="center"> ');
                  } else {
                    html(' <img src="Pics/Player/age3.jpg" class="center"> ');
                  }
                  html(
                    '<div class="vsmalltex"><br></div><center><b>MIDDLE-AGED</b></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>WILLPOWER +3</li> <li>Knowledge skills +3</li> <li>' +
                      'DEXTERITY -3</li> </ul>',
                  );
                  el('div', { class: 'padd5' }, () => {
                    html(
                      ' Seduction and persuasion penalty when interacting with younger females. <br><br>' +
                        '<div class="vsmalltex"><br></div>',
                    );
                    if (s.event3 === false) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'AgeCho', () => {
                          s.event3 = true;
                          s.event2 = false;
                          s.event1 = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event3 === true) {
                      html('<p class="ulsmallselect">Select</p>');
                    }
                  });
                });
              });
            });
          });
        });
        el('div', { class: 'sidebox' }, () => {
          html(
            '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
              '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
              '<br><br><br><br><br><br><br><br>',
          );
          el('div', { class: 'zoom' }, () => {
            if (s.event3 === true || s.event2 === true || s.event1 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/arrow.png', 'Settings1');
              text(' ');
            }
          });
        });
      });
      html(
        '<div class="smalltex"><br></div><div class="row"> <div class="lowertext"> <div class="row">' +
          ' <div class="buttext"></div> <div class="buttext"> </div> </div> </div> </div>',
      );
    });
  });
}
