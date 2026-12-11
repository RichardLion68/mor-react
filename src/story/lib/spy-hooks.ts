// Spy network: the pieces that appear inside OTHER screens of the game (Household Overview, Home news, daily report, journal,
// the NPC titles menu, the travel ambush). They live here, in one place, so that
//   - the React port calls them from those passages, and
//   - the SugarCube/Twine package (twine/, see docs/twine-package.md) calls the very same functions through <<spyui "...">>.
// Exported: spyEcoHeader, spyEcoPage2, spyHomeNews, spyReportBlock, spyJournalEntries, spyJournalBody, spyTitleRow, spyAmbushIntro.
import {
  action,
  closeDialog,
  dialog,
  el,
  html,
  hovertip,
  image,
  imageLink,
  include,
  link,
  popup,
  s,
  t,
  text,
} from '../api';
import { net, unmetRequirements } from './spy';
import { daysLeftOf, findOp, logEntries, opActions, openOps, unreadCount } from './spy-reports';
import { arc as spyderArc, motiveOf, trapStatus } from './spy-spyder';

// ---------------------------------------------------------------- Household Overview (EcoList)
/** The banner of the Household Overview with the page arrows beside it (page 1 = the usual list, page 2 = spy network). */
export function spyEcoHeader() {
  const menuPage = s.ecomenu === 2 ? 2 : 1;
  const menuArrow = (dir: -1 | 1) => {
    const to = menuPage + dir;
    if (to < 1 || to > 2) return;
    el('div', { class: 'lighthover' }, () => {
      imageLink(s.imgpath + (dir < 0 ? 'Butt/carrowleft.png' : 'Butt/carrowright.png'), 'EcoList', () => {
        s.ecomenu = to;
      });
    });
  };
  // arrows sit either side of the banner (an empty slot keeps the banner centred on page 1 and 2)
  el('div', { style: 'display:flex;justify-content:center;align-items:center;gap:8px' }, () => {
    el('div', { style: 'width:44px;text-align:right' }, () => menuArrow(-1));
    html('<div class="paddstory2"> <div class="headsign">HOUSEHOLD OVERVIEW</div> </div>');
    el('div', { style: 'width:44px;text-align:left' }, () => menuArrow(1));
  });
  html('<br>');
}

/** Page 2 of the Household Overview menu column: the spy network link. */
export function spyEcoPage2() {
  el('div', { class: 'vendorleft' }, () => {
    el('div', { class: 'ulvendor' }, () => {
      link('spy network', 'SpyNetwork');
    });
    html('<br>');
    // invisible rows keep this page as tall as page 1, so the household stats stay put
    for (let i = 0; i < 3; i++) {
      el('div', { class: 'ulvendor', style: 'visibility:hidden' }, () => link('-', 'EcoList'));
      html('<br>');
    }
    html('<br><br>');
  });
}

// ---------------------------------------------------------------- Home: news box
/** "THE SPY NETWORK" lines in the news block of the Home screen. Draws nothing when there is nothing to say. */
export function spyHomeNews() {
  if (!(unreadCount() > 0 || openOps().length || spyderArc()?.stage === 'hunt')) return;
  html(' <strong>THE SPY NETWORK</strong><br>');
  if (unreadCount() > 0) {
    html('<strong>New reports:</strong> ');
    link(String(unreadCount()), 'SpyNetwork', () => {
      s.spytab = 'reports';
    });
    html('<br>');
  }
  if (spyderArc()?.stage === 'hunt') {
    const trap = trapStatus(spyderArc());
    if (trap.state === 'waiting')
      html(`<strong>The Spyder:</strong> trap ready in ${trap.toReady} day${trap.toReady === 1 ? '' : 's'}<br>`);
    else if (trap.state === 'ready')
      html(
        `<strong>The Spyder:</strong> <span class="${trap.left <= 1 ? 'red' : 'green'}">trap ready, ${trap.left} day${trap.left === 1 ? '' : 's'} left</span><br>`,
      );
    else html('<strong>The Spyder:</strong> <span class="green">found, ready to be taken</span><br>');
  }
  for (const op of openOps()) {
    const left = daysLeftOf(op);
    html(
      `<strong>${op.title}:</strong> <span class="${left <= 1 ? 'red' : ''}">${left} day${left === 1 ? '' : 's'} left</span><br>`,
    );
  }
  html('<br>');
}

