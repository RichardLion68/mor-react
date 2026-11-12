// Migrated from Twine passage "Abbey" (tags: nobr gray no-transition).
import { el, html, image, include, link, s, text } from '../../api';

export const meta = { name: 'Abbey', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_Abbey() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 17;
          html('<div class="headsign">WESTSIDE ABBEY</div>');
          if (s.action === 0) {
            html(
              " You enter the sacred grounds of Westside Abbey. This is one of Ikaanos' oldest nunneries, built especially for women that are searching for spiritual guidance.  <br>" +
                '<br>' +
                " The Abbey also houses a convent where girls of all ages can learn important skills - under a strict code of conduct that doesn't deviate an inch away from the holy faith. ",
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            html(
              " Westside Abbey is part of the Catholic Church of Ikaanos. The abbey's prosperity, maintained by the venerable abbess Juventia, is directly affected by the state of the Cathedral of The Holy Virgin. Girls placed under Abbess Juventia's protection can also be affected by their lord's <strong>" +
                'Standing</strong> with the Catholic Church. <br><br>',
            );
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<strong>SEAL OF VIRTUE</strong><br>');
                if (s.faction.christian.standing >= 30) {
                  html(
                    '<div class="green"> <strong>Active</strong> </div><br><em>+25% chance modifier <br>' +
                      '(skills/attributes)</em> ',
                  );
                } else {
                  html(
                    '<div class="red"> <strong>Inactive!</strong> </div><br><strong>Required Standing:</strong> 30+ <br>' +
                      '<em>+25% chance modifier <br>(skills/attributes)</em> ',
                  );
                }
                html('<br><br><strong>THE ORDER OF THE SACRED CROSS</strong><br>');
                if (s.faction.christian.standing >= 30) {
                  html(
                    '<div class="green"> <strong>Available</strong> </div><br><em>+25% chance to increase <br>' +
                      'Pure and Vanilla traits</em>',
                  );
                  el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                    if (s.mona_cross !== 1) {
                      link('On', 'Abbey', () => {
                        s.mona_cross = 1;
                      });
                    } else {
                      html('<p class="ulexsmallselect">On</p>');
                    }
                    if (s.mona_cross === 1) {
                      link('Off', 'Abbey', () => {
                        s.mona_cross = 0;
                      });
                    } else {
                      html('<p class="ulexsmallselect">Off</p>');
                    }
                  });
                } else {
                  html(
                    '<div class="red"> <strong>Unavailable!</strong> </div><br><strong>Required standing:</strong>' +
                      ' 30+ <br><em>+25% chance to increase <br>Pure and Vanilla traits</em> ',
                  );
                }
              });
              el('div', { class: 'vendorleft' }, () => {
                html('<strong>GREAT BENEFACTOR</strong><br>');
                if (s.faction.christian.standing >= 60) {
                  html(
                    '<div class="green"> <strong>Active</strong> </div><br><em>+50% chance modification <br>' +
                      '(skills/attributes)</em> ',
                  );
                } else {
                  html(
                    '<div class="red"> <strong>Inactive!</strong> </div><br><strong>Required Standing:</strong> 60+ <br>' +
                      '<em>+50% chance modification <br>(skills/attributes)</em> ',
                  );
                }
                html('<br><br><strong>THE ORDER OF THE VIRTUOUS HERALD</strong><br>');
                if (s.faction.christian.standing >= 60) {
                  html(
                    '<div class="green"> <strong>Available</strong> </div><br><em>+15% chance to increase Christian <br>' +
                      ' Devotion and Administration</em>',
                  );
                  el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                    if (s.mona_herald !== 1) {
                      link('On', 'Abbey', () => {
                        s.mona_herald = 1;
                      });
                    } else {
                      html('<p class="ulexsmallselect">On</p>');
                    }
                    if (s.mona_herald === 1) {
                      link('Off', 'Abbey', () => {
                        s.mona_herald = 0;
                      });
                    } else {
                      html('<p class="ulexsmallselect">Off</p>');
                    }
                  });
                } else {
                  html(
                    '<div class="red"> <strong>Unavailable!</strong> </div><br><strong>Required standing:</strong>' +
                      ' 60+ <br><em>+15% chance to increase Christian <br> Devotion and Administration</em> ',
                  );
                }
              });
            });
          }
          text(' ');
          if (s.sawmona === undefined) {
            html(
              '<br><br><br><div class="blink_me"> <center><strong>' +
                'The Abbey added to "Jobs &amp; Titles" (NPC Menu)!</strong></center> </div>',
            );
            s.missiontake = true;
            s.sawmona = 1;
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action <= 2) {
            text(' ');
            image(s.imgpath + 'Interiors/holyvirgin.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action !== 2) {
              link('Settings', 'Abbey', () => {
                s.action = 2;
              });
            } else {
              html('<p class="usedpass">Settings</p>');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
