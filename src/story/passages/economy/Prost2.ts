// Migrated from Twine passage "Prost2" (tags: nobr).
import { action, el, goto, html, link, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Prost2', tags: ['nobr'] };

export default function p_Prost2() {
  t.taverns = 0;
  if (s.mch.yardslot7.type === 14) {
    t.taverns += 1;
  }
  if (s.mch.yardslot8.type === 14) {
    t.taverns += 1;
  }
  if (t.traitnymfo <= 49 && t.likesadist <= 49 && t.willpower >= 20) {
    text(' ');
    t.nono = true;
    text(' ');
  }
  if (t.traitnymfo <= 49 && t.likesadist <= 49 && t.willpower >= 20) {
    text(' ');
    t.nono = true;
    text(' ');
  }
  if (t.npc.sex === 1 && t.likesadist <= 79 && t.willpower >= 5) {
    text(' ');
    t.nono = true;
    text(' ');
  }
  if (t.npc.status === 5 || t.npc.ostatus === 5) {
    text(' ');
    if (t.likesadist <= 79 && t.willpower >= 5) {
      text(' ');
      t.nono = true;
      text(' ');
      if (t.npc.sex === 0) {
        t.state = 3;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.dayblock === 11 || t.npc.prostloc >= 1 || t.npc.dayblock === 20) {
    t.nono = false;
  }
  if (t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
    text(' ');
    t.nono = true;
    text(' ');
  }
  el('div', { class: 'headsign' }, () => {
    el('div', { class: 'uppernocut' }, () => {
      show(t.girlname, '_girlname');
      text(' ');
      if (t.npc.status === 10) {
        show(s.pcLastName, '$pcLastName');
      } else {
        show(t.npc.last, '_npc.last');
      }
    });
  });
  el('div', { class: 'row' }, () => {
    el('div', { class: 'vendorleft' }, () => {
      if (t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
        html('<div class="red">Vera refuses prostitution assignments while Evil Bitch is active.</div><br>');
      }
      text(' ');
      if (setup.raanaLaraPendingV1699(t.npc)) {
        t.nono = true;
        html('<div class="red">Lara refuses this assignment.</div>');
      }
      html('<div class="signvendor">Allowed actions</div>');
      if (t.prostloc === 0) {
        html('<p class="ulsmallselect">None</p>');
      } else {
        el('div', { class: 'ulsmall' }, () => {
          link('None', 'SMenu2', () => {
            t.npc.prostloc = 0;
          });
        });
      }
      html('<div class="tex7px"><br></div>');
      if (t.nono !== true) {
        text(' ');
        if (t.prostloc === 1) {
          html('<p class="ulsmallselect">Oral services</p>');
        } else {
          el('div', { class: 'ulsmall' }, () => {
            link('Oral services', 'SMenu2', () => {
              t.npc.prostloc = 1;
            });
          });
        }
        text(' ');
      } else {
        html('<p class="ulsmallused">Oral services</p>');
      }
      html('<div class="tex7px"><br></div>');
      if (t.nono !== true) {
        text(' ');
        if (t.prostloc === 2) {
          html('<p class="ulsmallselect">Full service</p>');
        } else {
          el('div', { class: 'ulsmall' }, () => {
            link('Full service', 'SMenu2', () => {
              t.npc.prostloc = 2;
            });
          });
        }
        text(' ');
      } else {
        html('<p class="ulsmallused">Full service</p>');
      }
      html('<div class="tex7px"><br></div>');
      if (s.credit >= 5000 && t.prostscore >= 20) {
        t.credgo = 1;
      }
      if (t.nono !== true) {
        text(' ');
        if (t.prostloc === 4) {
          html('<p class="ulsmallselect">Escort</p>');
        } else {
          if (t.prostscore >= 40 || t.credgo >= 1) {
            el('div', { class: 'ulsmall' }, () => {
              link('Escort', 'SMenu2', () => {
                t.npc.prostloc = 4;
              });
            });
          } else {
            html('<p class="ulsmallused">Escort</p>');
          }
        }
        text(' ');
      } else {
        html('<p class="ulsmallused">Escort</p>');
      }
      html('<br><div class="tex7px"><br></div><div class="signvendor">Assignments</div>');
      el('div', { class: 'ulsmall' }, () => {
        if (t.nono !== true) {
          text(' ');
          if (t.npc.dayblock !== 11 && t.npc.dayblock === 0) {
            text(' ');
            if (t.npc.title !== 901) {
              link('Goldwalker', 'SMenu2', () => {
                t.npc.dayblock = 11;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.dayblock === 11) {
              html('<p class="ulsmallselect">Goldwalker</p>');
            } else {
              html('<p class="ulsmallused">Goldwalker</p>');
            }
            text(' ');
          }
          html('<div class="tex7px"><br></div>');
          if (t.npc.dayblock !== 20 && t.npc.dayblock === 0 && t.taverns >= 1) {
            text(' ');
            if (t.npc.title !== 901) {
              link('Taverns', 'SMenu2', () => {
                t.npc.dayblock = 20;
              });
            }
            text(' ');
          } else if (t.npc.dayblock === 20) {
            html('<p class="ulsmallselect">Taverns</p>');
          } else {
            html('<p class="ulsmallused">Taverns</p>');
          }
          html('<div class="tex7px"><br></div>');
          if (t.npc.prostring === 0) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              action('The ring', () => {
                text(' ');
                goto('SMenu2');
                text(' ');
                t.npc.prostring = 1;
                text(' ');
                if (t.npc.prostloc === undefined || t.npc.prostloc === 0) {
                  t.npc.prostloc = 2;
                }
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            link('ring (remove)', 'SMenu2', () => {
              t.npc.prostring = 0;
            });
            text(' ');
          }
          text(' ');
        } else {
          html(
            '<p class="ulsmallused">Goldwalker</p><div class="tex7px"><br></div><p class="ulsmallused">' +
              'Taverns</p><div class="tex7px"><br></div><p class="ulsmallused">The ring</p>',
          );
        }
        html('<br><div class="tex7px"><br></div>');
        if (s.diff >= 3 && s.daycount >= 80 && s.daycount <= 160) {
          text(' ');
          if (
            t.dayblock === 1 ||
            t.dayblock === 2 ||
            t.dayblock === 3 ||
            t.dayblock === 4 ||
            t.dayblock === 7 ||
            t.dayblock === 6 ||
            t.dayblock === 9 ||
            t.dayblock === 10 ||
            t.dayblock === 11 ||
            t.dayblock === 13 ||
            t.dayblock === 18 ||
            t.dayblock === 29 ||
            t.dayblock === 30 ||
            t.dayblock === 33
          ) {
            t.dayblocked2 = true;
          }
          text(' ');
        }
        if (t.dayblocked2 === true) {
          html('<p class="ulsmallused">At work!</p>');
        } else {
          text(' ');
          if (t.dayblock !== 0 && t.dayblock !== 999) {
            el('div', { class: 'ulsmall' }, () => {
              link('Clear', 'SMenu2', () => {
                s.workchange = 99;
                s.checkbef = 1;
              });
            });
          }
          text(' ');
        }
      });
    });
    el('div', { class: 'vendorleft' }, () => {
      html('<div class="signvendor">Stats</div>');
      el('div', { class: 'ecobox' }, () => {
        el('div', { class: 'padd30left tex15px left' }, () => {
          el('div', { class: 'row' }, () => {
            html(
              '<div class="econame"> <strong>Assigned (ring):</strong><br> <strong>Notoriety:</strong><br> <strong>' +
                'Willingness:</strong><br> </div>',
            );
            el('div', { class: 'econr' }, () => {
              if (t.npc.prostloc >= 1 && t.npc.prostring >= 1) {
                text('Yes');
              } else {
                text('No');
              }
              html('<br>');
              show(t.prostscore, '_prostscore');
              html('/1,000<br>');
              if (t.state !== 3) {
                text(' ');
                if (t.npc.sex === 0) {
                  text(' ');
                  if (t.likesadist >= 50 || t.traitnymfo >= 51) {
                    text(' ');
                    if (t.happiness >= 20) {
                      text('Devoted');
                      t.state = 1;
                    } else {
                      text('Indifferent');
                      t.state = 3;
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.likesadist <= 49 && t.traitnymfo <= 50 && t.likesadist >= 30) {
                    text(' ');
                    if (t.happiness >= 20 || t.willpower <= 19) {
                      text('Indifferent');
                    } else {
                      text('Reluctant');
                      t.state = 4;
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.likesadist <= 29 && t.traitnymfo <= 50) {
                    text(' ');
                    if (t.willpower >= 20) {
                      el('div', { class: 'red' }, () => {
                        text('Refuses!');
                        t.state = 6;
                      });
                    }
                    text(' ');
                    if (t.willpower <= 19) {
                      text('Disgusted');
                      t.state = 5;
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text('  ');
                  if (t.likesadist <= 79) {
                    text(' ');
                    if (t.willpower >= 5) {
                      text('Refuses!');
                      t.state = 2;
                    } else {
                      text('Reluctant');
                      t.state = 4;
                    }
                    text(' ');
                    if (t.likesadist >= 80) {
                      text(' Accepting ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
              } else {
                text(' Refuses! ');
              }
              html('<br>');
            });
          });
          el('div', { class: 'padd20left tex14px left' }, () => {
            html('<br>');
            el('strong', {}, () => {
              el('em', {}, () => {
                text(' ');
                if (t.state === 1) {
                  show(t.girlname, '_girlname');
                  text(' throws herself at any man willing to taste her flesh.');
                }
                text(' ');
                if (t.state === 2) {
                  text('Raise ');
                  show(t.girlname, '_girlname');
                  text(
                    "'s Corruption to 80+ or lower his WILLPOWER to 4 or less before assigning him as a prostitute.",
                  );
                }
                text(' ');
                if (t.state === 3) {
                  text('Raise ');
                  show(t.girlname, '_girlname');
                  text(
                    "'s Corruption to 80+ or lower her WILLPOWER to 0 or less before assigning her as a prostitute.",
                  );
                }
                text(' ');
                if (t.state === 6) {
                  show(t.girlname, '_girlname');
                  text(
                    ' refuses to work as a prostitute! She must either have a Willpower below 20, Corruption above 50 or the Nymphomaniac trait if you want to assign her as a hooker.',
                  );
                }
                text(' ');
                if (t.state === 7) {
                  show(t.girlname, '_girlname');
                  text(
                    ' must either have a Willpower below 20, Corruption above 50 or the Nymphomaniac trait if you want to assign her as a hooker.',
                  );
                }
                text(' ');
                if (t.analwear >= 100 || t.pussywear >= 100 || t.oralwear >= 100) {
                  el('div', { class: 'red' }, () => {
                    html('<br>');
                    show(t.girlname, '_girlname');
                    text(' cannot act as a prostitute right now due to ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('his');
                    }
                    text(' heavy sexual wear! ');
                  });
                }
                text(' ');
              });
            });
            html('<br><br><strong>Note!</strong><br> A ring-assigned prostitute will be excluded from a run if: <br>');
            el('li', {}, () => {
              if (t.npc.sex === 1) {
                text('His');
              } else {
                text('Her');
              }
              text(' Health is 9 or less.');
            });
            el('li', {}, () => {
              text('One of ');
              if (t.npc.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(' sexual wear statuses is 100% or higher.');
            });
            html('<br> The tavern and goldwalker assignments are full-time jobs. You have to remove ');
            show(s.girlname, '$girlname');
            text(' from other workplaces first! ');
          });
        });
      });
    });
  });
}