// ---------------------------------------------------------------- daily report (ShowReport)
/** What came in lately and what is waiting on you, for the daily report. */
export function spyReportBlock() {
  if (!(logEntries().length || openOps().length)) return;
  html('<br><center><h3>SPY NETWORK</h3></center><hr>');
  for (const op of openOps()) {
    html(
      `<center><strong>${op.title}</strong> (${op.type}, ${daysLeftOf(op)} day${daysLeftOf(op) === 1 ? '' : 's'} left)</center>`,
    );
  }
  for (const e of logEntries()) html(`<center>${e.text}</center>`);
  html('<br>');
}

// ---------------------------------------------------------------- journal (ChrSheet)
/** The body of a journal entry popup: 17002 = the Spyder hunt, 17001 = a spy operation. Plain text like the other journal entries. */
export function spyJournalBody(kind: 17001 | 17002) {
  if (kind === 17002) {
    const a = spyderArc();
    if (!a || a.stage !== 'hunt') {
      html('<em>This is no longer open.</em>');
      return;
    }
    el('div', { style: 'max-height:255px;overflow-y:auto;padding-right:8px;margin-bottom:6px' }, () => {
      html(
        `<strong>THE SPYDER</strong><br><br><strong>${a.first} ${a.last}</strong>, called the Spyder.<br><br>${motiveOf(a).reveal(a)}<br><br>`,
      );
      const trap = trapStatus(a);
      if (trap.state === 'waiting')
        html(
          `The trap is being set up at ${trap.plan?.place}. It will be ready in ${trap.toReady} day${trap.toReady === 1 ? '' : 's'}.`,
        );
      else if (trap.state === 'ready')
        html(
          `The trap is ready at ${trap.plan?.place}. You have ${trap.left} day${trap.left === 1 ? '' : 's'} to spring it before she moves on.`,
        );
      else html('Your spies have enough to find her. Choose how to take her; she will fight, and she will talk.');
    });
    link(
      trapStatus(a).state === 'ready'
        ? 'Go to the ambush'
        : trapStatus(a).state === 'waiting'
          ? 'See the trap'
          : 'Plan the counter-ambush',
      'SpyderHunt',
      () => {
        closeDialog();
      },
    );
    return;
  }
  const op = findOp(net().view);
  if (!op) {
    html('<em>This is no longer open.</em>');
    return;
  }
  const left = daysLeftOf(op);
  el('div', { style: 'max-height:255px;overflow-y:auto;padding-right:8px;margin-bottom:6px' }, () => {
    html(
      `<strong>${op.title.toUpperCase()}</strong><br><em>${left} day${left === 1 ? '' : 's'} left</em><br><br>${op.text}<br><br>`,
    );
    for (const a of opActions(op)) html(`&bull; ${a.label}: <em>${a.hint}</em><br>`);
  });
  link('Handle it now', 'SpyOp', () => {
    closeDialog();
  });
}

/** Journal list entries ("SPY: ..."): the Spyder hunt and every open operation. The header text and link label must match. */
export function spyJournalEntries() {
  const entry = (head: string, kind: 17001 | 17002, op?: { id: number }) => {
    html(`<div class="invholder">${head}</div>`);
    el('div', { class: 'invitem' }, () => {
      action(head, () => {
        if (op) net().view = op.id;
        dialog('', ['macro-popup'], () => spyJournalBody(kind));
      });
      html('<br><div class="smalltex"><br></div>');
    });
    html('<br>');
  };
  if (spyderArc()?.stage === 'hunt') entry('SPY: THE SPYDER', 17002);
  for (const op of openOps()) {
    if (op.type === 'warning') continue;
    entry(`SPY: ${op.title.toUpperCase()}`, 17001, op);
  }
}

