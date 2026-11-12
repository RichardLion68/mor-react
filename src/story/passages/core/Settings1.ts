// Migrated from Twine passage "Settings1" (tags: gray).
import { el, html, image, imageLink, link, s, text, timed } from '../../api';

export const meta = { name: 'Settings1', tags: ['gray'] };

export default function p_Settings1() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      html('<center><h2>- DICE ROLLS - </h2></center><br><div class="toptext"> <br> </div>');
      el('div', { class: 'row' }, () => {
        html('<div class="sidebox"> </div>');
        el('div', { class: 'introbox' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'agecho' }, () => {
              timed('1s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  html('<div class="vsmalltex"><br></div><center><h3>CLASSIC</h3></center>');
                  image(s.imgpath + 'ch/d100.png');
                  html('<ul> <li>1D100.</li> <li>Swingy.</li> <li>Old-school RPG.</li> </ul><br><br>');
                  el('div', { class: 'padd10side' }, () => {
                    html(
                      " Skill rolls have a wide variance. Almost anything can happen if you're lucky. Only high skill levels will impact roll outcomes. <br>" +
                        '<br><div class="vsmalltex"><br></div>',
                    );
                    if (s.dice !== 1) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Settings', () => {
                          s.dice = 1;
                        });
                      });
                    }
                    text(' ');
                    if (s.dice === 1) {
                      html('<p class="ulsmallselect">Select</p>');
                    }
                  });
                });
              });
            });
            el('div', { class: 'agecho' }, () => {
              timed('1.5s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  html('<div class="vsmalltex"><br></div><center><h3>NORMAL</h3></center>');
                  image(s.imgpath + 'ch/d50.png');
                  html('<ul> <li>2D50.</li> <li>Stable dice rolls.</li> <li>Medium spread.</li> </ul><br><br>');
                  el('div', { class: 'padd10side' }, () => {
                    html(
                      ' Dice rolls are a little less swingy than "classic" but still offer surprises both in early and late game playthroughs. <br>' +
                        '<br><br><div class="vsmalltex"><br></div>',
                    );
                    if (s.dice !== 2) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Settings', () => {
                          s.dice = 2;
                        });
                      });
                    }
                    text(' ');
                    if (s.dice === 2) {
                      html('<p class="ulsmallselect">Select</p>');
                    }
                  });
                });
              });
            });
            el('div', { class: 'agecho' }, () => {
              timed('2s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  html('<div class="vsmalltex"><br></div><center><h3>REALISTIC</h3></center>');
                  image(s.imgpath + 'ch/d20.png');
                  html('<ul> <li>5D20.</li> <li>Predictable dice rolls.</li> <li>Low spread.</li> </ul><br><br>');
                  el('div', { class: 'padd10side' }, () => {
                    html(
                      ' Most skill rolls will end in the 30-70 range. Surprises are very rare. More successes during rolls if your skill level is high. <br>' +
                        '<br><div class="vsmalltex"><br></div>',
                    );
                    if (s.dice !== 3) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Settings', () => {
                          s.dice = 3;
                        });
                      });
                    }
                    text(' ');
                    if (s.dice === 3) {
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
            if (s.dice !== undefined) {
              imageLink(s.imgpath + 'Butt/arrow.png', 'Diff1');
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
