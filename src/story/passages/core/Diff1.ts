// Migrated from Twine passage "Diff1" (tags: gray).
import { el, html, image, imageLink, link, s, text, timed } from '../../api';

export const meta = { name: 'Diff1', tags: ['gray'] };

export default function p_Diff1() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      html('<center><h2>- DIFFICULTY - </h2></center><br><div class="toptext"> <br> </div>');
      el('div', { class: 'row' }, () => {
        html('<div class="sidebox"> </div>');
        el('div', { class: 'introbox' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'agecho' }, () => {
              timed('1s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  html('<div class="vsmalltex"><br></div><center><h3>SANDBOX</h3></center>');
                  image(s.imgpath + 'ch/diff1.png');
                  html(
                    '<ul> <li>Retainer (+$70/day).</li> <li>Easier dice rolls.</li> <li>Reduced enemy damage.</li> </ul>' +
                      '<br>',
                  );
                  el('div', { class: 'padd10side' }, () => {
                    html(
                      ' The Two Moons smile upon You. <br><div class="tex10px"><br></div>' +
                        ' For a casual, easier experience. <br><br><div class="vsmalltex"><br></div>',
                    );
                    if (s.diff !== 1) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Diff', () => {
                          s.diff = 1;
                        });
                      });
                    }
                    text(' ');
                    if (s.diff === 1) {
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
                  image(s.imgpath + 'ch/diff2.png');
                  html(
                    '<ul> <li>Normal economy.</li> <li>Normal dice rolls.</li> <li>No combat modifications.</li> </ul>' +
                      '<br>',
                  );
                  el('div', { class: 'padd10side' }, () => {
                    html(
                      ' A classic playthrough. No special benefits, penalties or modifications that affect the game. <br>' +
                        '<br><div class="tex10px"><br></div><div class="vsmalltex"><br></div>',
                    );
                    if (s.diff !== 2) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Diff', () => {
                          s.diff = 2;
                        });
                      });
                    }
                    text(' ');
                    if (s.diff === 2) {
                      html('<p class="ulsmallselect">Select</p>');
                    }
                  });
                });
              });
            });
            el('div', { class: 'agecho' }, () => {
              timed('2s', () => {
                el('div', { class: 'fade-in1s' }, () => {
                  html('<div class="vsmalltex"><br></div><center><h3>GRIMDARK</h3></center>');
                  image(s.imgpath + 'ch/diff3.png');
                  html(
                    '<ul> <li>Tougher economy.</li> <li>Adds grittier Political Events.</li> <li>' +
                      'Increases bandit spawn rate.</li> </ul>',
                  );
                  el('div', { class: 'padd10side' }, () => {
                    html(
                      ' A fun and realistic playthrough that requires the player to use more strategic planning. <br><br>' +
                        '<div class="tex10px"><br></div><div class="vsmalltex"><br></div>',
                    );
                    if (s.diff !== 3) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Select', 'Diff', () => {
                          s.diff = 3;
                        });
                      });
                    }
                    text(' ');
                    if (s.diff === 3) {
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
              imageLink(s.imgpath + 'Butt/arrow.png', 'Creation2');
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