// ---------------------------------------------------------------- NPC titles menu (AbSlaves3)
/** The "spy chief" row of the NPC Titles menu (same layout as the Quartermaster's). Uses the open NPC in `t.npc`. */
export function spyTitleRow() {
  el('div', { class: 'abholder' }, () => {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'ab1 lighthover' }, () => {
        t.title2 = 14;
        action(
          () => {
            image(s.imgpath + 'Butt/info.png');
          },
          () => {
            popup('SpyTexts');
          },
        );
      });
      el('div', { class: 'ab2 ulsmall' }, () => {
        const unmet = unmetRequirements(t.npc);
        if (t.title === 0 && !s.spychief && unmet.length === 0) {
          link('spy chief', 'SMenu2', () => {
            s.titlechange = 14;
          });
        } else if (t.title === 14) {
          link('Revoke title', 'SMenu2', () => {
            s.titlechange = 0;
          });
        } else {
          hovertip(
            () => {
              if (t.title !== 0) html('<center>Already has another title.</center>');
              else if (s.spychief) html('<center>The Spy Chief position is already filled.</center>');
              else
                html(
                  '<center>Requirements not met:<br>' +
                    unmet.map((u) => `${u.label} ${u.have}/${u.min}`).join('<br>') +
                    '</center>',
                );
            },
            () => {
              html('<p class="ulsmallused">spy chief</p>');
            },
          );
        }
      });
      el('div', { class: 'ab3' }, () => {
        include('JobEX');
      });
    });
  });
}

// ---------------------------------------------------------------- travel ambush combat (HouseWars RaanaTravelAmbushEn)
/** Opening lines when the ambush is one of ours (the Spyder's trap or a cargo intercept). Returns false for an ordinary ambush. */
export function spyAmbushIntro(): boolean {
  if (s.spynet?.arcs?.spyder?.hunting === true) {
    // the counter-ambush on the Spyder (lib/spy-spyder.ts)
    html(
      ' The trap closes. Her bodyguards reach for their weapons; the Spyder herself does not move. <br><br>' +
        (s.amb ? '<strong>They have the initiative.</strong> ' : '<strong>You have the initiative.</strong> '),
    );
    return true;
  }
  if (s.spynet?.intercepting === true) {
    // spy network: you are springing an ambush on a rival's cargo (see lib/spy-reports.ts)
    html(
      " Your spies' timing was perfect. The convoy rolls into the place you chose and its guards realise too late that the road is closed. <br><br>" +
        '<strong>You have the initiative.</strong> ',
    );
    return true;
  }
  return false;
}

