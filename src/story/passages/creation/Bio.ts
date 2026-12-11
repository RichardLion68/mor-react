// Migrated from Twine passage "Bio" (tags: nobr).
import {
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  replace,
  s,
  show,
  t,
  text,
  textbox,
} from '../../api';

export const meta = { name: 'Bio', tags: ['nobr'] };

export default function p_Bio() {
  el('div', { class: 'socialholder' }, () => {
    image(s.imgpath + 'social.png');
  });
  t.title = 'None';
  if (s.back_doc >= 3) {
    t.title = 'Doctor';
  }
  if (s.back_aca >= 3) {
    t.title = 'Professor';
  }
  if (s.back_hunt >= 3) {
    t.title = 'Huntmaster';
  }
  if (s.back_sold >= 3) {
    t.title = 'Captain';
  }
  if (s.back_slave >= 3) {
    t.title = 'Slave Owner';
  }
  if (s.back_bus >= 3) {
    t.title = 'Entrepreneur';
  }
  if (s.back_spy >= 3) {
    t.title = 'Spymaster';
  }
  el('div', { class: 'socialholder2' }, () => {
    if (s.changename !== true) {
      el('div', { class: 'padd20right' }, () => {
        el('center', {}, () => {
          el('div', { class: 'tex17px uppernocut' }, () => {
            el('strong', {}, () => {
              text('- ');
              show(s.pcFirstName, '$pcFirstName');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              text(' -');
            });
          });
          html('<div class="padd80left padd80right"><hr></div>');
        });
        if (s.mcfam >= 100) {
          text(' ');
          if (s.wifename === undefined) {
            s.wifename = 'Belle';
          }
          text(' ');
          if (s.dauname === undefined) {
            s.dauname = 'Holly';
          }
          text(' ');
          if (s.sonname === undefined) {
            s.sonname = 'John';
          }
          text(' ');
        }
        el('div', { class: 'padd80left' }, () => {
          html('<strong>AGE:</strong> ');
          show(s.masterage, '$masterage');
          html('.<br><strong>TITLE:</strong> ');
          show(t.title, '_title');
          html('.<br><strong>FAMILY:</strong> ');
          if (s.mcfam >= 100) {
            show(s.wifename, '$wifename');
            text(' (wife, aged 35), ');
            show(s.dauname, '$dauname');
            text(' (daughter, aged 12) and ');
            show(s.sonname, '$sonname');
            text(' (son, aged 16)');
          } else {
            text('None');
          }
          text('. ');
        });
      });
    } else {
      el('center', {}, () => {
        html('<strong>FIRST NAME</strong><br>');
        textbox('$pcFirstName', '');
        html('<br><br><strong>LAST NAME</strong><br>');
        textbox('$pcLastName', '');
        html('<br><br><br>');
        el('div', { class: 'ulsmall' }, () => {
          action('set name!', () => {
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
              goto('Ntrait');
              text('         ');
              delete s.changename;
              text(' \t');
            }
            text(' ');
          });
        });
        html('<span id="input-error"></span><br>');
        el('em', {}, () => {
          el('div', { class: 'ulsmall' }, () => {
            link('Random', 'Ntrait', () => {
              s.ranna = true;
            });
          });
        });
      });
    }
  });
  if (s.changename !== true) {
    el('div', { class: 'ranna' }, () => {
      hovertip('randomize new name', () => {
        text(' ');
        imageLink(s.imgpath + 'Butt/changer2.png', 'Ntrait', () => {
          s.ranna = true;
        });
        text(' ');
      });
    });
    el('div', { class: 'socialholder5' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholder ulvsmall' }, () => {
          if (s.masterage >= 21) {
            link('Younger', 'Ntrait', () => {
              s.masterage -= 3;
            });
          } else {
            html('<p class="ulvsmallused">younger</p>');
          }
        });
        el('div', { class: 'resholder ulvsmall' }, () => {
          link('rename', 'Ntrait', () => {
            s.changename = true;
          });
        });
        el('div', { class: 'resholder ulvsmall' }, () => {
          if (s.masterage <= 64) {
            link('older', 'Ntrait', () => {
              s.masterage += 3;
            });
          } else {
            html('<p class="ulvsmallused">older</p>');
          }
        });
      });
    });
  } else {
    text(' ');
  }
  el('div', { class: 'socialholder3 padd36left' }, () => {
    if (s.charpage === undefined) {
      s.charpage = 1;
    }
    el('center', {}, () => {
      el('div', { class: 'row' }, () => {
        html('<div class="resholder"></div>');
        el('div', { class: 'resholder right' }, () => {
          html('<div class="tex7px"><br></div><br>');
          if (s.charpage >= 2) {
            el('div', { class: 'lighthover' }, () => {
              imageLink(s.imgpath + 'Butt/carrowleft.png', 'Ntrait', () => {
                s.charpage -= 1;
              });
            });
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/carrowleft.png');
            });
          }
        });
        el('div', { class: 'resholder padd10top' }, () => {
          html('<br>');
          el('strong', {}, () => {
            text('PAGE ');
            show(s.charpage, '$charpage');
          });
        });
        el('div', { class: 'resholder left' }, () => {
          html('<div class="tex7px"><br></div><br>');
          if (s.charpage <= 3) {
            el('div', { class: 'lighthover' }, () => {
              imageLink(s.imgpath + 'Butt/carrowright.png', 'Ntrait', () => {
                s.charpage += 1;
              });
            });
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/carrowright.png');
            });
          }
        });
        html('<div class="resholder"></div>');
      });
    });
    html('<br>');
    if (s.charpage === 1) {
      el('div', { class: 'row' }, () => {
        t.charid = 1;
        include('AgeChoBox');
        t.charid = 2;
        include('AgeChoBox');
      });
      html('<br><div class="tex8px"><br></div>');
      el('div', { class: 'row' }, () => {
        t.charid = 3;
        include('AgeChoBox');
        t.charid = 4;
        include('AgeChoBox');
      });
    }
    text(' ');
    if (s.charpage === 2) {
      el('div', { class: 'row' }, () => {
        t.charid = 5;
        include('AgeChoBox');
        t.charid = 6;
        include('AgeChoBox');
      });
      html('<br><div class="tex8px"><br></div>');
      el('div', { class: 'row' }, () => {
        t.charid = 7;
        include('AgeChoBox');
        t.charid = 8;
        include('AgeChoBox');
      });
    }
    text(' ');
    if (s.charpage === 3) {
      el('div', { class: 'row' }, () => {
        t.charid = 9;
        include('AgeChoBox');
        t.charid = 10;
        include('AgeChoBox');
      });
      html('<br><div class="tex8px"><br></div>');
      el('div', { class: 'row' }, () => {
        t.charid = 11;
        include('AgeChoBox');
        t.charid = 12;
        include('AgeChoBox');
      });
    }
    text(' ');
    if (s.charpage === 4) {
      el('div', { class: 'row' }, () => {
        t.charid = 13;
        include('AgeChoBox');
        t.charid = 14;
        include('AgeChoBox');
      });
      html('<br><div class="tex8px"><br></div>');
      el('div', { class: 'row' }, () => {
        t.charid = 15;
        include('AgeChoBox');
        t.charid = 16;
        include('AgeChoBox');
      });
    }
  });
}