// ---------------------------------------------------------------- Skill Classes screen (Social)
/** The page arrows at the top of the class column. */
export function spyClassArrows() {
  el('div', { class: 'row', style: 'position:absolute;top:0;left:0;width:100%' }, () => {
    el('div', { class: 'resholder right' }, () => {
      if (s.classpage >= 2) {
        el('div', { class: 'lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/carrowleft.png', 'Ntrait', () => {
            s.classpage = 1;
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/carrowleft.png');
        });
      }
    });
    html('<div class="resholderbig"><center><span class="tex13px">page ' + s.classpage + ' of 2</span></center></div>');
    el('div', { class: 'resholder left' }, () => {
      if (s.classpage <= 1) {
        el('div', { class: 'lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/carrowright.png', 'Ntrait', () => {
            s.classpage = 2;
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/carrowright.png');
        });
      }
    });
  });
}

/** Page 2 of the Skill Classes screen: the Spymaster class. */
export function spyClassPage2() {
  html('<br>');
  classRow('back_spy', 'SPYMASTER');
}

/** One Skill Class row (Novice / Adept / expert) for the class stored in s[key]. */
function classRow(key: 'back_spy', label: string) {
  html('<div class="padd60left tex17px"> <center><strong>- ' + label + ' -</strong></center> </div>');
  el('div', { class: 'row ulsmall' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (s.crepoints >= 20 && s[key] <= 0 && t.nuso <= 2) {
        link('Novice (20)', 'Ntrait', () => {
          s.crepoints -= 20;
          s[key] = 1;
        });
      } else if (s[key] >= 1) {
        html('<p class="ulsmallselect">Novice (20)</p>');
      } else {
        html('<p class="ulsmallused">Novice (20)</p>');
      }
    });
    el('div', { class: 'classbar' }, () => {
      image(s.imgpath + 'Butt/classarrow.png');
    });
    el('div', { class: 'resholder' }, () => {
      if (s.crepoints >= 60 && s[key] === 1) {
        link('Adept (60)', 'Ntrait', () => {
          s.crepoints -= 60;
          s[key] = 2;
        });
      } else if (s[key] >= 2) {
        html('<p class="ulsmallselect">Adept (60)</p>');
      } else {
        html('<p class="ulsmallused">Adept (60)</p>');
      }
    });
    el('div', { class: 'classbar' }, () => {
      image(s.imgpath + 'Butt/classarrow.png');
    });
    el('div', { class: 'resholder' }, () => {
      if (s.crepoints >= 120 && s[key] === 2 && s.mastertitle === 0 && t.masterblock !== true) {
        link('expert (120)', 'Ntrait', () => {
          s.crepoints -= 120;
          s[key] = 3;
          s.mastertitle = 1;
        });
      } else if (s[key] >= 3) {
        html('<p class="ulsmallselect">expert (120)</p>');
      } else {
        html('<p class="ulsmallused">expert (120)</p>');
      }
    });
  });
}

// ---------------------------------------------------------------- Spymaster skill class
/** Description of the Spymaster class at the chosen level (shown with the other class texts on the Skill Classes screen). */
export function spyClassText() {
  if (s.back_spy >= 1) {
    el('strong', {}, () => {
      if (s.back_spy === 3) {
        html('<div class="uppernocut">Spymaster</div>');
      } else {
        text(s.back_spy === 2 ? 'Agent' : 'Informant');
      }
    });
    html('<br>');
    if (s.back_spy === 1) {
      text(
        " You've made a habit of knowing things other people would rather keep quiet: who owes whom, which guard can be bought and what is said in the back rooms of Ikaanos' taverns. It's more curiosity than a career, but people have started to pay for what you hear. ",
      );
    }
    if (s.back_spy === 2) {
      text(
        " You've worked as a paid agent, placing eyes and ears in the right houses and learning how to slip in and out of a place without anyone remembering your face. Handling a few informants is second nature by now. ",
      );
    }
    if (s.back_spy === 3) {
      text(
        ' You have run networks of informants, couriers and quiet contacts across Ikaanos and beyond, and you know how to keep them loyal, paid and out of sight. Nothing worth knowing happens in a city you work in without reaching you eventually. ',
      );
      html('<br><br><strong>Special trait gained:</strong> ');
      action('Spymaster', () => {
        dialog('', ['macro-popup'], spyTraitBody);
      });
      text('. ');
    }
    html('<br><br>');
  }
}

/** The Spymaster trait popup (opened from the link in the class text). */
export function spyTraitBody() {
  el('div', { id: 'wrapper2' }, () => {
    html('<center><h3><div class="uppernocut">Spymaster</div></h3></center><hr>');
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorleft tex15px left padd20left">' +
          ' You are a true spymaster, with a lifetime of secrets behind you and a quiet network of informants, couriers and contacts that report to you. <br>' +
          '<br>' +
          ' Your Spy Network operations produce 10% more intel, and your agents are 25% less likely to be exposed. <br>' +
          '<br> Your Spy Chief also gets +5 to their rating, which helps unlock higher network tiers.  </div>',
      );
    });
  });
}
